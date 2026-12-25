import {
  Component,
  DestroyRef,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  TemplateRef,
  ViewChild,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from "@angular/core";
import { DialogRef } from "@angular/cdk/dialog";
import { CommonModule, DOCUMENT, isPlatformBrowser } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, Params, Router, RouterModule } from "@angular/router";
import {
  LucideCheck,
  LucideChevronLeft,
  LucideChevronRight,
  LucideDynamicIcon,
  LucideInfo,
  LucideX,
} from "@lucide/angular";
import { Subscription } from "rxjs";
import {
  Benchmark,
  DatabasePKs,
  OrderDir,
  SearchDatabasesDatabasesGetParams,
} from "../../../../sdk/data-contracts";
import openApiSpec from "../../../../sdk/openapi.json";
import {
  BreadcrumbSegment,
  Breadcrumbs,
} from "../../components/breadcrumbs/breadcrumbs";
import { Button } from "../../components/button/button";
import { FilterModal } from "../../components/filter-modal/filter-modal";
import { ListingFloatingActions } from "../../components/listing-floating-actions/listing-floating-actions";
import { LoadingSpinner } from "../../components/loading-spinner/loading-spinner";
import { PageHeader } from "../../components/page-header/page-header";
import { PageActions } from "../../components/page-actions/page-actions";
import { TableFooter } from "../../components/table-footer/table-footer";
import { SearchBar } from "../../components/search-bar/search-bar";
import type {
  SearchBarParameter,
  SearchBarQuery,
} from "../../components/search-bar/types/search-bar.types";
import { countActiveFilters } from "../../components/search-bar/utils/search-bar.utils";
import { SelectDropdown } from "../../components/select-dropdown/select-dropdown";
import { ColumnPicker } from "../../components/column-picker/column-picker";
import { BenchmarkIconPipe } from "../../pipes/benchmark-icon-pipe";
import { StoragePipe } from "../../pipes/storage-pipe";
import { Analytics } from "../../services/analytics";
import { KeeperAPI } from "../../services/keeper-api";
import { ModalDialog } from "../../services/modal-dialog";
import { SeoHandler } from "../../services/seo-handler";
import { CompareSelection } from "../../services/compare-selection";
import { Toast } from "../../services/toast";
import { QUERY_ERROR_DATABASES_TOAST_ID } from "../../services/toast-ids";
import { UiTooltip } from "../../services/ui-tooltip";
import { navigateListingQuery } from "../../tools/listing-query-navigate";
import {
  areSearchParamsEqual,
  toSearchParams,
} from "../../tools/listing-search-params";
import { BookmarkButton } from "../../components/bookmark-button/bookmark-button";
import { CollectionSaveModal } from "../../components/modals/collections/collection-save-modal/collection-save-modal";
import { Modal } from "../../components/modals/modal/modal";
import { ListingShortcutsPanel } from "../../components/listing-shortcuts-panel/listing-shortcuts-panel";
import { InViewport } from "../../directives/in-viewport";
import {
  LISTING_GENERAL_DESCRIPTIONS,
  LISTING_SHORT_DESCRIPTIONS,
  ListingShortcuts,
} from "../../services/listing-shortcuts";
import { ListingShortcutsToggle } from "../../components/listing-shortcuts-toggle/listing-shortcuts-toggle";
import { CollectionsUi } from "../../collections/collections-ui";
import {
  isDefaultListingQuery,
  SAVED_ITEM_FALLBACK_NOTE,
  normalizeSearchQuery,
} from "../../collections/collections.utils";
import type { SavedSearchItem } from "../../collections/collections.types";
import { AuthState } from "../../core/auth";
import {
  BestDatabasePriceAllocationType,
  CurrencyOption,
  allocationLabel,
  availableCurrencies,
  bestDatabasePriceAllocationTypes,
  currencyLabel,
} from "../../tools/shared_data";
import {
  TableColumn,
  buildDatabaseListingColumns,
} from "../../tools/table-columns";
import { TooltipTrigger } from "../../directives/tooltip-trigger";

