import { E2EEvent } from "../../../support/generics";

describe("Dropdowns", () => {
  it("closes a header dropdown on Escape and restores focus", () => {
    E2EEvent.visitURL("/");

    cy.get("#about_button button").click();
    cy.get("#about_options").should("be.visible");
    cy.get("#about_button button").should("have.attr", "aria-expanded", "true");

    cy.get("body").type("{esc}");

    cy.get("#about_options").should("not.be.visible");
    cy.get("#about_button button").should(
      "have.attr",
      "aria-expanded",
      "false",
    );
    cy.focused().closest("#about_button").should("exist");
  });

  it("moves focus into a header dropdown opened from the keyboard", () => {
    E2EEvent.visitURL("/");

    cy.get("#about_button button").then(($button) => $button[0].click());

    cy.get("#about_options").should("be.visible");
    cy.focused()
      .should("match", "a[href]")
      .closest("#about_options")
      .should("exist");
  });

  it("opens a header dropdown on hover and closes it on leave", () => {
    const mouse = { eventConstructor: "PointerEvent", pointerType: "mouse" };
    E2EEvent.visitURL("/");

    cy.get("#navigator_button").trigger("pointerenter", mouse);
    cy.get("#navigator_options").should("be.visible");
    cy.get("#navigator_button button").should(
      "have.attr",
      "aria-expanded",
      "true",
    );

    cy.get("#navigator_button").trigger("pointerleave", mouse);
    cy.get("#navigator_options").should("not.be.visible");
  });

  it("keeps header dropdown items above toasts", () => {
    cy.intercept("GET", /\/table\/(region|storage|country)(\?.*)?$/, {
      statusCode: 404,
      body: {},
    });
    E2EEvent.visitURL("/");
    cy.get("#navigator_button button").click();
    cy.get("#navigator_options a[routerLink='/storages']").click();
    cy.get("[data-cy=toast-title]").should("have.length.at.least", 1);

    cy.get("#about_button button").click();
    cy.get("#about_options a[routerLink='/about/spare-cores']").then(
      ($link) => {
        const link = $link[0];
        const rect = link.getBoundingClientRect();
        const topmost = link.ownerDocument.elementFromPoint(
          rect.right - 8,
          rect.top + rect.height / 2,
        );
        expect(link.contains(topmost)).to.equal(true);
      },
    );
  });

  it("closes a page dropdown on an outside click", () => {
    E2EEvent.visitURL("/servers");

    cy.get("#currency_button").click();
    cy.get("#currency_options").should("be.visible");

    cy.get("sc-page-header").first().click("topLeft");

    cy.get("#currency_options").should("not.exist");
  });

  it("layers header dropdowns above and page dropdowns below the header", () => {
    E2EEvent.visitURL("/servers");

    cy.get(".sc-shell-chrome").should("have.css", "z-index", "55");

    cy.get("#about_button button").click();
    cy.get("#about_options").should("be.visible");
    cy.get("#about_options").closest(".sc-shell-chrome").should("exist");
    cy.get("#about_options")
      .closest(".cdk-overlay-container")
      .should("not.exist");
    cy.get("body").type("{esc}");

    cy.get("#currency_button").click();
    cy.get("#currency_options")
      .closest(".sc-dropdown-panel")
      .should("have.css", "position", "absolute")
      .and("have.css", "z-index", "45");
  });

  it("keeps a page dropdown attached to its trigger while scrolling", () => {
    E2EEvent.visitURL("/servers");

    cy.get("#currency_button").click();
    cy.get("#currency_options").should("be.visible");
    cy.window().then((win) => win.scrollBy(0, 200));

    cy.get("#currency_button").then(($trigger) => {
      const triggerBottom = $trigger[0].getBoundingClientRect().bottom;
      cy.get("#currency_options").should(($panel) => {
        expect($panel[0].getBoundingClientRect().top).to.be.closeTo(
          triggerBottom + 10,
          2,
        );
      });
    });
  });

  it("flips the page-size dropdown above its trigger near the viewport bottom", () => {
    cy.viewport(1440, 600);
    E2EEvent.visitURL("/servers");
    E2EEvent.waitForListingResults("servers_table");

    cy.get("#pagesize_button").click({ scrollBehavior: "bottom" });

    cy.window().then((win) => {
      cy.get("#pagesize_button").should(($trigger) => {
        expect($trigger[0].getBoundingClientRect().bottom).to.be.closeTo(
          win.innerHeight,
          50,
        );
      });
    });
    cy.get("#pagesize_options").should("be.visible");
    cy.get("#pagesize_button").then(($trigger) => {
      const triggerTop = $trigger[0].getBoundingClientRect().top;
      cy.get("#pagesize_options").should(($panel) => {
        expect($panel[0].getBoundingClientRect().bottom).to.be.at.most(
          triggerTop,
        );
      });
    });
  });
});
