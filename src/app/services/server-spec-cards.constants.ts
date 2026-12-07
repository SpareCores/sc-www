import { PropertyCategoryDefinition } from "./server-spec-cards.types";

export const PROPERTY_CATEGORY_DEFINITIONS: PropertyCategoryDefinition[] = [
  { name: "General", category: "meta" },
  { name: "CPU", category: "cpu" },
  { name: "Memory", category: "memory" },
  { name: "Accelerators", category: "gpu" },
  { name: "Storage", category: "storage" },
  { name: "Network", category: "network" },
];

export const RESOURCE_CATEGORIES = ["memory", "gpu", "storage", "network"];

export const COMPATIBLE_STORAGE_COLUMNS = [
  "Storage / ID",
  "Type",
  "Size",
  "Max IOPS",
  "Max Throughput",
  "Bootable",
  "Status",
];

export const COMPATIBLE_STORAGE_CENTERED_COLUMNS = [5, 6];

export const SERVER_IDENTITY_ROW_IDS = [
  "server_id",
  "api_reference",
  "display_name",
];
