import { DialogRef } from "@angular/cdk/dialog";
import { hasModifierKey } from "@angular/cdk/keycodes";
import {
  Component,
  DestroyRef,
  OnInit,
  TemplateRef,
  computed,
  inject,
  input,
  output,
  viewChild,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { Router } from "@angular/router";
import { FilterModalTabs } from "../../services/filter-modal-tabs";
import { ModalDialog } from "../../services/modal-dialog";
import { Button } from "../button/button";
import { Modal } from "../modals/modal/modal";
import { SearchBar } from "../search-bar/search-bar";
import type {
  SearchBarCurrency,
  SearchBarCustomControl,
  SearchBarCustomControlChange,
  SearchBarFilterCategory,
  SearchBarParameter,
  SearchBarParameterPlacement,
  SearchBarQuery,
} from "../search-bar/types/search-bar.types";

@Component({
  selector: "sc-filter-modal",
  imports: [Button, Modal, SearchBar],
  templateUrl: "./filter-modal.html",
  host: {
    class: "block",
  },
})
export class FilterModal implements OnInit {
  private dialogRef = inject(DialogRef, { optional: true });

  private readonly searchBar = viewChild(SearchBar);
  private readonly filterModalTabs = inject(FilterModalTabs);
  private readonly pageKey = inject(Router).url.split("?")[0];
  private readonly modalDialog = inject(ModalDialog);
  private readonly unappliedChangesTemplate = viewChild.required<
    TemplateRef<unknown>
  >("unappliedChangesTemplate");
  private unappliedChangesRef: DialogRef | null = null;
  private initialCustomControlsKey = "";

  readonly initialCategoryId = this.filterModalTabs.get(this.pageKey);

  query = input<SearchBarQuery>({});
  searchParameters = input.required<SearchBarParameter[]>();
  extraParameters = input<SearchBarQuery>({});
  filterCategories = input<SearchBarFilterCategory[]>([]);
  selectedCurrency = input<SearchBarCurrency>(null);
  showParameterTitles = input(true);
  customControls = input<SearchBarCustomControl[]>([]);
  parameterPlacements = input<SearchBarParameterPlacement[]>([]);
  parameterWarnings = input<Record<string, string>>({});
  extraCategoryCounts = input<Record<string, number>>({});
  applyDisabledReason = input<string | null>(null);
  showTopSection = input(true);
  AIAssistantType = input("servers");
  useTopSearchInput = input(false);
  topSearchPlaceholder = input("Search vendor or API reference");
  clearIcon = input("funnel-x");
  clearAllLabel = input("Clear all");
  applyIcon = input("check");
  showClearFilters = input(false);
  clearableControlCount = input(0);

  searchChanged = output<SearchBarQuery>();
  customControlChanged = output<SearchBarCustomControlChange>();
  clearAll = output<void>();
  clearFiltersOnly = output<void>();

  readonly draftParameters = computed(() =>
    this.searchParameters().map((parameter) => ({ ...parameter })),
  );

  readonly draftFilterCount = computed(
    () => this.searchBar()?.activeFilterCount() ?? 0,
  );

  readonly clearFiltersDisabled = computed(() => {
    const extraCount = Object.values(this.extraCategoryCounts()).reduce(
      (sum, count) => sum + count,
      0,
    );

    return (
      this.draftFilterCount() - extraCount + this.clearableControlCount() === 0
    );
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.unappliedChangesRef?.close());

    const dialogRef = this.dialogRef;
    if (!dialogRef) {
      return;
    }

    dialogRef.disableClose = true;
    dialogRef.backdropClick
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.requestClose());
    dialogRef.keydownEvents.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event.key === "Escape" && !hasModifierKey(event)) {
        this.requestClose();
      }
    });
  }

  ngOnInit() {
    this.initialCustomControlsKey = this.customControlsKey();
  }

  rememberCategory(categoryId: string) {
    this.filterModalTabs.set(this.pageKey, categoryId);
  }

  openSearchPrompt() {
    this.searchBar()?.openSearchPrompt();
  }

  clear() {
    this.searchBar()?.resetAll();
    this.clearAll.emit();
  }

  clearKeepingRequired() {
    this.searchBar()?.resetAll();
    this.clearFiltersOnly.emit();
  }

  requestClose() {
    if (!this.hasUnappliedChanges()) {
      this.dialogRef?.close();
      return;
    }

    if (this.unappliedChangesRef) {
      return;
    }

    const ref = this.modalDialog.open(this.unappliedChangesTemplate());
    ref.closed.subscribe(() => {
      this.unappliedChangesRef = null;
    });
    this.unappliedChangesRef = ref;
  }

  keepEditing() {
    this.unappliedChangesRef?.close();
  }

  discard() {
    this.unappliedChangesRef?.close();
    this.dialogRef?.close();
  }

  apply() {
    this.unappliedChangesRef?.close();
    const searchBar = this.searchBar();

    if (searchBar?.hasDraftChanges()) {
      this.searchChanged.emit(searchBar.buildQuery());
    }

    this.dialogRef?.close(true);
  }

  private hasUnappliedChanges(): boolean {
    return (
      this.customControlsKey() !== this.initialCustomControlsKey ||
      (this.searchBar()?.hasDraftChanges() ?? false)
    );
  }

  private customControlsKey(): string {
    return JSON.stringify(
      this.customControls().map((control) => [
        control.name,
        control.selectedServer?.vendor_id ?? null,
        control.selectedServer?.api_reference ?? null,
        control.selectedBenchmarkConfig?.benchmark_id ?? null,
        control.selectedBenchmarkConfig?.config ?? null,
        control.selectedValue ?? null,
        control.numericValue ?? null,
        control.checked ?? null,
        control.checkboxOptions?.map((option) => option.checked ?? false) ??
          null,
      ]),
    );
  }

  focusCustomControl(name: string): boolean {
    return this.searchBar()?.focusCustomControl(name) ?? false;
  }
}
