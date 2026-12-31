import databaseCompares from "../app/pages/database-compare/database-compares.js";
import { LANDING_PAGE_DESCRIPTION } from "../app/pages/landing-page/landing-page.constants";
import serverCompares from "../app/pages/server-compare/server-compares.js";
import specialServerLists from "../app/pages/server-listing/special-lists.js";
import type { ArticleMeta } from "../app/services/articles-api";
import { markdownPath } from "../app/tools/markdown-path";
import { SITE_URL } from "./page-markdown";

type PageLink = { title: string; url: string; notes?: string };

type Compare = {
  id: string;
  title: string;
  summary?: string;
  instances?: unknown[];
};

const ABOUT_PAGES: PageLink[] = [
  {
    title: "Homepage",
    url: "/",
    notes: "what Spare Cores offers, from the data to the services",
  },
  {
    title: "Our Mission",
    url: "/about/spare-cores",
    notes: "why we started, how we stay open and independent, and the team",
  },
  {
    title: "Products",
    url: "/about/products",
    notes:
      "Navigator, Advisor, SCarpenter, Resource Tracker, Sentinel and our services",
  },
  {
    title: "Partners",
    url: "/about/partners",
    notes: "cloud providers, ecosystem and research partners",
  },
];

const DATA_PAGES: PageLink[] = [
  {
    title: "Servers",
    url: "/servers",
    notes:
      "search the servers of all vendors; by default the 25 with the lowest price, on-demand or spot",
  },
  {
    title: "Databases",
    url: "/databases",
    notes: "search the managed databases; by default the 25 cheapest",
  },
  {
    title: "Vendors",
    url: "/vendors",
    notes:
      "the vendor IDs used in the URLs and filters, and the number of regions, servers and databases per vendor, with links to the vendor pages, which list their server and database families",
  },
  {
    title: "Regions",
    url: "/regions",
    notes:
      "the regions of all vendors, with links to their servers; the links have the value of the `vendor_regions` filter, which is a number at Google Cloud, e.g. `gcp~1300` for europe-west3",
  },
  {
    title: "Storages",
    url: "/storages",
    notes:
      "block storage prices per region, e.g. `/storages.md?vendor=aws&vendor_regions=aws~us-east-1`",
  },
  {
    title: "Traffic prices",
    url: "/traffic-prices",
    notes:
      "outbound traffic prices per region, or inbound with `direction=inbound`; takes `vendor`, `vendor_regions` and `monthly_traffic` (in GB, 1 by default, for the total price) too",
  },
];

const EXTERNAL_LINKS: PageLink[] = [
  {
    title: "Documentation",
    url: "https://docs.sparecores.com/llms.txt",
    notes:
      "index of the docs: getting started, API, database schema, benchmark methods and glossary",
  },
  {
    title: "OpenAPI specification",
    url: "https://keeper.sparecores.net/openapi.json",
    notes: "the HTTP API with the same data as JSON",
  },
  {
    title: "SQLite database",
    url: "https://docs.sparecores.com/sqlite.md",
    notes:
      "download the whole dataset, published under BSL 1.1: commercial production use may need a license, see https://docs.sparecores.com/overview.md#licensing",
  },
];

const OPTIONAL_PAGES: PageLink[] = [
  {
    title: "Full text",
    url: `${SITE_URL}/llms-full.txt`,
    notes: "the about pages and all articles in a single file",
  },
  {
    title: "Articles by date",
    url: "/articles",
    notes: "takes a `tag` or an `author`, e.g. `/articles.md?tag=benchmark`",
  },
  { title: "Conference talks", url: "/talks" },
  { title: "Legal documents", url: "/legal" },
];

const EXAMPLE_COMPARISON = JSON.stringify([
  { vendor: "aws", server: "m7g.large" },
  { vendor: "hcloud", server: "cax21" },
]);

