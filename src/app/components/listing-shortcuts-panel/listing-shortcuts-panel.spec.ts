import { signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { ListingShortcutsPanel } from "./listing-shortcuts-panel";
import {
  ListingKind,
  ListingShortcutList,
  ListingShortcuts,
} from "../../services/listing-shortcuts";

const emptyList: ListingShortcutList = { items: [], total: 0 };

describe("ListingShortcutsPanel", () => {
  let fixture: ComponentFixture<ListingShortcutsPanel>;
  const signedIn = signal(false);
  const bookmarkedSearches = signal<Record<ListingKind, ListingShortcutList>>({
    servers: emptyList,
    databases: emptyList,
  });

  beforeEach(async () => {
    signedIn.set(false);
    bookmarkedSearches.set({ servers: emptyList, databases: emptyList });

    await TestBed.configureTestingModule({
      imports: [ListingShortcutsPanel],
      providers: [
        provideRouter([]),
        {
          provide: ListingShortcuts,
          useValue: {
            featuredViews: {
              items: [{ title: "GPU Servers", link: "/servers/gpu" }],
              total: 18,
            },
            featuredComparisons: () => ({
              items: [{ title: "Best Set", link: "/servers/compare/best" }],
              total: 28,
            }),
            signedIn,
            bookmarkedSearches,
            bookmarkedComparisons: signal({
              servers: emptyList,
              databases: emptyList,
            }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ListingShortcutsPanel);
    fixture.componentRef.setInput("kind", "servers");
    fixture.detectChanges();
  });

  it("shows featured items without labels when there are no bookmarks", () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain("All 18 filtered views");
    expect(element.textContent).toContain("All 28 featured comparisons");
    expect(element.textContent).not.toContain("Bookmarked");
    expect(element.textContent).not.toContain("Featured");
  });

  it("shows bookmarked searches above the featured views", () => {
    signedIn.set(true);
    bookmarkedSearches.set({
      servers: { items: [{ title: "My search", link: "/servers" }], total: 7 },
      databases: emptyList,
    });
    fixture.detectChanges();
    const views = fixture.nativeElement.querySelector(
      '[aria-labelledby="listing-shortcuts-views"]',
    ) as HTMLElement;

    expect(views.textContent).toContain("Filtered Views");
    expect(views.textContent).toContain("My search");
    expect(views.textContent).toContain("All 7 bookmarked searches");
    expect(views.textContent).toContain("Featured");
  });

  it("drops the link to Bookmarks when every bookmark is listed", () => {
    signedIn.set(true);
    bookmarkedSearches.set({
      servers: { items: [{ title: "My search", link: "/servers" }], total: 1 },
      databases: emptyList,
    });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain("My search");
    expect(fixture.nativeElement.textContent).not.toContain(
      "bookmarked searches",
    );
  });

  it("emits playVideo from the thumbnail unless the video plays inline", () => {
    const emitted = spyOn(fixture.componentInstance.playVideo, "emit");

    fixture.nativeElement.querySelector("#listing-shortcuts-video").click();

    expect(emitted).toHaveBeenCalled();
  });

  it("links the docs with Read the docs when there is no video", () => {
    fixture.componentRef.setInput("kind", "databases");
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.textContent).toContain("Read the docs");
    expect(element.textContent).not.toContain("Prefer reading?");
    expect(element.querySelector("#listing-shortcuts-views")).toBeNull();
  });
});
