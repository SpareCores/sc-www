import { ComponentFixture, TestBed } from "@angular/core/testing";

import { Articles } from "./articles";
import { sharedTestingProviders } from "../../../testing/testbed.providers";

describe("Articles", () => {
  let component: Articles;
  let fixture: ComponentFixture<Articles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Articles],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(Articles);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("has a heading for screen readers", () => {
    expect(fixture.nativeElement.querySelector("h1").textContent).toBe(
      "Articles",
    );
  });

  it("says when no article matches the filter", () => {
    component.articles = [];
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain(
      "No articles match this filter.",
    );
  });
});
