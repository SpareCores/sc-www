import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from "@angular/core/testing";
import { Location } from "@angular/common";
import { ActivatedRoute, Router } from "@angular/router";
import { BehaviorSubject } from "rxjs";

import { ServerDetails } from "./server-details";
import { KeeperAPI } from "../../services/keeper-api";
import { Toast } from "../../services/toast";
import { SERVER_DETAILS_ERROR_TOAST_ID } from "../../services/toast-ids";
import { sharedTestingProviders } from "../../../testing/testbed.providers";

describe("ServerDetails", () => {
  let component: ServerDetails;
  let fixture: ComponentFixture<ServerDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServerDetails],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(ServerDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});

describe("ServerDetails route reloads", () => {
  let component: ServerDetails;
  let fixture: ComponentFixture<ServerDetails>;
  let keeperAPI: jasmine.SpyObj<KeeperAPI>;
  const params$ = new BehaviorSubject({ vendor: "aws", id: "old" });

  beforeEach(async () => {
    const pending = () => new Promise(() => {});

    keeperAPI = jasmine.createSpyObj<KeeperAPI>("KeeperAPI", [
      "getServerMeta",
      "getServerBenchmarkMeta",
      "getServerSimilarServers",
      "getServerPrices",
      "getServerBenchmark",
      "getServerV2",
      "getVendors",
      "getRegions",
      "getZones",
      "getStorages",
      "getServerDescriptions",
    ]);

    keeperAPI.getServerMeta.and.returnValues(
      Promise.resolve({ body: { fields: [] } }),
      pending(),
    );
    keeperAPI.getServerBenchmarkMeta.and.returnValues(
      Promise.resolve({ body: [] }),
      pending(),
    );
    keeperAPI.getServerSimilarServers.and.returnValues(
      Promise.resolve({ body: [] }),
      Promise.resolve({ body: [] }),
      pending(),
      pending(),
    );
    keeperAPI.getServerPrices.and.returnValues(
      Promise.resolve({ body: [] }),
      pending(),
    );
    keeperAPI.getServerBenchmark.and.returnValues(
      Promise.resolve({ body: [] }),
      pending(),
    );
    let serverV2Calls = 0;
    keeperAPI.getServerV2.and.callFake(() => {
      serverV2Calls += 1;
      if (serverV2Calls === 1) {
        return Promise.resolve({
          body: {
            vendor_id: "aws",
            api_reference: "old",
            display_name: "Old Server",
            description: "general purpose",
            vcpus: 4,
            memory_amount: 8192,
            storage_size: 100,
            server_id: "aws.old",
            status: "planned-for-retirement",
            retirement_date: "2027-03-31",
          },
        });
      }
      return Promise.reject({ status: 404 });
    });
    keeperAPI.getVendors.and.returnValues(
      Promise.resolve({
        body: [
          {
            vendor_id: "aws",
            name: "AWS",
            homepage: "",
            status_page: "",
            logo: "",
            country_id: "us",
          },
        ],
      }),
      pending(),
    );
    keeperAPI.getRegions.and.returnValues(
      Promise.resolve({ body: [] }),
      pending(),
    );
    keeperAPI.getZones.and.returnValues(
      Promise.resolve({ body: [] }),
      pending(),
    );
    keeperAPI.getStorages.and.returnValues(
      Promise.resolve({ body: [] }),
      pending(),
    );
    keeperAPI.getServerDescriptions.and.returnValue(
      Promise.resolve({ body: null }),
    );

    await TestBed.configureTestingModule({
      imports: [ServerDetails],
      providers: [
        ...sharedTestingProviders,
        {
          provide: ActivatedRoute,
          useValue: {
            params: params$.asObservable(),
            snapshot: { queryParams: {} },
          },
        },
        {
          provide: KeeperAPI,
          useValue: keeperAPI,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ServerDetails);
    component = fixture.componentInstance;
  });

  it("links the retirement banner to similar servers without benchmark data", fakeAsync(() => {
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const banner: HTMLElement =
      fixture.nativeElement.querySelector("[role='alert']");
    expect(banner.textContent).toContain("planned for retirement");
    expect(banner.textContent).toContain("2027-03-31");
    expect(banner.querySelector("a[href*='#similar_servers']")).not.toBeNull();
    expect(banner.querySelector("a[href*='/advisor']")).toBeNull();
  }));

  it("offers only the specs option for similar servers without benchmark data", fakeAsync(() => {
    fixture.detectChanges();
    tick();

    expect(component.availableSimilarOptions.map((o) => o.key)).toEqual([
      "bySpecs",
    ]);
  }));

  it("clears stale server details before showing a failed route load", fakeAsync(() => {
    const toastService = TestBed.inject(Toast);
    const showHttpError = spyOn(toastService, "showHttpError");

    fixture.detectChanges();
    tick();

    expect(component.serverDetails.display_name).toBe("Old Server");

    params$.next({ vendor: "aws", id: "missing" });

    expect((component as any).serverDetails).toBeUndefined();
    expect(component.isLoading).toBeTrue();

    tick();

    expect((component as any).serverDetails).toBeUndefined();
    expect(component.keeperResponseErrorMsg).toBe(
      "The requested server was not found.",
    );
    expect(showHttpError).toHaveBeenCalledWith(
      jasmine.objectContaining({ status: 404 }),
      jasmine.objectContaining({
        id: SERVER_DETAILS_ERROR_TOAST_ID,
        title: "Failed to load server details.",
      }),
    );
  }));
});

describe("ServerDetails similar servers options", () => {
  let keeperAPI: jasmine.SpyObj<KeeperAPI>;
  let queryParams: Record<string, string>;

  const setup = (benchmarks: { benchmark_id: string; score: number }[]) => {
    keeperAPI.getServerBenchmark.and.returnValue(
      Promise.resolve({ body: benchmarks }) as never,
    );
    const fixture = TestBed.createComponent(ServerDetails);
    fixture.detectChanges();
    tick();
    return fixture.componentInstance;
  };

  beforeEach(async () => {
    queryParams = {};
    keeperAPI = jasmine.createSpyObj<KeeperAPI>("KeeperAPI", [
      "getServerMeta",
      "getServerBenchmarkMeta",
      "getServerSimilarServers",
      "getServerPrices",
      "getServerBenchmark",
      "getServerV2",
      "getVendors",
      "getRegions",
      "getZones",
      "getStorages",
      "getServerDescriptions",
    ]);
    const empty = Promise.resolve({ body: [] }) as never;
    keeperAPI.getServerMeta.and.returnValue(
      Promise.resolve({ body: { fields: [] } }) as never,
    );
    keeperAPI.getServerBenchmarkMeta.and.returnValue(empty);
    keeperAPI.getServerSimilarServers.and.returnValue(empty);
    keeperAPI.getServerPrices.and.returnValue(empty);
    keeperAPI.getServerV2.and.returnValue(
      Promise.resolve({
        body: {
          vendor_id: "aws",
          api_reference: "m5.large",
          display_name: "m5.large",
          description: "general purpose",
          vcpus: 2,
          memory_amount: 8192,
          storage_size: 0,
          server_id: "aws.m5.large",
          status: "active",
        },
      }) as never,
    );
    keeperAPI.getVendors.and.returnValue(
      Promise.resolve({
        body: [
          {
            vendor_id: "aws",
            name: "AWS",
            homepage: "",
            status_page: "",
            logo: "",
            country_id: "us",
          },
        ],
      }) as never,
    );
    keeperAPI.getRegions.and.returnValue(empty);
    keeperAPI.getZones.and.returnValue(empty);
    keeperAPI.getStorages.and.returnValue(empty);
    keeperAPI.getServerDescriptions.and.returnValue(
      Promise.resolve({ body: null }) as never,
    );

    await TestBed.configureTestingModule({
      imports: [ServerDetails],
      providers: [
        ...sharedTestingProviders,
        {
          provide: ActivatedRoute,
          useValue: {
            params: new BehaviorSubject({ vendor: "aws", id: "m5.large" }),
            snapshot: {
              get queryParams() {
                return queryParams;
              },
              fragment: null,
            },
          },
        },
        { provide: KeeperAPI, useValue: keeperAPI },
      ],
    }).compileComponents();
  });

  it("offers all options for a server with a CPU performance score", fakeAsync(() => {
    const component = setup([{ benchmark_id: "stress_ng:bestn", score: 1000 }]);

    expect(component.availableSimilarOptions.map((o) => o.key)).toEqual([
      "bySpecs",
      "byScore",
      "byPerformancePerPrice",
    ]);
  }));

  it("offers all options for a server with a CPU performance score of 0", fakeAsync(() => {
    const component = setup([{ benchmark_id: "stress_ng:bestn", score: 0 }]);

    expect(component.availableSimilarOptions.length).toBe(3);
  }));

  it("selects the similar category from the URL when it is available", fakeAsync(() => {
    queryParams = { similarCategory: "byScore" };

    const component = setup([{ benchmark_id: "stress_ng:bestn", score: 1000 }]);

    expect(component.selectedSimilarOption.key).toBe("byScore");
    expect(keeperAPI.getServerSimilarServers).toHaveBeenCalledWith(
      "aws",
      "m5.large",
      "score",
      7,
      jasmine.anything(),
    );
  }));

  it("falls back to specs and cleans the URL without benchmark data", fakeAsync(() => {
    queryParams = { similarCategory: "byScore" };
    spyOnProperty(TestBed.inject(Router), "url").and.returnValue(
      "/server/aws/m5.large?similarCategory=byScore&tag=a&tag=b#similar_servers",
    );
    const replaceState = spyOn(TestBed.inject(Location), "replaceState");

    const component = setup([]);

    expect(component.selectedSimilarOption.key).toBe("bySpecs");
    expect(replaceState).toHaveBeenCalledWith(
      "/server/aws/m5.large?tag=a&tag=b#similar_servers",
    );
  }));
});
