import serverCompares from "../app/pages/server-compare/server-compares.js";
import { isUnknownComparison, keeperText } from "./keeper-text";

function text(url: string) {
  const [page, query] = url.split("?");
  return keeperText(page, new URLSearchParams(query));
}

describe("keeperText", () => {
  [
    "/server/aws/m7g.2xlarge",
    "/database/aws/db.m5.large",
    "/vendor/aws",
    "/vendors",
    "/regions",
  ].forEach((page) => {
    it(`forwards ${page} without its query string`, () => {
      expect(text(`${page}?utm_source=x`)).toEqual({ path: page });
    });
  });

  it("forwards the filters of the listings", () => {
    const result = text("/servers?vendor=aws&vendor=gcp&limit=-1");
    expect(result?.path).toBe(
      "/servers?vendor=aws&vendor=gcp&limit=-1&add_total_count_header=true",
    );
    expect(result?.heading?.title).toBe("Cloud servers");
    expect(text("/databases")?.path).toBe(
      "/databases?add_total_count_header=true",
    );
    expect(text("/storages?vendor=aws&currency=EUR")?.path).toBe(
      "/storages?vendor=aws&add_total_count_header=true",
    );
    expect(text("/traffic-prices?monthly_traffic=5000")?.path).toBe(
      "/traffic-prices?monthly_traffic=5000&add_total_count_header=true",
    );
  });

  it("uses the filters and the order of a curated list", () => {
    const result = text("/servers/a100");
    const params = new URLSearchParams(result?.path.split("?")[1]);
    expect(params.get("gpu_model")).toBe("A100");
    expect(params.get("order_by")).toBe("min_price");
    expect(params.get("limit")).toBe("500");
    expect(result?.heading?.title).toBe("A100 Servers");
  });

  it("adds the filters of the URL to those of a curated list", () => {
    const params = new URLSearchParams(
      text(
        "/servers/gpu?limit=-1&page=2&gpu_min=8&vendor=aws&vendor=gcp",
      )?.path.split("?")[1],
    );
    expect(params.get("limit")).toBe("-1");
    expect(params.get("page")).toBe("2");
    expect(params.get("gpu_min")).toBe("1");
    expect(params.getAll("vendor")).toEqual(["aws", "gcp"]);
  });

  it("decodes the selected benchmark of the listing", () => {
    const benchmark = encodeURIComponent(
      btoa(JSON.stringify({ id: "redis:rps", config: '{"pipeline": 1}' })),
    );
    const params = new URLSearchParams(
      text(`/servers?benchmark=${benchmark}`)?.path.split("?")[1],
    );
    expect(params.get("benchmark_id")).toBe("redis:rps");
    expect(params.get("benchmark_config")).toBe('{"pipeline": 1}');
    expect(params.has("benchmark")).toBeFalse();
  });

  it("adds the default benchmark of the listing when it is needed", () => {
    const params = (url: string) =>
      new URLSearchParams(text(url)?.path.split("?")[1]);
    const databases = params("/databases?order_by=selected_benchmark_score");
    expect(databases.get("benchmark_id")).toBe("pgbench:heavy_read_only:peak");
    expect(databases.get("benchmark_config")).toBe("{}");
    expect(params("/servers?benchmark_score_min=100").get("benchmark_id")).toBe(
      "stress_ng:bestn",
    );
    expect(params("/servers?vendor=aws").has("benchmark_id")).toBeFalse();
  });

  it("keeps the currency only for filters on the price", () => {
    expect(text("/servers?currency=EUR")?.path).not.toContain("currency");
    expect(text("/servers?currency=EUR&price_max=1")?.path).toContain(
      "currency=EUR",
    );
  });

  it("lists the servers of a curated comparison", () => {
    const compare = serverCompares.find((item) => item.instances);
    const result = text(`/servers/compare/${compare.id}`);
    const params = new URLSearchParams(result?.path.split("?")[1]);
    expect(result?.path).toMatch(/^\/servers\/compare\?/);
    expect(params.getAll("server").length).toBe(compare.instances.length);
    expect(result?.heading?.title).toBe(compare.title);
    expect(result?.heading?.description).not.toContain("<");
  });

  it("lists the items of a custom comparison", () => {
    const encode = (instances: unknown) =>
      encodeURIComponent(btoa(JSON.stringify(instances)));
    expect(
      text(
        `/servers/compare?instances=${encode([
          { vendor: "aws", server: "m7g.large", zonesRegions: [] },
          { vendor: "gcp", server: "t2a-standard-2" },
        ])}`,
      )?.path,
    ).toBe(
      "/servers/compare?server=aws%2Fm7g.large&server=gcp%2Ft2a-standard-2",
    );
    expect(
      text(
        `/databases/compare?instances=${encode([{ vendor: "aws", database: "db.m5.large" }])}`,
      )?.path,
    ).toBe("/databases/compare?database=aws%2Fdb.m5.large");
  });

  [
    "/servers/compare",
    "/servers/compare?instances=broken",
    "/servers/compare/no-such-comparison",
    "/servers/no-such-list",
    "/servers/views",
    "/articles",
  ].forEach((url) => {
    it(`has no Keeper text for ${url}`, () => {
      expect(text(url)).toBeNull();
    });
  });
});

describe("isUnknownComparison", () => {
  (
    [
      ["/servers/compare", false],
      ["/servers/compare/best-multicore-2vcpu", false],
      ["/servers/compare/no-such-comparison", true],
      ["/databases/compare/no-such-comparison", true],
      ["/servers/compare?instances=broken", true],
      ["/servers/gpu", false],
    ] as const
  ).forEach(([url, expected]) => {
    it(`is ${expected} for ${url}`, () => {
      const [page, query] = url.split("?");
      expect(isUnknownComparison(page, new URLSearchParams(query))).toBe(
        expected,
      );
    });
  });
});
