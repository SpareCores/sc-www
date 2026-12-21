import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ListingShortcutsToggle } from "./listing-shortcuts-toggle";
import { ListingShortcuts } from "../../services/listing-shortcuts";
import { sharedTestingProviders } from "../../../testing/testbed.providers";

describe("ListingShortcutsToggle", () => {
  let fixture: ComponentFixture<ListingShortcutsToggle>;
  let shortcuts: ListingShortcuts;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListingShortcutsToggle],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    shortcuts = TestBed.inject(ListingShortcuts);
    spyOn(shortcuts, "setHidden");
    fixture = TestBed.createComponent(ListingShortcutsToggle);
    fixture.componentRef.setInput("panelId", "listing_panel");
    fixture.componentRef.setInput("captureEvent", "listing toggle");
    fixture.detectChanges();
  });

  it("opens and closes the panel and shows the tab while open", () => {
    shortcuts.open.set(false);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    element.querySelector<HTMLButtonElement>("sc-button button")?.click();
    fixture.detectChanges();

    expect(shortcuts.open()).toBeTrue();
    const tab = element.querySelector<HTMLButtonElement>(".sc-shortcuts-tab");
    expect(tab?.getAttribute("aria-controls")).toBe("listing_panel");

    tab?.click();
    fixture.detectChanges();

    expect(shortcuts.open()).toBeFalse();
    expect(element.querySelector(".sc-shortcuts-tab")).toBeNull();
    expect(shortcuts.setHidden).toHaveBeenCalledWith(true);
  });
});
