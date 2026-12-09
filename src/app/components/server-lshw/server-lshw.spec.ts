import { PLATFORM_ID } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { HttpTestingController } from "@angular/common/http/testing";
import { ServerLshw } from "./server-lshw";
import { sharedTestingProviders } from "../../../testing/testbed.providers";

const LSHW_URL =
  "https://cdn.jsdelivr.net/gh/SpareCores/sc-inspector-data@main/data/aws/m7i.large/0/lshw/stdout";
const LSHW_DATA = {
  id: "system",
  class: "system",
  description: "Computer",
  product: "m7i.large",
  configuration: { uuid: "example" },
  children: [
    {
      id: "cpu:0",
      class: "processor",
      description: "CPU",
      capabilities: { avx: true },
    },
  ],
};

describe("ServerLshw", () => {
  let component: ServerLshw;
  let fixture: ComponentFixture<ServerLshw>;
  let httpMock: HttpTestingController;
  let treeExists: jasmine.Spy;

  function setup(platform: "browser" | "server"): void {
    TestBed.configureTestingModule({
      imports: [ServerLshw],
      providers: [
        ...sharedTestingProviders,
        { provide: PLATFORM_ID, useValue: platform },
      ],
    });

    fixture = TestBed.createComponent(ServerLshw);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    treeExists = jasmine.createSpy("treeExists");
    component.treeExists.subscribe(treeExists);
    fixture.componentRef.setInput("vendorId", "aws");
    fixture.componentRef.setInput("apiReference", "m7i.large");
    fixture.detectChanges();
  }

  const host = (): HTMLElement => fixture.nativeElement;

  afterEach(() => {
    httpMock.verify();
  });

  it("does not request hardware data during server rendering", () => {
    setup("server");

    httpMock.expectNone(LSHW_URL);
    expect(component.isLoading()).toBeTrue();
  });

  it("renders the raw hardware hierarchy and its nested attributes", () => {
    setup("browser");

    httpMock.expectOne(LSHW_URL).flush(LSHW_DATA);
    fixture.detectChanges();

    expect(treeExists).toHaveBeenCalledWith(true);
    expect(host().textContent).toContain("Computer (system)");
    expect(host().textContent).toContain("configuration");
    expect(host().textContent).toContain("uuid: example");
    expect(host().textContent).toContain("CPU (processor)");
    expect(host().textContent).toContain("avx: true");
  });

  it("hides the tree when the hardware data is not available", () => {
    setup("browser");

    httpMock
      .expectOne(LSHW_URL)
      .flush("", { status: 404, statusText: "Not Found" });
    fixture.detectChanges();

    expect(treeExists).toHaveBeenCalledWith(false);
    expect(component.hasError()).toBeTrue();
  });
});
