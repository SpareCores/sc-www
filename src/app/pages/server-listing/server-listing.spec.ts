import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from "@angular/core/testing";
import {
  ActivatedRoute,
  ParamMap,
  Params,
  Router,
  convertToParamMap,
} from "@angular/router";
import { BehaviorSubject, Subject, of } from "rxjs";
import { DialogRef } from "@angular/cdk/dialog";
import { OrderDir } from "../../../../sdk/data-contracts";

import { ServerListing } from "./server-listing";
import { KeeperAPI } from "../../services/keeper-api";
import { Toast } from "../../services/toast";
import {
  BAD_BENCHMARK_URL_TOAST_ID,
  QUERY_ERROR_SERVERS_TOAST_ID,
  SERVER_LISTING_BENCHMARK_ERROR_TOAST_ID,
} from "../../services/toast-ids";
import { UiTooltip } from "../../services/ui-tooltip";
import { ModalDialog } from "../../services/modal-dialog";
import { areSearchParamsEqual } from "../../tools/listing-search-params";
import { sharedTestingProviders } from "../../../testing/testbed.providers";
import { ListingShortcuts } from "../../services/listing-shortcuts";

describe("ServerListing", () => {
  let component: ServerListing;
  let fixture: ComponentFixture<ServerListing>;
  let router: Router;
  let keeperAPI: KeeperAPI;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServerListing],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(ServerListing);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    keeperAPI = TestBed.inject(KeeperAPI);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("uses the shared tooltip service for column info tooltips", () => {
    const tooltipService = TestBed.inject(UiTooltip);
    const showSpy = spyOn(tooltipService, "show");
    const hideSpy = spyOn(tooltipService, "hide");
    const target = document.createElement("span");

    component.showTooltip(
      { currentTarget: target, target } as unknown as MouseEvent,
      "Tooltip content",
    );

    expect(component.tooltipContent).toBe("Tooltip content");
    expect(showSpy).toHaveBeenCalledOnceWith(
      component.tooltip.nativeElement,
      jasmine.any(Object),
    );

    component.hideTooltip();

    expect(hideSpy).toHaveBeenCalledOnceWith(component.tooltip.nativeElement);
  });

  it("cycles vendor ordering through desc, asc, and cleared state", () => {
    const vendorColumn = component.possibleColumns.find(
      (column) => column.name === "VENDOR",
    );
    const searchOptionsChangedSpy = spyOn(component, "searchOptionsChanged");

    expect(vendorColumn).toEqual(
      jasmine.objectContaining({
        show: false,
        orderField: "vendor_id",
      }),
    );

    component.toggleOrdering(vendorColumn!);

    expect(component.orderBy).toBe("vendor_id");
    expect(component.orderDir).toBe(OrderDir.Desc);

    component.toggleOrdering(vendorColumn!);

    expect(component.orderBy).toBe("vendor_id");
    expect(component.orderDir).toBe(OrderDir.Asc);

    component.toggleOrdering(vendorColumn!);

    expect(component.orderBy).toBeUndefined();
    expect(component.orderDir).toBeUndefined();
    expect(searchOptionsChangedSpy).toHaveBeenCalledTimes(3);
  });

  it("preserves falsy nested values and zero speeds in field helpers", () => {
    expect(
      component.getField(
        { server: { hw_virt: false } } as never,
        "server.hw_virt",
      ),
    ).toBeFalse();
    expect(
      component.getField(
        { server: { accelerator_count: 0 } } as never,
        "server.accelerator_count",
      ),
    ).toBe(0);
    expect(component.formatGbps(0)).toBe("0 Gbps");
  });

  it("keeps filter query params when merging a column update via Router", () => {
    const navigateSpy = spyOn(router, "navigate").and.resolveTo(true);
    const pushStateSpy = spyOn(history, "pushState");

    component.searchOptionsChanged({ vcpus_min: 105 });

    expect(navigateSpy).toHaveBeenCalledWith(
      [],
      jasmine.objectContaining({
        queryParams: jasmine.objectContaining({ vcpus_min: 105 }),
        replaceUrl: false,
      }),
    );
    const filterNavArgs = navigateSpy.calls.mostRecent().args[1] as {
      queryParamsHandling?: string;
    };
    expect(filterNavArgs.queryParamsHandling).toBeUndefined();

    navigateSpy.calls.reset();
    component.query = { vcpus_min: "105" } as any;
    component.refreshColumns(true);

    expect(pushStateSpy).not.toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(
      [],
      jasmine.objectContaining({
        queryParams: jasmine.objectContaining({ columns: jasmine.any(Number) }),
        queryParamsHandling: "merge",
        replaceUrl: true,
      }),
    );
    const columnNavArgs = navigateSpy.calls.mostRecent().args[1] as {
      queryParams?: Record<string, unknown>;
    };
    expect(columnNavArgs.queryParams?.["vcpus_min"]).toBeUndefined();
  });

  it("shows the API reference of a server without the Azure prefix, not its display name", () => {
    component.tableColumns = component.possibleColumns.filter(
      (column) => column.type === "name",
    );
    component.servers = [
      {
        vendor_id: "azure",
        vendor: { vendor_id: "azure" },
        display_name: "Azure plan",
        api_reference: "Standard_B2ats_v2",
      },
    ] as never;
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const link = host.querySelector(
      'tbody a[href="/server/azure/Standard_B2ats_v2"]',
    );

    expect(link?.textContent).toContain("B2ats_v2");
    expect(link?.textContent).not.toContain("Standard_");
    expect(link?.textContent).not.toContain("Azure plan");
  });

  it("shortens the processor and memory details of a row", () => {
    component.tableColumns = component.possibleColumns.filter((column) =>
      ["processor", "memory"].includes(column.type),
    );
    const server = {
      vendor_id: "aws",
      vendor: { vendor_id: "aws" },
      api_reference: "t3.nano",
      vcpus: 2,
      cpu_architecture: "x86_64",
      cpu_cores: 1,
      cpu_speed: 2.5,
      memory_amount: 512,
    };
    component.servers = [
      {
        ...server,
        server_id: "burstable",
        cpu_allocation: "Burstable",
        memory_speed: 2667,
        memory_generation: "DDR4",
      },
      {
        ...server,
        server_id: "dedicated",
        cpu_allocation: "Dedicated",
        memory_speed: 2667,
      },
      { ...server, server_id: "generation", memory_generation: "DDR5" },
    ] as never;
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const rows = Array.from(
      host.querySelectorAll("#servers_table tbody tr"),
      (row) => row.textContent?.replace(/\s+/g, " "),
    );

    expect(rows[0]).toContain("1 × 2.5 GHz (Burstable)");
    expect(rows[0]).toContain("DDR4-2667");
    expect(rows[1]).toContain("1 cores @ 2.5 GHz");
    expect(rows[1]).toContain("2667 MHz");
    expect(rows[2]).toContain("DDR5");
  });

  it("opens the filter modal from the floating Filters button once the table has loaded", () => {
    const host = fixture.nativeElement as HTMLElement;
    const openSpy = spyOn(component, "openFilterModal");
    const filtersButton = () =>
      host.querySelector<HTMLButtonElement>(
        '.sc-floating-actions sc-button[data-ph-capture-attribute-sc-event="listing filters open"] button',
      );

    component.hasLoadedServers = false;
    fixture.detectChanges();

    expect(filtersButton()).toBeNull();

    component.hasLoadedServers = true;
    component.tableInView.set(true);
    fixture.detectChanges();
    filtersButton()?.click();

    expect(openSpy).toHaveBeenCalled();
  });

  it("shows the floating Filters button when only the end of a short table is in view", () => {
    const host = fixture.nativeElement as HTMLElement;
    component.hasLoadedServers = true;
    component.tableInView.set(false);
    component.tableEndInView.set(false);
    fixture.detectChanges();

    expect(host.querySelector(".sc-floating-actions")).toBeNull();

    component.tableEndInView.set(true);
    fixture.detectChanges();

    expect(host.querySelector(".sc-floating-actions")).not.toBeNull();
  });

  it("opens the filter modal once until it is closed", () => {
    const closed = new Subject<void>();
    const dialogRef = {
      closed,
      close: () => closed.next(),
    } as unknown as DialogRef;
    const modalDialog = TestBed.inject(ModalDialog);
    const openSpy = spyOn(modalDialog, "open").and.returnValue(dialogRef);

    component.openFilterModal();
    component.openFilterModal();

    expect(openSpy).toHaveBeenCalledTimes(1);

    closed.next();
    component.openFilterModal();

    expect(openSpy).toHaveBeenCalledTimes(2);
  });

  it("toggles the More ways to navigate panel from the header", () => {
    const host = fixture.nativeElement as HTMLElement;
    const toggle = () =>
      host.querySelector<HTMLButtonElement>(
        "#server_listing_shortcuts_toggle button",
      );
    TestBed.inject(ListingShortcuts).open.set(false);
    fixture.detectChanges();

    expect(host.querySelector("#server_listing_shortcuts")).toBeNull();
    expect(toggle()?.textContent).toContain("More ways to navigate");

    toggle()?.click();
    fixture.detectChanges();

    expect(host.querySelector("#server_listing_shortcuts")).not.toBeNull();
    expect(toggle()?.getAttribute("aria-expanded")).toBe("true");

    toggle()?.click();
    fixture.detectChanges();

    expect(host.querySelector("#server_listing_shortcuts")).toBeNull();
  });

  it("opens the phone shortcuts modal once until it is closed", () => {
    const closed = new Subject<void>();
    const dialogRef = {
      closed,
      close: () => closed.next(),
    } as unknown as DialogRef;
    const modalDialog = TestBed.inject(ModalDialog);
    const openSpy = spyOn(modalDialog, "open").and.returnValue(dialogRef);

    component.openShortcutsModal();
    component.openShortcutsModal();

    expect(openSpy).toHaveBeenCalledTimes(1);

    closed.next();
    component.openShortcutsModal();

    expect(openSpy).toHaveBeenCalledTimes(2);
  });

  it("clears filters and keeps limit, sort and currency", () => {
    const navigateSpy = spyOn(router, "navigate").and.resolveTo(true);
    component.query = { vcpus_min: "4", vendor: "aws", page: "3" };
    component.page = 3;
    component.limit = 50;
    component.orderBy = "vendor_id";
    component.orderDir = OrderDir.Desc;
    component.selectedCurrency = component.availableCurrencies[1];

    component.clearFilters();

    const navArgs = navigateSpy.calls.mostRecent().args[1] as {
      queryParams?: Record<string, unknown>;
    };
    expect(component.page).toBe(1);
    expect(navArgs.queryParams).toEqual(
      jasmine.objectContaining({
        limit: 50,
        order_by: "vendor_id",
        order_dir: OrderDir.Desc,
        currency: "EUR",
      }),
    );
    expect(navArgs.queryParams?.["vcpus_min"]).toBeUndefined();
    expect(navArgs.queryParams?.["vendor"]).toBeUndefined();
    expect(navArgs.queryParams?.["page"]).toBeUndefined();
  });

  it("counts active filters from the current query", () => {
    component.query = {
      vcpus_min: "4",
      vendor: ["aws", "gcp"],
      limit: "50",
      order_by: "vendor_id",
    };

    expect(component.activeFilterCount()).toBe(3);

    component.query = { limit: "50" };

    expect(component.activeFilterCount()).toBe(0);
  });

  it("treats column-only URL changes as equal search state", () => {
    expect(
      areSearchParamsEqual(
        { vcpus_min: "105", columns: "1" },
        { vcpus_min: "105", columns: "99" },
      ),
    ).toBeTrue();
  });

  it("ignores stale search responses", fakeAsync(() => {
    let resolveFirst!: (value: any) => void;
    let resolveSecond!: (value: any) => void;

    spyOn(keeperAPI, "searchServers").and.returnValues(
      new Promise((resolve) => {
        resolveFirst = resolve;
      }),
      new Promise((resolve) => {
        resolveSecond = resolve;
      }),
    );

    component.query = {};
    (component as any)._searchServers(true);
    component.query = { vcpus_min: "105" };
    (component as any)._searchServers(true);

    resolveSecond({
      body: [{ api_reference: "filtered" }],
      headers: { get: () => "1" },
    });
    tick();

    expect(component.servers).toEqual([
      jasmine.objectContaining({ api_reference: "filtered" }),
    ]);

    resolveFirst({
      body: [{ api_reference: "default" }],
      headers: { get: () => "1" },
    });
    tick();

    expect(component.servers).toEqual([
      jasmine.objectContaining({ api_reference: "filtered" }),
    ]);
  }));

  it("does not pushState when assigning the default benchmark config", () => {
    const pushStateSpy = spyOn(history, "pushState");
    const navigateSpy = spyOn(router, "navigate").and.resolveTo(true);

    component.selectedBenchmarkConfig = {
      benchmark_id: "stress_ng:bestn",
      config: "{}",
      benchmarkTemplate: { unit: "score" },
    };

    expect(pushStateSpy).not.toHaveBeenCalled();
    expect(navigateSpy).not.toHaveBeenCalled();
  });

  it("clears the bad benchmark toast when the benchmark query becomes valid or disappears", () => {
    const toastService = TestBed.inject(Toast);
    const showToast = spyOn(toastService, "show");
    const removeToast = spyOn(toastService, "removeToast");
    const matchingConfig = {
      benchmark_id: "stress_ng:bestn",
      config: "{}",
      benchmarkTemplate: { unit: "score" },
    };
    component.benchmarksConfigs = [matchingConfig];

    (component as any).syncSelectedBenchmarkConfig("not-valid-base64");

    expect(showToast).toHaveBeenCalledWith(
      jasmine.objectContaining({
        title: "Invalid URL",
        body: "Visit the Server Navigator page to select a benchmark.",
        id: BAD_BENCHMARK_URL_TOAST_ID,
      }),
    );

    const encodedBenchmark = btoa(
      JSON.stringify({
        id: matchingConfig.benchmark_id,
        config: matchingConfig.config,
      }),
    );
    removeToast.calls.reset();

    (component as any).syncSelectedBenchmarkConfig(encodedBenchmark);

    expect(component.selectedBenchmarkConfig).toEqual(matchingConfig);
    expect(removeToast).toHaveBeenCalledWith(BAD_BENCHMARK_URL_TOAST_ID);

    removeToast.calls.reset();
    (component as any).syncSelectedBenchmarkConfig(undefined);

    expect(removeToast).toHaveBeenCalledWith(BAD_BENCHMARK_URL_TOAST_ID);
  });

  it("shows query-error toast when search fails with 422 and clears it on retry success", fakeAsync(() => {
    const toastService = TestBed.inject(Toast);
    const showHttpError = spyOn(toastService, "showHttpError");
    const removeToast = spyOn(toastService, "removeToast");
    let resolveSecond!: (value: any) => void;

    spyOn(keeperAPI, "searchServers").and.returnValues(
      Promise.reject({
        status: 422,
        error: { detail: "Invalid filter" },
      }),
      new Promise((resolve) => {
        resolveSecond = resolve;
      }),
    );

    showHttpError.calls.reset();
    removeToast.calls.reset();

    (component as any)._searchServers(true);
    tick();

    expect(showHttpError).toHaveBeenCalledWith(
      jasmine.objectContaining({ status: 422 }),
      jasmine.objectContaining({
        title: "Servers query error!",
        id: QUERY_ERROR_SERVERS_TOAST_ID,
      }),
    );

    showHttpError.calls.reset();
    removeToast.calls.reset();

    (component as any)._searchServers(true);
    expect(removeToast).toHaveBeenCalledWith(QUERY_ERROR_SERVERS_TOAST_ID);
    expect(
      removeToast.calls
        .allArgs()
        .filter((args) => args[0] === QUERY_ERROR_SERVERS_TOAST_ID).length,
    ).toBe(1);

    resolveSecond({
      body: [{ api_reference: "ok" }],
      headers: { get: () => "1" },
    });
    tick();

    expect(
      removeToast.calls
        .allArgs()
        .filter((args) => args[0] === QUERY_ERROR_SERVERS_TOAST_ID).length,
    ).toBe(2);
    expect(showHttpError).not.toHaveBeenCalled();
  }));

  it("removes the bad benchmark toast on destroy", () => {
    const toastService = TestBed.inject(Toast);
    const removeToast = spyOn(toastService, "removeToast");

    component.ngOnDestroy();

    expect(removeToast).toHaveBeenCalledWith(BAD_BENCHMARK_URL_TOAST_ID);
  });
});

