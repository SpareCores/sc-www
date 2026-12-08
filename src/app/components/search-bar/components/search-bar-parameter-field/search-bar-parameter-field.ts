import { CommonModule } from "@angular/common";
import {
  Component,
  DoCheck,
  OnDestroy,
  inject,
  input,
  output,
  signal,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import {
  LucideDynamicIcon,
  LucideInfo,
  LucideTriangleAlert,
} from "@lucide/angular";
import { NumbersOnly } from "../../../../directives/numbers-only";
import { BenchmarkIconPipe } from "../../../../pipes/benchmark-icon-pipe";
import { Toast } from "../../../../services/toast";
import { CPU_CACHE_INPUT_ERROR_TOAST_ID } from "../../../../services/toast-ids";
import type { TooltipVariant } from "../../../../services/ui-tooltip";
import type {
  BenchmarkFilterOption,
  ComplianceFrameworkMetadata,
  SearchBarCurrency,
  SearchBarParameter,
  SearchBarParameterType,
  SearchBarTooltipEvent,
  StorageMetadata,
  VendorMetadata,
} from "../../types/search-bar.types";
import {
  benchmarkFilterOptionKey,
  benchmarkFilterOptionLabel,
  draftValueFromUnknown,
  getCpuCacheRangeIndex,
  getCpuCacheRangeLabelPosition,
  getCpuCacheRangeLabelValues,
  getCpuCacheRangeMax,
  getCpuCacheRangeMaxIndex,
  getCpuCacheRangeMin,
  getCpuCacheRangeStops,
  getInputElementFromEvent,
  getParameterType,
  isDraftValueDirty,
  normalizeBenchmarkTriStateValue,
  normalizeCommittedCpuCacheRangeValue,
  normalizeOptionId,
  parseNumericDraftValue,
  parseTextDraftValue,
} from "../../utils/search-bar.utils";
import { SearchBarMultiSelect } from "../search-bar-multi-select/search-bar-multi-select";
import { formatKebabTitle } from "../../../../pipes/pipe-utils";
import { TooltipTrigger } from "../../../../directives/tooltip-trigger";
import { Button } from "../../../button/button";

const COLLAPSED_ENUM_OPTION_COUNT = 4;

function responsiveDisplayClass(
  visibleBelowXl: boolean,
  visibleFromXl: boolean,
): string {
  if (visibleBelowXl) {
    return visibleFromXl ? "flex" : "flex xl:hidden";
  }

  return visibleFromXl ? "hidden xl:flex" : "hidden";
}

type CpuCacheRangeFocusLossSkip = {
  target: HTMLInputElement | null;
  timeoutId: ReturnType<typeof setTimeout>;
};

@Component({
  selector: "sc-search-bar-parameter-field",
  imports: [
    TooltipTrigger,
    CommonModule,
    FormsModule,
    LucideDynamicIcon,
    LucideInfo,
    LucideTriangleAlert,
    BenchmarkIconPipe,
    NumbersOnly,
    SearchBarMultiSelect,
    Button,
  ],
  templateUrl: "./search-bar-parameter-field.html",
})
export class SearchBarParameterField implements DoCheck, OnDestroy {
  private toastService = inject(Toast);
  private parameterDraftValue: string | undefined;
  private cpuCacheRangeDraftValue: string | undefined;
  private lastModelValue: unknown = Symbol("initial-model-value");
  private cpuCacheRangeFocusLossSkip: CpuCacheRangeFocusLossSkip | undefined;

  parameter = input.required<SearchBarParameter>();
  filterCategoryId = input.required<string>();
  showParameterTitles = input(true);
  selectedCurrency = input<SearchBarCurrency>(null);
  disabled = input(false);
  complianceFrameworks = input<ComplianceFrameworkMetadata[]>([]);
  vendors = input<VendorMetadata[]>([]);
  storageIds = input<StorageMetadata[]>([]);
  warning = input<string | undefined>(undefined);
  idPrefix = input("");
  compactFromXl = input(false);

  readonly enumOptionsExpanded = signal(false);

  valueChanged = output<void>();
  filterServers = output<void>();
  showTooltip = output<SearchBarTooltipEvent>();
  hideTooltip = output<void>();

  ngDoCheck() {
    const parameter = this.parameter();

    if (Object.is(this.lastModelValue, parameter.modelValue)) {
      return;
    }

    this.lastModelValue = parameter.modelValue;

    if (this.getParameterType(parameter) === "cpuCacheRange") {
      this.syncCpuCacheRangeDraftValue(parameter);
      return;
    }

    if (this.isDraftCommitParameter(parameter)) {
      this.syncParameterDraftValue(parameter);
    }
  }

  ngOnDestroy() {
    this.clearCpuCacheRangeFocusLossSkip();
  }

  getParameterType(parameter: SearchBarParameter): SearchBarParameterType {
    return getParameterType(parameter);
  }

  getStep(parameter: SearchBarParameter): number {
    return parameter.schema.step || 1;
  }

  getParameterDraftValue(
    parameter: SearchBarParameter,
  ): string | number | null {
    if (this.parameterDraftValue !== undefined) {
      return this.parameterDraftValue;
    }

    return typeof parameter.modelValue === "string" ||
      typeof parameter.modelValue === "number"
      ? parameter.modelValue
      : null;
  }

  getInputStyle(parameter: SearchBarParameter) {
    const value = this.getParameterDraftValue(parameter);

    if (value === null || value === undefined || value === "") {
      return { "max-width": "3ch" };
    }

    return { "max-width": `${value.toString().length + 2}ch` };
  }

  setParameterDraftValue(rawValue: unknown) {
    this.parameterDraftValue = draftValueFromUnknown(rawValue);
  }

  isParameterDraftDirty(parameter: SearchBarParameter): boolean {
    return isDraftValueDirty(this.parameterDraftValue, parameter.modelValue);
  }

  isCpuCacheRangeDraftDirty(parameter: SearchBarParameter): boolean {
    return isDraftValueDirty(
      this.cpuCacheRangeDraftValue,
      parameter.modelValue,
    );
  }

  onRangeSliderChanged() {
    const parameter = this.parameter();
    if (Object.is(this.lastModelValue, parameter.modelValue)) {
      return;
    }
    this.lastModelValue = parameter.modelValue;
    this.syncParameterDraftValue(parameter);
    this.valueChanged.emit();
  }

  onCheckboxChanged() {
    const parameter = this.parameter();
    if (Object.is(this.lastModelValue, parameter.modelValue)) {
      return;
    }
    this.lastModelValue = parameter.modelValue;
    this.filterServers.emit();
  }

  getCpuCacheRangeStops(parameter: SearchBarParameter): number[] {
    return getCpuCacheRangeStops(parameter);
  }

  getCpuCacheRangeMaxIndex(parameter: SearchBarParameter): number {
    return getCpuCacheRangeMaxIndex(parameter);
  }

  getCpuCacheRangeIndex(parameter: SearchBarParameter): number {
    return getCpuCacheRangeIndex(parameter);
  }

  setCpuCacheRangeIndexFromEvent(event: Event) {
    const input = getInputElementFromEvent(event);

    if (!input) {
      return;
    }

    this.setCpuCacheRangeIndex(input.value);
  }

  getCpuCacheRangeInputValue(): string | number | null {
    if (this.cpuCacheRangeDraftValue !== undefined) {
      return this.cpuCacheRangeDraftValue;
    }

    const modelValue = this.parameter().modelValue;
    return typeof modelValue === "number" ? modelValue : null;
  }

  getCpuCacheRangeInputStyle() {
    const value = this.getCpuCacheRangeInputValue();

    if (value === null || value === "") {
      return { "max-width": "3ch" };
    }

    return { "max-width": `${value.toString().length + 2}ch` };
  }

  getCpuCacheRangeLabelValues(parameter: SearchBarParameter): number[] {
    return getCpuCacheRangeLabelValues(parameter);
  }

  getCpuCacheRangeLabelPosition(
    parameter: SearchBarParameter,
    value: number,
  ): number {
    return getCpuCacheRangeLabelPosition(parameter, value);
  }

  setCpuCacheRangeDraftValue(rawValue: unknown) {
    this.cpuCacheRangeDraftValue = draftValueFromUnknown(rawValue);
  }

  commitCpuCacheRangeFromEnter(event: Event) {
    this.clearCpuCacheRangeFocusLossSkip();
    const timeoutId = setTimeout(() => {
      this.cpuCacheRangeFocusLossSkip = undefined;
    }, 250);
    this.cpuCacheRangeFocusLossSkip = {
      target: getInputElementFromEvent(event),
      timeoutId,
    };
    this.commitCpuCacheRangeInput(event);
  }

  commitCpuCacheRangeAfterFocusLoss(event: Event) {
    if (
      this.cpuCacheRangeFocusLossSkip?.target ===
      getInputElementFromEvent(event)
    ) {
      this.clearCpuCacheRangeFocusLossSkip();
      return;
    }

    this.commitCpuCacheRangeInput(event);
  }

  benchmarkFilterOptionKey(
    valueOrObj: BenchmarkFilterOption,
  ): string | number | undefined {
    return benchmarkFilterOptionKey(valueOrObj);
  }

  benchmarkFilterOptionLabel(valueOrObj: BenchmarkFilterOption): string {
    return benchmarkFilterOptionLabel(valueOrObj);
  }

  benchmarkFilterSelection(
    valueOrObj: BenchmarkFilterOption,
  ): "all" | "yes" | "no" {
    const key = this.benchmarkFilterOptionKey(valueOrObj);

    if (!key) {
      return "all";
    }

    const modelValue = normalizeBenchmarkTriStateValue(
      this.parameter().modelValue,
    );
    const selection = modelValue[key];

    return selection === "yes" || selection === "no" ? selection : "all";
  }

  setBenchmarkFilterSelection(
    valueOrObj: BenchmarkFilterOption,
    selection: "all" | "yes" | "no",
  ) {
    const key = this.benchmarkFilterOptionKey(valueOrObj);

    if (!key) {
      return;
    }

    const parameter = this.parameter();
    const next = {
      ...normalizeBenchmarkTriStateValue(parameter.modelValue),
    };

    if (selection === "all") {
      delete next[key];
    } else {
      next[key] = selection;
    }

    parameter.modelValue = next;
    this.lastModelValue = parameter.modelValue;
    this.filterServers.emit();
  }

  hasCollapsibleEnumOptions(parameter: SearchBarParameter): boolean {
    return (parameter.schema.enum?.length ?? 0) > COLLAPSED_ENUM_OPTION_COUNT;
  }

  getHiddenEnumOptionCount(parameter: SearchBarParameter): number {
    return (parameter.schema.enum ?? []).filter(
      (option, index) =>
        index >= COLLAPSED_ENUM_OPTION_COUNT && !this.isEnumSelected(option),
    ).length;
  }

  getEnumOptionClass(
    parameter: SearchBarParameter,
    option: BenchmarkFilterOption,
    index: number,
  ): string {
    const hiddenBeyond = (limit: number) =>
      !this.enumOptionsExpanded() &&
      index >= limit &&
      !this.isEnumSelected(option);

    return responsiveDisplayClass(
      !(
        this.hasCollapsibleEnumOptions(parameter) &&
        hiddenBeyond(COLLAPSED_ENUM_OPTION_COUNT)
      ),
      !(
        this.collapsesFromXl(parameter) &&
        hiddenBeyond(COLLAPSED_ENUM_OPTION_COUNT)
      ),
    );
  }

  getEnumToggleClass(parameter: SearchBarParameter): string {
    const hasToggle =
      this.enumOptionsExpanded() ||
      this.getHiddenEnumOptionCount(parameter) > 0;

    return responsiveDisplayClass(
      this.hasCollapsibleEnumOptions(parameter) && hasToggle,
      this.collapsesFromXl(parameter) && hasToggle,
    );
  }

  private collapsesFromXl(parameter: SearchBarParameter): boolean {
    return !this.compactFromXl() && this.hasCollapsibleEnumOptions(parameter);
  }

  toggleEnumOptions() {
    this.enumOptionsExpanded.update((expanded) => !expanded);
  }

  isEnumSelected(valueOrObj: BenchmarkFilterOption): boolean {
    const parameter = this.parameter();
    const value =
      typeof valueOrObj === "string" || typeof valueOrObj === "number"
        ? valueOrObj
        : valueOrObj.key;

    if (value === undefined || !Array.isArray(parameter.modelValue)) {
      return false;
    }

    const normalizedValue = normalizeOptionId(value);

    return parameter.modelValue
      .map((selectedValue) =>
        normalizeOptionId(selectedValue as BenchmarkFilterOption),
      )
      .includes(normalizedValue);
  }

  selectEnumItem(valueOrObj: BenchmarkFilterOption) {
    const parameter = this.parameter();

    if (!Array.isArray(parameter.modelValue)) {
      parameter.modelValue = [];
    }

    const selectedValues = parameter.modelValue as BenchmarkFilterOption[];
    const value =
      typeof valueOrObj === "string" || typeof valueOrObj === "number"
        ? valueOrObj
        : valueOrObj.key;

    if (value === undefined) {
      return;
    }

    const normalizedValue = normalizeOptionId(value);
    const normalizedValues = selectedValues.map((selectedValue) =>
      normalizeOptionId(selectedValue),
    );
    const index = normalizedValues.indexOf(normalizedValue);

    parameter.modelValue =
      index !== -1
        ? selectedValues.filter((_, selectedIndex) => selectedIndex !== index)
        : [...selectedValues, value];
    this.lastModelValue = parameter.modelValue;
    this.filterServers.emit();
  }

  getEnumArraySearchOptions(parameter: SearchBarParameter): string[] {
    return (parameter.schema.enum || [])
      .map((option) => normalizeOptionId(option))
      .filter((option): option is string => !!option);
  }

  getEnumArraySearchSelected(parameter: SearchBarParameter): string[] {
    if (!Array.isArray(parameter.modelValue)) {
      return [];
    }

    return parameter.modelValue
      .map((value) => normalizeOptionId(value as BenchmarkFilterOption))
      .filter((value): value is string => !!value);
  }

  setEnumArraySearchSelection(selected: string[]) {
    const parameter = this.parameter();
    parameter.modelValue = selected;
    this.lastModelValue = parameter.modelValue;
    this.filterServers.emit();
  }

  selectSingleRadioOption(valueOrObj: BenchmarkFilterOption) {
    const value = this.benchmarkFilterOptionKey(valueOrObj);

    if (value === undefined) {
      return;
    }

    const parameter = this.parameter();
    parameter.modelValue = value;
    this.lastModelValue = parameter.modelValue;
    this.filterServers.emit();
  }

  booleanFilterSelection(): "all" | "yes" | "no" {
    const value = this.parameter().modelValue;
    if (value === true) {
      return "yes";
    }
    if (value === false) {
      return "no";
    }
    return "all";
  }

  setBooleanFilterSelection(selection: "all" | "yes" | "no") {
    const parameter = this.parameter();
    parameter.modelValue =
      selection === "yes" ? true : selection === "no" ? false : null;
    this.lastModelValue = parameter.modelValue;
    this.filterServers.emit();
  }

  getEnumOptionLabel(
    parameterType: SearchBarParameterType,
    option: BenchmarkFilterOption,
  ): string {
    const id = normalizeOptionId(option);

    switch (parameterType) {
      case "compliance_framework":
        return (
          this.complianceFrameworks().find(
            (item) => item.compliance_framework_id === id,
          )?.abbreviation || id
        );
      case "vendor":
        return this.vendors().find((item) => item.vendor_id === id)?.name || id;
      case "storage_id":
        return (
          this.storageIds().find((item) => item.storage_id === id)?.name || id
        );
      default: {
        const label = this.benchmarkFilterOptionLabel(option);
        return this.parameter().name === "security_features"
          ? formatKebabTitle(label)
          : label;
      }
    }
  }

  emitTooltip(
    event: Element | Event,
    content: string | undefined,
    variant?: TooltipVariant,
  ) {
    if (!content) {
      return;
    }

    this.showTooltip.emit({ event, content, variant });
  }

  commitParameterInput(event: Event) {
    this.commitParameterValue(getInputElementFromEvent(event)?.value);
  }

  private commitParameterValue(rawValue?: unknown) {
    const parameter = this.parameter();
    const previousValue = parameter.modelValue;
    const source = rawValue ?? this.parameterDraftValue ?? previousValue;

    if (this.getParameterType(parameter) === "text") {
      parameter.modelValue = parseTextDraftValue(source);
    } else {
      const parsed = parseNumericDraftValue(source);

      if (
        parsed === null &&
        source !== null &&
        source !== undefined &&
        source !== ""
      ) {
        this.syncParameterDraftValue(parameter);
        return;
      }

      parameter.modelValue = parsed;
    }

    this.lastModelValue = parameter.modelValue;
    this.syncParameterDraftValue(parameter);

    if (previousValue !== parameter.modelValue) {
      this.filterServers.emit();
    }
  }

  private isDraftCommitParameter(parameter: SearchBarParameter): boolean {
    const type = this.getParameterType(parameter);
    return (
      type === "number" ||
      type === "price" ||
      type === "text" ||
      type === "range"
    );
  }

  private syncParameterDraftValue(parameter: SearchBarParameter) {
    if (
      parameter.modelValue === null ||
      parameter.modelValue === undefined ||
      parameter.modelValue === ""
    ) {
      this.parameterDraftValue = undefined;
      return;
    }

    this.parameterDraftValue = String(parameter.modelValue);
  }

  private setCpuCacheRangeIndex(rawIndex: unknown) {
    const parameter = this.parameter();
    const values = this.getCpuCacheRangeStops(parameter);

    if (!values.length) {
      return;
    }

    const numericIndex = Number(rawIndex);
    const boundedIndex = Number.isFinite(numericIndex)
      ? Math.min(Math.max(Math.round(numericIndex), 0), values.length - 1)
      : 0;

    parameter.modelValue = values[boundedIndex];
    this.lastModelValue = parameter.modelValue;
    this.syncCpuCacheRangeDraftValue(parameter);
    this.toastService.removeToast(CPU_CACHE_INPUT_ERROR_TOAST_ID);
    this.valueChanged.emit();
  }

  private commitCpuCacheRangeInput(event: Event) {
    this.commitCpuCacheRangeValue(getInputElementFromEvent(event)?.value);
  }

  private commitCpuCacheRangeValue(rawValue?: unknown) {
    const parameter = this.parameter();
    const previousValue = parameter.modelValue;
    const normalizedValue = normalizeCommittedCpuCacheRangeValue(
      parameter,
      rawValue ?? this.cpuCacheRangeDraftValue,
    );

    if (
      normalizedValue === null &&
      rawValue !== null &&
      rawValue !== undefined &&
      rawValue !== ""
    ) {
      this.syncCpuCacheRangeDraftValue(parameter);
      this.showCpuCacheRangeValidationError(parameter);
      return;
    }

    parameter.modelValue = normalizedValue;
    this.lastModelValue = parameter.modelValue;
    this.syncCpuCacheRangeDraftValue(parameter);
    this.toastService.removeToast(CPU_CACHE_INPUT_ERROR_TOAST_ID);

    if (previousValue !== parameter.modelValue) {
      this.filterServers.emit();
    }
  }

  private syncCpuCacheRangeDraftValue(parameter: SearchBarParameter) {
    if (parameter.modelValue === null || parameter.modelValue === undefined) {
      this.cpuCacheRangeDraftValue = undefined;
      return;
    }

    this.cpuCacheRangeDraftValue = String(parameter.modelValue);
  }

  private clearCpuCacheRangeFocusLossSkip() {
    if (this.cpuCacheRangeFocusLossSkip) {
      clearTimeout(this.cpuCacheRangeFocusLossSkip.timeoutId);
      this.cpuCacheRangeFocusLossSkip = undefined;
    }
  }

  private showCpuCacheRangeValidationError(parameter: SearchBarParameter) {
    const min = getCpuCacheRangeMin(parameter);
    const max = getCpuCacheRangeMax(parameter);
    const title =
      typeof parameter.schema.title === "string"
        ? parameter.schema.title
        : "Invalid CPU cache value";
    const body =
      min !== null && max !== null
        ? `Enter a whole number between ${min} and ${max}${parameter.schema.unit ? ` ${parameter.schema.unit}` : ""}.`
        : "Enter a valid whole number.";

    this.toastService.show({
      title,
      body,
      type: "error",
      id: CPU_CACHE_INPUT_ERROR_TOAST_ID,
      duration: 4000,
    });
  }
}
