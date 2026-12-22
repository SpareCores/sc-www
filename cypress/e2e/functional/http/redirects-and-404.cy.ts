const DOCS_OVERVIEW_URL = "https://docs.sparecores.com/overview";

describe("Redirects of retired pages", () => {
  it("redirects /server_prices to the Servers listing", () => {
    cy.request({ url: "/server_prices", followRedirect: false }).then(
      (response) => {
        expect(response.status).to.eq(301);
        expect(response.redirectedToUrl).to.match(
          /\/servers\?from=server_prices$/,
        );
      },
    );
  });

  ["/about/navigator", "/navigator"].forEach((url) => {
    it(`redirects ${url} to the docs overview`, () => {
      cy.request({ url, followRedirect: false }).then((response) => {
        expect(response.status).to.eq(301);
        expect(response.redirectedToUrl).to.eq(DOCS_OVERVIEW_URL);
      });
    });
  });

  it("redirects the old vendor page URLs", () => {
    cy.request({ url: "/vendors/aws?a=b", followRedirect: false }).then(
      (response) => {
        expect(response.status).to.eq(301);
        expect(response.redirectedToUrl).to.match(/\/vendor\/aws\?a=b$/);
      },
    );
  });

  it("redirects paths starting with more slashes to a single one", () => {
    cy.request({
      url: `${Cypress.config("baseUrl")}//servers?a=b`,
      followRedirect: false,
    }).then((response) => {
      expect(response.status).to.eq(301);
      expect(response.headers["location"]).to.eq("/servers?a=b");
    });
  });

  it("shows a notice and a clean URL after the Server Prices redirect", () => {
    cy.visit("/server_prices");
    cy.location("pathname").should("eq", "/servers");
    cy.location("search").should("eq", "");
    cy.get('[data-cy="toast-title"]').should(
      "contain.text",
      "The Server Prices page has been retired",
    );
  });
});

describe("Valid URLs", () => {
  ["/", "/servers/dedicated"].forEach((url) => {
    it(`answers ${url} with 200`, () => {
      cy.request(url).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  });

  it("still redirects the old GPU list URLs", () => {
    cy.request({ url: "/servers/k80", followRedirect: false }).then(
      (response) => {
        expect(response.status).to.eq(301);
        expect(response.redirectedToUrl).to.match(/\/servers\/gpu$/);
      },
    );
  });
});

describe("Not found responses", () => {
  it("answers unknown pages with 404 and the Not Found page", () => {
    cy.request({ url: "/no-such-page", failOnStatusCode: false }).then(
      (response) => {
        expect(response.status).to.eq(404);
        expect(response.body).to.contain("Page Not Found");
        expect(response.body).to.contain("noindex, nofollow");
      },
    );
  });

  [
    { url: "/servers/no-such-list", title: "Page Not Found" },
    { url: "/article/no-such-article", title: "Article Not Found" },
    { url: "/legal/no-such-page", title: "Legal Document Not Found" },
    { url: "/vendor/no-such-vendor", title: "Vendor Not Found" },
    { url: "/server/aws/no-such-server", title: "Server Not Found" },
    { url: "/database/aws/no-such-database", title: "Database Not Found" },
  ].forEach(({ url, title }) => {
    it(`answers ${url} with 404 and a not found message`, () => {
      cy.request({ url, failOnStatusCode: false }).then((response) => {
        expect(response.status).to.eq(404);
        expect(response.body).to.contain(title);
      });
    });
  });

  ["/chunk-DOESNOTEXIST.js", "/assets/images/does-not-exist.webp"].forEach(
    (url) => {
      it(`answers the missing static file ${url} with a plain 404`, () => {
        cy.request({ url, failOnStatusCode: false }).then((response) => {
          expect(response.status).to.eq(404);
          expect(response.headers["content-type"]).to.contain("text/plain");
          expect(response.headers["cache-control"]).to.eq("no-store");
        });
      });
    },
  );
});
