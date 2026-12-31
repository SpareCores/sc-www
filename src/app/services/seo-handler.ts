import { isPlatformBrowser } from "@angular/common";
import { Injectable, PLATFORM_ID, inject } from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";
import { Request } from "express";
import { REQUEST } from "../../express.tokens";
import { markdownPath } from "../tools/markdown-path";

@Injectable({
  providedIn: "root",
})
export class SeoHandler {
  private platformId = inject(PLATFORM_ID);
  private titleService = inject(Title);
  private metaTagService = inject(Meta);
  private request_express = inject<Request>(REQUEST, { optional: true });

  public getBaseURL(): string {
    let baseUrl = "https://sparecores.com";
    if (isPlatformBrowser(this.platformId)) {
      baseUrl = window.location.origin;
    } else if (this.request_express) {
      baseUrl = `${this.request_express?.protocol}://${this.request_express?.get("host")}`;
    }
    return baseUrl;
  }

  public updateCanonical(document: Document, url: string) {
    const canonicalUrl = url;
    const head = document.getElementsByTagName("head")[0];
    let element: HTMLLinkElement | null =
      document.querySelector(`link[rel='canonical']`) || null;
    if (element == null) {
      element = document.createElement("link") as HTMLLinkElement;
      head.appendChild(element);
    }
    element.setAttribute("rel", "canonical");
    element.setAttribute("href", canonicalUrl);

    this.metaTagService.updateTag(
      { property: "og:url", content: canonicalUrl },
      "property='og:url'",
    );
  }

  public updateMarkdownLink(document: Document, pagePath: string) {
    this.removeMarkdownLink(document);
    const href = markdownPath(pagePath);
    if (!href) {
      return;
    }
    const element = document.createElement("link");
    element.setAttribute("rel", "alternate");
    element.setAttribute("type", "text/markdown");
    element.setAttribute("href", href);
    document.head.appendChild(element);
  }

  public removeMarkdownLink(document: Document) {
    document
      .querySelector("link[rel='alternate'][type='text/markdown']")
      ?.remove();
  }

  public updateTitleAndMetaTags(
    title: string,
    description: string,
    keywords: string,
  ): void {
    this.titleService.setTitle(title);

    this.metaTagService.updateTag(
      { name: "description", content: description },
      "name='description'",
    );
    this.metaTagService.updateTag({
      name: "keywords",
      content: keywords,
    });

    this.metaTagService.updateTag(
      { name: "twitter:title", content: title },
      "name='twitter:title'",
    );
    this.metaTagService.updateTag(
      { name: "twitter:description", content: description },
      "name='twitter:description'",
    );
    this.metaTagService.updateTag(
      { property: "og:title", content: title },
      "property='og:title'",
    );
    this.metaTagService.updateTag(
      { property: "og:description", content: description },
      "property='og:description'",
    );

    this.setFollow();
  }

  public updateDescriptions(
    metaDescription: string,
    ogDescription: string,
  ): void {
    this.metaTagService.updateTag(
      { name: "description", content: metaDescription },
      "name='description'",
    );
    this.metaTagService.updateTag(
      { name: "twitter:description", content: ogDescription },
      "name='twitter:description'",
    );
    this.metaTagService.updateTag(
      { property: "og:description", content: ogDescription },
      "property='og:description'",
    );
  }

  public updateThumbnail(content: string) {
    if (content) {
      this.metaTagService.updateTag(
        { name: "twitter:image:src", content },
        "name='twitter:image:src'",
      );
      this.metaTagService.updateTag(
        { itemprop: "image", content },
        'itemprop="image"',
      );
      this.metaTagService.updateTag(
        { property: "og:image", content },
        "property='og:image'",
      );
    }
  }

  public restoreThumbnail() {
    const content = "https://sparecores.com/assets/images/og/landing.png";
    this.metaTagService.updateTag(
      { name: "twitter:image:src", content },
      "name='twitter:image:src'",
    );
    this.metaTagService.updateTag(
      { itemprop: "image", content },
      'itemprop="image"',
    );
    this.metaTagService.updateTag(
      { property: "og:image", content },
      "property='og:image'",
    );
  }

  public setupStructuredData(document: any, value: string[]) {
    this.cleanupStructuredData(document);
    value?.forEach((item) => {
      this.addStructuredDataToHead(document, item);
    });
  }

  public cleanupStructuredData(document: Document) {
    // Remove any existing structured data scripts
    const existingScripts = document.head.querySelectorAll(
      'script[type="application/ld+json"]',
    );
    for (let i = 0; i < existingScripts.length; i++) {
      const script = existingScripts[i];
      script.parentNode?.removeChild(script);
    }
  }

  public addStructuredDataToHead(document: Document, scriptContent: string) {
    // Remove any existing structured data scripts
    this.cleanupStructuredData(document);

    // Create a new script element and add the structured data to it
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = scriptContent;

    document.getElementsByTagName("head")[0].appendChild(script);
  }

  public setNoFollow() {
    this.metaTagService.updateTag({
      name: "robots",
      content: "noindex, nofollow",
    });
  }

  public setFollow() {
    this.metaTagService.updateTag({
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    });
  }
}
