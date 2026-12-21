import { Component, OnInit, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import {
  BreadcrumbSegment,
  Breadcrumbs,
} from "../../components/breadcrumbs/breadcrumbs";
import { PageHeader } from "../../components/page-header/page-header";
import { ListingShortcuts } from "../../services/listing-shortcuts";
import { SeoHandler } from "../../services/seo-handler";

@Component({
  selector: "sc-server-views",
  imports: [Breadcrumbs, PageHeader, RouterLink],
  templateUrl: "./server-views.html",
})
export class ServerViews implements OnInit {
  private SEOHandler = inject(SeoHandler);
  protected readonly groups = inject(ListingShortcuts).viewGroups;

  readonly title = "Featured Views of Cloud Servers";
  readonly description =
    "Preset filters on the Servers listing. Each opens the same table and search, already filtered, so you can refine it further.";

  breadcrumbs: BreadcrumbSegment[] = [
    { name: "Home", url: "/" },
    { name: "Servers", url: "/servers" },
    { name: "Featured Views", url: "/servers/views" },
  ];

  ngOnInit() {
    this.SEOHandler.updateTitleAndMetaTags(
      `${this.title} - Spare Cores`,
      this.description,
      "cloud, server, gpu, dedicated, burstable, retiring, comparison, sparecores",
    );
  }
}
