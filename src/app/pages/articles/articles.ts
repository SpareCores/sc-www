import { Component, OnInit, OnDestroy, inject } from "@angular/core";
import { ArticleMeta, ArticlesApi } from "../../services/articles-api";
import {
  BreadcrumbSegment,
  Breadcrumbs,
} from "../../components/breadcrumbs/breadcrumbs";
import { ActivatedRoute } from "@angular/router";
import { SeoHandler } from "../../services/seo-handler";
import { ArticleCard } from "../../components/article-card/article-card";
import { Subscription } from "rxjs";

@Component({
  selector: "sc-articles",
  imports: [Breadcrumbs, ArticleCard],
  templateUrl: "./articles.html",
  styleUrl: "./articles.css",
})
export class Articles implements OnInit, OnDestroy {
  private SEOHandler = inject(SeoHandler);
  private route = inject(ActivatedRoute);
  private articleHandler = inject(ArticlesApi);

  breadcrumbs: BreadcrumbSegment[] = [
    { name: "Home", url: "/" },
    { name: "Articles", url: "/articles" },
  ];

  heading = "Articles";
  articles: ArticleMeta[] | null = null;
  private subscription = new Subscription();

  ngOnInit() {
    this.subscription.add(
      this.route.queryParams.subscribe((params) => {
        const category = params["tag"];
        const author = params["author"];
        if (!this.articles?.length) {
          this.articles = null;
        }
        this.articleHandler
          .getArticlesByType(category, author)
          .then((articles) => {
            this.articles = articles;
          });

        this.breadcrumbs = [
          { name: "Home", url: "/" },
          { name: "Articles", url: "/articles" },
        ];

        const topic = category
          ? `${category.charAt(0).toUpperCase()}${category.slice(1)} `
          : "";

        if (category) {
          this.breadcrumbs.push({
            name: `#${category}`,
            url: `/articles`,
            queryParams: { tag: category },
          });
        }

        if (author) {
          this.breadcrumbs.push({
            name: author,
            url: `/articles`,
            queryParams: { author },
          });
        }

        const byAuthor = author ? ` by ${author}` : "";
        this.heading = `${topic}Articles${byAuthor}`;

        this.SEOHandler.updateTitleAndMetaTags(
          `${this.heading} - SpareCores`,
          `View all ${topic}articles${byAuthor} on SpareCores.`,
          (category?.length ? category + " " : "") +
            `blog posts, articles, guides, tutorials`,
        );
      }),
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
