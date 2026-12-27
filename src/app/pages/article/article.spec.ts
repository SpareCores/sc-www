import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ActivatedRoute } from "@angular/router";
import { PLATFORM_ID } from "@angular/core";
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
    fixture.detectChanges();

    return {
      setNotFound,
      message: fixture.nativeElement.querySelector("sc-not-found-message"),
    };
  }

  it("shows the not found message with a 404 status", async () => {
    const { setNotFound, message } = await load({ status: 404 });

    expect(message?.textContent).toContain("Article Not Found");
    expect(setNotFound).toHaveBeenCalledTimes(1);
  });

  it("keeps the status on other load errors", async () => {
    const { setNotFound, message } = await load({ status: 500 });

    expect(message).toBeNull();
    expect(setNotFound).not.toHaveBeenCalled();
  });
});

describe("Article reading time", () => {
  it("is part of the page rendered on the server", async () => {
    const words = Array(300).fill("word").join(" ");
    await TestBed.configureTestingModule({
      imports: [Article],
      providers: [
        ...sharedTestingProviders,
        { provide: PLATFORM_ID, useValue: "server" },
        {
          provide: ActivatedRoute,
          useValue: { params: of({ id: "test" }) },
        },
        {
          provide: ArticlesApi,
          useValue: {
            getArticle: () =>
              Promise.resolve(
                `---\ntitle: Test\nteaser: Test\nauthor: Jane Doe\ndate: 2026-12-12\nimage: /test.png\ntags: [test]\n---\n\n${words}`,
              ),
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(Article);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain("Read time: 2 mins.");
  });
});
