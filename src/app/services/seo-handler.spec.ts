import { TestBed } from "@angular/core/testing";

import { SeoHandler } from "./seo-handler";

describe("SeoHandler", () => {
  let service: SeoHandler;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeoHandler);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("links to the Markdown version of the pages that have one", () => {
    const page = document.implementation.createHTMLDocument();
    const links = () =>
      Array.from(
        page.querySelectorAll("link[rel='alternate'][type='text/markdown']"),
        (link) => link.getAttribute("href"),
      );

    service.updateMarkdownLink(page, "/server/aws/m7g.large");
    expect(links()).toEqual(["/server/aws/m7g.large.md"]);

    service.updateMarkdownLink(page, "/servers?vendor=aws");
    expect(links()).toEqual(["/servers.md?vendor=aws"]);

    service.updateMarkdownLink(page, "/advisor");
    expect(links()).toEqual([]);
  });
});
