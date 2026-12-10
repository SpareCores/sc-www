import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { map, Observable } from "rxjs";

const LSHW_CDN_BASE =
  "https://cdn.jsdelivr.net/gh/SpareCores/sc-inspector-data@main/data";

export interface HardwareTreeNode {
  label: string;
  children: HardwareTreeNode[];
  expanded: boolean;
}

export interface HardwareAttribute {
  name: string;
  label: string;
  value: string;
}

export type HardwareCategoryId =
  | "processor"
  | "memory"
  | "cache"
  | "storage"
  | "network"
  | "display"
  | "firmware"
  | "other";

export interface HardwareDevice {
  id: string;
  title: string;
  deviceClass: string;
  path: string[];
  status: string | null;
  highlights: HardwareAttribute[];
  technicalDetails: HardwareAttribute[];
}

export interface HardwareCategory {
  id: HardwareCategoryId;
  name: string;
  devices: HardwareDevice[];
}

export interface HardwareSummary {
  title: string;
  vendor: string | null;
  facts: HardwareAttribute[];
}

export interface HardwareListerData {
  summary: HardwareSummary;
  categories: HardwareCategory[];
  rawTree: HardwareTreeNode;
}

interface DeviceRecord {
  record: Record<string, unknown>;
  path: string[];
  category: HardwareCategoryId;
}

const CATEGORY_DEFINITIONS: {
  id: HardwareCategoryId;
  name: string;
}[] = [
  { id: "processor", name: "Processors" },
  { id: "memory", name: "Memory" },
  { id: "cache", name: "Caches" },
  { id: "storage", name: "Storage" },
  { id: "network", name: "Network" },
  { id: "display", name: "Graphics" },
  { id: "firmware", name: "Firmware" },
  { id: "other", name: "Other devices" },
];

const HIGHLIGHT_FIELDS: Record<HardwareCategoryId, string[]> = {
  processor: ["vendor", "configuration.cores", "configuration.threads", "size"],
  memory: ["size", "clock", "width", "slot"],
  cache: ["size", "configuration.level"],
  storage: ["vendor", "size", "logicalname", "version"],
  network: ["vendor", "logicalname", "size", "configuration.driver"],
  display: ["vendor", "configuration.driver", "businfo"],
  firmware: ["vendor", "version", "date", "size"],
  other: ["vendor", "logicalname", "version"],
};

@Injectable({ providedIn: "root" })
export class LshwData {
  private http = inject(HttpClient);

  getHardware(
    vendorId: string,
    apiReference: string,
  ): Observable<HardwareListerData> {
    const url = `${LSHW_CDN_BASE}/${encodeURIComponent(vendorId)}/${encodeURIComponent(apiReference)}/0/lshw/stdout`;
    return this.http.get<unknown>(url).pipe(
      map((data) => {
        const root = this.asRecord(data);
        const devices = this.collectDevices(root, []);

        return {
          summary: this.buildSummary(root, devices),
          categories: CATEGORY_DEFINITIONS.map(({ id, name }) => ({
            id,
            name,
            devices: devices
              .filter((device) => device.category === id)
              .map((device, index) => this.toHardwareDevice(device, index)),
          })).filter((category) => category.devices.length > 0),
          rawTree: this.toTree(root, true),
        };
      }),
    );
  }

  private collectDevices(
    record: Record<string, unknown>,
    parentPath: string[],
  ): DeviceRecord[] {
    const children = record["children"];
    if (!Array.isArray(children)) {
      return [];
    }

    return children.flatMap((child) => {
      if (!this.isRecord(child)) {
        return [];
      }

      const title = this.deviceTitle(child);
      const device = {
        record: child,
        path: parentPath,
        category: this.categoryFor(child),
      };

      return [device, ...this.collectDevices(child, [...parentPath, title])];
    });
  }

