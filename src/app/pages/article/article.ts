import {
  Component,
  ElementRef,
  PLATFORM_ID,
  Renderer2,
  OnInit,
  ViewChild,
  OnDestroy,
  DOCUMENT,
  inject,
} from "@angular/core";
import {
  BreadcrumbSegment,
  Breadcrumbs,
} from "../../components/breadcrumbs/breadcrumbs";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { isPlatformBrowser } from "@angular/common";
import { MarkdownModule, MarkdownService } from "ngx-markdown";
import { DomSanitizer } from "@angular/platform-browser";
import { TimeToShortDatePipe } from "../../pipes/time-to-short-date-pipe";
import { SeoHandler } from "../../services/seo-handler";
import { ArticlesApi } from "../../services/articles-api";
import { Lightbox, LightboxModule } from "ngx-lightbox";
import * as yaml from "js-yaml";
import { initGiscus } from "../../tools/initGiscus";
import { Toast } from "../../services/toast";
import { ResponseStatus } from "../../services/response-status";
import { PrismHighlighter } from "../../services/prism-highlighter";
import { Glossary } from "../../services/glossary";
import { HeaderAnchorLink } from "../../services/header-anchor-link";
import { Subscription } from "rxjs";
import {
  TeamMember,
  TeamMembers,
  authorNames,
  joinAuthorNames,
} from "../../services/team-members";
import { AuthorAvatars } from "../../components/author-avatars/author-avatars";
import { AuthorBioCard } from "../../components/author-bio-card/author-bio-card";
import { Button } from "../../components/button/button";

