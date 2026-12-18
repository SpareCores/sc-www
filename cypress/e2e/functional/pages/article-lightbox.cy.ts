import { E2EEvent } from "../../../support/generics";

describe("Article image lightbox", () => {
  it("should show the enlarged image when an article image is clicked", () => {
    E2EEvent.visitURL("/article/67pct-cost-saving-at-adtech-company");

    cy.get("sc-article img.zoomin").first().scrollIntoView().click();

    cy.get(".lightbox .lb-image")
      .should("be.visible")
      .and(($img) => {
        expect(($img[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0);
      });
    cy.get(".lightbox .lb-loader").should("not.be.visible");

    cy.get(".lightbox .lb-close").click();
    cy.get(".lightbox").should("not.exist");
  });
});
