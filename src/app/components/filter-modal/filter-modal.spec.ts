import { DialogRef } from "@angular/cdk/dialog";
import { ApplicationRef } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { Subject } from "rxjs";
import { sharedTestingProviders } from "../../../testing/testbed.providers";
import { SearchBar } from "../search-bar/search-bar";
import type { SearchBarParameter } from "../search-bar/types/search-bar.types";
import { FilterModal } from "./filter-modal";

describe("FilterModal", () => {
  let component: FilterModal;
  let fixture: ComponentFixture<FilterModal>;
  let close: jasmine.Spy;
  let backdropClick: Subject<MouseEvent>;
  let keydownEvents: Subject<KeyboardEvent>;
  let searchParameters: SearchBarParameter[];

  beforeEach(async () => {
    close = jasmine.createSpy("close");
    backdropClick = new Subject<MouseEvent>();
    keydownEvents = new Subject<KeyboardEvent>();
    searchParameters = [
      {
        name: "memory_min",
        modelValue: null,
        schema: { category_id: "memory", title: "Memory", type: "number" },
      },
    ];

    await TestBed.configureTestingModule({
      imports: [FilterModal],
      providers: [
        ...sharedTestingProviders,
        {
          provide: DialogRef,
          useValue: { id: "dialog-1", close, backdropClick, keydownEvents },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FilterModal);
    component = fixture.componentInstance;
    fixture.componentRef.setInput("searchParameters", searchParameters);
    fixture.componentRef.setInput("filterCategories", [
      { category_id: "memory", name: "Memory", icon: "memory-stick" },
    ]);
    fixture.componentRef.setInput("query", { memory_min: "8" });
    fixture.detectChanges();
  });

  function button(event: string): HTMLButtonElement {
    return (fixture.nativeElement as HTMLElement).querySelector(
      `sc-button[data-ph-capture-attribute-sc-event="${event}"] button`,
    ) as HTMLButtonElement;
  }

  function confirmButton(event: string): HTMLButtonElement | null {
    TestBed.inject(ApplicationRef).tick();
    return document.querySelector<HTMLButtonElement>(
      `.cdk-overlay-container sc-button[data-ph-capture-attribute-sc-event="filter modal unapplied ${event}"] button`,
    );
  }

  function changeDraft() {
    button("filter modal clear").click();
    fixture.detectChanges();
  }

  function searchBar(): SearchBar {
    return fixture.debugElement.query(By.directive(SearchBar))
      .componentInstance as SearchBar;
  }

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("opens the Search Prompt from the footer", () => {
    const host = fixture.nativeElement as HTMLElement;
    const promptButton = () =>
      host.querySelector<HTMLButtonElement>(
        '[modalFooter] sc-button[data-ph-capture-attribute-server-listing-search-prompt-action="open"] button',
      );
    const openSpy = spyOn(searchBar(), "openSearchPrompt");

    promptButton()?.click();

    expect(openSpy).toHaveBeenCalled();
    expect(host.querySelector(".search_bar_content .top")).toBeNull();

    fixture.componentRef.setInput("useTopSearchInput", true);
    fixture.detectChanges();

    expect(promptButton()).toBeNull();
  });

  it("reopens on the last selected category", () => {
    const categories = [
      { category_id: "memory", name: "Memory", icon: "memory-stick" },
      { category_id: "gpu", name: "GPU", icon: "gpu" },
    ];
    const open = () => {
      const modal = TestBed.createComponent(FilterModal);
      modal.componentRef.setInput("searchParameters", searchParameters);
      modal.componentRef.setInput("filterCategories", categories);
      modal.detectChanges();
      return modal;
    };
    const selectedTab = (modal: ComponentFixture<FilterModal>) =>
      (modal.nativeElement as HTMLElement)
        .querySelector('[role="tab"][aria-selected="true"]')
        ?.getAttribute("data-category-id");

    const first = open();
    (first.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('[role="tab"][data-category-id="gpu"]')
      ?.click();

    expect(selectedTab(open())).toBe("gpu");
  });

  it("applies and closes when the Search Prompt is confirmed", () => {
    const emitSpy = spyOn(component.searchChanged, "emit");

    searchBar().modalResponse = { memory_min: 16 };
    searchBar().closeModal(true);

    expect(emitSpy).toHaveBeenCalledWith(
      jasmine.objectContaining({ memory_min: 16 }),
    );
    expect(close).toHaveBeenCalled();
  });

  it("uses the wide-lg modal size", () => {
    expect(
      (fixture.nativeElement as HTMLElement).querySelector(".modal--wide-lg"),
    ).not.toBeNull();
  });

  it("closes without emitting when Apply has no changes", () => {
    const searchChanged = spyOn(component.searchChanged, "emit");

    button("filter modal apply").click();

    expect(searchChanged).not.toHaveBeenCalled();
    expect(close).toHaveBeenCalledWith(true);
  });

  it("keeps Clear all as a draft until Apply", () => {
    const searchChanged = spyOn(component.searchChanged, "emit");
    const clearAll = spyOn(component.clearAll, "emit");

    expect(button("filter modal clear").disabled).toBeFalse();

    button("filter modal clear").click();
    fixture.detectChanges();

    expect(clearAll).toHaveBeenCalled();
    expect(searchChanged).not.toHaveBeenCalled();
    expect(button("filter modal clear").disabled).toBeTrue();

    button("filter modal apply").click();

    expect(searchChanged).toHaveBeenCalledWith({});
    expect(close).toHaveBeenCalled();
  });

  it("shows Clear filters only when the page opts in", () => {
    expect(button("filter modal clear filters")).toBeNull();

    fixture.componentRef.setInput("showClearFilters", true);
    fixture.detectChanges();

    expect(button("filter modal clear filters")).not.toBeNull();
  });

  it("keeps Clear filters as a draft until Apply and emits only clearFiltersOnly", () => {
    fixture.componentRef.setInput("showClearFilters", true);
    fixture.detectChanges();
    const searchChanged = spyOn(component.searchChanged, "emit");
    const clearAll = spyOn(component.clearAll, "emit");
    const clearFiltersOnly = spyOn(component.clearFiltersOnly, "emit");

    expect(button("filter modal clear filters").disabled).toBeFalse();

    button("filter modal clear filters").click();
    fixture.detectChanges();

    expect(clearFiltersOnly).toHaveBeenCalled();
    expect(clearAll).not.toHaveBeenCalled();
    expect(searchChanged).not.toHaveBeenCalled();
    expect(button("filter modal clear filters").disabled).toBeTrue();

    button("filter modal apply").click();

    expect(searchChanged).toHaveBeenCalledWith({});
  });

  it("disables Clear filters when only required page controls changed", () => {
    fixture.componentRef.setInput("showClearFilters", true);
    fixture.componentRef.setInput("query", {});
    fixture.componentRef.setInput("extraCategoryCounts", { memory: 2 });
    fixture.detectChanges();

    expect(button("filter modal clear filters").disabled).toBeTrue();
    expect(button("filter modal clear").disabled).toBeFalse();

    fixture.componentRef.setInput("clearableControlCount", 1);
    fixture.detectChanges();

    expect(button("filter modal clear filters").disabled).toBeFalse();
  });

  it("edits copies of the page's parameters", () => {
    searchBar().resetAll();

    expect(searchParameters[0].modelValue).toBeNull();
    expect(component.draftParameters()[0]).not.toBe(searchParameters[0]);
  });

  it("disables Apply with the reason when one is given", () => {
    fixture.componentRef.setInput(
      "applyDisabledReason",
      "Fill in the required fields first.",
    );
    fixture.detectChanges();

    expect(button("filter modal apply").disabled).toBeTrue();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      "Fill in the required fields first.",
    );
  });

  it("closes at once on backdrop click without unapplied changes", () => {
    backdropClick.next(new MouseEvent("click"));

    expect(close).toHaveBeenCalled();
    expect(confirmButton("discard")).toBeNull();
  });

  it("closes at once when the filters are changed back to the applied ones", () => {
    const parameter = component.draftParameters()[0];
    const appliedValue = parameter.modelValue;

    parameter.modelValue = 16;
    searchBar().valueChanged();
    parameter.modelValue = appliedValue;
    searchBar().valueChanged();
    backdropClick.next(new MouseEvent("click"));

    expect(close).toHaveBeenCalled();
    expect(confirmButton("discard")).toBeNull();
  });

  it("closes at once after Clear all when no filter was applied", () => {
    fixture.componentRef.setInput("searchParameters", [
      ...searchParameters,
      {
        name: "vendor_id",
        modelValue: null,
        schema: {
          category_id: "memory",
          title: "Vendor",
          type: "array",
          enum: ["aws", "gcp"],
        },
      },
    ]);
    fixture.componentRef.setInput("query", {});
    fixture.detectChanges();
    const vendor = component.draftParameters()[1];

    vendor.modelValue = ["aws"];
    searchBar().valueChanged();
    fixture.detectChanges();
    changeDraft();
    backdropClick.next(new MouseEvent("click"));

    expect(vendor.modelValue).toEqual([]);
    expect(close).toHaveBeenCalled();
    expect(confirmButton("discard")).toBeNull();
  });

  it("asks before closing with unapplied changes on backdrop click, Esc or close", () => {
    changeDraft();

    backdropClick.next(new MouseEvent("click"));
    keydownEvents.next(new KeyboardEvent("keydown", { key: "Escape" }));
    button("filter modal close").click();
    fixture.detectChanges();

    expect(close).not.toHaveBeenCalled();
    expect(confirmButton("discard")).not.toBeNull();
    expect(
      document.querySelectorAll(
        '.cdk-overlay-container sc-button[data-ph-capture-attribute-sc-event="filter modal unapplied discard"]',
      ).length,
    ).toBe(1);

    confirmButton("keep editing")!.click();

    expect(close).not.toHaveBeenCalled();
    expect(confirmButton("discard")).toBeNull();
  });

  it("discards the changes from the confirmation", () => {
    const searchChanged = spyOn(component.searchChanged, "emit");
    changeDraft();
    backdropClick.next(new MouseEvent("click"));
    fixture.detectChanges();

    confirmButton("discard")!.click();

    expect(searchChanged).not.toHaveBeenCalled();
    expect(close).toHaveBeenCalledWith();
  });

  it("applies the changes from the confirmation", () => {
    const searchChanged = spyOn(component.searchChanged, "emit");
    changeDraft();
    backdropClick.next(new MouseEvent("click"));
    fixture.detectChanges();

    confirmButton("apply")!.click();

    expect(searchChanged).toHaveBeenCalledWith({});
    expect(close).toHaveBeenCalledWith(true);
  });

  it("explains in the confirmation why Apply is disabled", () => {
    fixture.componentRef.setInput(
      "applyDisabledReason",
      "Fill in the required fields first.",
    );
    changeDraft();
    backdropClick.next(new MouseEvent("click"));
    fixture.detectChanges();

    expect(confirmButton("apply")!.disabled).toBeTrue();
    expect(
      document.querySelector(".cdk-overlay-container sc-modal")?.textContent,
    ).toContain("Fill in the required fields first to apply the changes.");

    confirmButton("keep editing")!.click();
  });

  it("asks before closing only while a custom control differs from its opening value", () => {
    const goal = (selectedValue: string) => [
      {
        name: "goal",
        category_id: "memory",
        type: "singleSelect" as const,
        title: "Goal",
        selectedValue,
      },
    ];
    const modal = TestBed.createComponent(FilterModal);
    modal.componentRef.setInput("searchParameters", searchParameters);
    modal.componentRef.setInput("customControls", goal("performance"));
    modal.detectChanges();

    modal.componentRef.setInput("customControls", goal("price"));
    modal.componentInstance.requestClose();

    expect(close).not.toHaveBeenCalled();
    expect(confirmButton("keep editing")).not.toBeNull();

    confirmButton("keep editing")!.click();
    modal.componentRef.setInput("customControls", goal("performance"));
    modal.componentInstance.requestClose();

    expect(close).toHaveBeenCalled();
    expect(confirmButton("discard")).toBeNull();
  });
});
