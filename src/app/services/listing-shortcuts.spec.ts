import { TestBed } from "@angular/core/testing";
import { ListingShortcuts } from "./listing-shortcuts";
import { sharedTestingProviders } from "../../testing/testbed.providers";

describe("ListingShortcuts", () => {
  let service: ListingShortcuts;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [...sharedTestingProviders] });
    service = TestBed.inject(ListingShortcuts);
    sessionStorage.removeItem("sc-listing-shortcuts-hidden");
    localStorage.removeItem("sc-listing-shortcuts-hidden");
  });

  afterEach(() => {
    sessionStorage.removeItem("sc-listing-shortcuts-hidden");
    localStorage.removeItem("sc-listing-shortcuts-hidden");
  });

  it("starts the featured views with All Servers and counts every view", () => {
    const views = service.featuredViews;

    expect(views.items[0]).toEqual({
      title: "All Servers",
      link: "/servers",
      description: "All cloud servers we track, across all vendors.",
    });
    expect(views.items.map((item) => item.link)).toContain("/servers/gpu");
    expect(views.total).toBe(
      service.viewGroups.reduce((sum, group) => sum + group.views.length, 0),
    );
  });

  it("lists only featured comparison cards with links to their sets", () => {
    const comparisons = service.featuredComparisons("servers");

    expect(comparisons.items.length).toBeGreaterThan(0);
    expect(comparisons.items[0].link).toMatch(/^\/servers\/compare\//);
    expect(comparisons.items[0].title).toBe("Best multi-core, 4 vCPUs");
    expect(comparisons.total).toBeGreaterThan(comparisons.items.length);
  });

  it("restores the open state from storage and persists toggles", () => {
    service.restoreOpen();
    expect(service.open()).toBeTrue();

    service.toggleOpen();
    expect(service.open()).toBeFalse();

    service.open.set(true);
    service.restoreOpen();
    expect(service.open()).toBeFalse();
  });

  it("keeps the panel hidden for the session after Hide until shown again", () => {
    expect(service.isHidden()).toBeFalse();

    service.setHidden(true);

    expect(service.isHidden()).toBeTrue();
    expect(localStorage.getItem("sc-listing-shortcuts-hidden")).toBeNull();

    service.setHidden(false);

    expect(service.isHidden()).toBeFalse();
  });
});
