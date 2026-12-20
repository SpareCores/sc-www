import { ComponentFixture, TestBed } from "@angular/core/testing";
import { AboutProducts } from "./about-products";
import { sharedTestingProviders } from "../../../testing/testbed.providers";

describe("AboutProducts", () => {
  let fixture: ComponentFixture<AboutProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutProducts],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutProducts);
    fixture.detectChanges();
  });

  it("explains every product with its booking buttons", () => {
    const element: HTMLElement = fixture.nativeElement;
    const headings = Array.from(element.querySelectorAll("h2")).map((h2) =>
      h2.textContent?.trim(),
    );

    expect(element.querySelector("h1")?.textContent).toContain("Products");
    expect(headings.map((heading) => heading?.split(/\s/)[0])).toEqual([
      "Navigator",
      "Advisor",
      "SCarpenter",
      "Resource",
      "Sentinel",
      "Services",
    ]);
    expect(element.querySelector("#meeting-products-advisor")).not.toBeNull();
    expect(element.querySelector("#meeting-products-services")).not.toBeNull();
  });
});
