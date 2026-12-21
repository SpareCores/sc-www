import { Component, computed, inject, input, output } from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { RouterLink } from "@angular/router";
import { LucideExternalLink, LucideInfo } from "@lucide/angular";
import { YoutubeVideo } from "../youtube-video/youtube-video";
import { Button } from "../button/button";
import { TooltipTrigger } from "../../directives/tooltip-trigger";
import { UiTooltip } from "../../services/ui-tooltip";
import {
  LISTING_DOCS_URL,
  LISTING_GENERAL_DESCRIPTIONS,
  LISTING_VIDEOS,
  ListingKind,
  ListingShortcuts,
} from "../../services/listing-shortcuts";

@Component({
  selector: "sc-listing-shortcuts-panel",
  imports: [
    RouterLink,
    NgTemplateOutlet,
    LucideExternalLink,
    LucideInfo,
    TooltipTrigger,
    YoutubeVideo,
    Button,
  ],
  templateUrl: "./listing-shortcuts-panel.html",
  styleUrl: "./listing-shortcuts-panel.css",
})
export class ListingShortcutsPanel {
  private shortcuts = inject(ListingShortcuts);
  private uiTooltip = inject(UiTooltip);
  private infoAnchor: Element | null = null;

  kind = input.required<ListingKind>();
  idPrefix = input("listing-shortcuts");
  inlineVideo = input(false);
  playVideo = output<void>();
  browse = output<void>();

  protected readonly docsUrl = LISTING_DOCS_URL;
  protected readonly description = computed(
    () => LISTING_GENERAL_DESCRIPTIONS[this.kind()],
  );
  protected readonly video = computed(() => LISTING_VIDEOS[this.kind()]);
  protected readonly views = computed(() =>
    this.kind() === "servers" ? this.shortcuts.featuredViews : null,
  );
  protected readonly comparisons = computed(() =>
    this.shortcuts.featuredComparisons(this.kind()),
  );
  protected readonly bookmarkedSearches = computed(() =>
    this.shortcuts.signedIn()
      ? this.shortcuts.bookmarkedSearches()[this.kind()]
      : null,
  );
  protected readonly bookmarkedComparisons = computed(() =>
    this.shortcuts.signedIn()
      ? this.shortcuts.bookmarkedComparisons()[this.kind()]
      : null,
  );
  protected readonly compareUrl = computed(() => `/${this.kind()}/compare`);
  protected readonly otherListing = computed(() =>
    this.kind() === "servers"
      ? {
          title: "Managed Databases",
          text: "Compare 900+ managed database types across vendors.",
          url: "/databases",
          label: "Open the Database Navigator",
        }
      : {
          title: "Cloud Servers",
          text: "Run it yourself? Compare 4,500+ cloud servers across vendors.",
          url: "/servers",
          label: "Open the Server Navigator",
        },
  );

  protected showInfo(anchor: Element, text: string): void {
    this.infoAnchor = anchor;
    this.uiTooltip.showText(anchor, text);
  }

  protected hideInfo(): void {
    if (this.infoAnchor) {
      this.uiTooltip.hideText(this.infoAnchor);
      this.infoAnchor = null;
    }
  }
}
