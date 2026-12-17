import {
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  signal,
  effect,
  viewChild,
  TemplateRef,
} from "@angular/core";
import {
  BreadcrumbSegment,
  Breadcrumbs,
} from "../../components/breadcrumbs/breadcrumbs";
import { Button } from "../../components/button/button";
import {
  LucideCheck,
  LucideChevronLeft,
  LucideChevronRight,
  LucideCircleAlert,
  LucideCircleCheckBig,
  LucideCircleX,
  LucideClock,
  LucideLink,
  LucideX,
} from "@lucide/angular";
import { PageHeader } from "../../components/page-header/page-header";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { KeeperAPI } from "../../services/keeper-api";
import { isAbortError } from "../../services/keeper-http-client";
import { SeoHandler } from "../../services/seo-handler";
import { Toast } from "../../services/toast";
import { BENCHMARK_COVERAGE_ERROR_TOAST_ID } from "../../services/toast-ids";
import { SearchBar } from "../../components/search-bar/search-bar";
import { LoadingSpinner } from "../../components/loading-spinner/loading-spinner";
import { Dropdown } from "../../directives/dropdown";
import {
  ServerDebugInfo,
  Vendor,
  VendorDebugInfo,
} from "../../../../sdk/data-contracts";
import { PercentPipe, isPlatformBrowser } from "@angular/common";
import { PageLimitPipe } from "../../pipes/page-limit-pipe";
import {
  BenchmarkFamilyFilterValue,
  FilterCategory,
  MissingBenchmarkServerRow,
  SearchBarFilters,
  SearchParameter,
  SearchQuery,
  ServerStatusFilter,
} from "./benchmark-coverage.types";
import {
  getAssessment,
  normalizeBenchmarkFamilyFilters,
  parseArray,
  parseServerStatusFilter,
  safeJsonParse,
} from "./benchmark-coverage.utils";
import { DialogRef } from "@angular/cdk/dialog";
import { FilterModal } from "../../components/filter-modal/filter-modal";
import { ListingFloatingActions } from "../../components/listing-floating-actions/listing-floating-actions";
import { ModalDialog } from "../../services/modal-dialog";
import { countActiveFilters } from "../../components/search-bar/utils/search-bar.utils";

const DEFAULT_SERVER_STATUS: ServerStatusFilter = "active";
const DEFAULT_STATUS_BOOL_FILTERS: SearchQuery["status_bool"] = {
  has_price: "yes",
};

