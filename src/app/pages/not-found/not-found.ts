import { Component, inject, OnDestroy, OnInit } from "@angular/core";
import { Button } from "../../components/button/button";
import { PageHeader } from "../../components/page-header/page-header";
import { ResponseStatus } from "../../services/response-status";
import { SeoHandler } from "../../services/seo-handler";

@Component({
  selector: "sc-not-found",
  imports: [Button, PageHeader],
  templateUrl: "./not-found.html",
  host: { class: "flex flex-1 flex-col" },
})
export class NotFound implements OnInit, OnDestroy {
  private responseStatus = inject(ResponseStatus);
  private SEOHandler = inject(SeoHandler);

  ngOnInit() {
    this.responseStatus.setNotFound();
    this.SEOHandler.updateTitleAndMetaTags(
      "Page Not Found - Spare Cores",
      "The page you're looking for doesn't exist or has moved.",
      "",
    );
    this.SEOHandler.setNoFollow();
  }

  ngOnDestroy() {
    this.SEOHandler.setFollow();
  }
}
