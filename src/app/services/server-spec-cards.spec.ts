import { TestBed } from "@angular/core/testing";

import { ServerSpecCards } from "./server-spec-cards";
import {
  IdNameAndDescriptionAndCategory,
  PriceUnit,
  Status,
  Storage,
  StorageType,
} from "../../../sdk/data-contracts";
import type { ExtendedServerPrice } from "../pages/server-details/server-details.types";

describe("ServerSpecCards", () => {
  let service: ServerSpecCards;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServerSpecCards);
  });

  it("formats hw virt with icons and dashes like the tables", () => {
    expect(service.getProperty({ hw_virt: true }, { id: "hw_virt" })).toBe(
      "check",
    );
    expect(service.getProperty({ hw_virt: false }, { id: "hw_virt" })).toBe(
      "x",
    );
    expect(service.getProperty({ hw_virt: "none" }, { id: "hw_virt" })).toBe(
      "-",
    );
  });

  it("keeps non hw virt booleans hidden", () => {
    expect(
      service.getProperty({ virtualization: true }, { id: "virtualization" }),
    ).toBeUndefined();
    expect(
      service.getProperty({ virtualization: false }, { id: "virtualization" }),
    ).toBeUndefined();
  });

  it("hides empty array properties", () => {
    expect(service.getProperty({ storages: [] }, { id: "storages" })).toBe(
      undefined,
    );
  });

  describe("compatible storage", () => {
    const storages: Storage[] = [
      {
        vendor_id: "gcp",
        storage_id: "1",
        name: "pd-zeta",
        description: "Zeta disk",
        storage_type: StorageType.Ssd,
        max_iops: 160000,
        max_throughput: 2400,
        min_size: 4,
        max_size: 70369,
        status: Status.Active,
      },
      {
        vendor_id: "gcp",
        storage_id: "2",
        name: "pd-alpha",
        description: null,
        storage_type: StorageType.Hdd,
      },
      {
        vendor_id: "aws",
        storage_id: "3",
        name: "gp3",
        description: null,
        storage_type: StorageType.Ssd,
      },
    ];

    it("only looks up storages of the server's vendor", () => {
      const lookup = service.buildStorageLookup(storages, "gcp");

      expect([...lookup.keys()]).toEqual(["1", "2"]);
    });

    it("hides the raw storage id rows from the resource sections", () => {
      const { resourceSections } = service.buildSections(
        {
          compatible_storage_ids: ["1"],
          bootable_storage_ids: ["1"],
          storage_size: 0,
        },
        [
          {
            id: "compatible_storage_ids",
            name: "Compatible Storage IDs",
            category: "storage",
          },
          {
            id: "bootable_storage_ids",
            name: "Bootable Storage IDs",
            category: "storage",
          },
          { id: "storage_size", name: "Storage Size", category: "storage" },
        ] as IdNameAndDescriptionAndCategory[],
      );

      expect(resourceSections[0].rows.map((row) => row.id)).toEqual([
        "storage_size",
      ]);
    });

    it("builds rows with bootable storages first", () => {
      const [section] = service.buildCompatibleStorageSections(
        {
          vendor_id: "gcp",
          compatible_storage_ids: ["2", "1"],
          bootable_storage_ids: ["1"],
        },
        service.buildStorageLookup(storages, "gcp"),
      );

      expect(section.columns?.length).toBe(7);
      expect(section.rows.map((row) => row.name)).toEqual([
        "pd-zeta",
        "pd-alpha",
      ]);
      expect(section.rows[0].values).toEqual([
        "SSD",
        "4 GB — 70.4 TB",
        "160,000",
        "2,400 MB/s",
        "check",
        "circle-check-big",
      ]);
      expect(section.centeredColumns).toEqual([5, 6]);
      expect(section.noWrap).toBeTrue();
      expect(section.rows[0].tooltips?.[0].content).toBe("Zeta disk");
      expect(section.rows[1].values[4]).toBe("x");
      expect(section.rows[1].values[5]).toBe("-");
    });

    it("marks inactive storages with a red status icon value", () => {
      const [section] = service.buildCompatibleStorageSections(
        { vendor_id: "gcp", compatible_storage_ids: ["1"] },
        service.buildStorageLookup(
          [{ ...storages[0], status: Status.Inactive }],
          "gcp",
        ),
      );

      expect(section.rows[0].values[5]).toBe("circle-x");
    });

    it("formats one-sided size ranges with a bound sign", () => {
      const [section] = service.buildCompatibleStorageSections(
        { vendor_id: "gcp", compatible_storage_ids: ["1", "2"] },
        service.buildStorageLookup(
          [
            { ...storages[0], max_size: null },
            { ...storages[1], min_size: null, max_size: 500 },
          ],
          "gcp",
        ),
      );

      expect(section.rows[0].values[1]).toBe("≤ 500 GB");
      expect(section.rows[1].values[1]).toBe("≥ 4 GB");
    });

    it("marks bootability as unknown when the bootable list is null", () => {
      const [section] = service.buildCompatibleStorageSections(
        {
          vendor_id: "gcp",
          compatible_storage_ids: ["2"],
          bootable_storage_ids: null,
        },
        service.buildStorageLookup(storages, "gcp"),
      );

      expect(section.rows[0].values[4]).toBe("-");
    });

    it("shows an unknown storage id only once", () => {
      const [section] = service.buildCompatibleStorageSections(
        { vendor_id: "gcp", compatible_storage_ids: ["unknown"] },
        service.buildStorageLookup(storages, "gcp"),
      );

      expect(section.rows[0].name).toBe("unknown");
      expect(section.rows[0].detail).toBeUndefined();
    });

    it("returns no sections without compatible storages", () => {
      const lookup = service.buildStorageLookup(storages, "gcp");

      expect(
        service.buildCompatibleStorageSections(
          { vendor_id: "gcp", compatible_storage_ids: null },
          lookup,
        ),
      ).toEqual([]);
      expect(
        service.buildCompatibleStorageSections(
          { vendor_id: "gcp", compatible_storage_ids: [] },
          lookup,
        ),
      ).toEqual([]);
    });
  });

  it("averages prices per region and sorts by ondemand price", () => {
    const price = (
      region_id: string,
      allocation: "spot" | "ondemand",
      value: number,
    ) =>
      ({
        vendor_id: "aws",
        region_id,
        zone_id: `${region_id}a`,
        server_id: "m5.large",
        operating_system: "linux",
        allocation,
        unit: PriceUnit.Hour,
        price: value,
        currency: "USD",
        status: Status.Active,
        region: { display_name: region_id, api_reference: region_id },
        zone: { display_name: `${region_id}a` },
      }) as ExtendedServerPrice;

    const regions = service.buildAvailabilityRegions([
      price("eu", "ondemand", 2),
      price("eu", "ondemand", 4),
      price("us", "ondemand", 1),
      price("us", "spot", 0.5),
    ]);

    expect(regions.map((region) => region.region_id)).toEqual(["us", "eu"]);
    expect(regions[1].ondemand.price).toBe(3);
    expect(regions[1].ondemand.min).toBe(2);
    expect(regions[1].ondemand.max).toBe(4);
    expect(regions[0].spot.price).toBe(0.5);
  });

  it("builds availability rows with formatted prices and inactive notes", () => {
    const [section] = service.buildAvailabilitySections([
      {
        vendor_id: "aws",
        region_id: "us",
        display_name: "US East",
        api_reference: "us-east-1",
        inactive: true,
        spot: {
          price: 0,
          min: 0,
          max: 0,
          unit: PriceUnit.Hour,
          count: 0,
          currency: "USD",
        },
        ondemand: {
          price: 1,
          min: 1,
          max: 1,
          unit: PriceUnit.Hour,
          count: 1,
          currency: "USD",
        },
      },
    ]);

    expect(section.columns).toEqual(["Region / ID", "Spot", "Ondemand"]);
    expect(section.rows[0].values).toEqual([
      "-",
      '1 <span class="property_unit">USD/h</span>',
    ]);
    expect(section.rows[0].warning).toContain("not currently orderable");
  });

  it("shows zone price ranges rounded to 4 significant digits", () => {
    const [section] = service.buildAvailabilitySections([
      {
        vendor_id: "aws",
        region_id: "us",
        display_name: "US East",
        api_reference: "us-east-1",
        inactive: false,
        spot: {
          price: 18.256867,
          min: 5.123456,
          max: 35.32109,
          unit: PriceUnit.Hour,
          count: 3,
          currency: "USD",
        },
        ondemand: {
          price: 45.0182,
          min: 45.0182,
          max: 45.0182,
          unit: PriceUnit.Hour,
          count: 3,
          currency: "USD",
        },
      },
    ]);

    expect(section.rows[0].values).toEqual([
      '5.123 — 35.32 <span class="property_unit">USD/h</span>',
      '45.02 <span class="property_unit">USD/h</span>',
    ]);
  });
});
