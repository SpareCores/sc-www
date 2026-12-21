Cypress.Commands.overwrite("log", function (log, ...args) {
  if (Cypress.browser.isHeadless) {
    return cy.task("log", args, { log: false }).then(() => {
      return log(...args);
    });
  } else {
    console.log(...args);
    return log(...args);
  }
});

export type VisualSizePrefix =
  | "mobile"
  | "mobile-landscape"
  | "tablet"
  | "tablet-landscape"
  | "desktop";

export interface VisualViewport {
  prefix: VisualSizePrefix;
  width: number;
  height: number;
}

export const MOBILE_VISUAL_VIEWPORTS: readonly VisualViewport[] = [
  { prefix: "mobile", width: 390, height: 850 },
  { prefix: "mobile-landscape", width: 850, height: 390 },
];

export const TABLET_VISUAL_VIEWPORTS: readonly VisualViewport[] = [
  { prefix: "tablet", width: 768, height: 1024 },
  { prefix: "tablet-landscape", width: 1024, height: 768 },
];

export function visualSnapshotName(
  name: string,
  prefix: VisualSizePrefix,
): string {
  return `${prefix}-${name}`;
}

export abstract class E2EEvent {
  // special events
  public static buildAbsoluteURL(url: string) {
    return `${Cypress.config("baseUrl")}${url}`;
  }

  public static visitURL(url: string) {
    cy.visit(url);
    this.waitForPageReady();
    this.hideAnnouncementForTests();
    this.hideCaretsForTests();
  }

  public static waitForPageReady() {
    cy.get("html[data-sc-hydrated='true']", { timeout: 30000 });
    cy.document().its("fonts.status").should("eq", "loaded");
  }

  public static waitForCharts(scope: string) {
    cy.get(`${scope} canvas`).should(($canvases) => {
      expect($canvases.length, "chart canvases").to.be.greaterThan(0);
      $canvases.each((_, canvas) => {
        expect(canvas.dataset["chartRendered"], "chart rendered").to.eq("true");
        expect(canvas.dataset["chartHasData"], "chart has data").to.eq("true");
      });
    });
  }

  public static waitForTableRows(selector: string) {
    cy.get(`${selector} tbody tr`).should("have.length.at.least", 1);
  }

  public static waitForListingLoaded(tableId: string) {
    this.waitForTableRows(`#${tableId}`);
    cy.get(".list_holder sc-loading-spinner").should("not.exist");
  }

  public static waitForListingResults(tableId: string) {
    this.waitForListingLoaded(tableId);
    cy.get(`#${tableId} tbody tr:not(:has(> td[colspan]))`).should(
      "have.length.at.least",
      1,
    );
  }

  public static waitForServerDetails() {
    cy.get("#details .property_value").should("have.length.at.least", 1);
  }

  public static waitForServerCompare() {
    cy.get("#main-table tr.rows-to-hide-for-test").should(
      "have.length.at.least",
      1,
    );
    cy.get("#main-table").should(($table) => {
      expect(
        $table[0].style.getPropertyValue("--compare-first-column-width"),
        "compare first column width",
      ).not.to.equal("");
    });
  }

  public static hideAnnouncementForTests() {
    cy.document().then((doc) => {
      doc.getElementById("e2e-hide-announcement")?.remove();

      const style = doc.createElement("style");
      style.id = "e2e-hide-announcement";
      style.textContent = `
        app-announcement-ticker {
          display: none !important;
        }
      `;

      doc.head.appendChild(style);
    });
  }

  public static hideCaretsForTests() {
    cy.document().then((doc) => {
      doc.getElementById("e2e-hide-carets")?.remove();

      const style = doc.createElement("style");
      style.id = "e2e-hide-carets";
      style.textContent = `
        * {
          caret-color: transparent !important;
        }
      `;

      doc.head.appendChild(style);
    });
  }

  public static screenshot(filename: string | undefined = undefined) {
    if (filename) {
      cy.screenshot(filename, { capture: "runner" });
    } else {
      cy.screenshot({ capture: "runner" });
    }
  }

  public static checkBreadcrumbs() {
    this.isVisibleAndNotEmpty(`[id="breadcrumbNav"]`);
  }

