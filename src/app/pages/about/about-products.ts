import { Component, OnInit, inject, afterNextRender } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LucideExternalLink } from "@lucide/angular";
import {
  BreadcrumbSegment,
  Breadcrumbs,
} from "../../components/breadcrumbs/breadcrumbs";
import { HeaderAnchor } from "../../components/header-anchor/header-anchor";
import { PageHeader } from "../../components/page-header/page-header";
import { NeetoCal } from "../../services/neeto-cal";
import { SeoHandler } from "../../services/seo-handler";

@Component({
  selector: "sc-about-products",
  imports: [
    Breadcrumbs,
    RouterLink,
    HeaderAnchor,
    PageHeader,
    LucideExternalLink,
  ],
  templateUrl: "./about-products.html",
  styleUrl: "./about-spare-cores.css",
})
export class AboutProducts implements OnInit {
  private SEOHandler = inject(SeoHandler);
  private neetoCalService = inject(NeetoCal);

  readonly breadcrumbs: BreadcrumbSegment[] = [
    { name: "Home", url: "/" },
    { name: "About" },
    { name: "Products", url: "/about/products" },
  ];

  constructor() {
    afterNextRender(() => {
      this.neetoCalService.initialize();
    });
  }

  ngOnInit() {
    this.SEOHandler.updateTitleAndMetaTags(
      "Spare Cores Products: Navigator, Advisor, SCarpenter and More",
      "Compare cloud servers in Navigator and build on its data, get recommendations from Advisor, and launch servers across clouds with SCarpenter.",
      "sparecores, navigator, advisor, scarpenter, resource tracker, sentinel, cloud server benchmarks",
    );
  }
}
