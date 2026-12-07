import {
  Component,
  ElementRef,
  PLATFORM_ID,
  ViewChild,
  CUSTOM_ELEMENTS_SCHEMA,
  AfterViewInit,
  OnInit,
  inject,
} from "@angular/core";
import {
  BreadcrumbSegment,
  Breadcrumbs,
} from "../../components/breadcrumbs/breadcrumbs";
import {
  LucideBookText,
  LucideBuilding2,
  LucideChartCandlestick,
  LucideDatabase,
  LucideDollarSign,
  LucideDynamicIcon,
  LucideHeater,
  LucideMapPinned,
  LucidePackageOpen,
  LucideQuote,
  LucideScale,
  LucideSquareKanban,
} from "@lucide/angular";
import { ThemeText } from "../../components/theme-text/theme-text";
import { SectionHeading } from "../../components/section-heading/section-heading";
import { CheckList } from "../../components/check-list/check-list";
import { CheckListItem } from "../../components/check-list/check-list-item";
import { Button } from "../../components/button/button";
import { SeoHandler } from "../../services/seo-handler";
import { isPlatformBrowser } from "@angular/common";
import { NeetoCal } from "../../services/neeto-cal";
import { UiTooltip } from "../../services/ui-tooltip";
import { TooltipTrigger } from "../../directives/tooltip-trigger";

interface Quote {
  quote: string;
  author: string;
  source: string;
  source_url?: string;
  consent_to_publish?: boolean;
}