describe("ServerListing benchmark bootstrap", () => {
  let fixture: ComponentFixture<ServerListing>;
  let component: ServerListing;
  let keeperAPI: KeeperAPI;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServerListing],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(ServerListing);
    component = fixture.componentInstance;
    keeperAPI = TestBed.inject(KeeperAPI);

    spyOn(keeperAPI, "getServerBenchmarkMeta").and.callFake(() =>
      Promise.reject({ status: 500 }),
    );
    spyOn(keeperAPI, "getBenchmarkConfigs").and.returnValue(
      new Promise(() => {}),
    );
    spyOn(keeperAPI, "searchServers").and.resolveTo({
      body: [],
      headers: { get: () => "0" },
    } as never);
  });

  it("shows an error toast and searches without a benchmark when bootstrap fails", fakeAsync(() => {
    const toastService = TestBed.inject(Toast);
    const showHttpError = spyOn(toastService, "showHttpError");

    fixture.detectChanges();
    tick();

    expect(component.isLoading).toBeFalse();
    expect(showHttpError).toHaveBeenCalledWith(
      jasmine.objectContaining({ status: 500 }),
      jasmine.objectContaining({
        id: SERVER_LISTING_BENCHMARK_ERROR_TOAST_ID,
        title: "Failed to load server filters.",
      }),
    );
    expect(keeperAPI.searchServers).toHaveBeenCalledTimes(1);
    expect(
      (keeperAPI.searchServers as jasmine.Spy).calls.mostRecent().args[0]
        .benchmark_id,
    ).toBeUndefined();
  }));
});

