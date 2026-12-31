const SITE_URL = "https://sparecores.com";

function encodeInstances(instances: Record<string, string>[]): string {
  return encodeURIComponent(btoa(JSON.stringify(instances)));
}

describe("llms.txt", () => {
  it("links only to Markdown and text files of the site", () => {
    cy.request("/llms.txt").then((response) => {
      expect(response.headers["content-type"]).to.contain("text/plain");
      expect(response.body).to.match(/^# Spare Cores\n\n> /);

      const paths = Array.from(
        (response.body as string).matchAll(
          /^- \[[^\]]+\]\(https:\/\/sparecores\.com(\/[^)]*)\)/gm,
        ),
        (match) => match[1],
      );
      expect(paths).to.include.members([
        "/index.md",
        "/servers.md",
        "/servers/gpu.md",
        "/article/pre-seed.md",
      ]);
      expect(paths.filter((path) => !/\.(md|txt)$/.test(path))).to.deep.equal(
        [],
      );
    });
  });

  it("has a full version with the text of the articles", () => {
    cy.request("/llms-full.txt").then((response) => {
      expect(response.headers["content-type"]).to.contain("text/plain");
      expect(response.body).to.contain(
        `# Products\n\nSource: ${SITE_URL}/about/products\n`,
      );
      expect(response.body).to.contain(
        `\n\nSource: ${SITE_URL}/article/pre-seed\n`,
      );
      expect(response.body).to.match(/^- \d+ providers$/m);
      expect(response.body).to.match(/^> .+\n\n— /m);
      expect(response.body).to.contain("\n## Why use Spare Cores\n");
      expect(response.body).to.contain("\n### navigator\n");
      expect(response.body).to.match(
        /^\[Play the video: .+\]\(https:\/\/www\.youtube\.com\/watch\?v=/m,
      );
      expect(response.body).to.contain(
        "[Contact sales](https://meet.sparecores.com/intro)",
      );
      expect(response.body).not.to.contain("About the author");
    });
  });
});

describe("Markdown versions of the pages", () => {
  const instances = encodeInstances([
    { vendor: "aws", server: "m7g.large" },
    { vendor: "aws", server: "m7g.xlarge" },
  ]);

  [
    { page: "/", markdown: "/index.md", text: "Use Spare Cores!" },
    { page: "/about/spare-cores", text: "# Our Mission" },
    { page: "/about/products", text: "## SCarpenter" },
    { page: "/about/partners", text: "# Partners" },
    { page: "/article/pre-seed", text: "About the author" },
    { page: "/articles", text: `${SITE_URL}/article/pre-seed.md` },
    { page: "/talks", text: "| DATE | CONFERENCE |" },
    { page: "/legal", text: "# Spare Cores Legal Documents" },
    { page: "/servers/views", text: `${SITE_URL}/servers/gpu.md` },
    { page: "/servers/compare", text: "# Server Compare Guide" },
    { page: "/databases/compare", text: "# Cloud Database Compare Guide" },
    { page: "/storages", text: "# Block storage prices" },
    { page: "/traffic-prices", text: "# Traffic prices" },
    { page: "/server/aws/m7g.large", text: "# m7g.large by" },
    { page: "/database/aws/db.m5.large", text: "# db.m5.large" },
    { page: "/vendor/aws", text: "# Amazon Web Services" },
    { page: "/vendors", text: "# Cloud vendors" },
    { page: "/regions", text: "# Cloud regions" },
    { page: "/servers", text: "# Cloud servers" },
    { page: "/databases", text: "# Managed databases" },
    { page: "/servers/gpu", text: "# GPU Servers" },
    {
      page: "/servers/compare/best-multicore-2vcpu",
      text: "## Compared servers",
    },
    {
      page: "/databases/compare/aws-16vcpu-64gb",
      text: "## Compared databases",
    },
  ].forEach(({ page, markdown = `${page}.md`, text }) => {
    it(`links ${page} to its Markdown version`, () => {
      cy.request(page).then((response) => {
        expect(response.body).to.contain('href="/llms.txt" rel="describedby"');
        expect(response.body).to.contain(
          `rel="alternate" type="text/markdown" href="${markdown}"`,
        );
      });
      cy.request(markdown).then((response) => {
        expect(response.headers["content-type"]).to.contain("text/markdown");
        expect(response.headers["link"]).to.contain(
          `<${SITE_URL}${page}>; rel="canonical"`,
        );
        expect(response.body).to.contain(text);
      });
    });
  });

  it("applies the filters of the listing", () => {
    cy.request("/servers.md?vendor=hcloud&limit=2").then((response) => {
      expect(response.body).to.contain(`${SITE_URL}/server/hcloud/`);
      expect(response.body).not.to.contain(`${SITE_URL}/server/aws/`);
    });
  });

  it("sorts the databases by the default benchmark", () => {
    cy.request(
      "/databases.md?order_by=selected_benchmark_score&order_dir=desc",
    ).then((response) => {
      expect(response.body).to.contain("pgbench:heavy_read_only:peak");
      expect(response.body).to.contain(
        "- Order: `selected_benchmark_score`, desc",
      );
    });
  });

  it("says when no article matches", () => {
    cy.request("/articles.md?tag=no-such-tag").then((response) => {
      expect(response.body).to.contain("No articles match this filter.");
    });
  });

  it("passes on the errors of the API", () => {
    cy.request({
      url: "/storages.md?order_by=no_such_column&order_dir=asc",
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
      expect(response.headers["content-type"]).to.contain("text/plain");
      expect(response.body).to.contain("order_by");
    });
  });

  it("compares the servers of a custom comparison", () => {
    cy.request(`/servers/compare.md?instances=${instances}`).then(
      (response) => {
        expect(response.body).to.contain("# Custom server comparison");
        expect(response.body).to.contain("aws/m7g.xlarge");
      },
    );
  });

  [
    "/advisor.md",
    "/article/no-such-article.md",
    "/database/aws/no-such-database.md",
    "/databases/compare/no-such-comparison.md",
    "/no-such-page.md",
    "/server/aws/no-such-server.md",
    "/servers/.md",
    "/servers/compare.md?instances=broken",
    "/servers/compare/no-such-comparison.md",
    "/servers/no-such-list.md",
    "/vendor/no-such-vendor.md",
  ].forEach((url) => {
    it(`answers ${url} with a plain 404`, () => {
      cy.request({ url, failOnStatusCode: false }).then((response) => {
        expect(response.status).to.eq(404);
        expect(response.headers["content-type"]).to.contain("text/plain");
      });
    });
  });

  it("redirects the retired lists", () => {
    cy.request({
      url: "/servers/k80.md?limit=5",
      followRedirect: false,
    }).then((response) => {
      expect(response.status).to.eq(301);
      expect(response.headers["location"]).to.eq("/servers/gpu.md?limit=5");
    });
  });

  it("does not link missing pages to a Markdown version", () => {
    cy.request({
      url: "/server/aws/no-such-server",
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.body).not.to.contain(
        'type="text/markdown" href="/server',
      );
    });
  });
});
