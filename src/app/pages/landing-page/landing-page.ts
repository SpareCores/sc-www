import {
  ChangeDetectorRef,
  Component,
  PLATFORM_ID,
  OnInit,
  ViewChild,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from "@angular/core";
import { ArticleMeta, ArticlesApi } from "../../services/articles-api";
import { isPlatformBrowser } from "@angular/common";
import { SeoHandler } from "../../services/seo-handler";
import { SectionHeading } from "../../components/section-heading/section-heading";
import { FeatureCard } from "../../components/feature-card/feature-card";
import { CheckList } from "../../components/check-list/check-list";
import { CheckListItem } from "../../components/check-list/check-list-item";
import { Button } from "../../components/button/button";
import { SlotMachine } from "../../components/slot-machine/slot-machine";
import { RouterLink } from "@angular/router";
import { LucideBot, LucideCodeXml } from "@lucide/angular";
import { ArticleCard } from "../../components/article-card/article-card";
import { NeetoCal } from "../../services/neeto-cal";
import { PrismHighlighter } from "../../services/prism-highlighter";
import { HeroFacts } from "../../services/hero-facts";
import { YoutubeVideo } from "../../components/youtube-video/youtube-video";
import {
  FactCarousel,
  FactItem,
} from "../../components/fact-carousel/fact-carousel";
import { QuoteCarousel } from "../../components/quote-carousel/quote-carousel";
import { ExpandableQuote } from "../../components/expandable-quote/expandable-quote";
import { ADVISOR_QUOTE, SERVICES_QUOTES } from "./landing-page.constants";

@Component({
  selector: "sc-landingpage",
  imports: [
    SectionHeading,
    FeatureCard,
    CheckList,
    CheckListItem,
    Button,
    SlotMachine,
    RouterLink,
    LucideBot,
    LucideCodeXml,
    ArticleCard,
    YoutubeVideo,
    FactCarousel,
    QuoteCarousel,
    ExpandableQuote,
  ],
  templateUrl: "./landing-page.html",
  styleUrl: "./landing-page.css",
})
export class LandingPage implements OnInit {
  private platformId = inject(PLATFORM_ID);
  private SEOHandler = inject(SeoHandler);
  private articles = inject(ArticlesApi);
  private neetoCalService = inject(NeetoCal);
  private prismService = inject(PrismHighlighter);
  private cdr = inject(ChangeDetectorRef);
  private heroFacts = inject(HeroFacts);

  showApiCode = false;
  readonly facts = signal<FactItem[]>([]);
  readonly advisorQuote = ADVISOR_QUOTE;
  readonly servicesQuotes = SERVICES_QUOTES;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      this.showApiCode = true;
      this.cdr.detectChanges();
      this.prismService.highlightAll();
      this.neetoCalService.initialize();
      this.heroFacts.load().then((facts) => this.facts.set(facts));
    });
  }

  featuredArticles: ArticleMeta[] = [];

  @ViewChild("tooltipVendors") tooltip!: ElementRef;

  ngOnInit() {
    this.SEOHandler.updateTitleAndMetaTags(
      "Spare Cores: Compare Cloud Server Prices and Performance",
      "Compare 4,500+ cloud servers across 9 providers by price, specs, benchmarks and cost efficiency. Rightsize and modernize with open data and a public API.",
      "cloud, server, price, comparison, benchmark, performance, rightsizing, FinOps, sparecores",
    );

    this.SEOHandler.updateThumbnail(
      "https://sparecores.com/assets/images/og/landing.png",
    );

    if (isPlatformBrowser(this.platformId)) {
      this.articles.getArticlesByType("featured").then((articles) => {
        this.featuredArticles = articles;
      });
    }
  }

  scrollTo(id: string, event?: Event) {
    event?.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }
}