const HEADER = `# Spare Cores

> ${LANDING_PAGE_DESCRIPTION}

Spare Cores collects the specs and prices of cloud servers and managed databases, starts the servers to inspect and benchmark them, and publishes the results as open data. The data is updated about once or twice an hour.

- The pages of ${SITE_URL} linked below are Markdown. Add \`.md\` to the path of most pages, but not of the Advisor, to get their Markdown version, e.g. \`${SITE_URL}/server/aws/m7g.2xlarge.md\` for \`${SITE_URL}/server/aws/m7g.2xlarge\`.
- Pages per item: \`/server/{vendor}/{api_reference}.md\`, \`/database/{vendor}/{api_reference}.md\` and \`/vendor/{vendor}.md\`.
- \`/servers.md\` and \`/databases.md\` take filters in the query string, e.g. \`${SITE_URL}/servers.md?vendor=aws&vendor=gcp&vcpus_min=8&memory_min=32\`, with the memory in GiB. All filters are described in the API reference of the [servers](https://docs.sparecores.com/api/reference/search-servers-servers-get.md) and the [databases](https://docs.sparecores.com/api/reference/search-databases-databases-get.md); the curated server lists take them too. Use \`limit\` and \`page\` for more rows, or \`limit=-1\` for all.
- \`/servers/compare.md\` compares up to 10 servers side by side. Its \`instances\` parameter is the URL-encoded Base64 of a JSON list: \`${SITE_URL}/servers/compare.md?instances=${encodeURIComponent(btoa(EXAMPLE_COMPARISON))}\` for \`${EXAMPLE_COMPARISON}\`. \`/databases/compare.md\` works the same way, with \`database\` instead of \`server\`.
- Prices are in USD. The lowest price of a server is usually its spot price; add \`best_price_allocation=ONDEMAND_ONLY\` to rank by the on-demand price.
- SCore is our CPU performance score, measured with stress-ng: higher is better. \`$Core\` is the SCore per USD/hour at the best price.
- After a 429 or 503 response, wait for the number of seconds in its \`Retry-After\` header.`;

function pageUrl(url: string): string {
  return url.startsWith("/") ? SITE_URL + (markdownPath(url) ?? url) : url;
}

function section(title: string, links: PageLink[]): string {
  return [
    `## ${title}\n`,
    ...links.map(
      ({ title, url, notes }) =>
        `- [${title}](${pageUrl(url)})${notes ? `: ${notes}` : ""}`,
    ),
  ].join("\n");
}

function compareLinks(path: string, compares: Compare[]): PageLink[] {
  return compares
    .filter((compare) => compare.instances)
    .map(({ id, title, summary }) => ({
      title,
      url: `${path}/${id}`,
      notes: summary,
    }));
}

export function llmsTxt(articles: ArticleMeta[]): string {
  return (
    [
      HEADER,
      section("About", ABOUT_PAGES),
      section("API and documentation", EXTERNAL_LINKS),
      section("Cloud resources", DATA_PAGES),
      section(
        "Curated server lists",
        specialServerLists.map(({ id, title, description }) => ({
          title,
          url: `/servers/${id}`,
          notes: description,
        })),
      ),
      section(
        "Featured server comparisons",
        compareLinks("/servers/compare", serverCompares),
      ),
      section(
        "Featured database comparisons",
        compareLinks("/databases/compare", databaseCompares),
      ),
      section(
        "Articles",
        articles.map(({ filename, title, teaser }) => ({
          title,
          url: `/article/${filename}`,
          notes: teaser,
        })),
      ),
      section("Optional", OPTIONAL_PAGES),
    ].join("\n\n") + "\n"
  );
}

export async function llmsFullTxt(
  articles: ArticleMeta[],
  renderMarkdown: (url: string) => Promise<string>,
): Promise<string> {
  const urls = [
    ...ABOUT_PAGES.map(({ url }) => url),
    ...articles.map(({ filename }) => `/article/${filename}`),
  ];
  const pages: string[] = [];
  for (const url of urls) {
    pages.push(await renderMarkdown(url));
  }
  return [HEADER, ...pages].join("\n\n") + "\n";
}
