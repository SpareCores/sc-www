import { ComponentFixture, TestBed } from "@angular/core/testing";
import { sharedTestingProviders } from "../../../../../testing/testbed.providers";
import { SearchBarCustomControls } from "./search-bar-custom-controls";
import type {
  SearchBarCustomControl,
  SearchBarParameterTemplateContext,
} from "../../types/search-bar.types";
import type { TemplateRef } from "@angular/core";

describe("SearchBarCustomControls", () => {
  let component: SearchBarCustomControls;
  let fixture: ComponentFixture<SearchBarCustomControls>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBarCustomControls],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarCustomControls);
    component = fixture.componentInstance;
    fixture.componentRef.setInput("filterCategoryId", "advisor");
    fixture.componentRef.setInput(
      "parameterTemplate",
      {} as TemplateRef<SearchBarParameterTemplateContext>,
    );
    fixture.detectChanges();
  });

  it("snaps power-of-two buttons from arbitrary typed values", () => {
    const emitSpy = spyOn(component.customControlChanged, "emit");
    const control: SearchBarCustomControl = {
      name: "minimum_memory",
      category_id: "advisor",
      type: "powerOfTwoStepper",
      title: "Minimum memory",
      numericValue: 2,
      numericFormat: "binaryMemory",
      unit: "GiB",
      defaultNumericValue: 0.5,
      min: 0.5,
    };
    const input = document.createElement("input");

    component.handlePowerOfTwoStepperFocus(control);
    input.value = "3";
    component.onPowerOfTwoStepperInput(control, {
      target: input,
    } as unknown as Event);

    component.incrementPowerOfTwoValue(control);

    expect(emitSpy).toHaveBeenCalledWith({
      name: "minimum_memory",
      value: { numericValue: 4 },
    });

    emitSpy.calls.reset();
    input.value = "3";
    component.onPowerOfTwoStepperInput(control, {
      target: input,
    } as unknown as Event);

    component.decrementPowerOfTwoValue(control);

    expect(emitSpy).toHaveBeenCalledWith({
      name: "minimum_memory",
      value: { numericValue: 2 },
    });
  });

  it("drops only the framework from advisor workload option descriptions", () => {
    expect(
      component.formatBenchmarkConfigDescription({
        benchmark_id: "passmark:cpu_integer_maths",
        config: "{}",
        displayName: "PassMark: CPU Integer Maths Test",
        configTitle: "Single thread",
        framework: "passmark",
        groupLabel: "Passmark",
        benchmarkTemplate: {
          benchmark_id: "passmark:cpu_integer_maths",
          name: "PassMark: CPU Integer Maths Test",
          unit: "Millions of operations per second (Mops/s)",
          framework: "passmark",
          description: null,
          category: null,
        },
      }),
    ).toBe("Single thread | Millions of operations per second (Mops/s)");
  });

  it("does not open disabled single-select controls", () => {
    const control: SearchBarCustomControl = {
      name: "baseline_region",
      category_id: "advisor",
      type: "singleSelect",
      title: "Available region",
      disabled: true,
      selectedValue: null,
      selectOptions: [],
    };

    component.toggleSingleSelectDropdown(control);

    expect(component.isSingleSelectDropdownOpen(control)).toBeFalse();
  });

  it("formats binary memory steppers as TiB when blurred and GiB while editing", () => {
    const control: SearchBarCustomControl = {
      name: "minimum_memory",
      category_id: "advisor",
      type: "powerOfTwoStepper",
      title: "Minimum memory",
      numericValue: 1536,
      numericFormat: "binaryMemory",
      unit: "GiB",
      defaultNumericValue: 0.5,
      min: 0.5,
    };

    expect(component.getPowerOfTwoStepperInputValue(control)).toBe("1.5");
    expect(component.getPowerOfTwoStepperInputUnit(control)).toBe("TiB");

    component.handlePowerOfTwoStepperFocus(control);

    expect(component.getPowerOfTwoStepperInputValue(control)).toBe("1536");
    expect(component.getPowerOfTwoStepperInputUnit(control)).toBe("GiB");
  });

  it("commits typed power-of-two stepper values as canonical GiB numbers", () => {
    const control: SearchBarCustomControl = {
      name: "minimum_memory",
      category_id: "advisor",
      type: "powerOfTwoStepper",
      title: "Minimum memory",
      numericValue: 0.5,
      numericFormat: "binaryMemory",
      unit: "GiB",
      defaultNumericValue: 0.5,
      min: 0.5,
    };
    const emitSpy = spyOn(component.customControlChanged, "emit");
    const input = document.createElement("input");

    component.handlePowerOfTwoStepperFocus(control);
    input.value = "1.25";
    component.onPowerOfTwoStepperInput(control, {
      target: input,
    } as unknown as Event);
    component.commitPowerOfTwoStepperAfterFocusLoss(control, {
      target: input,
    } as unknown as Event);

    expect(emitSpy).toHaveBeenCalledOnceWith({
      name: "minimum_memory",
      value: { numericValue: 1.25 },
    });
  });

  it("does not show the workload empty hint for a selected config", () => {
    fixture.componentRef.setInput("controls", [
      {
        name: "benchmark_config",
        category_id: "advisor",
        type: "benchmarkConfigSelect",
        title: "Workload",
        inputValue: "Geekbench 6 / default",
        selectedBenchmarkConfig: {
          benchmark_id: "geekbench_6",
          config: "default",
          displayName: "Geekbench 6 / default",
          configTitle: "Default",
          framework: "Geekbench",
        },
        benchmarkGroups: [],
      },
    ]);
    fixture.detectChanges();

    const hintElements = fixture.nativeElement.querySelectorAll(
      ".custom-autocomplete__hint",
    ) as NodeListOf<HTMLElement>;
    const hints = Array.from(hintElements, (hint) => hint.textContent?.trim());

    expect(hints).not.toContain("No matching workloads found.");
  });

  it("shows the selected workload's config below the input while the dropdown is closed", () => {
    const control: SearchBarCustomControl = {
      name: "server_workload",
      category_id: "advisor",
      type: "benchmarkConfigSelect",
      title: "Workload",
      inputValue: "Compression bandwidth",
      selectedBenchmarkConfig: {
        benchmark_id: "compression_text:bandwidth",
        config: '{"algo":"gzip"}',
        displayName: "Compression bandwidth",
        configTitle: "Algo: gzip, Cores: single",
        framework: "compression_text",
        groupLabel: "Compression",
      },
      benchmarkGroups: [],
    };
    const host = fixture.nativeElement as HTMLElement;
    const configLine = () =>
      host.querySelector<HTMLElement>("#custom_control_config_server_workload");
    const input = () =>
      host.querySelector<HTMLInputElement>(
        "#custom_control_input_server_workload",
      );

    fixture.componentRef.setInput("controls", [
      { ...control, selectedBenchmarkConfig: null, inputValue: "" },
    ]);
    fixture.detectChanges();

    expect(configLine()).toBeNull();
    expect(input()?.getAttribute("aria-describedby")).toBeNull();

    fixture.componentRef.setInput("controls", [control]);
    fixture.detectChanges();

    expect(
      configLine()?.querySelector(".custom-autocomplete__meta")?.textContent,
    ).toContain("Algo: gzip, Cores: single");
    expect(input()?.getAttribute("aria-describedby")).toBe(
      "custom_control_config_server_workload",
    );

    component.openBenchmarkConfigDropdown(control);
    fixture.detectChanges();

    expect(configLine()).toBeNull();
    expect(input()?.getAttribute("aria-describedby")).toBeNull();
  });

  it("disables benchmark config inputs", () => {
    fixture.componentRef.setInput("controls", [
      {
        name: "benchmark_config",
        category_id: "advisor",
        type: "benchmarkConfigSelect",
        title: "Workload",
        placeholder: "Search workload",
        disabled: true,
        loading: true,
        benchmarkGroups: [],
      },
    ]);
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector(
      'input[placeholder="Search workload"]',
    ) as HTMLInputElement;

    expect(input.disabled).toBeTrue();
    expect(input.classList).toContain("custom-autocomplete__input--loading");
    expect(input.getAttribute("aria-busy")).toBe("true");
  });

  it("renders checkbox tooltips and nested single-select controls", () => {
    fixture.componentRef.setInput("controls", [
      {
        name: "baseline_region_enabled",
        category_id: "advisor",
        type: "checkbox",
        title: "Region",
        checked: true,
        description: "Tooltip only",
        descriptionDisplay: "tooltip",
      },
      {
        name: "baseline_region",
        category_id: "advisor",
        type: "singleSelect",
        title: "Available region",
        nested: true,
        hideTitle: true,
        selectedValue: "aws~us-east-1",
        selectOptions: [{ value: "aws~us-east-1", label: "US East 1" }],
      },
    ]);
    fixture.detectChanges();

    const checkboxInput = fixture.nativeElement.querySelector(
      "#custom_control_checkbox_baseline_region_enabled",
    ) as HTMLInputElement;
    const titleGroup = checkboxInput
      .closest("label, div")
      ?.querySelector(".text-white.text-sm.leading-tight") as HTMLElement;
    const nestedControl = fixture.nativeElement.querySelector(
      ".custom-control--nested",
    ) as HTMLElement;

    expect(titleGroup).not.toBeNull();
    expect(titleGroup.querySelector(".tooltip-trigger")).not.toBeNull();
    expect(titleGroup.textContent).not.toContain("Tooltip only");
    expect(nestedControl.textContent).not.toContain("Available region");
    expect(nestedControl.textContent).toContain("US East 1");
  });

  it("lays compact checkboxes inline and keeps their section header full width", () => {
    fixture.componentRef.setInput("compactFromXl", true);
    fixture.componentRef.setInput("controls", [
      {
        name: "limit_cpu_allocation",
        category_id: "advisor",
        type: "checkbox",
        sectionHeader: "Limit search for matching:",
        title: "CPU allocation",
        checked: false,
      },
      {
        name: "limit_architecture",
        category_id: "advisor",
        type: "checkbox",
        title: "CPU architecture",
        checked: false,
      },
    ]);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelectorAll(".custom-control--inline").length).toBe(2);
    expect(
      host.querySelector(".custom-control--inline")?.textContent,
    ).not.toContain("Limit search for matching:");
  });

  it("renders range slider summary text inline with its value", () => {
    fixture.componentRef.setInput("controls", [
      {
        name: "average_cpu_utilization",
        category_id: "advisor",
        type: "rangeSlider",
        title: "Average utilization",
        numericValue: 30,
        min: 0,
        max: 100,
        step: 10,
        unit: "%",
        valueSummary: "of 100; target score: 30",
      },
    ]);
    fixture.detectChanges();

    const sliderValue = fixture.nativeElement.querySelector(
      ".custom-slider__value",
    ) as HTMLElement;

    expect(sliderValue.textContent?.trim()).toBe(
      "30% of 100; target score: 30",
    );
  });

  it("hides the range slider thumb while its value is unset", () => {
    const control: SearchBarCustomControl = {
      name: "average_cpu_utilization",
      category_id: "advisor",
      type: "rangeSlider",
      title: "Average utilization",
      numericValue: null,
      min: 0,
      max: 100,
      step: 10,
      unit: "%",
    };
    fixture.componentRef.setInput("controls", [control]);
    fixture.detectChanges();

    const unsetSlider = fixture.nativeElement.querySelector(
      ".custom-slider__input",
    ) as HTMLInputElement;

    expect(unsetSlider.classList).toContain("custom-slider__input--unset");

    fixture.componentRef.setInput("controls", [
      { ...control, numericValue: 40 },
    ]);
    fixture.detectChanges();

    const setSlider = fixture.nativeElement.querySelector(
      ".custom-slider__input",
    ) as HTMLInputElement;

    expect(setSlider.classList).not.toContain("custom-slider__input--unset");
  });

  it("shows the selected server's details instead of the options", () => {
    const servers = [
      {
        vendor_id: "upcloud",
        api_reference: "1xCPU-1GB",
        vcpus: 1,
        memory_amount: 1024,
      },
      { vendor_id: "upcloud", api_reference: "1xCPU-1GB-25GB" },
    ];
    const control: SearchBarCustomControl = {
      name: "baseline_server",
      category_id: "advisor",
      type: "serverAutocomplete",
      title: "Baseline server",
      minCharacters: 2,
      inputValue: "upcloud 1xCPU-1GB",
      selectedServer: null,
      options: servers,
    };
    fixture.componentRef.setInput("controls", [control]);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelectorAll(".custom-autocomplete__option")
        .length,
    ).toBe(2);

    fixture.componentRef.setInput("controls", [
      { ...control, selectedServer: servers[0] },
    ]);
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector(
      "#custom_control_input_baseline_server",
    ) as HTMLInputElement;
    const details = fixture.nativeElement.querySelector(
      ".custom-autocomplete__selected",
    ) as HTMLElement;

    expect(
      fixture.nativeElement.querySelector(".custom-autocomplete__option"),
    ).toBeNull();
    expect(
      fixture.nativeElement.querySelector(".custom-autocomplete__hint"),
    ).toBeNull();
    expect(details.textContent?.trim()).toBe("1 vCPU | 1.0 GiB RAM");
    expect(input.getAttribute("aria-describedby")).toBe(details.id);
  });
});
