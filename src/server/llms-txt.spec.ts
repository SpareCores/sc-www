import type { ArticleMeta } from "../app/services/articles-api";
import { keeperText } from "./keeper-text";
import { llmsFullTxt, llmsTxt } from "./llms-txt";

describe("llms.txt", () => {
  const articles = [
    { filename: "first", title: "First article", teaser: "About servers." },
  ] as ArticleMeta[];

  it("starts with the name and the summary of the site", () => {
    expect(llmsTxt(articles)).toMatch(/^# Spare Cores\n\n> Compare .+\n\n/);
  });

  it("links to the Markdown versions of the pages", () => {
    const text = llmsTxt(articles);
    [
      "https://sparecores.com/index.md",
      "https://sparecores.com/servers.md",
      "https://sparecores.com/vendors.md",
      "https://sparecores.com/servers/gpu.md",
      "https://sparecores.com/servers/compare/best-multicore-2vcpu.md",
      "https://sparecores.com/databases/compare/aws-16vcpu-64gb.md",
    ].forEach((url) => expect(text).toContain(`](${url})`));
    expect(text).toContain(
      "- [First article](https://sparecores.com/article/first.md): About servers.",
    );
    expect(text).not.toContain("undefined");
  });

  it("starts with the about pages and the API, before the long lists", () => {
    const sections = llmsTxt(articles).match(/^## .+/gm);
    expect(sections).toEqual([
      "## About",
      "## API and documentation",
      "## Cloud resources",
      "## Curated server lists",
      "## Featured server comparisons",
      "## Featured database comparisons",
      "## Articles",
      "## Optional",
    ]);
  });

  it("has a working example of a custom comparison", () => {
    const query = /\/servers\/compare\.md\?(instances=[^`]+)`/.exec(
      llmsTxt(articles),
    )?.[1];
    expect(
      keeperText("/servers/compare", new URLSearchParams(query))?.path,
    ).toBe("/servers/compare?server=aws%2Fm7g.large&server=hcloud%2Fcax21");
  });

  it("collects the about pages and the articles in the full version", async () => {
    const text = await llmsFullTxt(articles, (url) =>
      Promise.resolve(`page ${url}`),
    );
    expect(text).toMatch(/^# Spare Cores\n/);
    expect(text).toContain("page /about/products");
    expect(text).toContain("page /article/first");
  });
});
