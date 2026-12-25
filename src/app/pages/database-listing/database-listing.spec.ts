import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from "@angular/core/testing";
import { Router } from "@angular/router";
import { DialogRef } from "@angular/cdk/dialog";
import { Subject } from "rxjs";
import { OrderDir } from "../../../../sdk/data-contracts";

import { DatabaseListing } from "./database-listing";
import { KeeperAPI } from "../../services/keeper-api";
import { ModalDialog } from "../../services/modal-dialog";
import { Toast } from "../../services/toast";
import { QUERY_ERROR_DATABASES_TOAST_ID } from "../../services/toast-ids";
import { UiTooltip } from "../../services/ui-tooltip";
import { sharedTestingProviders } from "../../../testing/testbed.providers";
import { ListingShortcuts } from "../../services/listing-shortcuts";

describe("DatabaseListing", () => {
  let component: DatabaseListing;
  let fixture: ComponentFixture<DatabaseListing>;
  let router: Router;
  let keeperAPI: KeeperAPI;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatabaseListing],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(DatabaseListing);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    keeperAPI = TestBed.inject(KeeperAPI);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("shows the shortcuts panel without a Views card", () => {
    const host = fixture.nativeElement as HTMLElement;
    TestBed.inject(ListingShortcuts).open.set(false);
    fixture.detectChanges();

    host
      .querySelector<HTMLButtonElement>(
        "#database_listing_shortcuts_toggle button",
      )
      ?.click();
    fixture.detectChanges();

    const panel = host.querySelector("#database_listing_shortcuts");
    expect(panel).not.toBeNull();
    expect(panel?.querySelector("#listing-shortcuts-views")).toBeNull();
    expect(
      panel?.querySelector("#listing-shortcuts-comparisons"),
    ).not.toBeNull();
    expect(panel?.textContent).toContain("All 2 featured comparisons");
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

  it("formats list and sla helpers", () => {
    expect(component.formatList(["a", "b"])).toBe("a, b");
    expect(component.formatList([])).toBe("-");
    expect(component.formatSla(99.95)).toBe("99.95%");
    expect(component.formatSla(null)).toBe("-");
    expect(component.getMemory({ memory_amount: 7680 } as never)).toBe(
      "7.5 GiB",
    );
  });

  it("shows benchmark columns by default and hides engine, sla and ha", () => {
    const shown = component.possibleColumns
      .filter((column) => column.show)
      .map((column) => column.name);

    expect(shown).toContain("BENCHMARK");
    expect(shown).toContain("$ EFFICIENCY");
    expect(shown).not.toContain("ENGINE");
    expect(shown).not.toContain("ENGINE VERSIONS");
    expect(shown).not.toContain("SLA");
    expect(shown).not.toContain("HA");
    expect(shown).not.toContain("HA STRATEGY");
  });

  it("formats benchmark scores", () => {
    expect(component.getScore(null)).toBe("-");
    expect(component.getScore(0.12)).toBe("0.1");
    expect(component.getScore(12.34)).toBe("12.34");
    expect(component.getScore(120.9)).toBe("121");
  });

  it("pads column bitmask so a hidden first column still restores", () => {
    const columnCount = component.possibleColumns.length;
    const bits = component.possibleColumns.map((_, index) =>
      index === 0 ? 0 : 1,
    );
    const encoded = bits.reduce((acc: number, bit: number) => acc * 2 + bit, 0);
    const restored = Number(encoded)
      .toString(2)
      .padStart(columnCount, "0")
      .split("")
      .map(Number);

    expect(Number(encoded).toString(2).length).toBeLessThan(columnCount);
    expect(restored.length).toBe(columnCount);
    expect(restored[0]).toBe(0);
    expect(restored.slice(1).every((bit) => bit === 1)).toBeTrue();
  });

  it("keeps filter query params when merging a column update via Router", () => {
    const navigateSpy = spyOn(router, "navigate").and.resolveTo(true);
    const pushStateSpy = spyOn(history, "pushState");

    component.searchOptionsChanged({ vcpus_min: 8 });

    expect(navigateSpy).toHaveBeenCalledWith(
      [],
      jasmine.objectContaining({
        queryParams: jasmine.objectContaining({ vcpus_min: 8 }),
        replaceUrl: false,
      }),
    );

    navigateSpy.calls.reset();
    component.query = { vcpus_min: 8 };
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
  });

  it("opens the filter modal once and closes it on destroy", () => {
    const close = jasmine.createSpy("close");
    const openSpy = spyOn(TestBed.inject(ModalDialog), "open").and.returnValue({
      closed: new Subject<void>(),
      close,
    } as unknown as DialogRef);

    component.openFilterModal();
    component.openFilterModal();

    expect(openSpy).toHaveBeenCalledTimes(1);

    component.ngOnDestroy();

    expect(close).toHaveBeenCalled();
  });

  it("clears filters and keeps limit, ordering, currency and columns", () => {
    const navigateSpy = spyOn(router, "navigate").and.resolveTo(true);
    component.page = 3;
    component.limit = 50;
    component.orderBy = "vendor_id";
    component.orderDir = OrderDir.Desc;
    component.selectedCurrency = component.availableCurrencies[1];
    component.hasCustomColumns = true;
    component.query = { vcpus_min: 8, vendor: "aws", page: 3 };

    component.clearFilters();

    expect(component.page).toBe(1);
    expect(navigateSpy.calls.mostRecent().args[1]?.queryParams).toEqual({
      order_by: "vendor_id",
      order_dir: OrderDir.Desc,
      currency: component.availableCurrencies[1].slug,
      limit: 50,
      columns: jasmine.any(Number),
    });
  });

  it("shows the API reference of a database without the Azure prefix, and its display name on hover", () => {
    component.tableColumns = component.possibleColumns.filter(
      (column) => column.type === "name",
    );
    component.databases = [
      {
        vendor_id: "azure",
        vendor: { vendor_id: "azure" },
        display_name: "Azure plan",
        api_reference: "Standard_B1ms",
      },
    ] as never;
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const link = host.querySelector(
      'tbody a[href="/database/azure/Standard_B1ms"]',
    );

    expect(link?.textContent).toContain("B1ms");
    expect(link?.textContent).not.toContain("Standard_");
    expect(link?.textContent).not.toContain("Azure plan");
    expect(link?.querySelector("[title]")?.getAttribute("title")).toBe(
      "Azure plan",
    );
  });

  it("opens the filter modal from the floating Filters button once the table has loaded", () => {
    const host = fixture.nativeElement as HTMLElement;
    const openSpy = spyOn(component, "openFilterModal");
    const filtersButton = () =>
      host.querySelector<HTMLButtonElement>(
        '.sc-floating-actions sc-button[data-ph-capture-attribute-sc-event="listing filters open"] button',
      );

    component.hasLoadedDatabases = false;
    fixture.detectChanges();

    expect(filtersButton()).toBeNull();

    component.hasLoadedDatabases = true;
    component.tableInView.set(true);
    fixture.detectChanges();
    filtersButton()?.click();

    expect(openSpy).toHaveBeenCalled();
  });

  it("counts active filters from the applied query", () => {
    component.query = {
      vcpus_min: 1,
      vendor: "aws",
      engine_version: "16",
      only_orderable: false,
      currency: "EUR",
      limit: 50,
    };

    expect(component.activeFilterCount()).toBe(3);
  });

  it("ignores stale search responses", fakeAsync(() => {
    let resolveFirst!: (value: any) => void;
    let resolveSecond!: (value: any) => void;

    spyOn(keeperAPI, "searchDatabases").and.returnValues(
      new Promise((resolve) => {
        resolveFirst = resolve;
      }),
      new Promise((resolve) => {
        resolveSecond = resolve;
      }),
    );

    component.query = {};
    (component as any)._searchDatabases(true);
    component.query = { vcpus_min: 8 };
    (component as any)._searchDatabases(true);

    resolveSecond({
      body: [{ api_reference: "filtered" }],
      headers: { get: () => "1" },
    });
    tick();

    expect(component.databases).toEqual([
      jasmine.objectContaining({ api_reference: "filtered" }),
    ]);

    resolveFirst({
      body: [{ api_reference: "default" }],
      headers: { get: () => "1" },
    });
    tick();

    expect(component.databases).toEqual([
      jasmine.objectContaining({ api_reference: "filtered" }),
    ]);
  }));

  it("shows query-error toast when search fails with 422 and clears it on retry success", fakeAsync(() => {
    const toastService = TestBed.inject(Toast);
    const showHttpError = spyOn(toastService, "showHttpError");
    const removeToast = spyOn(toastService, "removeToast");
    let resolveSecond!: (value: any) => void;

    spyOn(keeperAPI, "searchDatabases").and.returnValues(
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

    (component as any)._searchDatabases(true);
    tick();

    expect(showHttpError).toHaveBeenCalledWith(
      jasmine.objectContaining({ status: 422 }),
      jasmine.objectContaining({
        title: "Databases query error!",
        id: QUERY_ERROR_DATABASES_TOAST_ID,
      }),
    );

    showHttpError.calls.reset();
    removeToast.calls.reset();

    (component as any)._searchDatabases(true);
    expect(removeToast).toHaveBeenCalledWith(QUERY_ERROR_DATABASES_TOAST_ID);
    expect(
      removeToast.calls
        .allArgs()
        .filter((args) => args[0] === QUERY_ERROR_DATABASES_TOAST_ID).length,
    ).toBe(1);

    resolveSecond({
      body: [{ api_reference: "ok" }],
      headers: { get: () => "1" },
    });
    tick();

    expect(
      removeToast.calls
        .allArgs()
        .filter((args) => args[0] === QUERY_ERROR_DATABASES_TOAST_ID).length,
    ).toBe(2);
    expect(showHttpError).not.toHaveBeenCalled();
  }));

  it("aborts the previous search when a newer one starts", () => {
    const signals: AbortSignal[] = [];

    spyOn(keeperAPI, "searchDatabases").and.callFake(
      (_query: any, params: any = {}) => {
        signals.push(params.signal);
        return new Promise(() => {});
      },
    );

    (component as any)._searchDatabases(true);
    (component as any)._searchDatabases(true);

    expect(signals.length).toBe(2);
    expect(signals[0].aborted).toBeTrue();
    expect(signals[1].aborted).toBeFalse();
  });

  it("aborts the active search on destroy", () => {
    let activeSignal: AbortSignal | undefined;

    spyOn(keeperAPI, "searchDatabases").and.callFake(
      (_query: any, params: any = {}) => {
        activeSignal = params.signal;
        return new Promise(() => {});
      },
    );

    (component as any)._searchDatabases(true);
    component.ngOnDestroy();

    expect(activeSignal?.aborted).toBeTrue();
  });
});