  // property checks and queryies
  public static isVisible(selector: string) {
    cy.get(selector).should("be.visible");
  }

  // Use this only for content containers that should render child nodes or text.
  public static isVisibleAndNotEmpty(selector: string) {
    cy.get(selector).should("be.visible").and("not.be.empty");
  }

  public static isNotVisible(selector: string) {
    cy.get(selector).should("not.be.visible");
  }

  public static isDisabled(ID: string, idx: number | null = null) {
    if (idx === null) {
      cy.get(`[id="${ID}"]`).should("be.disabled");
    } else if (idx === 0) {
      cy.get(`[id="${ID}"]`).first().should("be.disabled");
    } else if (idx > 0) {
      cy.get(`[id="${ID}"]`).eq(idx).should("be.disabled");
    }
  }

  public static isNotDisabled(ID: string) {
    cy.get(`[id="${ID}"]`).should("not.be.disabled");
  }

  public static isNotFound(ID: string) {
    cy.get(`[id="${ID}"]`).should("have.length", 0);
  }

  public static doesNotExist(selector: string) {
    cy.get(selector).should("not.exist");
  }

  public static hasText(ID: string, equal: string | undefined = undefined) {
    if (!equal) {
      cy.get(`[id="${ID}"]`).invoke("text").should("have.length.gte", 1);
    } else {
      cy.get(`[id="${ID}"]`)
        .invoke("text")
        .then((value) => {
          expect(value).equal(equal);
        });
    }
  }

  public static hasNoText(ID: string) {
    cy.get(`[id="${ID}"]`).invoke("text").should("have.length", 0);
  }

  public static hasNoValue(ID: string, equal: string | undefined = undefined) {
    if (!equal) {
      cy.get(`[id="${ID}"]`).first().invoke("val").should("have.length", 0);
    } else {
      cy.get(`[id="${ID}"]`).invoke("val").should("not.eq", equal);
    }
  }

  public static hasValue(ID: string, equal: string | undefined = undefined) {
    if (!equal) {
      cy.get(`[id="${ID}"]`).first().invoke("val").should("have.length.gte", 1);
    } else {
      cy.get(`[id="${ID}"]`).first().invoke("val").should("eq", equal);
    }
  }

  public static countElements(parent: string, child: string, count: number) {
    cy.get(parent).find(child).should("have.length", count);
  }

  // user input
  public static inputText(
    ID: string,
    input: string,
    clear: boolean = true,
    idx: number = 0,
  ) {
    if (clear) {
      if (idx < 0) {
        cy.get(`[id="${ID}"]`).last().clear();
      } else if (idx === 0) {
        cy.get(`[id="${ID}"]`).first().clear();
      } else if (idx >= 0) {
        cy.get(`[id="${ID}"]`).eq(idx).clear();
      }
    }
    if (idx < 0) {
      cy.get(`[id="${ID}"]`).last().type(input);
    } else if (idx === 0) {
      cy.get(`[id="${ID}"]`).first().type(input);
    } else if (idx >= 0) {
      cy.get(`[id="${ID}"]`).eq(idx).type(input);
    }
  }

  public static clearText(ID: string) {
    cy.get(`[id="${ID}"]`).first().clear();
  }

  public static click(ID: string, forced: boolean = false) {
    cy.get(`[id="${ID}"]`).click({ force: forced });
  }

  public static clickAny(
    selector: string,
    forced: boolean = false,
    idx: number = 0,
  ) {
    if (idx < 0) {
      cy.get(selector).last().click({ force: forced });
    } else if (idx === 0) {
      cy.get(selector).first().click({ force: forced });
    } else if (idx >= 0) {
      cy.get(selector).eq(idx).click({ force: forced });
    }
  }

  public static clickAtIdx(
    ID: string,
    idx: number = 0,
    forced: boolean = false,
  ) {
    if (idx < 0) {
      cy.get(`[id="${ID}"]`).last().click({ force: forced });
    } else if (idx === 0) {
      cy.get(`[id="${ID}"]`).first().click({ force: forced });
    } else if (idx >= 0) {
      cy.get(`[id="${ID}"]`).eq(idx).click({ force: forced });
    }
  }

  // Prepare header position for a consistent visual regression snapshot
  public static prepareHeaderForScreenshot() {
    cy.get(".sc-shell-chrome").invoke("css", "position", "static");
    cy.get("header").invoke("css", "position", "static");
  }

