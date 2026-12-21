import { TestBed } from "@angular/core/testing";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { provideHttpClient } from "@angular/common/http";
import { Router, provideRouter } from "@angular/router";
import { HeroFacts } from "./hero-facts";

describe("HeroFacts", () => {
  let service: HeroFacts;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    });
    service = TestBed.inject(HeroFacts);
    http = TestBed.inject(HttpTestingController);
  });

  it("puts the fixed facts first and links the named servers", async () => {
    const router = TestBed.inject(Router);
    const facts = service.load();
    http.expectOne("./assets/hero-facts.json").flush({
      items: [
        {
          text: "The fastest: m8a.large at AWS.",
          links: [
            {
              text: "m8a.large",
              url: "https://sparecores.com/server/aws/m8a.large",
            },
          ],
        },
        { text: "Plain fact." },
        42,
      ],
    });

    const result = await facts;
    expect(result.length).toBe(3);
    expect(result[0].parts[1].text).toBe("See the comparison");
    expect(result[1].parts.map((part) => part.text)).toEqual([
      "The fastest: ",
      "m8a.large",
      " at AWS.",
    ]);
    expect(router.serializeUrl(result[1].parts[1].link!)).toBe(
      "/server/aws/m8a.large",
    );
    expect(result[2].parts).toEqual([{ text: "Plain fact." }]);
  });

  it("keeps links to other sites as plain text", async () => {
    const facts = service.load();
    http.expectOne("./assets/hero-facts.json").flush({
      items: [
        {
          text: "See example.com.",
          links: [{ text: "example.com", url: "https://example.com/" }],
        },
      ],
    });

    expect((await facts)[1].parts).toEqual([{ text: "See example.com." }]);
  });

  it("falls back to the fixed facts when the file is missing", async () => {
    const facts = service.load();
    http
      .expectOne("./assets/hero-facts.json")
      .flush("", { status: 404, statusText: "Not Found" });

    expect(await facts).toEqual(service.fixedFacts);
  });
});
