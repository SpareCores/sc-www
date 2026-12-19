import { E2EEvent } from "../../../support/generics";

describe("Listing shortcuts", () => {
  it("stays open until Hide, then stays hidden until shown again", () => {
    cy.viewport(1440, 900);
    E2EEvent.visitURL("/servers");

    cy.get("#server_listing_shortcuts").should("be.visible");
    cy.get("#server_listing_shortcuts").within(() => {
      cy.contains("a", "GPU Servers").should(
        "have.attr",
        "href",
        "/servers/gpu",
      );
      cy.contains("a", /All \d+ filtered views/).should(
        "have.attr",
        "href",
        "/servers/views",
      );
      cy.contains("a", "Prefer reading? See the docs")
        .should("have.attr", "href")
        .and("include", "docs.sparecores.com/web-ui/listings");
    });

    E2EEvent.visitURL("/servers");
    cy.get("#server_listing_shortcuts").should("be.visible");

    cy.get("#server_listing_shortcuts_toggle button:visible").click();
    cy.get("#server_listing_shortcuts").should("not.exist");

    E2EEvent.visitURL("/servers");
    cy.get("#server_listing_shortcuts").should("not.exist");
    cy.get("#server_listing_shortcuts_toggle button:visible")
      .should("contain.text", "More ways to navigate")
      .click();
    cy.get("#server_listing_shortcuts").should("be.visible");
  });

  it("shows the floating Filters button only once the table is in view", () => {
    const filters =
      '.sc-floating-actions sc-button[data-ph-capture-attribute-sc-event="listing filters open"]';
    cy.viewport(1024, 900);
    E2EEvent.visitURL("/servers");
    E2EEvent.waitForListingLoaded("servers_table");

    cy.get("#server_listing_shortcuts").should("be.visible");
    cy.get(filters).should("not.exist");

    cy.get('[id="servers_table"]').scrollIntoView();
    cy.get(filters).should("be.visible");
  });

  it("loads the introduction video only when its thumbnail is clicked", () => {
    cy.viewport(1440, 900);
    E2EEvent.visitURL("/servers");

    cy.get("iframe[src*='youtube.com']").should("not.exist");
    cy.get("#listing-shortcuts-video").click();
    cy.get(
      "#server-listing-introduction-modal iframe[src*='youtube.com']",
    ).should("exist");
  });

  it("opens the shortcuts in a modal on phones", () => {
    cy.viewport(390, 844);
    E2EEvent.visitURL("/servers");

    cy.get("#server_listing_shortcuts").should("not.be.visible");
    cy.get("#server_listing_shortcuts_button_mobile button").click();
    cy.get("#server-listing-shortcuts-modal")
      .should("be.visible")
      .within(() => {
        cy.contains("h2", "Getting Started").should("be.visible");
        cy.get("iframe").should("not.exist");
      });
  });

  it("lists every special listing on the Featured Views page", () => {
    E2EEvent.visitURL("/servers/views");

    cy.contains("h1", "Featured Views of Cloud Servers");
    cy.get("#server_view_gpu").should("have.attr", "href", "/servers/gpu");
    cy.get("#server_view_a100").should("have.attr", "href", "/servers/a100");
  });
});
