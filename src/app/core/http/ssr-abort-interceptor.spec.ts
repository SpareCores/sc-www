import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
} from "@angular/common/http";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { firstValueFrom } from "rxjs";
import { RESPONSE } from "../../../express.tokens";
import { isAbortError } from "../../services/keeper-http-client";
import { ssrAbortInterceptor } from "./ssr-abort-interceptor";

class FakeResponse {
  writableEnded = false;
  destroyed = false;
  listenerCount = 0;
  private handlers: (() => void)[] = [];

  once(_event: string, handler: () => void): void {
    this.listenerCount++;
    this.handlers.push(handler);
  }

  close(): void {
    this.handlers.forEach((handler) => handler());
    this.handlers = [];
  }
}

describe("ssrAbortInterceptor", () => {
  function setup(response?: FakeResponse): {
    http: HttpClient;
    httpMock: HttpTestingController;
  } {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([ssrAbortInterceptor])),
        provideHttpClientTesting(),
        ...(response ? [{ provide: RESPONSE, useValue: response }] : []),
      ],
    });
    return {
      http: TestBed.inject(HttpClient),
      httpMock: TestBed.inject(HttpTestingController),
    };
  }

  function fakeResponse(
    state: Partial<Pick<FakeResponse, "writableEnded" | "destroyed">> = {},
  ): FakeResponse {
    return Object.assign(new FakeResponse(), state);
  }

  async function expectAborted(result: Promise<unknown>): Promise<void> {
    const error = await result.then(
      () => fail("expected the request to be aborted"),
      (err: unknown) => err,
    );
    expect(isAbortError(error)).toBeTrue();
  }

  it("passes requests through without a server response", async () => {
    const { http, httpMock } = setup();

    const result = firstValueFrom(http.get("/data"));
    httpMock.expectOne("/data").flush({ ok: true });

    await expectAsync(result).toBeResolvedTo({ ok: true });
    httpMock.verify();
  });

  it("aborts all pending requests with one close listener", async () => {
    const response = fakeResponse();
    const { http, httpMock } = setup(response);

    const first = firstValueFrom(http.get("/first"));
    const second = firstValueFrom(http.get("/second"));
    const firstReq = httpMock.expectOne("/first");
    const secondReq = httpMock.expectOne("/second");
    expect(response.listenerCount).toBe(1);

    response.close();

    await expectAborted(first);
    await expectAborted(second);
    expect(firstReq.cancelled).toBeTrue();
    expect(secondReq.cancelled).toBeTrue();
  });

  it("does not affect requests that already completed", async () => {
    const response = fakeResponse();
    const { http, httpMock } = setup(response);

    const result = firstValueFrom(http.get("/data"));
    httpMock.expectOne("/data").flush({ ok: true });
    response.close();

    await expectAsync(result).toBeResolvedTo({ ok: true });
  });

  for (const state of [{ writableEnded: true }, { destroyed: true }]) {
    it(`fails without sending when ${Object.keys(state)[0]}`, async () => {
      const { http, httpMock } = setup(fakeResponse(state));

      await expectAborted(firstValueFrom(http.get("/data")));
      httpMock.expectNone("/data");
    });
  }
});
