import {
  AfterViewInit,
  Component,
  OnInit,
  PLATFORM_ID,
  inject,
} from "@angular/core";
import {
  BreadcrumbSegment,
  Breadcrumbs,
} from "../../components/breadcrumbs/breadcrumbs";
import { isPlatformBrowser } from "@angular/common";
import { RouterLink } from "@angular/router";
import { HeaderAnchor } from "../../components/header-anchor/header-anchor";
import { PageHeader } from "../../components/page-header/page-header";
import { NeetoCal } from "../../services/neeto-cal";
import { SeoHandler } from "../../services/seo-handler";
import { QuoteCarousel } from "../../components/quote-carousel/quote-carousel";
import { MISSION_QUOTES } from "./about-spare-cores.constants";

@Component({
  selector: "sc-about-spare-cores",
  imports: [Breadcrumbs, RouterLink, HeaderAnchor, PageHeader, QuoteCarousel],
  templateUrl: "./about-spare-cores.html",
  styleUrl: "./about-spare-cores.css",
})
export class AboutSpareCores implements OnInit, AfterViewInit {
  private platformId = inject(PLATFORM_ID);
  private SEOHandler = inject(SeoHandler);
  private neetoCalService = inject(NeetoCal);

  readonly quotes = MISSION_QUOTES;

  breadcrumbs: BreadcrumbSegment[] = [
    {
      name: "Home",
      url: "/",
    },
    {
      name: "About",
    },
    {
      name: "Our Mission",
      url: "/about/spare-cores",
    },
  ];
  ngOnInit() {
    this.SEOHandler.updateTitleAndMetaTags(
      "About Spare Cores: Independent Cloud Server Benchmarks",
      "We measure what cloud servers actually deliver and publish the results. Learn why we started, what we offer, and how we stay independent.",
      "sparecores, cloud server benchmarks, open data, mission, independent",
    );
  }
  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.neetoCalService.initialize();
    }
  }
}
