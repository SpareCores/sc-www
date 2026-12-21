import { TestBed } from "@angular/core/testing";
import {
  ActivatedRouteSnapshot,
  convertToParamMap,
  Params,
  provideRouter,
  RedirectCommand,
  Router,
  RouterStateSnapshot,
} from "@angular/router";
import { SERVER_PRICES_RETIRED_TOAST_ID } from "../../services/toast-ids";
import { Toast } from "../../services/toast";
import { serverPricesRedirectGuard } from "./server-prices-redirect-guard";

describe("serverPricesRedirectGuard", () => {
  const show = jasmine.createSpy("show");

  beforeEach(() => {
    show.calls.reset();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: Toast, useValue: { show } }],
    });
  });

  function run(queryParams: Params) {
    const route = {
      queryParams,
      queryParamMap: convertToParamMap(queryParams),
    } as ActivatedRouteSnapshot;
    return TestBed.runInInjectionContext(() =>
      serverPricesRedirectGuard(route, {} as RouterStateSnapshot),
    );
  }

  it("lets other Servers listing URLs through", () => {
    expect(run({ vcpus_min: "2" })).toBeTrue();
    expect(show).not.toHaveBeenCalled();
  });

  it("shows the retired page toast and drops the parameter", () => {
    const result = run({ from: "server_prices", vcpus_min: "2" });

    expect(result).toBeInstanceOf(RedirectCommand);
    const command = result as RedirectCommand;
    expect(TestBed.inject(Router).serializeUrl(command.redirectTo)).toBe(
      "/servers?vcpus_min=2",
    );
    expect(command.navigationBehaviorOptions?.replaceUrl).toBeTrue();
    expect(show).toHaveBeenCalledOnceWith(
      jasmine.objectContaining({
        id: SERVER_PRICES_RETIRED_TOAST_ID,
        duration: 10000,
      }),
    );
  });
});