@Component({
  selector: "sc-about-navigator",
  imports: [
    TooltipTrigger,
    Breadcrumbs,
    LucideBookText,
    LucideBuilding2,
    LucideChartCandlestick,
    LucideDatabase,
    LucideDollarSign,
    LucideDynamicIcon,
    LucideHeater,
    LucideMapPinned,
    LucidePackageOpen,
    LucideQuote,
    LucideScale,
    LucideSquareKanban,
    ThemeText,
    SectionHeading,
    CheckList,
    CheckListItem,
    Button,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: "./about-navigator.html",
  styleUrl: "./about-navigator.css",
})
export class AboutNavigator implements OnInit, AfterViewInit {
  private platformId = inject(PLATFORM_ID);
  private SEOHandler = inject(SeoHandler);
  private neetoCalService = inject(NeetoCal);
  private uiTooltip = inject(UiTooltip);

  vendors: any[] = [
    "✅ Amazon Web Services (Done)",
    "✅ Google Cloud Platform (Done)",
    "✅ Hetzner Cloud (Done)",
    "✅ Microsoft Azure (Done)",
    "✅ UpCloud (Done)",
    "✅ OVH Cloud (Done)",
    "✅ Alibaba Cloud (Done)",
    "✅ Vultr (In Progress)",
    "🗓️ Oracle Cloud Infrastructure (Planned)",
    "🗓️ Scaleway (Planned)",
  ];

  features: any[] = [
    {
      count: "580",
      text: "availability zones",
    },
    {
      count: "5,950",
      text: "server types",
    },
    {
      count: "2,629,812",
      text: "benchmark scores",
    },
    {
      count: "592,330",
      text: "live price records",
    },
    {
      count: "~5k",
      text: "records updated hourly",
    },

    {
      count: "100M+", // 68M from server_price_scd_20250701
      text: "historical records",
    },
  ];

  quotes: Quote[] = [
    {
      quote:
        "This is super cool. The folks at @SpareCores built something that compares compute, storage, and transit across multiple providers, creating more transparency into cloud infra pricing. 💯",
      author: "Mike Julian, CEO @ The Duckbill Group",
      source: "Twitter/X",
      source_url: "https://x.com/mike_julian/status/1845555820635066462",
      consent_to_publish: true, // public post
    },
    {
      quote:
        "Spare Cores is straight-up crushing it! 💥 Turning a €150K grant into a killer cloud price tool with just 3 people? That’s some big-brain, lean-team energy. Props to this squad for making it happen! 👏",
      author: "Simone Nogara, Cloud Architect @ European Commission",
      source: "LinkedIn",
      source_url:
        "https://www.linkedin.com/feed/update/urn:li:activity:7253413263399432192?commentUrn=urn%3Ali%3Acomment%3A%28activity%3A7253413263399432192%2C7253428631543173120%29&dashCommentUrn=urn%3Ali%3Afsd_comment%3A%287253428631543173120%2Curn%3Ali%3Aactivity%3A7253413263399432192%29",
      consent_to_publish: true, // public post
    },
    {
      quote:
        "Thanks for publishing all the instance information! I had wanted to try and pull together the trends of vCPU vs local storage size, but manually digging up instance information on websites was an absurd hassle. Now it's a SQL query!",
      author: "Database Internals Engineer (ex Google, Apple, Snowflake)",
      source: "email",
      consent_to_publish: true, // July 21, 2025
    },
    {
      quote:
        "I really liked the idea of Spare Cores because pricing comparison across cloud providers is increasingly useful.",
      author: "Gergely Orosz @ The Pragmatic Engineer",
      source: "The Pulse newsletter",
      source_url: "https://blog.pragmaticengineer.com/spare-cores/",
      consent_to_publish: true, // public post
    },
    {
      quote:
        "Honestly, you’re doing something the industry has been missing for too long—and doing it brilliantly.",
      author: "FinOps Engineer",
      source: "email",
      consent_to_publish: true, // July 19, 2025
    },
    {
      quote:
        "I'm impressed by what a useful tool this tiny team built purely from a modest EU grant.",
      author: "Gergely Orosz @ The Pragmatic Engineer",
      source: "The Pulse newsletter",
      source_url: "https://blog.pragmaticengineer.com/spare-cores/",
      consent_to_publish: true, // public post
    },
  ];
  get publishableQuotes(): Quote[] {
    return this.quotes.filter((quote) => quote.consent_to_publish === true);
  }

  gitHubComponents: any[] = [
    {
      component: "Runner",
      status: "Stable",
      description: "Pulumi wrapper to launch instances across clouds.",
      github: "sc-runner",
      pypi: "sparecores-runner",
      license: "MPL 2.0",
    },
    {
      component: "Inspector",
      status: "Stable",
      description: "Python tools to inspect and benchmark cloud servers.",
      github: "sc-inspector",
      license: "MPL 2.0",
    },
    {
      component: "Inspector Data",
      status: "Stable",
      description: "Raw hardware information and benchmark results.",
      github: "sc-inspector-data",
      license: "CC BY-SA 4.0",
    },
    {
      component: "Crawler",
      status: "Stable",
      github: "sc-crawler",
      license: "MPL 2.0",
      pypi: "sparecores-crawler",
      docs: "https://docs.sparecores.com/crawler",
      description: "Cloud vendor API and Inspector Data integrations.",
    },
    {
      component: "Crawler Data",
      status: "Stable",
      github: "sc-data-dumps",
      license: "CC BY-SA 4.0",
      docs: "https://docs.sparecores.com/data",
      description: "JSON dumps of collected cloud resource information.",
    },
    {
      component: "Database",
      status: "Stable",
      data: "https://cdn.sparecores.net/sc-data/latest/sc-data-all.sql.xz",
      license: "BSL 1.1",
      docs: "https://docs.sparecores.com/sqlite",
      description:
        "SQLite database dump of current cloud resource information.",
    },
    {
      component: "Data Wrapper",
      status: "Stable",
      github: "sc-data",
      license: "MPL 2.0",
      pypi: "sparecores-data",
      docs: "https://docs.sparecores.com/sqlite",
      description: "Python package for easy integration of the Database.",
    },
    {
      component: "HTTP API",
      status: "Stable",
      description: "Programmatic access to the Database.",
      github: "sc-keeper",
      license: "MPL 2.0",
      docs: "https://docs.sparecores.com/api",
      api: "https://keeper.sparecores.net",
    },
    {
      component: "Web UI",
      status: "Stable",
      github: "sc-www",
      license: "MPL 2.0",
      description: "Web frontend for human access to the Database.",
      docs: "https://docs.sparecores.com/web-ui",
      www: "https://sparecores.com/servers",
    },
  ];

  @ViewChild("tooltipVendors") tooltip!: ElementRef;
  @ViewChild("testimonialsSwiper") testimonialsSwiper?: ElementRef;

  breadcrumbs: BreadcrumbSegment[] = [
    {
      name: "Home",
      url: "/",
    },
    {
      name: "About",
    },
    {
      name: "Navigator",
      url: "/about/navigator",
    },
  ];

  ngOnInit() {
    this.SEOHandler.updateTitleAndMetaTags(
      "Spare Cores Navigator: Open-Source Cloud Server Benchmarks and Pricing Data",
      "Open-source Python framework and managed platform providing the most detailed, transparent, and up-to-date public dataset on cloud servers.",
      "cloud, server, price, comparison, sparecores, navigator",
    );
    this.SEOHandler.updateThumbnail(
      "https://sparecores.com/assets/images/og/landing_navigator.png",
    );
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      // initialize neetoCal
      this.neetoCalService.initialize();
      // initialize Swiper
      setTimeout(() => {
        const swiperElements = document.querySelectorAll(
          'swiper-container[init="false"]',
        );
        swiperElements.forEach((swiperEl) => {
          (swiperEl as any).initialize();
        });
      }, 0);
    }
  }

  showTooltip(el: Element | Event) {
    const tooltip = this.tooltip.nativeElement;
    this.uiTooltip.show(tooltip, el, {
      left: "anchor-right",
      top: "anchor-above",
    });
  }
  hideTooltip() {
    this.uiTooltip.hide(this.tooltip.nativeElement);
  }
}
