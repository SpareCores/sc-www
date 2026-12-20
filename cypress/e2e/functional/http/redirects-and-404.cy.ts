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
    "/servers/no-such-list",
    "/article/no-such-article",
    "/legal/no-such-page",
    "/vendors/no-such-vendor",
  ].forEach((url) => {
    it(`answers ${url} with 404`, () => {
      cy.request({ url, failOnStatusCode: false }).then((response) => {
        expect(response.status).to.eq(404);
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

  it("answers unknown servers with 404", () => {
    cy.request({
      url: "/server/aws/no-such-server",
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

  it("answers unknown databases with 404", () => {
    cy.request({
      url: "/database/aws/no-such-database",
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });
});
