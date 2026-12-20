import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from "@angular/core/testing";
import { ActivatedRoute } from "@angular/router";
import { BehaviorSubject } from "rxjs";

import { ServerDetails } from "./server-details";
import { KeeperAPI } from "../../services/keeper-api";
import { Toast } from "../../services/toast";
import { ResponseStatus } from "../../services/response-status";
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

  it("clears stale server details before showing a failed route load", fakeAsync(() => {
    const toastService = TestBed.inject(Toast);
    const showHttpError = spyOn(toastService, "showHttpError");
    const setNotFound = spyOn(TestBed.inject(ResponseStatus), "setNotFound");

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
    expect(setNotFound).toHaveBeenCalledTimes(1);
    expect(showHttpError).toHaveBeenCalledWith(
      jasmine.objectContaining({ status: 404 }),
      jasmine.objectContaining({
        id: SERVER_DETAILS_ERROR_TOAST_ID,
        title: "Failed to load server details.",
      }),
    );
  }));
});