describe("ServerListing query param handling", () => {
  let fixture: ComponentFixture<ServerListing>;
  let component: ServerListing;
  let keeperAPI: KeeperAPI;
  let queryParams: BehaviorSubject<Params>;
  let routeParamMap: ParamMap;

  const defaultConfig = {
    benchmark_id: "stress_ng:bestn",
    config: "{}",
    category: "CPU",
  };

  let benchmarkMeta: () => Promise<unknown>;

  beforeEach(async () => {
    queryParams = new BehaviorSubject<Params>({});
    routeParamMap = convertToParamMap({});
    benchmarkMeta = () =>
      Promise.resolve({
        body: [{ benchmark_id: "stress_ng:bestn", unit: "score" }],
      });

    await TestBed.configureTestingModule({
      imports: [ServerListing],
      providers: [
        ...sharedTestingProviders,
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams,
            params: of({}),
            snapshot: {
              queryParams: {},
              get paramMap() {
                return routeParamMap;
              },
            },
          },
        },
      ],
    }).compileComponents();

    keeperAPI = TestBed.inject(KeeperAPI);

    spyOn(keeperAPI, "getServerBenchmarkMeta").and.callFake(
      () => benchmarkMeta() as never,
    );
    spyOn(keeperAPI, "getBenchmarkConfigs").and.resolveTo({
      body: [defaultConfig],
    } as never);
    spyOn(keeperAPI, "searchServers").and.resolveTo({
      body: [],
      headers: { get: () => "0" },
    } as never);
    spyOn(TestBed.inject(Router), "navigate").and.resolveTo(true);
  });

  function create() {
    fixture = TestBed.createComponent(ServerListing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  function benchmarkColumn() {
    return component.possibleColumns.find(
      (column) => column.type === "benchmark",
    );
  }

  it("keeps the benchmark column hidden after unticking it", fakeAsync(() => {
    create();
    tick();

    expect(benchmarkColumn()?.show).toBeTrue();

    const columns = component.possibleColumns
      .map((column) => (column.type === "benchmark" ? 0 : column.show ? 1 : 0))
      .reduce((acc: number, bit) => acc * 2 + bit, 0);
    queryParams.next({ columns: String(columns) });
    tick();

    expect(benchmarkColumn()?.show).toBeFalse();
  }));

  function columnMask() {
    return component.possibleColumns
      .map((column) => (column.show ? 1 : 0))
      .reduce((acc: number, bit) => acc * 2 + bit, 0);
  }

  it("applies the special list columns when the URL mask does not fit", fakeAsync(() => {
    routeParamMap = convertToParamMap({ id: "retiring" });
    queryParams.next({ columns: "1" });
    create();
    tick();

    expect(columnMask()).toBe(
      Number(
        component.specialServerLists.find((list) => list.id === "retiring")
          ?.columns,
      ),
    );
    expect(component.hasCustomColumns).toBeFalse();
  }));

  it("resets to the default columns when a later URL mask does not fit", fakeAsync(() => {
    create();
    tick();
    const defaultMask = columnMask();

    queryParams.next({ columns: String(defaultMask - 1) });
    tick();
    expect(component.hasCustomColumns).toBeTrue();

    queryParams.next({ columns: "1" });
    tick();

    expect(columnMask()).toBe(defaultMask);
    expect(component.hasCustomColumns).toBeFalse();
  }));

  it("ignores a negative URL mask that would hide the name column", fakeAsync(() => {
    create();
    tick();
    const defaultMask = columnMask();

    queryParams.next({
      columns: String(-(2 ** (component.possibleColumns.length - 2))),
    });
    tick();

    expect(component.possibleColumns[0].show).toBeTrue();
    expect(columnMask()).toBe(defaultMask);
    expect(component.hasCustomColumns).toBeFalse();
  }));

  it("selects the default benchmark once a bad benchmark param is gone", fakeAsync(() => {
    const toastService = TestBed.inject(Toast);
    const showToast = spyOn(toastService, "show");
    const removeToast = spyOn(toastService, "removeToast");
    create();
    tick();

    queryParams.next({ benchmark: "not-valid-base64" });
    tick();

    expect(showToast).toHaveBeenCalledWith(
      jasmine.objectContaining({ id: BAD_BENCHMARK_URL_TOAST_ID }),
    );
    expect(component.selectedBenchmarkConfig).toBeNull();

    showToast.calls.reset();
    removeToast.calls.reset();
    queryParams.next({ vcpus_min: "2" });
    tick();

    expect(showToast).not.toHaveBeenCalledWith(
      jasmine.objectContaining({ id: BAD_BENCHMARK_URL_TOAST_ID }),
    );
    expect(removeToast).toHaveBeenCalledWith(BAD_BENCHMARK_URL_TOAST_ID);
    expect(component.selectedBenchmarkConfig?.benchmark_id).toBe(
      "stress_ng:bestn",
    );
  }));

  it("still searches on filter changes after benchmark bootstrap fails", fakeAsync(() => {
    benchmarkMeta = () => Promise.reject({ status: 500 });
    spyOn(TestBed.inject(Toast), "showHttpError");
    create();
    tick();

    (keeperAPI.searchServers as jasmine.Spy).calls.reset();
    queryParams.next({ vcpus_min: "2" });
    tick();

    expect(keeperAPI.searchServers).toHaveBeenCalledTimes(1);
  }));
});
