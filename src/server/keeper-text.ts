import type { Request } from "express";
import databaseCompares from "../app/pages/database-compare/database-compares.js";
import serverCompares from "../app/pages/server-compare/server-compares.js";
import specialServerLists from "../app/pages/server-listing/special-lists.js";
import {
  decodeBase64JsonUrlState,
  isBenchmarkUrlState,
  isDatabaseCompareUrlState,
  isServerCompareUrlState,
} from "../app/tools/encoded-url-state";
import {
  decodeQueryParams,
  encodeQueryParams,
} from "../app/tools/queryParamFunctions";

const KEEPER_TEXT_URL = `${import.meta.env.NG_APP_BACKEND_BASE_URI_SSR}/text`;
const KEEPER_TIMEOUT_MS = 20000;
const SPECIAL_LIST_LIMIT = 500;

const NEEDS_BENCHMARK =
  /selected_benchmark_score|benchmark_score_(?:min|max|per_price_min|per_vcpu_min)=/;

const DEFAULT_BENCHMARKS: Record<string, string> = {
  "/servers": "stress_ng:bestn",
  "/databases": "pgbench:heavy_read_only:peak",
};

const NEEDS_CURRENCY = /price_max|per_price/;

const FORWARDED_PAGES =
  /^\/(?:(?:server|database)\/[^/]+\/[^/]+|vendor\/[^/]+|vendors|regions)$/;

const COMPARE_PAGE = /^\/(server|database)s\/compare(?:\/(.+))?$/;

const LISTINGS: Record<string, KeeperText["heading"]> = {
  "/servers": {
    title: "Cloud servers",
    description:
      "Servers of all vendors with their specs, SCore and best prices. The query string takes the filters of the API, e.g. `?vendor=aws&vcpus_min=8&architecture=arm64`, described at https://docs.sparecores.com/api/reference/search-servers-servers-get.md",
  },
  "/databases": {
    title: "Managed databases",
    description:
      "Managed databases of all vendors with their specs and best prices. The query string takes the filters of the API, e.g. `?vendor=aws&vcpus_min=8`, described at https://docs.sparecores.com/api/reference/search-databases-databases-get.md",
  },
  "/storages": {
    title: "Block storage prices",
    description:
      "Prices of the block storage options of all vendors by region. The query string takes the filters of the API, e.g. `?vendor=aws&storage_type=ssd`, described at https://docs.sparecores.com/api/reference/search-storage-prices-storage-prices-get.md",
  },
  "/traffic-prices": {
    title: "Traffic prices",
    description:
      "Prices of the inbound and outbound internet traffic of all vendors by region. The query string takes the filters of the API, e.g. `?vendor=aws&monthly_traffic=5000`, described at https://docs.sparecores.com/api/reference/search-traffic-prices-traffic-prices-get.md",
  },
};

type CompareInstance = { vendor: string; server?: string; database?: string };

export type KeeperText = {
  path: string;
  heading?: { title: string; description: string };
};

function searchText(path: string, query: URLSearchParams): string {
  const params = new URLSearchParams(query);
  const benchmark = decodeBase64JsonUrlState(
    params.get("benchmark") ?? "",
    isBenchmarkUrlState,
  ).value;
  params.delete("benchmark");
  if (benchmark) {
    params.set("benchmark_id", benchmark.id);
    params.set("benchmark_config", benchmark.config);
  } else if (
    !params.has("benchmark_id") &&
    NEEDS_BENCHMARK.test(params.toString())
  ) {
    params.set("benchmark_id", DEFAULT_BENCHMARKS[path]);
    params.set("benchmark_config", "{}");
  }
  if (!NEEDS_CURRENCY.test(params.toString())) {
    params.delete("currency");
  }
  params.set("add_total_count_header", "true");
  return `${path}?${params}`;
}

function specialListText(id: string, query: URLSearchParams) {
  const list = specialServerLists.find((item) => item.id === id);
  if (!list) {
    return null;
  }
  const { benchmark_id, benchmark_config, order_by, order_dir } = list;
  const params = decodeQueryParams(query.toString());
  return {
    path: searchText(
      "/servers",
      new URLSearchParams(
        encodeQueryParams({
          limit: SPECIAL_LIST_LIMIT,
          benchmark_id,
          benchmark_config,
          order_by,
          order_dir,
          ...params,
          ...list.parameters,
        }) ?? "",
      ),
    ),
    heading: { title: list.title, description: list.description },
  };
}

function compareText(
  kind: "server" | "database",
  instances: CompareInstance[],
  heading: KeeperText["heading"],
): KeeperText {
  const params = new URLSearchParams(
    instances.map((item) => [kind, `${item.vendor}/${item[kind]}`]),
  );
  return { path: `/${kind}s/compare?${params}`, heading };
}

function premadeCompareText(kind: "server" | "database", id: string) {
  const compares = kind === "server" ? serverCompares : databaseCompares;
  const compare = compares.find((item) => item.id === id && item.instances);
  return compare
    ? compareText(kind, compare.instances, {
        title: compare.title,
        description: htmlToText(compare.description),
      })
    : null;
}

function customCompareText(kind: "server" | "database", encoded: string) {
  const { value } =
    kind === "server"
      ? decodeBase64JsonUrlState(encoded, isServerCompareUrlState)
      : decodeBase64JsonUrlState(encoded, isDatabaseCompareUrlState);
  return value?.length
    ? compareText(kind, value as CompareInstance[], {
        title: `Custom ${kind} comparison`,
        description: `The ${kind}s selected in the link of this comparison.`,
      })
    : null;
}

function htmlToText(html: string): string {
  return html
    .replace(/<\/?code>/g, "`")
    .replace(/<br\s*\/?>|<\/p>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/[^\S\n]*\n\s*/g, "\n\n")
    .trim();
}

export function keeperText(
  page: string,
  query: URLSearchParams,
): KeeperText | null {
  if (FORWARDED_PAGES.test(page)) {
    return { path: page };
  }
  if (LISTINGS[page]) {
    return { path: searchText(page, query), heading: LISTINGS[page] };
  }

  const compare = COMPARE_PAGE.exec(page);
  if (compare) {
    const kind = compare[1] as "server" | "database";
    const instances = query.get("instances");
    if (compare[2]) {
      return premadeCompareText(kind, compare[2]);
    }
    return instances ? customCompareText(kind, instances) : null;
  }

  const list = /^\/servers\/([^/]+)$/.exec(page);
  return list ? specialListText(list[1], query) : null;
}

export function isUnknownComparison(
  page: string,
  query: URLSearchParams,
): boolean {
  const compare = COMPARE_PAGE.exec(page);
  return (
    !!compare &&
    !!(compare[2] || query.get("instances")) &&
    !keeperText(page, query)
  );
}

export function fetchKeeperText(
  text: KeeperText,
  req: Request,
): Promise<Response> {
  return fetch(KEEPER_TEXT_URL + text.path, {
    headers: {
      "User-Agent": req.get("User-Agent") ?? "",
      "X-Application-ID": "sc-www",
      "X-Forwarded-For": req.get("X-Forwarded-For") ?? req.ip ?? "",
    },
    signal: AbortSignal.timeout(KEEPER_TIMEOUT_MS),
  });
}
