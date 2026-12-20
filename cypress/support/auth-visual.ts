import {
  DATABASES_FILTERED_URL,
  SERVER_COMPARE_URL,
  SERVERS_FILTERED_URL,
  UNLOCKED_BOOKMARK_BUTTON,
  loadAdvisorExample,
  openBookmarksPage,
  openPageHeaderSaveModal,
  visiblePageBookmarkButton,
} from "./bookmarks";
import {
  acceptRegisterConsent,
  clerkTestEmail,
  deleteClerkTestUser,
  ensureClerkTestSession,
  expectAuthModalStep,
  fillRegisterDetails,
  openAccountAction,
  openAccountMenu,
  openGuestAuthButton,
  openRegisterModal,
  randomClerkTestPassword,
  signOutClerkTestUser,
  skipWithoutClerk,
  visitWithClerk,
  withRegisteredClerkTestUser,
} from "./clerk-testing";
import { mockCollectionsApi } from "./collections-mock";
import { E2EEvent, VisualSizePrefix, visualSnapshotName } from "./generics";

const PLACEHOLDER_AVATAR =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const SERVER_DETAILS = "/server/gcp/t2d-standard-1";
const BOOKMARKED_SERVER_DETAILS = "/server/aws/t4g.nano";
const DATABASE_DETAILS = "/database/gcp/db-c4a-highmem-48";

function stabilizeSignedInHeader(): void {
  cy.get("#auth_button .sc-button__avatar").should("exist");
  cy.get("#auth_button .sc-button__avatar-spinner").should("not.exist");
  cy.get("body").then(($body) => {
    const avatar = $body.find("#auth_button img");
    if (avatar.length) {
      cy.wrap(avatar).invoke("attr", "src", PLACEHOLDER_AVATAR);
    }
  });
}

function waitForBaseInfoBox(boxId: string): void {
  cy.get(`#${boxId}`).should("be.visible");
  E2EEvent.loadImagesForScreenshot(`#${boxId} .vendor-logo img`);
}

function prepareLandingChrome(): void {
  E2EEvent.prepareHeaderForScreenshot();
  E2EEvent.disableScrollSnapForScreenshot();
  cy.get("#slot-machine").invoke("css", "display", "none");
  cy.get("#navigator-video").invoke("css", "display", "none");
  cy.get("#scarpenter-video").invoke("css", "display", "none");
  cy.get("#fun-facts").invoke("css", "display", "none");
  cy.get("#services-quotes").invoke("css", "display", "none");
}

function prepareServerDetailsChrome(): void {
  E2EEvent.prepareHeaderForScreenshot();
  E2EEvent.hideObservedAtForScreenshot();
  cy.get("#availability").invoke("css", "display", "none");
  E2EEvent.hideServerCardPriceForScreenshot();
  cy.get(".price-sections-to-hide-for-test").invoke("css", "display", "none");
  cy.get(".summarize-fab-to-hide-for-test").invoke("css", "display", "none");
  cy.get("#similar_servers").invoke("css", "display", "none");
  cy.get(".workload-profile-radar-chart-to-hide-for-test").invoke(
    "css",
    "display",
    "none",
  );
  E2EEvent.hideCommentsForScreenshot();
  E2EEvent.hideWorkloadProfileChartsForScreenshot();
}

function prepareDatabaseDetailsChrome(): void {
  E2EEvent.prepareHeaderForScreenshot();
  cy.get("#availability").invoke("css", "display", "none");
  E2EEvent.hideDatabaseCardPriceForScreenshot();
}

function prepareServerCompareChrome(): void {
  E2EEvent.prepareHeaderForScreenshot();
  E2EEvent.hideCompareScrollbarsForScreenshot();
  cy.get(".rows-to-hide-for-test").invoke("css", "display", "none");
  cy.document().then((doc) => {
    const style = doc.createElement("style");
    style.textContent = `.fixed_thead {
      display: none !important;
      visibility: hidden !important;
      pointer-events: none !important;
      opacity: 0 !important;
    }`;
    doc.head.appendChild(style);
  });
}

