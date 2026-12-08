import { ComponentFixture, TestBed } from "@angular/core/testing";

import { sharedTestingProviders } from "../../../testing/testbed.providers";
import { Pagination } from "./pagination";

describe("Pagination", () => {
  let component: Pagination;
  let fixture: ComponentFixture<Pagination>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pagination],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(Pagination);
    component = fixture.componentInstance;
    component.baseQueryParams = {};
    component.baseURL = "/servers";
    component.currentPage = 1;
    component.totalPages = 1;
    fixture.detectChanges();
  });

  function renderPage(currentPage: number, totalPages: number) {
    fixture.componentRef.setInput("currentPage", currentPage);
    fixture.componentRef.setInput("totalPages", totalPages);
    fixture.detectChanges();
  }

  function pageLabels(): string[] {
    const host = fixture.nativeElement as HTMLElement;
    return Array.from(host.querySelectorAll("sc-button, span[aria-hidden]"))
      .map((element) => element.textContent?.trim() ?? "")
      .filter((label) => label !== "");
  }

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("shows the first, neighbouring and last pages", () => {
    const cases: [number, string[]][] = [
      [1, ["1", "2", "...", "12"]],
      [2, ["1", "2", "3", "...", "12"]],
      [6, ["1", "...", "5", "6", "7", "...", "12"]],
      [10, ["1", "...", "9", "10", "11", "...", "12"]],
      [11, ["1", "...", "10", "11", "12"]],
      [12, ["1", "...", "11", "12"]],
    ];

    cases.forEach(([currentPage, expected]) => {
      renderPage(currentPage, 12);
      expect(pageLabels()).withContext(`page ${currentPage}`).toEqual(expected);
    });
  });

  it("shows a single page without duplicates", () => {
    renderPage(1, 1);

    expect(pageLabels()).toEqual(["1"]);
  });
});
