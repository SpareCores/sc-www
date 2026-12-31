import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ActivatedRoute, Params } from "@angular/router";
import { BehaviorSubject } from "rxjs";

import { Articles } from "./articles";
import { ArticlesApi } from "../../services/articles-api";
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

  it("hides the empty message while the next filter is loading", async () => {
    const queryParams = new BehaviorSubject<Params>({ tag: "no-such-tag" });
    TestBed.inject(ActivatedRoute).queryParams = queryParams;
    const request = spyOn(TestBed.inject(ArticlesApi), "getArticlesByType");
    request.and.resolveTo([]);

    fixture = TestBed.createComponent(Articles);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.componentInstance.articles).toEqual([]);

    request.and.returnValue(new Promise(() => {}));
    queryParams.next({});
    expect(fixture.componentInstance.articles).toBeNull();
  });
});
