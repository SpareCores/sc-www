import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ActivatedRoute } from "@angular/router";
import { of } from "rxjs";

import { Article } from "./article";
import { sharedTestingProviders } from "../../../testing/testbed.providers";
import { ArticlesApi } from "../../services/articles-api";
import { ResponseStatus } from "../../services/response-status";

describe("Article", () => {
  let component: Article;
  let fixture: ComponentFixture<Article>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Article],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(Article);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});

describe("Article load failures", () => {
  async function load(error: { status: number }) {
    await TestBed.configureTestingModule({
      imports: [Article],
      providers: [
        ...sharedTestingProviders,
        {
          provide: ActivatedRoute,
          useValue: { params: of({ id: "no-such-article" }) },
        },
        {
          provide: ArticlesApi,
          useValue: {
            getArticle: () => Promise.reject(error),
          },
        },
      ],
    }).compileComponents();
    const setNotFound = spyOn(TestBed.inject(ResponseStatus), "setNotFound");

    const fixture = TestBed.createComponent(Article);
    fixture.detectChanges();
    await fixture.whenStable();
    await new Promise((resolve) => setTimeout(resolve));

    return setNotFound;
  }

  it("sets a 404 status when the article does not exist", async () => {
    expect(await load({ status: 404 })).toHaveBeenCalledTimes(1);
  });

  it("keeps the status on other load errors", async () => {
    expect(await load({ status: 500 })).not.toHaveBeenCalled();
  });
});