  public static disableScrollSnapForScreenshot() {
    cy.document().then((doc) => {
      doc.documentElement.style.scrollSnapType = "none";
    });
  }

  public static loadImagesForScreenshot(selector: string) {
    cy.get(selector).each(($img) => {
      const img = $img[0] as HTMLImageElement;
      img.loading = "eager";
      cy.wrap(img.decode(), { log: false });
      cy.wrap($img)
        .should("have.prop", "naturalWidth")
        .and("be.greaterThan", 0);
    });
  }

  public static openMobileMenuForScreenshot() {
    cy.get("#menu_button").should("be.visible").click();
    cy.get("#menu_options").should("be.visible");
    cy.get("#menu_options .navbar_link").each(($item) => {
      cy.wrap($item).scrollIntoView().should("be.visible");
    });
    cy.get("#menu_options .mobile_menu_panel__list").scrollTo("top", {
      ensureScrollable: false,
    });
    cy.scrollTo("top");
  }

  public static hideScrollbarsForScreenshot(options?: {
    lockOverflow?: boolean;
  }) {
    cy.wrap(
      Cypress.automation("remote:debugger:protocol", {
        command: "Emulation.setScrollbarsHidden",
        params: { hidden: true },
      }),
      { log: false },
    );

    cy.document().then((doc) => {
      doc.getElementById("e2e-hide-scrollbars")?.remove();

      const style = doc.createElement("style");
      style.id = "e2e-hide-scrollbars";
      style.textContent = `
        ${
          options?.lockOverflow
            ? `html, body { overflow: hidden !important; }`
            : ""
        }

        html, body, * {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }

        html::-webkit-scrollbar,
        body::-webkit-scrollbar,
        *::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
      `;

      doc.head.appendChild(style);
    });
  }

  // Hide compare-page scrollbars and mirror bars for screenshot consistency
  public static hideCompareScrollbarsForScreenshot() {
    cy.document().then((doc) => {
      doc.getElementById("e2e-hide-compare-scrollbars")?.remove();

      const style = doc.createElement("style");
      style.id = "e2e-hide-compare-scrollbars";
      style.textContent = `
        #table_holder,
        #table_holder *,
        .scrollbar_mirror_outer {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }

        #table_holder::-webkit-scrollbar,
        #table_holder *::-webkit-scrollbar,
        .scrollbar_mirror_outer::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }

        .scrollbar_mirror_outer {
          display: none !important;
        }
      `;

      doc.head.appendChild(style);
    });
  }

  // Hide comments section for screenshot consistency
  public static hideCommentsForScreenshot() {
    cy.get(".giscus").invoke("css", "display", "none");
  }

  public static hideServerCardPriceForScreenshot() {
    cy.get(".server-card-price-to-hide-for-test").invoke(
      "css",
      "display",
      "none",
    );
  }

  public static hideDatabaseCardPriceForScreenshot() {
    cy.get(".database-card-price-to-hide-for-test").invoke(
      "css",
      "display",
      "none",
    );
  }

  public static hideListingTableResultsForScreenshot(tableId: string) {
    cy.get(`#${tableId} tbody`).invoke("css", "display", "none");
    cy.get("sc-pagination").invoke("css", "visibility", "hidden");
    E2EEvent.hideListingFloatingActionsForScreenshot();
  }

  public static hideListingFloatingActionsForScreenshot() {
    cy.document().then((doc) => {
      doc.getElementById("e2e-hide-floating-actions")?.remove();

      const style = doc.createElement("style");
      style.id = "e2e-hide-floating-actions";
      style.textContent = `
        sc-listing-floating-actions {
          display: none !important;
        }
      `;

      doc.head.appendChild(style);
    });
  }

  public static hideWorkloadProfileChartsForScreenshot() {
    cy.get(".workload-profile-charts-to-hide-for-test").invoke(
      "css",
      "display",
      "none",
    );
  }

  // Hide "Observed at" row in Server Metadata for screenshot consistency
  public static hideObservedAtForScreenshot() {
    cy.get("#details .property_value")
      .last()
      .closest("tr")
      .invoke("css", "display", "none");
  }
}
