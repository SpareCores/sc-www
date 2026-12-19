import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { ListingShortcutsPanel } from "./listing-shortcuts-panel";

describe("ListingShortcutsPanel", () => {
  let fixture: ComponentFixture<ListingShortcutsPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListingShortcutsPanel],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ListingShortcutsPanel);
    fixture.componentRef.setInput("kind", "servers");
    fixture.componentRef.setInput("description", "General description.");
    fixture.componentRef.setInput("docsUrl", "https://docs.example/listings");
    fixture.componentRef.setInput("video", {
      id: "abc123",
      title: "A video",
      thumbnail: "/thumb.webp",
    });
    fixture.componentRef.setInput("views", {
      items: [{ title: "GPU Servers", link: "/servers/gpu" }],
      total: 18,
    });
    fixture.componentRef.setInput("comparisons", {
      items: [{ title: "Best Set", link: "/servers/compare/best" }],
      total: 28,
    });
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
    fixture.componentRef.setInput("bookmarkedSearches", {
      items: [{ title: "My search", link: "/servers" }],
      total: 7,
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
    fixture.componentRef.setInput("bookmarkedSearches", {
      items: [{ title: "My search", link: "/servers" }],
      total: 1,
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
    fixture.componentRef.setInput("video", null);
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.textContent).toContain("Read the docs");
    expect(element.textContent).not.toContain("Prefer reading?");
  });
});
