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

@Injectable({ providedIn: "root" })
export class LshwData {
  private http = inject(HttpClient);

  getTree(
    vendorId: string,
    apiReference: string,
  ): Observable<HardwareTreeNode> {
    const url = `${LSHW_CDN_BASE}/${encodeURIComponent(vendorId)}/${encodeURIComponent(apiReference)}/0/lshw/stdout`;
    return this.http
      .get<unknown>(url)
      .pipe(map((data) => this.hardwareNode(this.asRecord(data), true)));
  }

  private hardwareNode(
    record: Record<string, unknown>,
    expanded = false,
  ): HardwareTreeNode {
    const description =
      this.scalarText(record["description"]) ??
      this.scalarText(record["product"]) ??
      this.scalarText(record["id"]) ??
      "Hardware item";
    const deviceClass = this.scalarText(record["class"]);
    const label = deviceClass ? `${description} (${deviceClass})` : description;
    const children = Object.entries(record).flatMap(([key, value]) => {
      if (key !== "children" || !Array.isArray(value)) {
        return [this.valueNode(key, value)];
      }
      return value.map((child, index) =>
        this.isRecord(child)
          ? this.hardwareNode(child)
          : this.valueNode(`children[${index}]`, child),
      );
    });

    return { label, children, expanded };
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
      label: `${label}: ${this.scalarText(value) ?? String(value)}`,
      children: [],
      expanded: false,
    };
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