@Component({
  selector: "sc-benchmark-coverage",
  imports: [
    Button,
    Breadcrumbs,
    PageHeader,
    LucideCheck,
    LucideChevronLeft,
    LucideChevronRight,
    LucideCircleAlert,
    LucideCircleCheckBig,
    LucideCircleX,
    LucideClock,
    LucideLink,
    LucideX,
    RouterModule,
    PercentPipe,
    PageLimitPipe,
    SearchBar,
    LoadingSpinner,
    Dropdown,
    FilterModal,
    ListingFloatingActions,
  ],
  templateUrl: "./benchmark-coverage.html",
  styleUrls: ["./benchmark-coverage.css"],
})
export class BenchmarkCoverage implements OnInit {
  private loadAbortController: AbortController | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.loadAbortController?.abort();
      this.loadAbortController = null;
      this.toastService.removeToast(BENCHMARK_COVERAGE_ERROR_TOAST_ID);
      this.filterModalRef?.close();
    });

    effect(() => {
      const params = this.filterParams();
      const currentParams = this.route.snapshot.queryParams;

      if (JSON.stringify(params) !== JSON.stringify(currentParams)) {
        this.router.navigate([], {
          queryParams: params,
          replaceUrl: true,
          preserveFragment: true,
        });
      }
    });

    effect((onCleanup) => {
      const section = this.listingSection()?.nativeElement;
      const tableBody = this.listingTableBody()?.nativeElement;
      if (!section || !tableBody || !isPlatformBrowser(this.platformId)) {
        this.isListingInView.set(false);
        this.isListingHeaderPassed.set(false);
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.target === section) {
            this.isListingInView.set(entry.isIntersecting);
          } else {
            this.isListingHeaderPassed.set(
              entry.isIntersecting ||
                entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0),
            );
          }
        }
      });
      observer.observe(section);
      observer.observe(tableBody);
      onCleanup(() => observer.disconnect());
    });
  }

  pageTitle = "Benchmark Coverage";
  pageDescription =
    "Spare Cores continuously inspects cloud servers and runs standardized benchmark workloads to measure performance and cost efficiency. Some instances cannot currently be inspected or benchmarked. This may happen when servers are temporarily unavailable (e.g. out of stock), not yet generally available (e.g. no pricing information available), restricted by vendor or account quotas (e.g. we cannot access larger GPU boxes on cloud credits), or affected by technical limitations such as API rate limits. The summary below shows benchmark coverage by cloud vendor:";
  pageHelperText =
    "The table below provides detailed status and benchmark coverage for all discovered cloud servers, including pricing availability, hardware inspection results, and high-level benchmark workload status. You can filter the dataset by vendor, status, and specific benchmark families, along with free-text search. By default, the table is filtered for active instances with pricing information. When a specific benchmark is missing, you can click on the x icon to view the raw logs and metadata collected while we tried to run the benchmark. Note that the target page might return a 404 error if we were unable to start the server at all.";

  private keeperApi = inject(KeeperAPI);
  private toastService = inject(Toast);
  private seoHandler = inject(SeoHandler);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);
  private modalDialog = inject(ModalDialog);
  private platformId = inject(PLATFORM_ID);

  readonly filterModalTemplate = viewChild.required<TemplateRef<unknown>>(
    "filterModalTemplate",
  );

  readonly listingSection =
    viewChild<ElementRef<HTMLElement>>("listingSection");
  readonly listingTableBody =
    viewChild<ElementRef<HTMLElement>>("listingTableBody");
  readonly isListingInView = signal(false);
  readonly isListingHeaderPassed = signal(false);
  readonly showFloatingActions = computed(
    () => this.isListingInView() && this.isListingHeaderPassed(),
  );

  private filterModalRef: DialogRef | null = null;

  isCollapsed = false;

  readonly breadcrumbs = signal<BreadcrumbSegment[]>([
    { name: "Home", url: "/" },
    { name: "Navigator", url: "/about/navigator" },
    { name: "Benchmark Coverage", url: "/navigator/benchmark-coverage" },
  ]);

  readonly vendors = signal<Vendor[]>([]);
  readonly vendorDebugData = signal<VendorDebugInfo[]>([]);
  readonly serverDebugData = signal<ServerDebugInfo[]>([]);
  readonly benchmarkFamilies = signal<string[]>([]);
  readonly isLoading = signal<boolean>(true);
  readonly errorMessage = signal<string | null>(null);

  readonly selectedVendorIds = signal<Set<string>>(new Set());
  readonly serverStatusFilter = signal<ServerStatusFilter>(
    DEFAULT_SERVER_STATUS,
  );
  readonly statusBoolFilters = signal<
    Record<string, BenchmarkFamilyFilterValue>
  >({ ...DEFAULT_STATUS_BOOL_FILTERS });
  readonly searchTerm = signal<string>("");

  readonly INSPECTOR_DATA_ROOT_URL =
    "https://github.com/SpareCores/sc-inspector-data/tree/main/data";

  readonly pageLimits = [10, 25, 50, 100, 250, Infinity];
  readonly page = signal<number>(1);
  readonly limit = signal<number>(25);
  readonly pageDropdown = viewChild<Dropdown>("pageDropdown");
  readonly benchmarkFamilyFilters = signal<
    Record<string, BenchmarkFamilyFilterValue>
  >({});
  readonly filterParams = computed(() => ({
    vendors:
      this.selectedVendorIds().size > 0
        ? Array.from(this.selectedVendorIds()).join(",")
        : null,
    status: this.serverStatusFilter(),
    search: this.searchTerm() || null,
    page: this.page(),
    limit: this.limit() === Infinity ? "All" : this.limit(),
    bools: JSON.stringify(this.statusBoolFilters()),
    benchmarks: JSON.stringify(this.benchmarkFamilyFilters()),
  }));
  private router = inject(Router);

  readonly searchQuery = computed<SearchQuery>(() => ({
    search: this.searchTerm(),
    vendor_ids: Array.from(this.selectedVendorIds()),
    server_status: this.serverStatusFilter(),
    status_bool: { ...this.statusBoolFilters() },
    benchmark_families: { ...this.benchmarkFamilyFilters() },
  }));
  readonly searchParameters = signal<SearchParameter[]>([]);

  filterCategories: FilterCategory[] = [
    {
      category_id: "vendor",
      name: "Vendors",
      icon: "home",
      collapsed: false,
    },
    {
      category_id: "status",
      name: "Status",
      icon: "activity",
      collapsed: false,
    },
    {
      category_id: "benchmark",
      name: "Specific benchmarks",
      icon: "gauge",
      collapsed: false,
    },
  ];

  readonly vendorSummaryStats = computed(() => {
    const data = this.vendorDebugData();
    return data.reduce(
      (vendorSummary, vendor) => ({
        all: vendorSummary.all + (vendor.all ?? 0),
        inactive: vendorSummary.inactive + (vendor.inactive ?? 0),
        active: vendorSummary.active + (vendor.active ?? 0),
        evaluated: vendorSummary.evaluated + (vendor.evaluated ?? 0),
        missing: vendorSummary.missing + (vendor.missing ?? 0),
      }),
      { all: 0, inactive: 0, active: 0, evaluated: 0, missing: 0 },
    );
  });

  readonly vendorNameById = computed<Record<string, string>>(() =>
    this.vendors().reduce(
      (acc, vendor) => {
        acc[vendor.vendor_id] = vendor.name;
        return acc;
      },
      {} as Record<string, string>,
    ),
  );

  readonly vendorFilterOptions = computed(() => {
    const vendorNameById = this.vendorNameById();
    const vendorIds = [
      ...new Set(this.serverDebugData().map((s) => s.vendor_id)),
    ];

    return vendorIds
      .sort((left, right) =>
        (vendorNameById[left] || left).localeCompare(
          vendorNameById[right] || right,
        ),
      )
      .map((vendorId) => ({
        vendorId,
        label: vendorNameById[vendorId] || vendorId,
      }));
  });

  readonly tableRows = computed<MissingBenchmarkServerRow[]>(() => {
    const families = this.benchmarkFamilies();

    return this.serverDebugData().map((server) => {
      const status = (server.status || "").toLowerCase();
      const isActive = status === "active";
      const benchmarkFlags: Record<string, boolean> = {};

      for (const family of families) {
        benchmarkFlags[family] = Boolean(server.benchmarks?.[family]);
      }

      const hasAnyBenchmark =
        Boolean(server.has_benchmarks) ||
        families.some((family) => benchmarkFlags[family]);

      const hasAllBenchmarks =
        families.length > 0
          ? families.every((family) => benchmarkFlags[family])
          : hasAnyBenchmark;

      return {
        serverKey: `${server.vendor_id}__${server.server_id}`,
        vendor_id: server.vendor_id,
        api_reference: server.api_reference,
        has_price: Boolean(server.has_price),
        is_active: isActive,
        has_hw_info: Boolean(server.has_hw_info),
        has_any_benchmark: hasAnyBenchmark,
        has_all_benchmarks: hasAllBenchmarks,
        benchmarkFlags,
        assessment: getAssessment({
          isActive,
          hasPrice: Boolean(server.has_price),
          hasHwInfo: Boolean(server.has_hw_info),
          hasAnyBenchmark,
          hasAllBenchmarks,
        }),
      };
    });
  });

  readonly filteredTableRows = computed<MissingBenchmarkServerRow[]>(() => {
    const selectedVendorIds = this.selectedVendorIds();
    const serverStatusFilter = this.serverStatusFilter();
    const statusBoolFilters = this.statusBoolFilters();
    const benchmarkFamilyFilters = this.benchmarkFamilyFilters();
    const normalizedSearchTerm = this.searchTerm().trim().toLowerCase();

    return this.tableRows().filter((row) => {
      if (normalizedSearchTerm) {
        const matchesSearch =
          row.vendor_id.toLowerCase().includes(normalizedSearchTerm) ||
          row.api_reference.toLowerCase().includes(normalizedSearchTerm);

        if (!matchesSearch) {
          return false;
        }
      }

      if (selectedVendorIds.size > 0 && !selectedVendorIds.has(row.vendor_id)) {
        return false;
      }

      if (serverStatusFilter === "active" && !row.is_active) return false;
      if (serverStatusFilter === "inactive" && row.is_active) return false;

      const hasPrice = statusBoolFilters["has_price"];
      if (hasPrice === "yes" && !row.has_price) return false;
      if (hasPrice === "no" && row.has_price) return false;

      const hasHwInfo = statusBoolFilters["has_hw_info"];
      if (hasHwInfo === "yes" && !row.has_hw_info) return false;
      if (hasHwInfo === "no" && row.has_hw_info) return false;

      const hasAnyBenchmark = statusBoolFilters["has_any_benchmark"];
      if (hasAnyBenchmark === "yes" && !row.has_any_benchmark) return false;
      if (hasAnyBenchmark === "no" && row.has_any_benchmark) return false;

      const hasAllBenchmarks = statusBoolFilters["has_all_benchmarks"];
      if (hasAllBenchmarks === "yes" && !row.has_all_benchmarks) return false;
      if (hasAllBenchmarks === "no" && row.has_all_benchmarks) return false;

      const benchmarkFilterEntries = Object.entries(benchmarkFamilyFilters);
      if (benchmarkFilterEntries.length > 0) {
        for (const [family, filterValue] of benchmarkFilterEntries) {
          const benchmarkValue = Boolean(row.benchmarkFlags[family]);

          if (filterValue === "yes" && !benchmarkValue) {
            return false;
          }

          if (filterValue === "no" && benchmarkValue) {
            return false;
          }
        }
      }

      return true;
    });
  });

  readonly totalPages = computed<number>(() => {
    const totalRows = this.filteredTableRows().length;
    const pageLimit = this.limit();

    if (pageLimit === Infinity) return 1;

    return Math.max(1, Math.ceil(totalRows / pageLimit));
  });

  readonly paginatedTableRows = computed<MissingBenchmarkServerRow[]>(() => {
    const rows = this.filteredTableRows();
    const currentPage = Math.min(this.page(), this.totalPages());
    const currentLimit = this.limit();

    if (currentLimit === Infinity) {
      return rows;
    }

    const start = (currentPage - 1) * currentLimit;
    return rows.slice(start, start + currentLimit);
  });

  readonly hasActiveFilters = computed<boolean>(() => {
    return (
      this.selectedVendorIds().size > 0 ||
      this.serverStatusFilter() !== DEFAULT_SERVER_STATUS ||
      JSON.stringify(this.statusBoolFilters()) !==
        JSON.stringify(DEFAULT_STATUS_BOOL_FILTERS) ||
      Object.keys(this.benchmarkFamilyFilters()).length > 0 ||
      this.searchTerm().trim().length > 0
    );
  });

  readonly activeFilterCount = computed<number>(() =>
    countActiveFilters(
      this.searchQuery(),
      this.searchParameters(),
      this.filterCategories,
    ),
  );

  ngOnInit() {
    this.seoHandler.updateTitleAndMetaTags(
      "Spare Cores - Benchmark Coverage",
      "View cloud server benchmark coverage across vendors with pricing data, hardware inspection results, and standardized performance measurements from Spare Cores.",
      "missing benchmarks, benchmark status",
    );
    this.seoHandler.updateThumbnail(
      "https://sparecores.com/assets/images/og/debug.png",
    );

    void this.loadDebugData();

    this.initializeFiltersFromUrl();
  }

  private initializeFiltersFromUrl() {
    const params = this.route.snapshot.queryParams;

    if (params["status"]) {
      this.serverStatusFilter.set(parseServerStatusFilter(params["status"]));
    }
    if (params["search"]) this.searchTerm.set(params["search"]);
    if (params["page"]) {
      const pageNum = Number(params["page"]);
      if (!isNaN(pageNum) && pageNum >= 1) {
        this.page.set(Math.floor(pageNum));
      }
    }
    if (params["limit"]) {
      const limitNum = Number(params["limit"]);
      this.limit.set(
        params["limit"] === "All" ? Infinity : !isNaN(limitNum) ? limitNum : 25,
      );
    }
    if (params["vendors"]) {
      this.selectedVendorIds.set(new Set(params["vendors"].split(",")));
    }

    const bools = safeJsonParse(params, "bools");
    if (bools)
      this.statusBoolFilters.set(normalizeBenchmarkFamilyFilters(bools));

    const benchmarks = safeJsonParse(params, "benchmarks");
    if (benchmarks)
      this.benchmarkFamilyFilters.set(
        normalizeBenchmarkFamilyFilters(benchmarks),
      );
  }

  toggleVendorFilter(vendorId: string) {
    this.setVendorFilter(vendorId, !this.selectedVendorIds().has(vendorId));
  }

  setVendorFilter(vendorId: string, checked: boolean) {
    this.selectedVendorIds.update((current) => {
      const next = new Set(current);
      if (checked) {
        next.add(vendorId);
      } else {
        next.delete(vendorId);
      }
      return next;
    });
    this.page.set(1);
  }

  updateSearchTerm(value: string) {
    this.searchTerm.set(value);
    this.page.set(1);
  }

  searchBarChanged(filters: SearchBarFilters) {
    this.searchTerm.set(
      typeof filters?.search === "string" ? filters.search.trim() : "",
    );
    this.selectedVendorIds.set(new Set(parseArray(filters?.vendor_ids)));
    this.serverStatusFilter.set(
      parseServerStatusFilter(filters?.server_status),
    );
    this.statusBoolFilters.set(
      normalizeBenchmarkFamilyFilters(filters?.status_bool),
    );
    this.benchmarkFamilyFilters.set(
      normalizeBenchmarkFamilyFilters(filters?.benchmark_families),
    );
    this.page.set(1);
  }

  selectPageSize(limit: number) {
    this.limit.set(limit);
    this.page.set(1);
    this.pageDropdown()?.hide();
  }

  goToPage(pageTarget: number) {
    const clampedPage = Math.max(1, Math.min(pageTarget, this.totalPages()));
    this.page.set(clampedPage);
  }

  readonly possiblePages = computed<number[]>(() => {
    const current = this.page();
    const total = this.totalPages();
    const min = Math.max(current - 1, 1);
    const max = Math.min(current + 1, total);
    return Array.from({ length: max - min + 1 }, (_, i) => i + min);
  });

  clearFilters() {
    this.selectedVendorIds.set(new Set());
    this.serverStatusFilter.set(DEFAULT_SERVER_STATUS);
    this.statusBoolFilters.set({ ...DEFAULT_STATUS_BOOL_FILTERS });
    this.benchmarkFamilyFilters.set({});
    this.searchTerm.set("");
    this.page.set(1);
    this.initializeSearchBar();
  }

  openFilterModal() {
    if (this.filterModalRef) {
      return;
    }

    const ref = this.modalDialog.open(this.filterModalTemplate());
    ref.closed.subscribe(() => {
      this.filterModalRef = null;
    });
    this.filterModalRef = ref;
  }

  toggleCategory(category: FilterCategory) {
    category.collapsed = !category.collapsed;
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
    const benchmarkCat = this.filterCategories.find(
      (cat) => cat.category_id === "benchmark",
    );
    if (benchmarkCat) benchmarkCat.collapsed = this.isCollapsed;
  }

  private async loadDebugData() {
    this.loadAbortController?.abort();
    const abortController = new AbortController();
    this.loadAbortController = abortController;

    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.toastService.removeToast(BENCHMARK_COVERAGE_ERROR_TOAST_ID);

    try {
      const requestParams = { signal: abortController.signal };
      const [debugResponse, vendorsResponse] = await Promise.all([
        this.keeperApi.getDebugInfo(requestParams),
        this.keeperApi.getVendors(requestParams),
      ]);

      if (this.destroyRef.destroyed || abortController.signal.aborted) {
        return;
      }

      this.vendorDebugData.set(debugResponse.body.vendors ?? []);
      this.serverDebugData.set(debugResponse.body.servers ?? []);
      this.benchmarkFamilies.set(
        [...(debugResponse.body.benchmark_families ?? [])].sort(),
      );
      this.vendors.set(vendorsResponse.body as Vendor[]);
      this.initializeSearchBar();
      this.toastService.removeToast(BENCHMARK_COVERAGE_ERROR_TOAST_ID);
    } catch (err) {
      if (
        isAbortError(err) ||
        this.destroyRef.destroyed ||
        abortController.signal.aborted
      ) {
        return;
      }

      this.errorMessage.set(
        "Failed to load benchmark data. Please try again later.",
      );
      this.toastService.showHttpError(err, {
        id: BENCHMARK_COVERAGE_ERROR_TOAST_ID,
        title: "Failed to load benchmark data.",
        body: "Please try again later.",
      });
    } finally {
      if (this.loadAbortController === abortController) {
        this.loadAbortController = null;
      }
      if (!this.destroyRef.destroyed && !abortController.signal.aborted) {
        this.isLoading.set(false);
      }
    }
  }

  private buildSearchParameters(): SearchParameter[] {
    return [
      {
        name: "search",
        schema: {
          title: "Search vendor or API reference",
          category_id: "vendor",
          type: "string",
        },
        modelValue: this.searchTerm(),
      },
      {
        name: "vendor_ids",
        schema: {
          title: "Vendors",
          category_id: "vendor",
          type: "array",
          enum: this.vendorFilterOptions().map((vendor) => ({
            key: vendor.vendorId,
            value: vendor.label,
          })),
        },
        modelValue: Array.from(this.selectedVendorIds()),
      },
      {
        name: "server_status",
        schema: {
          title: "Status",
          category_id: "status",
          type: "string",
          filter_mode: "single_radio",
          default: DEFAULT_SERVER_STATUS,
          enum: [
            { key: "all", value: "Any" },
            { key: "active", value: "Active" },
            { key: "inactive", value: "Inactive" },
          ],
        },
        modelValue: this.serverStatusFilter(),
      },
      {
        name: "status_bool",
        schema: {
          title: "Properties",
          category_id: "status",
          type: "array",
          filter_mode: "tri_state_boolean",
          default: DEFAULT_STATUS_BOOL_FILTERS,
          enum: [
            { key: "has_price", value: "Has price" },
            { key: "has_hw_info", value: "Has hardware discovery" },
            { key: "has_any_benchmark", value: "Has any benchmark" },
            { key: "has_all_benchmarks", value: "Has all benchmarks" },
          ],
        },
        modelValue: { ...this.statusBoolFilters() },
      },
      {
        name: "benchmark_families",
        schema: {
          title: "Specific benchmarks",
          category_id: "benchmark",
          type: "array",
          filter_mode: "tri_state_boolean",
          enum: this.benchmarkFamilies().map((family) => ({
            key: family,
            value: `Has ${family}`,
          })),
        },
        modelValue: { ...this.benchmarkFamilyFilters() },
      },
    ];
  }

  private initializeSearchBar() {
    this.searchParameters.set(this.buildSearchParameters());
  }

  getBenchmarkRawDataUrl(
    vendorId: string,
    apiReference: string,
    benchmarkFamily: string,
  ): string {
    const dirMapping: Record<string, string> = {
      llm_speed: "llm",
      stress_ng: "stressngfull",
    };
    const dir = dirMapping[benchmarkFamily] ?? benchmarkFamily;
    return `${this.INSPECTOR_DATA_ROOT_URL}/${vendorId}/${apiReference}/0/${dir}`;
  }
}
