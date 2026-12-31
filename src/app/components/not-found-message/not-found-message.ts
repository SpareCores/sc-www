import {
  Component,
  DOCUMENT,
  inject,
  input,
  OnDestroy,
  OnInit,
} from "@angular/core";
import { Button } from "../button/button";
import { PageHeader } from "../page-header/page-header";
import { ResponseStatus } from "../../services/response-status";
import { SeoHandler } from "../../services/seo-handler";

@Component({
  selector: "sc-not-found-message",
  imports: [Button, PageHeader],
  templateUrl: "./not-found-message.html",
  host: { class: "flex flex-1 flex-col" },
})
export class NotFoundMessage implements OnInit, OnDestroy {
  private responseStatus = inject(ResponseStatus);
  private SEOHandler = inject(SeoHandler);
  private document = inject(DOCUMENT);

  readonly title = input("Page Not Found");
  readonly description = input(
    "The page you're looking for doesn't exist or has moved.",
  );
  readonly linkLabel = input("Search servers >");
  readonly link = input("/servers");

  ngOnInit() {
    this.responseStatus.setNotFound();
    this.SEOHandler.updateTitleAndMetaTags(
      `${this.title()} - Spare Cores`,
      this.description(),
      "",
    );
    this.SEOHandler.setNoFollow();
    this.SEOHandler.removeMarkdownLink(this.document);
  }

  ngOnDestroy() {
    this.SEOHandler.setFollow();
  }
}