function waitForHeaderLogo(): void {
  E2EEvent.loadImagesForScreenshot("img[alt='Spare Cores Logo']");
}

function snap(name: string, prefix: VisualSizePrefix): void {
  waitForHeaderLogo();
  E2EEvent.hideScrollbarsForScreenshot();
  cy.compareSnapshot({
    name: visualSnapshotName(name, prefix),
    exactName: true,
  });
}

function snapModal(name: string, prefix: VisualSizePrefix): void {
  waitForHeaderLogo();
  cy.document().then((doc) => {
    const root = doc.documentElement;
    root.classList.remove("cdk-global-scrollblock");
    root.style.removeProperty("top");
    root.style.removeProperty("left");
  });
  cy.scrollTo(0, 0, { ensureScrollable: false });
  E2EEvent.hideScrollbarsForScreenshot({ lockOverflow: true });
  cy.get("cdk-dialog-container")
    .should("have.length", 1)
    .compareSnapshot({
      name: visualSnapshotName(name, prefix),
      exactName: true,
    });
}

function snapUntil(
  name: string,
  prefix: VisualSizePrefix,
  bottomSelector: string,
  padding = 16,
): void {
  waitForHeaderLogo();
  cy.scrollTo(0, 0, { ensureScrollable: false });
  cy.get(bottomSelector).filter(":visible").should("have.length.at.least", 1);
  cy.window().then((win) => {
    const bottoms = Array.from(win.document.querySelectorAll(bottomSelector))
      .filter((element) => element.getClientRects().length > 0)
      .map((element) => element.getBoundingClientRect().bottom);
    expect(bottoms.length, `${bottomSelector} bottom`).to.be.greaterThan(0);
    const width = win.document.documentElement.clientWidth;
    const height = Math.ceil(Math.max(...bottoms) + padding);
    const fitsViewport = height <= win.innerHeight;
    E2EEvent.hideScrollbarsForScreenshot({ lockOverflow: fitsViewport });
    cy.compareSnapshot({
      name: visualSnapshotName(name, prefix),
      exactName: true,
      cypressScreenshotOptions: {
        capture: fitsViewport ? "viewport" : "fullPage",
        clip: { x: 0, y: 0, width, height },
      },
    });
  });
}