type OpenApiParameterSource = {
  name: string;
  in?: string;
  required?: boolean;
  schema?: SearchBarParameter["schema"];
  description?: string;
};

type OpenApiSpecShape = {
  paths: Record<
    string,
    {
      get?: {
        parameters?: OpenApiParameterSource[];
      };
    }
  >;
};

type DatabaseListingQuery = Params &
  Partial<SearchDatabasesDatabasesGetParams> & {
    columns?: string | number;
  };

@Component({
  selector: "sc-database-listing",
  imports: [
    TooltipTrigger,
    CommonModule,
    FormsModule,
    Breadcrumbs,
    LucideDynamicIcon,
    LucideCheck,
    LucideChevronLeft,
    LucideChevronRight,
    LucideInfo,
    LucideX,
    RouterModule,
    Button,
    PageHeader,
    PageActions,
    SearchBar,
    TableFooter,
    LoadingSpinner,
    StoragePipe,
    SelectDropdown,
    ColumnPicker,
    BenchmarkIconPipe,
    BookmarkButton,
    CollectionSaveModal,
    FilterModal,
    ListingFloatingActions,
    ListingShortcutsPanel,
    ListingShortcutsToggle,
    InViewport,
    Modal,
  ],
  templateUrl: "./database-listing.html",
  styleUrl: "./database-listing.css",
})
export class DatabaseListing implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private keeperAPI = inject(KeeperAPI);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private SEOHandler = inject(SeoHandler);
  private analytics = inject(Analytics);
  private toastService = inject(Toast);
  private destroyRef = inject(DestroyRef);
  private uiTooltip = inject(UiTooltip);
  private collectionsUi = inject(CollectionsUi);
  private auth = inject(AuthState);
  saveSearchModal = viewChild(CollectionSaveModal);
  private serverCompare = inject(CompareSelection);
  private modalDialog = inject(ModalDialog);
  private document = inject(DOCUMENT);
  protected readonly shortcuts = inject(ListingShortcuts);
  filterModalTemplate = viewChild.required<TemplateRef<unknown>>(
    "filterModalTemplate",
  );

  readonly tableInView = signal(false);
  readonly tableEndInView = signal(false);
  private shortcutsModalTemplate = viewChild.required<TemplateRef<unknown>>(
    "shortcutsModalTemplate",
  );
  private shortcutsDialogRef: DialogRef | null = null;

  isCollapsed = false;

  filterCategories = [
    { category_id: "basic", name: "Basics", icon: "server", collapsed: true },
    {
      category_id: "engine",
      name: "Engine",
      icon: "database",
      collapsed: false,
    },
    {
      category_id: "performance",
      name: "Performance",
      icon: "gauge",
      collapsed: true,
    },
    {
      category_id: "processor",
      name: "Processor",
      icon: "microchip",
      collapsed: true,
    },
    {
      category_id: "memory",
      name: "Memory",
      icon: "memory-stick",
      collapsed: true,
    },
    {
      category_id: "storage",
      name: "Storage",
      icon: "layers",
      collapsed: true,
    },
    {
      category_id: "traffic",
      name: "Network",
      icon: "arrow-up-down",
      collapsed: true,
    },
    {
      category_id: "features",
      name: "Features",
      icon: "shield-cog",
      collapsed: true,
    },
    {
      category_id: "vendor",
      name: "Vendor",
      icon: "home",
      collapsed: true,
    },
    { category_id: "region", name: "Region", icon: "hotel", collapsed: true },
  ];

  breadcrumbs: BreadcrumbSegment[] = [
    { name: "Home", url: "/" },
    { name: "Databases", url: "/databases" },
  ];

  tableColumns: TableColumn[] = [];
  possibleColumns: TableColumn[] = buildDatabaseListingColumns();
  hasCustomColumns = false;
  readonly selectedBenchmarkName = "pgbench:heavy_read_only:peak";
  readonly selectedBenchmarkConfig = "{}";
  selectedBenchmarkShortUnit = "";
  selectedBenchmarkUnitAbbreviation = "";

  availableCurrencies: CurrencyOption[] = availableCurrencies;
  selectedCurrency = this.availableCurrencies[0];
  displayedCurrency = this.availableCurrencies[0];
  readonly currencyLabel = currencyLabel;
  readonly allocationLabel = allocationLabel;

  bestPriceAllocationTypes: BestDatabasePriceAllocationType[] =
    bestDatabasePriceAllocationTypes;
  bestPriceAllocation = this.bestPriceAllocationTypes[0];

  pageLimits = [10, 25, 50, 100, 250];
  limit = 25;
  page = 1;
  totalPages = 0;

  orderBy: string | undefined = undefined;
  orderDir: OrderDir | undefined = undefined;

  databases: (DatabasePKs & { selected?: boolean })[] = [];

  searchParameters: SearchBarParameter[] = [];
  query: DatabaseListingQuery = {};

  isLoading = true;
  hasLoadedDatabases = false;
  title = "Cloud Databases Navigator";
  description = LISTING_SHORT_DESCRIPTIONS.databases;

  private readonly defaultTitle = "Cloud Databases Navigator";
  private readonly defaultDescription = this.description;
  private readonly pendingSaveSearchClose = signal(false);
  private readonly editingSearchId = signal<string | null>(null);
  private bookmarkSource: SavedSearchItem | null = null;

  tooltipContent = "";

  @ViewChild("tooltipDefault") tooltip!: ElementRef;

  private subscription = new Subscription();
  private searchRequestId = 0;
  private searchAbortController: AbortController | null = null;
  private previousSearchParams: Record<string, unknown> | null = null;
  private filterModalRef: DialogRef | null = null;

  constructor() {
    effect(() => {
      this.collectionsUi.store.savedSearches();
      this.syncSavedSearchChrome();
    });

    effect(() => {
      if (!this.isAuthenticated()) {
        return;
      }
      const modal = this.saveSearchModal();
      if (!modal) {
        return;
      }
      if (!this.collectionsUi.takePendingOpenSave("search-databases")) {
        return;
      }
      untracked(() => this.openSaveSearchModal());
    });

    effect(() => {
      if (!this.pendingSaveSearchClose()) {
        return;
      }

      this.collectionsUi.store.savedSearches();
      const editingId = this.editingSearchId();
      const query = this.getQueryObjectBase();
      const saved = this.collectionsUi.activeSavedSearch("databases", query);
      const saving = this.collectionsUi.isSavingSearch("databases", query);
      const updating = editingId
        ? this.collectionsUi.isUpdatingSearch(editingId)
        : saved
          ? this.collectionsUi.isUpdatingSearch(saved.id)
          : false;

      if (saving || updating) {
        return;
      }

      this.pendingSaveSearchClose.set(false);
      this.editingSearchId.set(null);
      this.saveSearchModal()?.close();
    });
  }

  ngOnInit() {
    this.SEOHandler.updateTitleAndMetaTags(
      "Cloud Databases Navigator - Spare Cores",
      this.metaDescription(),
      "cloud, database, dbaas, postgres, price, comparison, sparecores",
    );

    this.SEOHandler.updateThumbnail(
      "https://sparecores.com/assets/images/og/server_list_image.png",
    );

    const openApi = openApiSpec as OpenApiSpecShape;
    const parameters = openApi.paths["/databases"]?.get?.parameters ?? [];
    this.searchParameters = parameters
      .filter(
        (parameter) =>
          parameter.name !== "regions" &&
          parameter.name !== "benchmark_id" &&
          parameter.name !== "benchmark_config",
      )
      .map((parameter): SearchBarParameter => {
        const schema = { ...(parameter.schema ?? {}) };
        if (
          parameter.name !== "only_active" &&
          parameter.name !== "only_orderable" &&
          (schema.type === "boolean" ||
            schema.anyOf?.some((item) => item.type === "boolean"))
        ) {
          schema.filter_mode = "tri_state_boolean";
        }
        return {
          name: parameter.name,
          modelValue: null,
          schema,
        };
      });

    const limit = this.searchParameters.find((param) => param.name === "limit");
    if (typeof limit?.schema?.default === "number") {
      this.limit = limit.schema.default;
    }

    const order = this.searchParameters.find(
      (param) => param.name === "order_by",
    );
    if (typeof order?.schema?.default === "string") {
      this.orderBy = order.schema.default;
    }

    this.keeperAPI
      .getServerBenchmarkMeta()
      .then((response) => {
        this.applyDatabaseBenchmarkMeta((response?.body || []) as Benchmark[]);
      })
      .catch(() => undefined);

    this.subscription.add(
      this.route.queryParams.subscribe((params: Params) => {
        const query: DatabaseListingQuery = normalizeSearchQuery({
          ...params,
        }) as DatabaseListingQuery;
        this.query = query;

        const parsedPage = parseInt(String(query.page ?? ""));
        if (Number.isFinite(parsedPage) && parsedPage > 0) {
          this.page = parsedPage;
        }

        const parsedLimit = parseInt(String(query.limit ?? ""));
        if (Number.isFinite(parsedLimit) && parsedLimit > 0) {
          this.limit = parsedLimit;
        }

        const tableColumns = query.columns;
        if (tableColumns && parseInt(String(tableColumns))) {
          const tableColumnsArray: number[] = Number(tableColumns)
            .toString(2)
            .padStart(this.possibleColumns.length, "0")
            .split("")
            .map(Number);
          if (tableColumnsArray.length === this.possibleColumns.length) {
            this.hasCustomColumns = query.columns !== undefined;
            this.possibleColumns.forEach((column, index) => {
              column.show = tableColumnsArray[index] === 1;
            });
          }
        }

        if (query.order_by && query.order_dir) {
          this.orderBy = String(query.order_by);
          this.orderDir = query.order_dir as OrderDir;
        }

        if (
          this.orderBy &&
          this.possibleColumns.find(
            (column) => column.orderField === this.orderBy,
          )
        ) {
          this.possibleColumns.find(
            (column) => column.orderField === this.orderBy,
          )!.show = true;
        }

        if (query.currency) {
          this.selectedCurrency =
            this.availableCurrencies.find(
              (currency) => currency.slug === query.currency,
            ) || this.availableCurrencies[0];
        } else {
          this.selectedCurrency = this.availableCurrencies[0];
        }

        if (query.best_price_allocation) {
          this.bestPriceAllocation =
            this.bestPriceAllocationTypes.find(
              (allocation) => allocation.slug === query.best_price_allocation,
            ) || this.bestPriceAllocationTypes[0];
        } else {
          this.bestPriceAllocation = this.bestPriceAllocationTypes[0];
        }

        this.refreshColumns(false);
        if (
          this.previousSearchParams === null ||
          !areSearchParamsEqual(this.previousSearchParams, query)
        ) {
          this.previousSearchParams = toSearchParams(query);
          this._searchDatabases(true);
        }
        this.syncSavedSearchChrome();
      }),
    );

    this.subscription.add(
      this.serverCompare.databaseSelectionChanged.subscribe((selection) => {
        this.databases?.forEach((database) => {
          database.selected =
            selection.findIndex(
              (item) =>
                item.vendor === database.vendor_id &&
                item.database === database.api_reference,
            ) !== -1;
        });
      }),
    );
  }

  ngOnDestroy() {
    this.searchAbortController?.abort();
    this.subscription.unsubscribe();
    this.toastService.removeToast(QUERY_ERROR_DATABASES_TOAST_ID);
    this.filterModalRef?.close();
    this.shortcutsDialogRef?.close();
  }

  private metaDescription(): string {
    return `${this.description} ${LISTING_GENERAL_DESCRIPTIONS.databases}`;
  }

  browseResults(): void {
    const scroll = () =>
      this.document
        .getElementById("database_listing_results")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (this.shortcutsDialogRef) {
      this.shortcutsDialogRef.closed.subscribe(() => setTimeout(scroll));
      this.shortcutsDialogRef.close();
      return;
    }
    scroll();
  }

  openShortcutsModal(): void {
    if (this.shortcutsDialogRef) {
      return;
    }

    this.shortcutsDialogRef = this.modalDialog.open(
      this.shortcutsModalTemplate(),
    );
    this.shortcutsDialogRef.closed.subscribe(() => {
      this.shortcutsDialogRef = null;
    });
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  getMemory(item: DatabasePKs) {
    return item.memory_amount === null || item.memory_amount === undefined
      ? "-"
      : `${(item.memory_amount / 1024).toFixed(1)} GiB`;
  }

  getScore(value: number | null | undefined): string {
    if (value === null || value === undefined) return "-";
    if (value < 1) {
      return value.toPrecision(1);
    }
    if (value < 100) {
      return Number.isInteger(value) ? value.toString() : value.toFixed(2);
    }
    return Number.isInteger(value) ? value.toString() : value.toFixed(0);
  }

  openDatabaseDetails(database: DatabasePKs) {
    this.router.navigateByUrl(
      `/database/${database.vendor.vendor_id}/${database.api_reference}`,
    );
  }

  searchBarChanged(event: SearchBarQuery) {
    this.page = 1;
    this.searchOptionsChanged(event);
  }

  activeFilterCount(): number {
    return countActiveFilters(
      this.query,
      this.searchParameters,
      this.filterCategories,
    );
  }

  openFilterModal() {
    if (this.filterModalRef) {
      return;
    }

    this.filterModalRef = this.modalDialog.open(this.filterModalTemplate());
    this.filterModalRef.closed.subscribe(() => {
      this.filterModalRef = null;
    });
  }

  clearFilters() {
    this.searchBarChanged({});
  }

  searchOptionsChanged(event: SearchBarQuery | DatabaseListingQuery) {
    const queryParams: DatabaseListingQuery = { ...event };

    if (this.page > 1) {
      queryParams.page = this.page;
    } else {
      delete queryParams.page;
    }

    if (this.orderBy && this.orderDir) {
      queryParams.order_by = this.orderBy;
      queryParams.order_dir = this.orderDir;
    } else {
      delete queryParams.order_by;
      delete queryParams.order_dir;
    }

    if (this.selectedCurrency.slug !== "USD") {
      queryParams.currency = this.selectedCurrency.slug;
    } else {
      delete queryParams.currency;
    }

    if (this.bestPriceAllocation.slug !== "ANY") {
      queryParams.best_price_allocation = this.bestPriceAllocation.slug;
    } else {
      delete queryParams.best_price_allocation;
    }

    if (this.limit !== 25) {
      queryParams.limit = this.limit;
    } else {
      delete queryParams.limit;
    }

    if (this.hasCustomColumns) {
      const columns = this.possibleColumns
        .map((column) => (column.show ? 1 : 0))
        .reduce((acc: number, bit) => acc * 2 + bit, 0);
      queryParams.columns = columns;
    }

    navigateListingQuery(this.router, this.route, queryParams, {
      params: "replace",
      history: "push",
    });
  }

  private _searchDatabases(updateTotalCount = true) {
    const requestId = ++this.searchRequestId;
    this.searchAbortController?.abort();
    const searchAbortController = new AbortController();
    this.searchAbortController = searchAbortController;
    this.isLoading = true;
    this.toastService.removeToast(QUERY_ERROR_DATABASES_TOAST_ID);

    const query = structuredClone(
      this.query,
    ) as SearchDatabasesDatabasesGetParams & DatabaseListingQuery;

    if (query.columns) {
      delete query.columns;
    }

    if (updateTotalCount) {
      query.add_total_count_header = true;
    }

    if (this.page > 1) {
      query.page = this.page;
    }

    query.limit = this.limit;

    if (this.orderBy && this.orderDir) {
      query.order_by = this.orderBy;
      query.order_dir = this.orderDir;
    }

    if (this.selectedCurrency.slug !== "USD") {
      query.currency = this.selectedCurrency.slug;
    } else {
      delete query.currency;
    }

    if (this.bestPriceAllocation.slug !== "ANY") {
      query.best_price_allocation = this.bestPriceAllocation.slug;
    } else {
      delete query.best_price_allocation;
    }

    query.benchmark_id = this.selectedBenchmarkName;
    query.benchmark_config = this.selectedBenchmarkConfig;

    this.keeperAPI
      .searchDatabases(query, {
        signal: searchAbortController.signal,
      })
      .then((databases) => {
        if (this.destroyRef.destroyed || requestId !== this.searchRequestId) {
          return;
        }

        this.databases = (databases?.body || []).map((database) => ({
          ...database,
          selected:
            this.serverCompare.selectedDatabases.findIndex(
              (item) =>
                item.vendor === database.vendor_id &&
                item.database === database.api_reference,
            ) !== -1,
        }));
        this.displayedCurrency = this.selectedCurrency;

        if (updateTotalCount) {
          this.totalPages = Math.ceil(
            parseInt(databases?.headers?.get("x-total-count") || "0") /
              this.limit,
          );
        }
        this.toastService.removeToast(QUERY_ERROR_DATABASES_TOAST_ID);
      })
      .catch((err) => {
        if (this.destroyRef.destroyed || requestId !== this.searchRequestId) {
          return;
        }

        this.analytics.SentryException(err, {
          tags: {
            location: this.constructor.name,
            function: "_searchDatabases",
          },
        });
        console.error(err);
        this.toastService.showHttpError(err, {
          id: QUERY_ERROR_DATABASES_TOAST_ID,
          title: "Databases query error!",
        });
      })
      .finally(() => {
        if (!this.destroyRef.destroyed && requestId === this.searchRequestId) {
          if (this.searchAbortController === searchAbortController) {
            this.searchAbortController = null;
          }
          this.isLoading = false;
          this.hasLoadedDatabases = true;
        }
      });
  }

  toggleOrdering(column: TableColumn) {
    if (!column.orderField) return;

    if (this.orderBy === column.orderField) {
      if (this.orderDir === OrderDir.Desc) {
        this.orderDir = OrderDir.Asc;
      } else {
        this.orderDir = undefined;
        this.orderBy = undefined;
      }
    } else {
      this.orderBy = column.orderField;
      this.orderDir = OrderDir.Desc;
    }

    this.searchOptionsChanged(this.query);
  }

  getOrderingIcon(column: TableColumn) {
    if (!column.orderField) return null;

    if (this.orderBy === column.orderField) {
      return this.orderDir === OrderDir.Desc
        ? "arrow-down-wide-narrow"
        : "arrow-down-narrow-wide";
    }
    return null;
  }

  getQueryObjectBase(): DatabaseListingQuery {
    const paramObject = structuredClone(this.query) as DatabaseListingQuery;

    if (this.orderBy && this.orderDir) {
      paramObject.order_by = this.orderBy;
      paramObject.order_dir = this.orderDir;
    }

    if (this.selectedCurrency.slug !== "USD") {
      paramObject.currency = this.selectedCurrency.slug;
    } else {
      delete paramObject.currency;
    }

    if (this.bestPriceAllocation.slug !== "ANY") {
      paramObject.best_price_allocation = this.bestPriceAllocation.slug;
    } else {
      delete paramObject.best_price_allocation;
    }

    if (this.limit !== 25) {
      paramObject.limit = this.limit;
    } else {
      delete paramObject.limit;
    }

    if (this.hasCustomColumns) {
      const columns = this.possibleColumns
        .map((column) => (column.show ? 1 : 0))
        .reduce((acc: number, bit) => acc * 2 + bit, 0);
      paramObject.columns = columns;
    }

    return paramObject;
  }

  updateQueryParams(object: Params) {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    navigateListingQuery(this.router, this.route, object, {
      params: "merge",
      history: "replace",
    });
  }

  setColumnVisibility(columnName: string, show: boolean) {
    const column = this.possibleColumns.find(
      (item) => item.name === columnName,
    );
    if (column) {
      column.show = show;
      this.refreshColumns();
    }
  }

  refreshColumns(save = true) {
    this.tableColumns = this.possibleColumns.filter((column) => column.show);
    if (isPlatformBrowser(this.platformId) && save) {
      this.hasCustomColumns = true;
      const columns = this.possibleColumns
        .map((column) => (column.show ? 1 : 0))
        .reduce((acc: number, bit) => acc * 2 + bit, 0);
      this.updateQueryParams({ columns });
    }
  }

  selectCurrency(currency: CurrencyOption) {
    this.selectedCurrency = currency;
    this.page = 1;
    this.searchOptionsChanged(this.query);
  }

  selectAllocation(allocation: BestDatabasePriceAllocationType) {
    this.bestPriceAllocation = allocation;
    this.page = 1;
    this.searchOptionsChanged(this.query);
  }

  selectPageSize(limit: number) {
    this.limit = limit;
    this.page = 1;
    this.searchOptionsChanged(this.query);
    window.scrollTo(0, 0);
  }

  getField(item: DatabasePKs, field: string): unknown {
    return field
      .split(".")
      .reduce<unknown>(
        (obj, key) =>
          obj !== null &&
          obj !== undefined &&
          typeof obj === "object" &&
          key in (obj as Record<string, unknown>)
            ? (obj as Record<string, unknown>)[key]
            : undefined,
        item,
      );
  }

  formatList(value: unknown): string {
    if (!Array.isArray(value) || !value.length) {
      return "-";
    }
    return value.join(", ");
  }

  formatSla(value: unknown): string {
    if (value === null || value === undefined || value === "") {
      return "-";
    }
    return `${value}%`;
  }

  showAPIReference(item: DatabasePKs) {
    return (
      item.display_name !== item.api_reference &&
      item.display_name !== item.api_reference.replace("Standard_", "")
    );
  }

  getFullName(item: DatabasePKs): string {
    return this.showAPIReference(item)
      ? `${item.display_name} | ${item.api_reference}`
      : item.display_name;
  }

  showTooltip(el: Element | Event, content: string) {
    this.tooltipContent = content;
    const tooltip = this.tooltip.nativeElement;
    this.uiTooltip.show(tooltip, el);
  }

  hideTooltip() {
    this.uiTooltip.hide(this.tooltip.nativeElement);
  }

  toggleCompare2(event: Event, database: DatabasePKs & { selected?: boolean }) {
    event.stopPropagation();
    if (this.isCompareCheckboxDisabled(!!database.selected, database)) {
      return;
    }
    database.selected = !database.selected;
    this.toggleCompare(!!database.selected, database);
  }

  toggleCompare(
    event: boolean,
    database: DatabasePKs & { selected?: boolean },
  ) {
    const added = this.serverCompare.toggleDatabaseCompare(event, {
      database: database.api_reference,
      vendor: database.vendor_id,
      display_name: database.display_name,
    });
    if (!added) {
      database.selected = false;
    }
  }

  isCompareCheckboxDisabled(
    selected: boolean,
    database?: { vendor_id: string; api_reference: string },
  ): boolean {
    return this.serverCompare.isDatabaseCompareCheckboxDisabled(
      selected,
      database
        ? { vendor: database.vendor_id, database: database.api_reference }
        : undefined,
    );
  }

  isAuthenticated(): boolean {
    return this.auth.isAuthenticated();
  }

  activeSavedSearch() {
    return this.collectionsUi.activeSavedSearch(
      "databases",
      this.getQueryObjectBase(),
    );
  }

  canSaveSearch(): boolean {
    return this.collectionsUi.canSaveSearch(this.getQueryObjectBase());
  }

  openSaveSearchModal(): void {
    if (!this.isAuthenticated()) {
      this.collectionsUi.promptRegisterForFeature({
        type: "open-save",
        target: "search-databases",
      });
      return;
    }

    const exact = this.activeSavedSearch();
    const draft = exact ?? this.bookmarkSource;
    this.editingSearchId.set(exact?.id ?? null);
    this.saveSearchModal()?.open(draft?.name ?? "", draft?.note ?? "");
  }

  confirmSaveSearch(payload: { name: string; note?: string }): void {
    const editingId = this.editingSearchId();
    const saved = this.activeSavedSearch();
    this.pendingSaveSearchClose.set(true);
    const query = this.getQueryObjectBase();

    if (editingId || saved) {
      this.collectionsUi.updateSearch(
        editingId ?? saved!.id,
        "databases",
        query,
        payload.name,
        payload.note,
      );
      return;
    }

    this.collectionsUi.saveSearch(
      "databases",
      query,
      payload.name,
      payload.note,
    );
  }

  isSaveSearchPending(): boolean {
    const editingId = this.editingSearchId();
    if (editingId) {
      return this.collectionsUi.isUpdatingSearch(editingId);
    }

    const saved = this.activeSavedSearch();
    if (saved) {
      return this.collectionsUi.isUpdatingSearch(saved.id);
    }

    return this.collectionsUi.isSavingSearch(
      "databases",
      this.getQueryObjectBase(),
    );
  }

  private baseDatabaseListingBreadcrumbs(): BreadcrumbSegment[] {
    return [
      { name: "Home", url: "/" },
      { name: "Databases", url: "/databases" },
    ];
  }

  private syncSavedSearchChrome(): void {
    const exact = this.activeSavedSearch();
    if (exact) {
      this.bookmarkSource = exact;
    } else if (isDefaultListingQuery(this.getQueryObjectBase())) {
      this.bookmarkSource = null;
    }

    if (exact) {
      this.title = exact.name;
      this.description = exact.note?.trim() || SAVED_ITEM_FALLBACK_NOTE;
      this.breadcrumbs = [
        ...this.baseDatabaseListingBreadcrumbs(),
        { name: exact.name, url: this.router.url },
      ];
      this.SEOHandler.updateTitleAndMetaTags(
        `${exact.name} - Spare Cores`,
        this.description,
        "cloud, database, dbaas, postgres, price, comparison, sparecores",
      );
      return;
    }

    this.title = this.defaultTitle;
    this.description = this.defaultDescription;
    this.breadcrumbs = this.baseDatabaseListingBreadcrumbs();
    this.SEOHandler.updateTitleAndMetaTags(
      `${this.defaultTitle} - Spare Cores`,
      this.metaDescription(),
      "cloud, database, dbaas, postgres, price, comparison, sparecores",
    );
  }

  deleteSavedSearch(): void {
    const saved = this.activeSavedSearch();
    if (saved) {
      this.collectionsUi.deleteSearch(saved.id);
      this.bookmarkSource = null;
    }
  }

  toggleSavedSearch(): void {
    if (this.activeSavedSearch()) {
      this.deleteSavedSearch();
      return;
    }

    this.openSaveSearchModal();
  }

  isDeleteSearchPending(): boolean {
    const saved = this.activeSavedSearch();
    return !!saved && this.collectionsUi.isDeletingSearch(saved.id);
  }

  private applyDatabaseBenchmarkMeta(benchmarkMeta: Benchmark[]) {
    const meta = benchmarkMeta.find(
      (benchmark) => benchmark.benchmark_id === this.selectedBenchmarkName,
    );
    if (!meta) {
      return;
    }

    if (typeof meta.unit === "string") {
      const unit = meta.unit;
      const longUnit = unit.replace(/\s*\([^)]*\)\s*$/, "");
      this.selectedBenchmarkUnitAbbreviation =
        unit.match(/\(([^)]*)\)/)?.at(1) || unit;
      this.selectedBenchmarkShortUnit =
        unit.length < 25 ? longUnit : this.selectedBenchmarkUnitAbbreviation;
      return;
    }

    this.selectedBenchmarkShortUnit = "";
    this.selectedBenchmarkUnitAbbreviation = "";
  }
}
