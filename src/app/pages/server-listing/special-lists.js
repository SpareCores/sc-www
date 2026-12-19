/**
 * Special server listing configuration
 *
 * Supported fields:
 * - id: string - unique identifier for the listing, will become part of the URL
 * - title: string - shown on the top of the page
 * - description: string - description below the title, above the table
 * - parameters: object - query parameters to filter servers
 * - columns: string - bitmask of visible columns encoded as decimal number
 * - order_by: string - field to sort by
 * - order_dir: 'asc'|'desc' - sort direction
 * - benchmark_id: string - ID of benchmark to run
 * - benchmark_config: string - JSON string with benchmark configuration
 */

var specialServerLists = [
  {
    id: "shared",
    title: "Shared-Core Cloud Servers",
    description: "Cloud servers with shared CPU cores, across all vendors.",
    parameters: {
      cpu_allocation: "Shared",
    },
  },
  {
    id: "burstable",
    title: "Burstable Cloud Servers",
    description: "Burstable cloud servers, across all vendors.",
    featured: true,
    parameters: {
      cpu_allocation: "Burstable",
    },
  },
  {
    id: "dedicated",
    title: "Dedicated Cloud Servers",
    description: "Cloud servers with dedicated CPU cores, across all vendors.",
    featured: true,
    parameters: {
      cpu_allocation: "Dedicated",
    },
  },
  {
    id: "gpu",
    title: "GPU Servers",
    description: "Cloud servers with at least one GPU, across all vendors.",
    featured: true,
    parameters: {
      gpu_min: 1,
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "retiring",
    title: "Retiring Servers",
    description:
      "Servers their vendors have announced for retirement, sorted by retirement date. Open the Advisor or the similar servers of a row to find a replacement.",
    featured: true,
    parameters: {
      only_active: false,
      only_orderable: false,
      status: ["planned-for-retirement"],
    },
    columns: "1208684545",
    order_by: "retirement_date",
    order_dir: "asc",
  },
  {
    id: "a10",
    title: "A10 Servers",
    description: "Cloud servers with at least one A10 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "A10",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "a100",
    title: "A100 Servers",
    description:
      "Cloud servers with at least one A100 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "A100",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "a10g",
    title: "A10G Servers",
    description:
      "Cloud servers with at least one A10G GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "A10G",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "h100",
    title: "H100 Servers",
    description:
      "Cloud servers with at least one H100 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "H100",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "h200",
    title: "H200 Servers",
    description:
      "Cloud servers with at least one H200 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "H200",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "l4",
    title: "L4 Servers",
    description: "Cloud servers with at least one L4 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "L4",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "l40s",
    title: "L40S Servers",
    description:
      "Cloud servers with at least one L40S GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "L40S",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "p100",
    title: "P100 Servers",
    description:
      "Cloud servers with at least one P100 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "P100",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "p4",
    title: "P4 Servers",
    description: "Cloud servers with at least one P4 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "P4",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "rtx-pro-4500",
    title: "RTX PRO 4500 Servers",
    description:
      "Cloud servers with at least one RTX PRO 4500 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "RTX PRO 4500",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "rtx-pro-6000",
    title: "RTX PRO 6000 Servers",
    description:
      "Cloud servers with at least one RTX PRO 6000 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "RTX PRO 6000",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "t4",
    title: "T4 Servers",
    description: "Cloud servers with at least one T4 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "T4",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "t4g",
    title: "T4G Servers",
    description: "Cloud servers with at least one T4G GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "T4G",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "v100",
    title: "V100 Servers",
    description:
      "Cloud servers with at least one V100 GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "V100",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
  {
    id: "v100s",
    title: "V100S Servers",
    description:
      "Cloud servers with at least one V100S GPU, across all vendors.",
    parameters: {
      gpu_min: 1,
      gpu_model: "V100S",
    },
    columns: "1187496",
    order_by: "min_price",
    order_dir: "asc",
  },
];

module.exports = specialServerLists;
