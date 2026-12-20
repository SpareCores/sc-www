import { TestBed } from "@angular/core/testing";
import { sharedTestingProviders } from "../../../testing/testbed.providers";
import { ResponseStatus } from "../../services/response-status";
import { NotFoundMessage } from "./not-found-message";

describe("NotFoundMessage", () => {
  const setNotFound = jasmine.createSpy("setNotFound");

  beforeEach(async () => {
    setNotFound.calls.reset();
    await TestBed.configureTestingModule({
      imports: [NotFoundMessage],
      providers: [
        ...sharedTestingProviders,
        { provide: ResponseStatus, useValue: { setNotFound } },
      ],
    }).compileComponents();
  });

  function robots(): string | null | undefined {
    return document.head
      .querySelector('meta[name="robots"]')
      ?.getAttribute("content");
  }

  it("shows the given texts with a 404 status and noindex", () => {
    const fixture = TestBed.createComponent(NotFoundMessage);
    fixture.componentRef.setInput("title", "Article Not Found");
    fixture.componentRef.setInput("linkLabel", "Browse articles >");
    fixture.componentRef.setInput("link", "/articles");
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector("h1")?.textContent).toContain(
      "Article Not Found",
    );
    expect(
      element.querySelector('sc-button[label="Browse articles >"]') ??
        Array.from(element.querySelectorAll("a")).find((link) =>
          link.textContent?.includes("Browse articles"),
        ),
    ).toBeTruthy();
    expect(setNotFound).toHaveBeenCalledTimes(1);
    expect(robots()).toBe("noindex, nofollow");

    fixture.destroy();

    expect(robots()).toContain("index, follow");
  });
});
