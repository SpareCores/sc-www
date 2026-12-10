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
  vendor: "Amazon EC2",
  configuration: { uuid: "example" },
  children: [
    {
      id: "cpu:0",
      class: "processor",
      description: "CPU",
      product: "Intel Xeon",
      vendor: "Intel",
      units: "Hz",
      size: 3000000000,
      configuration: { cores: "24", threads: "48" },
      capabilities: { avx: true },
      children: [
        {
          id: "cache:0",
          class: "memory",
          description: "L3 cache",
          units: "bytes",
          size: 37486592,
        },
      ],
    },
    {
      id: "cpu:1",
      class: "processor",
      description: "CPU",
      product: "Intel Xeon",
      vendor: "Intel",
      configuration: { cores: "24", threads: "48" },
    },
    {
      id: "memory",
      class: "memory",
      description: "System Memory",
      units: "bytes",
      size: 824633720832,
      children: [
        {
          id: "bank:0",
          class: "memory",
          description: "DIMM",
          units: "bytes",
          size: 412316860416,
        },
        {
          id: "bank:1",
          class: "memory",
          description: "DIMM",
          units: "bytes",
          size: 412316860416,
        },
      ],
    },
    {
      id: "nvme",
      class: "storage",
      description: "NVMe device",
      product: "Elastic Block Store",
      vendor: "Amazon",
      units: "bytes",
      size: 107374182400,
      logicalname: "/dev/nvme0",
    },
    {
      id: "network",
      class: "network",
      description: "Ethernet interface",
      product: "Elastic Network Adapter",
      logicalname: "ens5",
    },
    {
      id: "display",
      class: "display",
      description: "VGA compatible controller",
      product: "Amazon.com, Inc.",
    },
    {
      id: "vendor-device",
      class: "accelerator",
      description: "Vendor accelerator",
      size: 42,
      units: "widgets",
      custom: { revision: "one" },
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

  it("shows a summary and categorized hardware while retaining the raw tree", () => {
    setup("browser");

    httpMock.expectOne(LSHW_URL).flush(LSHW_DATA);
    fixture.detectChanges();

    expect(treeExists).toHaveBeenCalledWith(true);
    expect(host().textContent).toContain("m7i.large");
    expect(host().textContent).toContain("2 processors");
    expect(host().textContent).toContain("48 cores");
    expect(host().textContent).toContain("96 threads");
    expect(host().textContent).toContain("768 GiB");
    expect(host().textContent).toContain("Processors");
    expect(host().textContent).toContain("Cores (configuration)");
    expect(host().textContent).toContain("Threads (configuration)");
    expect(host().textContent).toContain("Memory");
    expect(host().textContent).toContain("Graphics");
    expect(host().textContent).toContain("Other devices");
    expect(host().textContent).toContain("Vendor accelerator");
    expect(host().textContent).toContain("42 widgets");
    expect(host().textContent).toContain("Raw hardware hierarchy");
    expect(host().textContent).toContain("uuid: example");
    expect(host().textContent).toContain("avx: true");
    expect(
      host().querySelector("details.lshw-raw-tree")?.hasAttribute("open"),
    ).toBeFalse();

    host()
      .querySelector<HTMLButtonElement>(".lshw-fullscreen-button button")
      ?.click();
    fixture.detectChanges();

    const modal = document.querySelector("#lshw-modal");
    expect(modal).not.toBeNull();
    expect(modal?.textContent).toContain("Raw hardware hierarchy");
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
