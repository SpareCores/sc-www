import { fullTextEntry, pageMarkdown } from "./page-markdown";

function convert(html: string): string {
  const document = new DOMParser().parseFromString(
    `<html><head><title>Test page</title><meta name="description" content="A &quot;test&quot;"></head><body><nav>Menu</nav><main>${html}</main></body></html>`,
    "text/html",
  );
  return pageMarkdown(document, "https://sparecores.com/test")
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .trim();
}

describe("pageMarkdown", () => {
  it("starts with the title, description and URL of the page", () => {
    const document = new DOMParser().parseFromString(
      '<title>Test page</title><meta name="description" content="A &quot;test&quot;"><main><h1>Hi</h1></main>',
      "text/html",
    );
    expect(pageMarkdown(document, "https://sparecores.com/test")).toBe(
      [
        "---",
        'title: "Test page"',
        'description: "A \\"test\\""',
        'url: "https://sparecores.com/test"',
        "---",
        "",
        "# Hi",
        "",
      ].join("\n"),
    );
  });

  it("is empty when the page has no content", () => {
    const document = new DOMParser().parseFromString(
      "<title>Test page</title><main><nav>Home</nav></main>",
      "text/html",
    );
    expect(pageMarkdown(document, "https://sparecores.com/test")).toBe("");
  });

  it("is empty when the page was not found", () => {
    expect(
      convert(
        "<sc-not-found-message><h1>Article Not Found</h1></sc-not-found-message>",
      ),
    ).toBe("");
  });

  it("converts headings, paragraphs and inline markup", () => {
    expect(
      convert(
        "<h2>What <span>we</span> do</h2><p>Open <strong>data</strong>,\n <em>open</em> <code>source</code>.</p><hr>",
      ),
    ).toBe("## What we do\n\nOpen **data**, *open* `source`.\n\n---");
  });

  it("links to the Markdown version of the pages that have one", () => {
    expect(
      convert(
        '<p><a href="/server/aws/m7g.large">Server</a> <a href="/advisor">Advisor</a> <a href="https://docs.sparecores.com/api">API</a> <a href="#top">Top</a></p>',
      ),
    ).toBe(
      "[Server](https://sparecores.com/server/aws/m7g.large.md) [Advisor](https://sparecores.com/advisor) [API](https://docs.sparecores.com/api) Top",
    );
  });

  it("names icon links by their label", () => {
    expect(
      convert(
        '<p><a href="https://github.com/SpareCores" aria-label="GitHub"><svg></svg></a></p>',
      ),
    ).toBe("[GitHub](https://github.com/SpareCores)");
  });

  it("puts the link of a card on its title", () => {
    expect(
      convert(
        '<a href="/servers/gpu"><h3>GPU Servers</h3><div>With at least one GPU</div></a>',
      ),
    ).toBe(
      "### [GPU Servers](https://sparecores.com/servers/gpu.md)\n\nWith at least one GPU",
    );
  });

  it("uses the label of a decorated heading", () => {
    expect(
      convert('<h2 aria-label="Advisor">&lt; product id="advisor" &gt;</h2>'),
    ).toBe("## Advisor");
  });

  it("links the booking buttons and the videos", () => {
    expect(
      convert(
        '<p><button id="meeting-general-demo"> Book a call </button> or read on.</p><sc-button id="meeting-icon"><button aria-label="Ask about benchmarks"><svg></svg></button></sc-button><button aria-label="Play the video: Intro" data-ph-capture-attribute-youtube-video-id="x1"><img src="/a.webp" alt=""></button><button>Close</button>',
      ),
    ).toBe(
      "[Book a call](https://meet.sparecores.com/intro) or read on.\n\n[Ask about benchmarks](https://meet.sparecores.com/intro) [Play the video: Intro](https://www.youtube.com/watch?v=x1) Close",
    );
  });

  it("leaves out the badge of a feature card", () => {
    expect(
      convert(
        "<sc-feature-card><div><span>Choose</span></div><h3>Advisor</h3><p>Rightsize.</p><div>Launch</div></sc-feature-card>",
      ),
    ).toBe("### Advisor\n\nRightsize.\n\nLaunch");
  });

  it("converts nested and numbered lists", () => {
    expect(
      convert(
        "<ol><li>One</li><li><p>Two</p><ul><li>A</li><li>B</li></ul></li></ol>",
      ),
    ).toBe("1. One\n2. Two\n\n   - A\n   - B");
  });

  it("converts ARIA lists", () => {
    expect(
      convert(
        '<div role="list"><div role="listitem"><span>A</span></div><div role="listitem">B</div></div>',
      ),
    ).toBe("- A\n- B");
  });

  it("converts tables, with the logos as text", () => {
    expect(
      convert(
        '<table><thead><tr><th>Vendor</th><th>Note</th></tr></thead><tbody><tr><td><img src="/aws.svg" alt="AWS logo"></td><td><div>a | b</div><div>c</div></td></tr></tbody></table>',
      ),
    ).toBe("| Vendor | Note |\n| --- | --- |\n| AWS | a \\| b<br>c |");
  });

  it("keeps the whitespace and the language of code blocks", () => {
    expect(
      convert(
        '<pre><code class="language-sh">ls \\\n\n\n  | wc -l\n</code></pre>',
      ),
    ).toBe("```sh\nls \\\n\n\n  | wc -l\n```");
  });

  it("links to images and embedded pages", () => {
    expect(
      convert(
        '<p><img src="/assets/a.png" alt="Chart"></p><img src="/b.png" alt=""><iframe src="https://www.youtube.com/embed/x" title="Intro"></iframe>',
      ),
    ).toBe(
      "![Chart](https://sparecores.com/assets/a.png)\n\n[Intro](https://www.youtube.com/embed/x)",
    );
  });

  it("falls back to the title of images, and skips decorative ones", () => {
    expect(
      convert(
        '<p><a href="https://x.com/1"><img src="/a.png" title="A tweet"></a> <img src="/b.png" alt="" title="Decoration"></p>',
      ),
    ).toBe("[![A tweet](https://sparecores.com/a.png)](https://x.com/1)");
  });

  it("links embedded charts to the page with their data", () => {
    expect(
      convert(
        '<iframe src="https://sparecores.com/embed/server/gcp/g2-standard-4/llm_prompt"></iframe><iframe src="/embed/compare/pgbench?instances=W10=" title=" pgbench\n scores "></iframe>',
      ),
    ).toBe(
      "[Data of the embedded llm_prompt chart](https://sparecores.com/server/gcp/g2-standard-4.md)\n\n[pgbench scores](https://sparecores.com/servers/compare.md?instances=W10=)",
    );
  });

  it("follows the redirect of the old comparison links", () => {
    expect(
      convert('<p><a href="/compare?instances=W10=">Compare</a></p>'),
    ).toBe(
      "[Compare](https://sparecores.com/servers/compare.md?instances=W10=)",
    );
  });

  it("keeps the query of links to the homepage", () => {
    expect(convert('<p><a href="/?register=1">Register</a></p>')).toBe(
      "[Register](https://sparecores.com/?register=1)",
    );
  });

  it("leaves out scripts, icons, anchors and what desktop visitors do not see", () => {
    expect(
      convert(
        '<nav>Home</nav><p class="lg:hidden">Phone</p><p class="hidden lg:block">Desktop</p><p class="hidden">Closed</p><h2>Data <a class="sc-header-anchor" href="/test#data">#</a></h2><script>alert(1)</script><svg><title>Icon</title></svg>',
      ),
    ).toBe("Desktop\n\n## Data");
  });
});

describe("fullTextEntry", () => {
  const parse = (html: string) =>
    new DOMParser().parseFromString(html, "text/html");

  it("names the source under the title and leaves out the authors", () => {
    expect(
      fullTextEntry(
        parse(
          '<title>Test page</title><main><h1>Hi</h1><p>By Jo.</p><section>Text</section><div id="authors"></div><section><hr><div>About the author</div></section></main>',
        ),
        "https://sparecores.com/article/test",
      ),
    ).toBe(
      "# Hi\n\nSource: https://sparecores.com/article/test\n\nBy Jo.\n\nText",
    );
  });

  it("is empty when the page has no content", () => {
    expect(
      fullTextEntry(parse("<main></main>"), "https://sparecores.com/test"),
    ).toBe("");
  });
});
