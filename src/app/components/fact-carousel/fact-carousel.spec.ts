import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";
import { FactCarousel } from "./fact-carousel";

describe("FactCarousel", () => {
  let fixture: ComponentFixture<FactCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FactCarousel],
      providers: [provideRouter([])],
    }).compileComponents();

    const router = TestBed.inject(Router);
    fixture = TestBed.createComponent(FactCarousel);
    fixture.componentRef.setInput("facts", [
      {
        text: "A fact with a link.",
        parts: [
          { text: "A fact with " },
          { text: "a link", link: router.parseUrl("/servers?a=1") },
          { text: "." },
        ],
      },
      { text: "A plain fact.", parts: [{ text: "A plain fact." }] },
    ]);
    fixture.detectChanges();
  });

  it("renders every fact and the optional link", () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll("swiper-slide").length).toBe(2);
    expect(element.querySelector("a")?.getAttribute("href")).toBe(
      "/servers?a=1",
    );
    expect(element.querySelector("swiper-slide p")?.textContent).toBe(
      "A fact with a link.",
    );
  });
});
