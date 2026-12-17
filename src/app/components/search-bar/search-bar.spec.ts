import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { SearchBar } from "./search-bar";
import { SearchBarParameterField } from "./components";
import { UiTooltip } from "../../services/ui-tooltip";
import { sharedTestingProviders } from "../../../testing/testbed.providers";
import type { SearchBarParameter } from "./types/search-bar.types";

describe("SearchBar", () => {
  let component: SearchBar;
  let fixture: ComponentFixture<SearchBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBar],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBar);
    component = fixture.componentInstance;
    fixture.componentRef.setInput("searchParameters", []);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("keeps the applied countries while country metadata is unavailable", () => {
    fixture.componentRef.setInput("query", { countries: "DE,FR" });
    fixture.detectChanges();

    expect(component.countryMetadata()).toEqual([]);
    expect(component.buildQuery()).toEqual({ countries: "DE,FR" });
  });

  it("uses the shared tooltip service for parameter descriptions", () => {
    const tooltipService = TestBed.inject(UiTooltip);
    const showSpy = spyOn(tooltipService, "show");
    const hideSpy = spyOn(tooltipService, "hide");
    const target = document.createElement("button");

    component.showTooltip(
      { currentTarget: target, target } as unknown as MouseEvent,
      "Tooltip content",
    );

    expect(component.tooltipContent).toBe("Tooltip content");
    expect(showSpy).toHaveBeenCalledOnceWith(
      component.tooltip().nativeElement,
      jasmine.any(Object),
      {
        left: "anchor-right",
        top: "anchor-below",
      },
      "default",
    );

    component.hideTooltip();

    expect(hideSpy).toHaveBeenCalledOnceWith(component.tooltip().nativeElement);
  });

  it("renders placed parameters after the targeted custom control", () => {
    fixture.componentRef.setInput("filterCategories", [
      {
        category_id: "advisor",
        name: "Advisor",
        icon: "bot",
        collapsed: false,
      },
    ]);
    fixture.componentRef.setInput("customControls", [
      {
        name: "peak_gpu_memory",
        category_id: "advisor",
        type: "powerOfTwoStepper",
        title: "Peak GPU memory usage",
        numericValue: 0,
        unit: "GiB",
        defaultNumericValue: 0.5,
        min: 0.5,
      },
    ]);
    fixture.componentRef.setInput("searchParameters", [
      {
        name: "gpus_min",
        modelValue: null,
        schema: {
          category_id: "gpu",
          title: "Min GPUs",
          type: "integer",
          range_min: 0,
          range_max: 8,
        },
      },
    ] as SearchBarParameter[]);
    fixture.componentRef.setInput("parameterPlacements", [
      {
        parameterName: "gpus_min",
        categoryId: "advisor",
        afterControlName: "peak_gpu_memory",
      },
    ]);
    fixture.detectChanges();

    const advisorCategory = fixture.nativeElement.querySelector(
      '[data-category-id="advisor"]',
    ) as HTMLElement;
    const html = advisorCategory.innerHTML;
    const controlIndex = html.indexOf("custom_control_numeric_peak_gpu_memory");
    const paramIndex = html.indexOf("filter_range_gpus_min");

    expect(controlIndex).toBeGreaterThan(-1);
    expect(paramIndex).toBeGreaterThan(controlIndex);
  });

  it("keeps parameters in their original category without placement overrides", () => {
    fixture.componentRef.setInput("filterCategories", [
      {
        category_id: "advisor",
        name: "Advisor",
        icon: "bot",
        collapsed: false,
      },
      {
        category_id: "storage",
        name: "Storage",
        icon: "database",
        collapsed: false,
      },
    ]);
    fixture.componentRef.setInput("customControls", [
      {
        name: "peak_gpu_memory",
        category_id: "advisor",
        type: "powerOfTwoStepper",
        title: "Peak GPU memory usage",
        numericValue: 0,
        unit: "GiB",
      },
    ]);
    fixture.componentRef.setInput("searchParameters", [
      {
        name: "storage_size",
        modelValue: null,
        schema: {
          category_id: "storage",
          title: "Storage size",
          type: "integer",
        },
      },
    ] as SearchBarParameter[]);
    fixture.detectChanges();

    const advisorCategory = fixture.nativeElement.querySelector(
      '[data-category-id="advisor"]',
    ) as HTMLElement;
    const storageCategory = fixture.nativeElement.querySelector(
      '[data-category-id="storage"]',
    ) as HTMLElement;

    expect(advisorCategory.textContent).not.toContain("Storage size");
    expect(storageCategory.textContent).toContain("Storage size");
  });

  it("resets parameters outside the displayed categories", () => {
    fixture.componentRef.setInput("deferChanges", true);
    fixture.componentRef.setInput("filterCategories", [
      { category_id: "advisor", name: "Advisor", icon: "bot" },
    ]);
    fixture.componentRef.setInput("searchParameters", [
      {
        name: "vcpus_min",
        modelValue: null,
        schema: { category_id: "processor", title: "vCPUs", type: "integer" },
      },
    ] as SearchBarParameter[]);
    fixture.componentRef.setInput("query", { vcpus_min: 4 });
    fixture.detectChanges();

    expect(component.buildQuery()).toEqual({ vcpus_min: 4 });

    component.resetAll();

    expect(component.buildQuery()).toEqual({});
  });

  it("expands the overridden category when a placed parameter has an active value", () => {
    const filterCategories = [
      {
        category_id: "advisor",
        name: "Advisor",
        icon: "bot",
        collapsed: true,
      },
      {
        category_id: "storage",
        name: "Storage",
        icon: "database",
        collapsed: true,
      },
    ];
    fixture.componentRef.setInput("filterCategories", filterCategories);
    fixture.componentRef.setInput("searchParameters", [
      {
        name: "storage_size",
        modelValue: null,
        schema: {
          category_id: "storage",
          title: "Storage size",
          type: "integer",
          default: null,
        },
      },
    ] as SearchBarParameter[]);
    fixture.componentRef.setInput("parameterPlacements", [
      {
        parameterName: "storage_size",
        categoryId: "advisor",
      },
    ]);
    fixture.componentRef.setInput("extraParameters", {
      storage_size: 100,
    });
    fixture.detectChanges();

    expect(filterCategories[0].collapsed).toBeFalse();
    expect(filterCategories[1].collapsed).toBeTrue();
  });

  it("renders a hidden-header category as expanded without its collapsible header", () => {
    const filterCategories = [
      {
        category_id: "advisor",
        name: "Advisor",
        icon: "bot",
        collapsed: true,
        hideHeader: true,
      },
    ];
    fixture.componentRef.setInput("filterCategories", filterCategories);
    fixture.componentRef.setInput("customControls", [
      {
        name: "baseline_region",
        category_id: "advisor",
        type: "singleSelect",
        title: "Available region",
        selectedValue: null,
        selectOptions: [],
      },
    ]);
    fixture.detectChanges();

    const advisorCategory = fixture.nativeElement.querySelector(
      '[data-category-id="advisor"]',
    ) as HTMLElement;

    expect(component.isCategoryExpanded(filterCategories[0])).toBeTrue();
    expect(advisorCategory.querySelector('[role="button"]')).toBeNull();
  });

  it("uses the last duplicate placement override for category resolution", () => {
    fixture.componentRef.setInput("searchParameters", [
      {
        name: "storage_size",
        modelValue: null,
        schema: {
          category_id: "storage",
          title: "Storage size",
          type: "integer",
        },
      },
    ] as SearchBarParameter[]);
    fixture.componentRef.setInput("parameterPlacements", [
      {
        parameterName: "storage_size",
        categoryId: "advisor",
      },
      {
        parameterName: "storage_size",
        categoryId: "storage",
      },
    ]);
    fixture.detectChanges();

    expect(component.getParametersByCategory("advisor")).toEqual([]);
    expect(component.getParametersByCategory("storage")).toEqual(
      component.searchParameters(),
    );
  });

  it("does not emit searchChanged while typing top search, only on blur", () => {
    const parameters: SearchBarParameter[] = [
      {
        name: "search",
        modelValue: "",
        schema: { title: "Search", type: "string" },
      },
    ];
    fixture.componentRef.setInput("searchParameters", parameters);
    fixture.componentRef.setInput("useTopSearchInput", true);
    fixture.detectChanges();

    const emitSpy = spyOn(component.searchChanged, "emit");
    const parameter = parameters[0];

    component.setParameterDraftValue(parameter, "aws");
    expect(emitSpy).not.toHaveBeenCalled();

    component.commitParameterInput(parameter, {
      target: { value: "aws" },
    } as unknown as Event);

    expect(parameter.modelValue).toBe("aws");
    expect(emitSpy).toHaveBeenCalled();
  });

  it("commits top search on Enter without double-emitting on following blur", () => {
    const parameters: SearchBarParameter[] = [
      {
        name: "search",
        modelValue: "",
        schema: { title: "Search", type: "string" },
      },
    ];
    fixture.componentRef.setInput("searchParameters", parameters);
    fixture.componentRef.setInput("useTopSearchInput", true);
    fixture.detectChanges();

    const emitSpy = spyOn(component.searchChanged, "emit");
    const parameter = parameters[0];
    const input = document.createElement("input");
    input.value = "gcp";

    component.setParameterDraftValue(parameter, "gcp");
    component.commitParameterInput(parameter, {
      target: input,
    } as unknown as Event);
    component.commitParameterInput(parameter, {
      target: input,
    } as unknown as Event);

    expect(emitSpy).toHaveBeenCalledTimes(1);
  });

  it("clears top search immediately", () => {
    const parameters: SearchBarParameter[] = [
      {
        name: "search",
        modelValue: "aws",
        schema: { title: "Search", type: "string" },
      },
    ];
    fixture.componentRef.setInput("searchParameters", parameters);
    fixture.componentRef.setInput("useTopSearchInput", true);
    fixture.detectChanges();

    const emitSpy = spyOn(component.searchChanged, "emit");
    component.clearTopSearch(parameters[0]);

    expect(parameters[0].modelValue).toBe("");
    expect(emitSpy).toHaveBeenCalled();
  });

  it("does not emit when committing an unchanged top search value", () => {
    const parameters: SearchBarParameter[] = [
      {
        name: "search",
        modelValue: "aws",
        schema: { title: "Search", type: "string" },
      },
    ];
    fixture.componentRef.setInput("searchParameters", parameters);
    fixture.componentRef.setInput("query", { search: "aws" });
    fixture.detectChanges();

    const filterServersSpy = spyOn(
      component,
      "filterServers",
    ).and.callThrough();
    component.commitParameterInput(parameters[0], {
      target: { value: "aws" },
    } as unknown as Event);

    expect(filterServersSpy).not.toHaveBeenCalled();
    expect(parameters[0].modelValue).toBe("aws");
  });

  it("commits number parameter fields on blur via child component", () => {
    const parameters: SearchBarParameter[] = [
      {
        name: "vcpus_min",
        modelValue: null,
        schema: {
          category_id: "cpu",
          title: "Min vCPUs",
          type: "integer",
          description: "Minimum virtual CPUs",
        },
      },
    ];
    fixture.componentRef.setInput("filterCategories", [
      {
        category_id: "cpu",
        name: "CPU",
        icon: "cpu",
        collapsed: false,
      },
    ]);
    fixture.componentRef.setInput("searchParameters", parameters);
    fixture.detectChanges();

    const emitSpy = spyOn(component.searchChanged, "emit");
    const field = fixture.debugElement.query(
      By.directive(SearchBarParameterField),
    ).componentInstance as SearchBarParameterField;

    field.setParameterDraftValue("4");
    expect(emitSpy).not.toHaveBeenCalled();

    field.commitParameterInput({
      target: { value: "4" },
    } as unknown as Event);

    expect(parameters[0].modelValue).toBe(4);
    expect(emitSpy).toHaveBeenCalled();
  });

  it("shows extra-parameter vendors as checked while disabled", () => {
    const filterCategories = [
      {
        category_id: "vendor",
        name: "Vendor",
        icon: "bot",
        collapsed: true,
      },
    ];
    const searchParameters: SearchBarParameter[] = [
      {
        name: "vendor",
        modelValue: [],
        schema: {
          category_id: "vendor",
          title: "Vendor",
          type: "array",
          enum: ["aws", "gcp"],
        },
      },
    ];
    fixture.componentRef.setInput("filterCategories", filterCategories);
    fixture.componentRef.setInput("searchParameters", searchParameters);
    fixture.componentRef.setInput("extraParameters", {
      vendor: ["aws"],
    });
    fixture.detectChanges();

    expect(filterCategories[0].collapsed).toBeFalse();
    expect(searchParameters[0].modelValue).toEqual(["aws"]);
    expect(component.isParameterDisabled("vendor")).toBeTrue();
  });

  it("preserves false when initializing a boolean filter from query", () => {
    const filterCategories = [
      {
        category_id: "features",
        name: "Features",
        icon: "shield-cog",
        collapsed: true,
      },
    ];
    const searchParameters: SearchBarParameter[] = [
      {
        name: "disk_encryption",
        modelValue: null,
        schema: {
          category_id: "features",
          title: "Disk encryption",
          type: "boolean",
          filter_mode: "tri_state_boolean",
        },
      },
    ];
    fixture.componentRef.setInput("filterCategories", filterCategories);
    fixture.componentRef.setInput("searchParameters", searchParameters);
    fixture.componentRef.setInput("query", {
      disk_encryption: false,
    });
    fixture.detectChanges();

    expect(searchParameters[0].modelValue).toBe(false);
    expect(filterCategories[0].collapsed).toBeFalse();
  });

  it("cancels a pending sidebar change when the extra parameters change", fakeAsync(() => {
    const searchParameters: SearchBarParameter[] = [
      {
        name: "memory_min",
        modelValue: null,
        schema: { category_id: "memory", title: "Memory", type: "number" },
      },
    ];
    const emitSpy = spyOn(component.searchChanged, "emit");
    fixture.componentRef.setInput("searchParameters", searchParameters);
    fixture.detectChanges();

    searchParameters[0].modelValue = 16;
    component.valueChanged();
    fixture.componentRef.setInput("extraParameters", { vendor: ["aws"] });
    fixture.detectChanges();
    tick(500);

    expect(emitSpy).not.toHaveBeenCalled();
    expect(searchParameters[0].modelValue).toBeNull();
  }));

  describe("modal layout", () => {
    const tabCategories = [
      { category_id: "basic", name: "Basics", icon: "server", collapsed: true },
      {
        category_id: "memory",
        name: "Memory",
        icon: "memory-stick",
        collapsed: true,
      },
    ];

    function createTabParameters(): SearchBarParameter[] {
      return [
        {
          name: "partial_name_or_id",
          modelValue: null,
          schema: {
            category_id: "basic",
            title: "Partial name",
            type: "string",
          },
        },
        {
          name: "memory_min",
          modelValue: null,
          schema: { category_id: "memory", title: "Memory", type: "number" },
        },
      ];
    }

    function element(): HTMLElement {
      return fixture.nativeElement as HTMLElement;
    }

    function tabs(): HTMLButtonElement[] {
      return Array.from(element().querySelectorAll('[role="tab"]'));
    }

    beforeEach(() => {
      fixture.componentRef.setInput("layout", "modal");
      fixture.componentRef.setInput("filterCategories", tabCategories);
      fixture.componentRef.setInput("searchParameters", createTabParameters());
      fixture.componentRef.setInput("query", { memory_min: "8" });
      fixture.detectChanges();
    });

    it("switches the panel to the selected category", () => {
      expect(tabs().length).toBe(2);
      expect(tabs()[0].getAttribute("aria-selected")).toBe("true");
      expect(
        element().querySelector("#filter_text_partial_name_or_id"),
      ).not.toBeNull();

      tabs()[1].click();
      fixture.detectChanges();

      expect(tabs()[1].getAttribute("aria-selected")).toBe("true");
      expect(
        element().querySelector("#filter_number_memory_min"),
      ).not.toBeNull();
      expect(
        element().querySelector("#filter_text_partial_name_or_id"),
      ).toBeNull();
    });

    it("narrows the panel inputs from xl", () => {
      expect(
        element().querySelector(
          ".search_bar_tabs__panel .search_bar_field #filter_text_partial_name_or_id",
        ),
      ).not.toBeNull();
    });

    it("renders the accordion sections with their own id prefix", () => {
      expect(element().querySelectorAll(".search_bar_section").length).toBe(2);
      expect(
        element().querySelector("#accordion_filter_number_memory_min"),
      ).not.toBeNull();
    });

    it("shows the active filter count per tab", () => {
      expect(tabs()[0].querySelector(".search_bar_count")).toBeNull();
      expect(tabs()[1].querySelector(".search_bar_count")?.textContent).toBe(
        "1",
      );
    });

    it("emits promptConfirmed after applying a confirmed prompt", () => {
      const confirmedSpy = spyOn(component.promptConfirmed, "emit");

      component.closeModal(true);

      expect(confirmedSpy).not.toHaveBeenCalled();

      component.modalResponse = { memory_min: 16 };
      component.closeModal(true);

      expect(confirmedSpy).toHaveBeenCalled();
      expect(
        component
          .searchParameters()
          .find((parameter) => parameter.name === "memory_min")?.modelValue,
      ).toBe(16);
    });

    it("resets the active category and emits the cleared query", () => {
      const emitSpy = spyOn(component.searchChanged, "emit");

      tabs()[1].click();
      fixture.detectChanges();
      component.resetCategory(tabCategories[1]);

      expect(emitSpy).toHaveBeenCalledWith({});
    });

    describe("with deferred changes", () => {
      beforeEach(() => {
        fixture.componentRef.setInput("deferChanges", true);
        fixture.detectChanges();
      });

      it("keeps a category reset as a draft", () => {
        const emitSpy = spyOn(component.searchChanged, "emit");

        expect(component.hasDraftChanges()).toBeFalse();

        component.resetCategory(tabCategories[1]);

        expect(emitSpy).not.toHaveBeenCalled();
        expect(component.hasDraftChanges()).toBeTrue();
        expect(component.buildQuery()).toEqual({});
      });

      it("counts and resets every draft filter without emitting", () => {
        const emitSpy = spyOn(component.searchChanged, "emit");

        expect(component.activeFilterCount()).toBe(1);

        component.resetAll();

        expect(component.activeFilterCount()).toBe(0);
        expect(emitSpy).not.toHaveBeenCalled();
      });

      it("commits typed number drafts when building the query", () => {
        const memoryParameter = component
          .searchParameters()
          .find(
            (parameter) => parameter.name === "memory_min",
          ) as SearchBarParameter;

        component.setParameterDraftValue(memoryParameter, "16");

        expect(component.hasDraftChanges()).toBeTrue();
        expect(component.buildQuery()).toEqual({ memory_min: 16 });
      });
    });
  });
});