  private categoryFor(record: Record<string, unknown>): HardwareCategoryId {
    const deviceClass = this.scalarText(record["class"])?.toLowerCase() ?? "";
    const identity = [
      this.scalarText(record["id"]),
      this.scalarText(record["description"]),
      this.scalarText(record["product"]),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    if (deviceClass === "processor") {
      return "processor";
    }
    if (deviceClass === "memory" && /\b(bios|firmware|rom)\b/.test(identity)) {
      return "firmware";
    }
    if (deviceClass === "memory" && /\bcache\b/.test(identity)) {
      return "cache";
    }
    if (deviceClass === "memory") {
      return "memory";
    }
    if (deviceClass === "storage" || deviceClass === "disk") {
      return "storage";
    }
    if (deviceClass === "network") {
      return "network";
    }
    if (deviceClass === "display") {
      return "display";
    }
    return "other";
  }

  private toHardwareDevice(
    device: DeviceRecord,
    index: number,
  ): HardwareDevice {
    const { record, path, category } = device;
    const allFields = this.flattenFields(record);
    const prioritizedFields = HIGHLIGHT_FIELDS[category];
    const highlights = prioritizedFields
      .map((field) => allFields.find((attribute) => attribute.name === field))
      .filter((attribute): attribute is HardwareAttribute => !!attribute)
      .slice(0, 4);
    const highlightedNames = new Set(
      highlights.map((attribute) => attribute.name),
    );
    const technicalDetails = allFields.filter(
      (attribute) => !highlightedNames.has(attribute.name),
    );
    const claimed = record["claimed"];

    return {
      id: `${this.scalarText(record["id"]) ?? category}-${index}`,
      title: this.deviceTitle(record),
      deviceClass: this.scalarText(record["class"]) ?? "device",
      path,
      status:
        typeof claimed === "boolean"
          ? claimed
            ? "Claimed"
            : "Unclaimed"
          : null,
      highlights,
      technicalDetails,
    };
  }

  private buildSummary(
    root: Record<string, unknown>,
    devices: DeviceRecord[],
  ): HardwareSummary {
    const processors = devices.filter(
      (device) => device.category === "processor",
    );
    const facts: HardwareAttribute[] = [];

    if (processors.length) {
      const models = [
        ...new Set(
          processors
            .map(
              ({ record }) =>
                this.scalarText(record["product"]) ??
                this.scalarText(record["description"]),
            )
            .filter((model): model is string => !!model),
        ),
      ];
      const modelSummary = models.length === 1 ? models[0] : models.join(", ");
      const processorParts = [
        `${processors.length} ${processors.length === 1 ? "processor" : "processors"}`,
        modelSummary,
        this.processorConfigurationSummary(processors, "cores", "core"),
        this.processorConfigurationSummary(processors, "threads", "thread"),
      ].filter((part): part is string => !!part);

      facts.push(this.attribute("CPU", processorParts.join(" · ")));
    }

    const memory = this.systemMemory(devices);
    if (memory) {
      facts.push(this.attribute("Memory", memory));
    }

    for (const [id, label] of [
      ["display", "Graphics"],
      ["storage", "Storage devices"],
      ["network", "Network interfaces"],
    ] as const) {
      const count = devices.filter((device) => device.category === id).length;
      if (count) {
        facts.push(
          this.attribute(
            label,
            `${count} ${count === 1 ? "device" : "devices"}`,
          ),
        );
      }
    }

    return {
      title: this.deviceTitle(root),
      vendor: this.scalarText(root["vendor"]),
      facts,
    };
  }

  private processorConfigurationSummary(
    processors: DeviceRecord[],
    key: "cores" | "threads",
    unit: "core" | "thread",
  ): string | null {
    const values = processors.map(({ record }) => {
      const configuration = record["configuration"];
      if (!this.isRecord(configuration)) {
        return null;
      }
      const value = this.numericValue(configuration[key]);
      return value !== null && Number.isSafeInteger(value) && value >= 0
        ? value
        : null;
    });

    if (values.some((value) => value === null)) {
      return null;
    }

    const total = values.reduce<number>((sum, value) => sum + (value ?? 0), 0);
    return `${total} ${unit}${total === 1 ? "" : "s"}`;
  }

  private systemMemory(devices: DeviceRecord[]): string | null {
    const systemMemoryRecords = devices.filter(({ record }) => {
      const deviceClass = this.scalarText(record["class"])?.toLowerCase();
      const id = this.scalarText(record["id"])?.toLowerCase();
      const description = this.scalarText(record["description"])?.toLowerCase();
      return (
        deviceClass === "memory" &&
        (id === "memory" || description?.includes("system memory"))
      );
    });
    const systemMemory = systemMemoryRecords.find(
      ({ record }) => this.byteSize(record) !== null,
    );

    if (systemMemory) {
      const size = this.byteSize(systemMemory.record);
      if (size !== null) {
        return this.formatBytes(size);
      }
    }

    const banks = devices.filter(({ record, category }) => {
      const id = this.scalarText(record["id"])?.toLowerCase() ?? "";
      return (
        category === "memory" &&
        /^bank(?::|$)/.test(id) &&
        this.byteSize(record) !== null
      );
    });
    if (!banks.length) {
      return null;
    }

    const bankSizes = banks
      .map(({ record }) => this.byteSize(record))
      .filter((size): size is number => size !== null);
    if (bankSizes.length !== banks.length) {
      return null;
    }
    const total = bankSizes.reduce((sum, size) => sum + size, 0);
    return this.formatBytes(total);
  }

  private byteSize(record: Record<string, unknown>): number | null {
    const size = this.numericValue(record["size"]);
    return this.scalarText(record["units"])?.toLowerCase() === "bytes" &&
      size !== null &&
      size >= 0
      ? size
      : null;
  }

  private flattenFields(
    record: Record<string, unknown>,
    prefix = "",
    units = this.scalarText(record["units"]),
  ): HardwareAttribute[] {
    return Object.entries(record).flatMap(([key, value]) => {
      if (key === "children") {
        return [];
      }

      const name = prefix ? `${prefix}.${key}` : key;
      if (this.isRecord(value)) {
        return this.flattenFields(value, name, units);
      }
      if (Array.isArray(value)) {
        return value.flatMap((item, index) => {
          const itemName = `${name}[${index}]`;
          if (this.isRecord(item)) {
            return this.flattenFields(item, itemName, units);
          }
          return [
            this.attribute(itemName, this.formatFieldValue(key, item, units)),
          ];
        });
      }

      return [this.attribute(name, this.formatFieldValue(key, value, units))];
    });
  }

  private attribute(name: string, value: string): HardwareAttribute {
    const fieldName = name.split(".").pop() ?? name;
    const label = fieldName
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/[_-]/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
    const context = name.startsWith("configuration.")
      ? " (configuration)"
      : name.startsWith("capabilities.")
        ? " (capability)"
        : "";
    return { name, label: `${label}${context}`, value };
  }

  private formatFieldValue(
    name: string,
    value: unknown,
    units: string | null,
  ): string {
    const number = this.numericValue(value);
    if (number === null) {
      return this.scalarText(value) ?? "null";
    }
    if (name === "size" || name === "capacity") {
      if (units?.toLowerCase() === "bytes") {
        return this.formatBytes(number);
      }
      if (units?.toLowerCase() === "hz") {
        return this.formatFrequency(number);
      }
      return units ? `${this.scalarText(value)} ${units}` : String(value);
    }
    if (name === "clock") {
      return this.formatFrequency(number);
    }
    if (name === "width") {
      return `${this.scalarText(value)} bits`;
    }
    return String(value);
  }

  private formatBytes(value: number): string {
    if (!Number.isFinite(value) || value < 0) {
      return `${value} B`;
    }
    const units = ["B", "KiB", "MiB", "GiB", "TiB", "PiB"];
    let amount = value;
    let unitIndex = 0;
    while (amount >= 1024 && unitIndex < units.length - 1) {
      amount /= 1024;
      unitIndex++;
    }
    const formattedAmount = Number.isInteger(amount)
      ? String(amount)
      : amount.toFixed(1);
    return `${formattedAmount} ${units[unitIndex]}`;
  }

  private formatFrequency(value: number): string {
    if (!Number.isFinite(value) || value < 0) {
      return String(value);
    }
    const units = ["Hz", "kHz", "MHz", "GHz", "THz"];
    let amount = value;
    let unitIndex = 0;
    while (amount >= 1000 && unitIndex < units.length - 1) {
      amount /= 1000;
      unitIndex++;
    }
    return `${Number(amount.toPrecision(4))} ${units[unitIndex]}`;
  }

  private toTree(
    record: Record<string, unknown>,
    expanded = false,
  ): HardwareTreeNode {
    const children = Object.entries(record).flatMap(([key, value]) => {
      if (key !== "children" || !Array.isArray(value)) {
        return [this.valueNode(key, value)];
      }
      return value.map((child, index) =>
        this.isRecord(child)
          ? this.toTree(child)
          : this.valueNode(`children[${index}]`, child),
      );
    });
    const deviceClass = this.scalarText(record["class"]);

    return {
      label: deviceClass
        ? `${this.deviceTitle(record)} (${deviceClass})`
        : this.deviceTitle(record),
      children,
      expanded,
    };
  }

  private valueNode(label: string, value: unknown): HardwareTreeNode {
    if (this.isRecord(value)) {
      return {
        label,
        children: Object.entries(value).map(([key, item]) =>
          this.valueNode(key, item),
        ),
        expanded: false,
      };
    }
    if (Array.isArray(value)) {
      return {
        label,
        children: value.map((item, index) =>
          this.valueNode(`[${index}]`, item),
        ),
        expanded: false,
      };
    }
    return {
      label: `${label}: ${this.scalarText(value) ?? "null"}`,
      children: [],
      expanded: false,
    };
  }

  private deviceTitle(record: Record<string, unknown>): string {
    return (
      this.scalarText(record["product"]) ??
      this.scalarText(record["description"]) ??
      this.scalarText(record["id"]) ??
      "Hardware item"
    );
  }

  private numericValue(value: unknown): number | null {
    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }
    if (typeof value === "string" && value.trim()) {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  }

  private asRecord(value: unknown): Record<string, unknown> {
    if (!this.isRecord(value)) {
      throw new Error("The lshw response must be a JSON object.");
    }
    return value;
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }

  private scalarText(value: unknown): string | null {
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      return String(value);
    }
    return null;
  }
}