@Component({
  selector: "sc-article",
  imports: [
    Breadcrumbs,
    RouterLink,
    MarkdownModule,
    TimeToShortDatePipe,
    LightboxModule,
    AuthorAvatars,
    AuthorBioCard,
    Button,
  ],
  templateUrl: "./article.html",
  styleUrls: ["../../../styles/prose.css", "./article.css"],
})
export class Article implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private document = inject<Document>(DOCUMENT);
  private route = inject(ActivatedRoute);
  private SEOHandler = inject(SeoHandler);
  private markdownService = inject(MarkdownService);
  private domSanitizer = inject(DomSanitizer);
  private articleHandler = inject(ArticlesApi);
  private lightbox = inject(Lightbox);
  private renderer = inject(Renderer2);
  private toastService = inject(Toast);
  private responseStatus = inject(ResponseStatus);
  private prismService = inject(PrismHighlighter);
  private glossaryService = inject(Glossary);
  private anchorLink = inject(HeaderAnchorLink);
  private teamMembers = inject(TeamMembers);

  @ViewChild("articleDiv") articleDiv!: ElementRef;
  private subscription = new Subscription();

  breadcrumbs: BreadcrumbSegment[] = [
    { name: "Home", url: "/" },
    { name: "Articles", url: `/articles` },
  ];

  id!: string;
  articleMeta: any;
  articleBody: any;
  readingTime: number = 0;
  authors: string[] = [];
  authorLine = "";
  authorMembers: TeamMember[] = [];
  private checkExistInterval: any;
  private unlistenArticleClick?: () => void;

  ngOnInit() {
    this.subscription.add(
      this.route.params.subscribe((params) => {
        const id = params["id"];
        this.id = id;
        this.articleHandler
          .getArticle(id)
          .then((file: any) => {
            if (!file) {
              this.responseStatus.setNotFound();
              this.handleArticleNotFound(id);
              return;
            }

            // Assuming `file` is a string containing your Markdown content...
            const match = /---\r?\n([\s\S]+?)\r?\n---/.exec(file);
            if (match === null) {
              this.handleArticleNotFound(id);
              return;
            }
            const data = yaml.load(match[1]);
            const content = file.replace(/---\r?\n[\s\S]+?\r?\n---/, "");

            this.articleMeta = data;
            this.authors = authorNames(this.articleMeta.author);
            this.authorLine = joinAuthorNames(this.authors);
            this.authorMembers = [];
            this.articleBody = this.domSanitizer.bypassSecurityTrustHtml(
              this.markdownService.parse(content, {
                disableSanitizer: true,
              }) as string,
            );
            this.breadcrumbs = [
              { name: "Home", url: "/" },
              { name: "Articles", url: `/articles` },
              { name: this.articleMeta.title, url: `/article/${id}` },
            ];

            this.SEOHandler.updateTitleAndMetaTags(
              this.articleMeta.title,
              this.articleMeta.teaser,
              this.articleMeta.tags.join(","),
            );
            let baseUrl = this.SEOHandler.getBaseURL();
            this.SEOHandler.updateThumbnail(baseUrl + this.articleMeta.image);
            this.generateSchemaJSON();
            this.loadAuthorMembers(id);

            if (isPlatformBrowser(this.platformId)) {
              // Wait for the articleDiv to be rendered
              clearInterval(this.checkExistInterval);
              this.checkExistInterval = setInterval(() => {
                if (this.articleDiv) {
                  // attach zoom images on click
                  this.unlistenArticleClick?.();
                  this.unlistenArticleClick = this.renderer.listen(
                    this.articleDiv.nativeElement,
                    "click",
                    (event) => {
                      if (
                        event.target.tagName === "IMG" &&
                        event.target.classList[0] == "zoomin"
                      ) {
                        this.openLightbox(event.target.src);
                      }
                      const anchor = (
                        event.target as HTMLElement
                      ).closest<HTMLAnchorElement>("a.sc-header-anchor");
                      if (anchor?.hash) {
                        this.anchorLink.copy(anchor.hash.slice(1));
                      }
                    },
                  );
                  // add comment section
                  initGiscus(
                    this.renderer,
                    this.articleDiv,
                    baseUrl,
                    "Blog posts",
                    "DIC_kwDOLesFQM4CgusO",
                    "og:title",
                  );
                  // highlight code blocks
                  this.prismService.highlightAll();
                  this.glossaryService.apply(
                    this.articleDiv.nativeElement,
                    this.articleMeta.glossary,
                  );
                  // estimate reading time
                  const text =
                    this.articleDiv.nativeElement.textContent ||
                    this.articleDiv.nativeElement.innerText ||
                    "";
                  const words = text.split(/\s+/).filter(Boolean);
                  const readingTime = Math.ceil(words.length / 265); // as per medium.com
                  this.readingTime = readingTime;

                  clearInterval(this.checkExistInterval);
                }
              }, 100);
            }
          })
          .catch((error) => {
            console.error("Error loading article:", error);
            if (error?.status === 404) {
              this.responseStatus.setNotFound();
            }
            this.handleArticleNotFound(id);
          });
      }),
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
    this.SEOHandler.cleanupStructuredData(this.document);
    this.SEOHandler.restoreThumbnail();

    if (this.checkExistInterval) {
      clearInterval(this.checkExistInterval);
    }
  }

  private loadAuthorMembers(id: string) {
    this.teamMembers
      .getMembers(this.authors)
      .then((members) => {
        if (this.id !== id) {
          return;
        }
        this.authorMembers = members;
        this.generateSchemaJSON();
      })
      .catch((error) => {
        console.error("Error loading team members:", error);
      });
  }

  private authorSchema() {
    return this.authors.map((name) => {
      const member = this.authorMembers.find((m) => m.name === name);
      const sameAs = member
        ? [member.linkedin, member.github, member.x, member.homepage].filter(
            (url): url is string => !!url,
          )
        : [];
      return {
        "@type": "Person",
        name,
        image: `https://sparecores.com/assets/images/team/${name}.webp`,
        ...(member ? { jobTitle: member.role } : {}),
        ...(sameAs.length ? { sameAs } : {}),
      };
    });
  }

  openLightbox(imgSrc: string) {
    const album = [
      {
        src: imgSrc,
        thumb: "image",
      },
    ];
    this.lightbox.open(album, 0, { enableTransition: false });
  }

  generateSchemaJSON() {
    if (!this.articleMeta) {
      return;
    }
    const json = {
      "@context": "https://schema.org/",
      "@type": "TechArticle",
      image: [`${this.articleMeta.image}`],
      proficiencyLevel: "Beginner",
      url: `https://sparecores.com/article/${this.id}`,
      dateCreated: `${this.articleMeta.date}`,
      datePublished: `${this.articleMeta.date}`,
      headline: `${this.articleMeta.teaser}`,
      name: `${this.articleMeta.title}`,
      description: `${this.articleMeta.teaser}`,
      author: this.authorSchema(),
      creator: this.authorSchema(),
      publisher: {
        "@type": "Organization",
        name: "Spare Cores",
        url: "https://sparecores.com",
        logo: {
          "@type": "ImageObject",
          width: 800,
          height: 135,
          url: "https://sparecores.com/assets/images/logos/logo_header.png",
        },
      },
      mainEntityOfPage: `https://sparecores.com/article/${this.id}`,
    };

    this.SEOHandler.setupStructuredData(this.document, [JSON.stringify(json)]);
  }

  private handleArticleNotFound(id: string) {
    if (isPlatformBrowser(this.platformId)) {
      this.toastService.show({
        title: "Article Not Found",
        body: `We couldn't find the article "${id}". It may have been removed or doesn't exist.`,
        type: "error",
      });
    }
    // Update SEO to reflect 404 status
    this.SEOHandler.updateTitleAndMetaTags(
      "Article Not Found",
      "The requested article could not be found",
      "error,404",
    );
  }
}
