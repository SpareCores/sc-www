import { Injectable, PLATFORM_ID, inject } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { Analytics } from "./analytics";

@Injectable({
  providedIn: "root",
})
export class NeetoCal {
  private platformId = inject(PLATFORM_ID);
  private analyticsService = inject(Analytics);

  private isScriptLoaded = false;
  private isScriptLoading = false;
  private initializedElements = new WeakSet<Element>();

  initialize(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    (window as any).neetoCal = (window as any).neetoCal || {
      embed: function (...args: any[]) {
        ((window as any).neetoCal.q = (window as any).neetoCal.q || []).push(
          args,
        );
      },
    };
    if (!this.isScriptLoaded && !this.isScriptLoading) {
      this.isScriptLoading = true;
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://cdn.neetocal.com/javascript/embed.js";
      script.onload = () => {
        this.isScriptLoaded = true;
        this.isScriptLoading = false;
        this.initializeButtons();
      };
      script.onerror = () => {
        this.isScriptLoaded = false;
        this.isScriptLoading = false;
      };
      document.head.appendChild(script);
    } else if (this.isScriptLoaded) {
      this.initializeButtons();
    }
  }

  private initializeButtons(): void {
    const advisorMeetingContext =
      "I am interested in multi-server optimization, programmatic API access, or workflow automations for advanced cloud management.";
    const optimizationApiContext =
      "I am interested in the Server Optimization API.";
    const customBenchmarksContext =
      "I'd like to benchmark our software on cloud servers.";

    const buttonContextMap = {
      "#meeting-header-demo": "",
      "#meeting-header-menu": "",
      "#meeting-general-demo": "",
      "#meeting-advisor-promo-banner": advisorMeetingContext,
      "#meeting-navigator-caas":
        "I am interested in the managed Container-as-a-Service platform.",
      "#meeting-get-started":
        "I'd like to discuss data licensing or custom benchmarks.",
      "#meeting-optimization-api": optimizationApiContext,
      "#meeting-services-data-license":
        "I am interested in a commercial data and API license.",
      "#meeting-services-custom-benchmarks": customBenchmarksContext,
      "#meeting-why-measure": customBenchmarksContext,
      "#meeting-services-benchmark-studies":
        "I am interested in a benchmark study.",
      "#meeting-products-advisor": optimizationApiContext,
      "#meeting-products-services": "",
      "#meeting-services-consulting":
        "I am interested in a Cloud Optimization Assessment.",
    } as Record<string, string>;
    const buttonSelectors = Object.keys(buttonContextMap);

    buttonSelectors.forEach((selector) => {
      const element = document.querySelector(selector);
      if (element && !this.initializedElements.has(element)) {
        this.initializedElements.add(element);
        element.addEventListener("click", () => {
          this.analyticsService.trackEvent("meeting scheduler open", {
            button_selector: selector.replace("#", ""),
          });
        });
        const contextMessage = buttonContextMap[selector];
        (window as any).neetoCal.embed({
          type: "elementClick",
          id: "7c3c0ad8-812b-423f-b064-0ea44d527368",
          organization: "sparecores",
          elementSelector: selector,
          queryParams: { context: contextMessage },
        });
      }
    });
  }
}
