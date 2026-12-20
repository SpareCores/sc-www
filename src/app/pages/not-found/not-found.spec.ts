import { TestBed } from "@angular/core/testing";
import { sharedTestingProviders } from "../../../testing/testbed.providers";
import { ResponseStatus } from "../../services/response-status";
import { NotFound } from "./not-found";

describe("NotFound", () => {
  const setNotFound = jasmine.createSpy("setNotFound");

  beforeEach(async () => {
    setNotFound.calls.reset();
    await TestBed.configureTestingModule({
      imports: [NotFound],
      providers: [
        ...sharedTestingProviders,
        { provide: ResponseStatus, useValue: { setNotFound } },
      ],
    }).compileComponents();
  });

  it("shows the not found page with a 404 status", () => {
    const fixture = TestBed.createComponent(NotFound);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector("h1")?.textContent).toContain(
      "Page Not Found",
    );
    expect(setNotFound).toHaveBeenCalledTimes(1);
    expect(
      document.head
        .querySelector('meta[name="robots"]')
        ?.getAttribute("content"),
    ).toBe("noindex, nofollow");

    fixture.destroy();

    expect(
      document.head
        .querySelector('meta[name="robots"]')
        ?.getAttribute("content"),
    ).toContain("index, follow");
  });
});