export function registerAuthVisualSuites(prefix: VisualSizePrefix): void {
  const accountInMenu = prefix === "mobile";

  describe("Auth visual — guest modals", () => {
    let pendingEmail: string | undefined;

    skipWithoutClerk();

    afterEach(() => {
      const email = pendingEmail;
      pendingEmail = undefined;
      deleteClerkTestUser(email);
    });

    it("compares sign-in modal", () => {
      visitWithClerk("/");
      openGuestAuthButton("Log in");
      cy.get('[data-testid="auth-modal"] h2').should(
        "contain.text",
        "Sign in to Spare Cores",
      );
      prepareLandingChrome();
      snapModal("auth-sign-in-modal", prefix);
    });

    it("compares default registration subtitle", () => {
      visitWithClerk("/");
      openGuestAuthButton("Register");
      cy.get('[data-testid="auth-modal"] h2').should(
        "contain.text",
        "Create your account",
      );
      cy.get(".modal-form__subtitle").should(
        "contain.text",
        "Welcome! Please fill in the details to get started.",
      );
      prepareLandingChrome();
      snapModal("auth-register-default-subtitle", prefix);
    });

    it("compares feature registration subtitle", () => {
      visitWithClerk("/servers");
      E2EEvent.waitForListingResults("servers_table");
      cy.get("sc-bookmark-button button.bookmark-button--locked")
        .first()
        .should("be.visible")
        .click();
      cy.get('[data-testid="auth-modal"] h2').should(
        "contain.text",
        "Create your account",
      );
      cy.get(".modal-form__subtitle").should(
        "contain.text",
        "This feature needs a free registration!",
      );
      E2EEvent.prepareHeaderForScreenshot();
      E2EEvent.hideListingTableResultsForScreenshot("servers_table");
      snapModal("auth-register-feature-subtitle", prefix);
    });

    it("compares registration consent step", () => {
      pendingEmail = clerkTestEmail("consent");

      openRegisterModal();
      fillRegisterDetails(pendingEmail, randomClerkTestPassword());
      expectAuthModalStep("One last step");
      prepareLandingChrome();
      snapModal("auth-register-consent", prefix);
    });

    it("compares registration verify step", () => {
      pendingEmail = clerkTestEmail("verify");

      openRegisterModal();
      fillRegisterDetails(pendingEmail, randomClerkTestPassword());
      acceptRegisterConsent();
      cy.contains(".modal-form__subtitle", pendingEmail).invoke(
        "text",
        "Enter the verification code sent to sc-www+clerk_test@example.com.",
      );
      prepareLandingChrome();
      snapModal("auth-register-verify", prefix);
    });
  });

  describe("Auth visual — authenticated", () => {
    skipWithoutClerk();
    const user = withRegisteredClerkTestUser(`visual-${prefix}`);

    beforeEach(() => {
      mockCollectionsApi();
      ensureClerkTestSession(user);
    });

    if (!accountInMenu) {
      it("compares signed-in header", () => {
        E2EEvent.visitURL("/");
        stabilizeSignedInHeader();
        prepareLandingChrome();
        snapUntil("auth-signed-in-header", prefix, ".sc-shell-chrome");
      });
    }

    it("compares signed-in account menu", () => {
      E2EEvent.visitURL("/");
      openAccountMenu().then((panel) => {
        stabilizeSignedInHeader();
        prepareLandingChrome();
        snapUntil("auth-signed-in-account-menu", prefix, panel);
      });
    });

    it("compares edit profile", () => {
      E2EEvent.visitURL("/");
      openAccountAction("Edit Profile");
      cy.get('[data-testid="profile-modal"]', { timeout: 20000 }).should(
        "be.visible",
      );
      cy.get('[data-testid="profile-emails"]')
        .contains(user.email)
        .invoke("text", "sc-www+clerk_test@example.com");
      cy.get('[data-testid="profile-modal"] .profile-modal__avatar')
        .should("have.length.at.least", 1)
        .invoke("css", "visibility", "hidden");
      stabilizeSignedInHeader();
      prepareLandingChrome();
      snapModal("auth-edit-profile", prefix);
    });

    it("compares unlocked server listing bookmarks", () => {
      E2EEvent.visitURL("/servers");
      cy.get(UNLOCKED_BOOKMARK_BUTTON).first().should("be.visible");
      visiblePageBookmarkButton().should("be.visible");
      E2EEvent.waitForListingResults("servers_table");
      stabilizeSignedInHeader();
      E2EEvent.prepareHeaderForScreenshot();
      E2EEvent.hideListingTableResultsForScreenshot("servers_table");
      snapUntil(
        "auth-unlocked-server-listing-bookmarks",
        prefix,
        ".content-gutter > .sc-page-description, sc-page-actions",
      );
    });

    it("compares unlocked database listing bookmarks", () => {
      E2EEvent.visitURL("/databases");
      cy.get(UNLOCKED_BOOKMARK_BUTTON).first().should("be.visible");
      visiblePageBookmarkButton().should("be.visible");
      E2EEvent.waitForListingResults("databases_table");
      stabilizeSignedInHeader();
      E2EEvent.prepareHeaderForScreenshot();
      E2EEvent.hideListingTableResultsForScreenshot("databases_table");
      snapUntil(
        "auth-unlocked-database-listing-bookmarks",
        prefix,
        ".content-gutter > .sc-page-description, sc-page-actions",
      );
    });

    it("compares unlocked server details bookmark", () => {
      E2EEvent.visitURL(SERVER_DETAILS);
      cy.get(UNLOCKED_BOOKMARK_BUTTON).first().should("be.visible");
      waitForBaseInfoBox("server_base_info_box");
      stabilizeSignedInHeader();
      prepareServerDetailsChrome();
      snapUntil(
        "auth-unlocked-server-details-bookmark",
        prefix,
        "#server_base_info_box",
      );
    });

    it("compares unlocked database details bookmark", () => {
      E2EEvent.visitURL(DATABASE_DETAILS);
      cy.get(UNLOCKED_BOOKMARK_BUTTON).first().should("be.visible");
      waitForBaseInfoBox("database_base_info_box");
      stabilizeSignedInHeader();
      prepareDatabaseDetailsChrome();
      snapUntil(
        "auth-unlocked-database-details-bookmark",
        prefix,
        "#database_base_info_box",
      );
    });

    it("compares empty bookmarks page", () => {
      openBookmarksPage();
      cy.contains("No bookmarks match the current filters.").should(
        "be.visible",
      );
      stabilizeSignedInHeader();
      E2EEvent.prepareHeaderForScreenshot();
      snap("auth-bookmarks-empty", prefix);
    });

    it("compares populated bookmarks page", () => {
      E2EEvent.visitURL(BOOKMARKED_SERVER_DETAILS);
      cy.intercept("PUT", /\/collections\//).as("saveFavoriteServer");
      cy.get(UNLOCKED_BOOKMARK_BUTTON).first().should("be.visible").click();
      cy.get("sc-bookmark-button button.sc-bookmark-toggle--active", {
        timeout: 20000,
      }).should("have.length.at.least", 1);
      cy.wait("@saveFavoriteServer");

      openBookmarksPage();
      cy.get("article.bookmarks-card").should("have.length.at.least", 1);
      cy.get("article.bookmarks-card .bookmarks-card__table").should(
        "have.length.at.least",
        1,
      );
      E2EEvent.loadImagesForScreenshot(
        "article.bookmarks-card .bookmarks-card__vendor-logo",
      );
      stabilizeSignedInHeader();
      E2EEvent.prepareHeaderForScreenshot();
      snap("auth-bookmarks-populated", prefix);
    });

    it("compares save-search modal on servers", () => {
      E2EEvent.visitURL(SERVERS_FILTERED_URL);
      E2EEvent.waitForListingLoaded("servers_table");
      openPageHeaderSaveModal("server-listing-save-search-modal");
      stabilizeSignedInHeader();
      E2EEvent.prepareHeaderForScreenshot();
      E2EEvent.hideListingTableResultsForScreenshot("servers_table");
      snapModal("auth-save-search-servers-modal", prefix);
    });

    it("compares save-search modal on databases", () => {
      E2EEvent.visitURL(DATABASES_FILTERED_URL);
      E2EEvent.waitForListingResults("databases_table");
      openPageHeaderSaveModal("database-listing-save-search-modal");
      stabilizeSignedInHeader();
      E2EEvent.prepareHeaderForScreenshot();
      E2EEvent.hideListingTableResultsForScreenshot("databases_table");
      snapModal("auth-save-search-databases-modal", prefix);
    });

    it("compares save-comparison modal", () => {
      E2EEvent.visitURL(SERVER_COMPARE_URL);
      E2EEvent.waitForServerCompare();
      E2EEvent.loadImagesForScreenshot(
        "sc-server-compare-charts tr.compare-instance-section-first-row img",
      );
      openPageHeaderSaveModal("server-compare-save-modal");
      stabilizeSignedInHeader();
      prepareServerCompareChrome();
      snapModal("auth-save-comparison-modal", prefix);
    });

    it("compares save-assessment modal", () => {
      loadAdvisorExample();
      cy.get(".advisor-page--loading-baseline-workloads").should("not.exist");
      openPageHeaderSaveModal("advisor-save-modal");
      stabilizeSignedInHeader();
      E2EEvent.prepareHeaderForScreenshot();
      E2EEvent.hideListingTableResultsForScreenshot("advisor_results_table");
      cy.get(".advisor-summary-alert").invoke("css", "visibility", "hidden");
      snapModal("auth-save-assessment-modal", prefix);
    });

    it("compares signed-out header after sign-out", () => {
      signOutClerkTestUser();
      prepareLandingChrome();
      if (accountInMenu) {
        E2EEvent.openMobileMenuForScreenshot();
        snapUntil("auth-signed-out-header", prefix, "#menu_options");
      } else {
        snapUntil("auth-signed-out-header", prefix, ".sc-shell-chrome");
      }
    });
  });
}
