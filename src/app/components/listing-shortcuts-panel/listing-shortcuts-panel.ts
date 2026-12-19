import { Component, computed, input, output } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LucideExternalLink, LucidePlay } from "@lucide/angular";
import { YoutubeVideo } from "../youtube-video/youtube-video";
import type {
  ListingKind,
  ListingShortcutList,
} from "../../services/listing-shortcuts";

export type ListingShortcutsVideo = {
  id: string;
  title: string;
  thumbnail: string;
};

@Component({
  selector: "sc-listing-shortcuts-panel",
  imports: [RouterLink, LucideExternalLink, LucidePlay, YoutubeVideo],
  templateUrl: "./listing-shortcuts-panel.html",
  styleUrl: "./listing-shortcuts-panel.css",
})
export class ListingShortcutsPanel {
  kind = input.required<ListingKind>();
  idPrefix = input("listing-shortcuts");
  description = input.required<string>();
  docsUrl = input.required<string>();
  video = input<ListingShortcutsVideo | null>(null);
  inlineVideo = input(false);
  views = input<ListingShortcutList | null>(null);
  bookmarkedSearches = input<ListingShortcutList | null>(null);
  comparisons = input.required<ListingShortcutList>();
  bookmarkedComparisons = input<ListingShortcutList | null>(null);
  playVideo = output<void>();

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
}
