import { ComponentFixture, TestBed } from "@angular/core/testing";
import { QuoteCarousel } from "./quote-carousel";

describe("QuoteCarousel", () => {
  let fixture: ComponentFixture<QuoteCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuoteCarousel],
    }).compileComponents();

    fixture = TestBed.createComponent(QuoteCarousel);
    fixture.componentRef.setInput("quotes", [
      { short: "First", full: ["First full"], author: "A", role: "R" },
      { short: "Second", full: ["Second full"], author: "B", role: "R" },
    ]);
    fixture.detectChanges();
  });

  it("renders one slide per quote", () => {
    expect(fixture.nativeElement.querySelectorAll("swiper-slide").length).toBe(
      2,
    );
  });
});
