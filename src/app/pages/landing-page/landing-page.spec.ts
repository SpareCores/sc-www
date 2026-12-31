import { ComponentFixture, TestBed } from "@angular/core/testing";
import { PLATFORM_ID } from "@angular/core";

import { LandingPage } from "./landing-page";
import { ArticleMeta, ArticlesApi } from "../../services/articles-api";
import { sharedTestingProviders } from "../../../testing/testbed.providers";

describe("LandingPage", () => {
  let component: LandingPage;
  let fixture: ComponentFixture<LandingPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingPage],
      providers: [
        ...sharedTestingProviders,
        {
          provide: PLATFORM_ID,
          useValue: "server",
        },
      ],
    }).compileComponents();

    spyOn(TestBed.inject(ArticlesApi), "getArticlesByType").and.resolveTo([
      { title: "Featured article", filename: "featured" } as ArticleMeta,
    ]);

    fixture = TestBed.createComponent(LandingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("lists the featured articles on the server", () => {
    expect(
      fixture.nativeElement.querySelector("sc-article-card")?.textContent,
    ).toContain("Featured article");
  });

  it("leads with the hero heading and keeps every booking button", () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector("h1")?.textContent).toContain(
      "Don't gamble with your cloud costs.",
    );
    for (const id of [
      "meeting-why-measure",
      "meeting-optimization-api",
      "meeting-get-started",
      "meeting-services-data-license",
      "meeting-services-custom-benchmarks",
      "meeting-services-benchmark-studies",
      "meeting-services-consulting",
    ]) {
      expect(element.querySelector(`#${id}`))
        .withContext(id)
        .not.toBeNull();
    }
  });
});
