import { isPlatformBrowser } from "@angular/common";
import {
  Injectable,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from "@angular/core";
import { Router, UrlTree } from "@angular/router";
import { AuthState } from "../core/auth";
import { CollectionsUi } from "../collections/collections-ui";
import { collectionItemHref } from "../collections/collections.utils";
import specialServerListsData from "../pages/server-listing/special-lists.js";
import serverComparesData from "../pages/server-compare/server-compares.js";
import databaseComparesData from "../pages/database-compare/database-compares.js";

export type ListingKind = "servers" | "databases";

export type ListingShortcutLink = {
  title: string;
  link: string | UrlTree;
  description?: string;
};

export type ListingShortcutList = {
  items: ListingShortcutLink[];
  total: number;
};

export type ListingShortcutsVideo = {
  id: string;
  title: string;
  thumbnail: string;
};

type SpecialList = {
  id: string;
  title: string;
  description: string;
  featured?: boolean;
  parameters?: Record<string, unknown>;
};

export type ListingViewGroup = {
  title: string;
  views: { id: string; title: string; description: string }[];
};

type CompareEntry = {
  type: "section" | "card";
  id: string;
  title: string;
  shortTitle?: string;
  summary?: string;
  featured?: boolean;
};

export const LISTING_SHORTCUTS_LIMIT = 4;

export const LISTING_SHORT_DESCRIPTIONS: Record<ListingKind, string> = {
  servers: "All cloud servers we track, across all vendors.",
  databases: "All managed databases we track, across all vendors.",
};

export const LISTING_GENERAL_DESCRIPTIONS: Record<ListingKind, string> = {
  servers:
    "Compare prices, processors, memory, GPUs, storage, network and operating systems side by side. Filter in the sidebar or describe what you need in Search Prompt, and tick two or more rows to compare them.",
  databases:
    "Compare engines, versions, vCPUs, memory, storage, high availability, backups and regions side by side. Filter in the sidebar or describe what you need in Search Prompt, and tick two or more rows to compare them.",
};

export const LISTING_DOCS_URL = "https://docs.sparecores.com/web-ui/listings";

export const LISTING_VIDEOS: Record<ListingKind, ListingShortcutsVideo | null> =
  {
    servers: {
      id: "hO0KQoxk1SM",
      title: "Stop Overpaying for Cloud Servers",
      thumbnail: "/assets/images/media/youtube-hO0KQoxk1SM.webp",
    },
    databases: null,
  };

const HIDDEN_KEY = "sc-listing-shortcuts-hidden";

const specialServerLists = specialServerListsData as SpecialList[];

function compareCards(entries: CompareEntry[]): CompareEntry[] {
  return entries.filter((entry) => entry.type === "card");
}

@Injectable({ providedIn: "root" })
export class ListingShortcuts {
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);
  private auth = inject(AuthState);
  private store = inject(CollectionsUi).store;

  readonly open = signal(false);

  readonly viewGroups: ListingViewGroup[] = [
    {
      title: "Server Types",
      views: specialServerLists.filter(
        (list) => !list.parameters?.["gpu_model"],
      ),
    },
    {
      title: "GPU Models",
      views: specialServerLists.filter(
        (list) => !!list.parameters?.["gpu_model"],
      ),
    },
  ];

  readonly featuredViews: ListingShortcutList = {
    items: [
      {
        title: "All Servers",
        link: "/servers",
        description: LISTING_SHORT_DESCRIPTIONS.servers,
      },
      ...specialServerLists
        .filter((list) => list.featured)
        .map((list) => ({
          title: list.title,
          link: `/servers/${list.id}`,
          description: list.description,
        })),
    ],
    total: specialServerLists.length,
  };

  readonly signedIn = computed(() => this.auth.isAuthenticated());

  readonly bookmarkedSearches = computed<
    Record<ListingKind, ListingShortcutList>
  >(() => {
    const searches = this.store.savedSearches();
    const byKind = (kind: ListingKind): ListingShortcutList => {
      const matching = searches.filter((item) => item.page === kind);
      return {
        items: matching.slice(0, LISTING_SHORTCUTS_LIMIT).map((item) => ({
          title: item.name,
          link: this.router.parseUrl(
            collectionItemHref(`/${kind}`, item.query),
          ),
          description: item.note || undefined,
        })),
        total: matching.length,
      };
    };
    return { servers: byKind("servers"), databases: byKind("databases") };
  });

  readonly bookmarkedComparisons = computed<
    Record<ListingKind, ListingShortcutList>
  >(() => {
    const comparisons = this.store.savedComparisons();
    const byKind = (kind: ListingKind): ListingShortcutList => {
      const matching = comparisons.filter((item) =>
        item.compare_url.includes(`/${kind}/compare`),
      );
      return {
        items: matching.slice(0, LISTING_SHORTCUTS_LIMIT).map((item) => ({
          title: item.name,
          link: this.router.parseUrl(item.compare_url),
          description: item.note || undefined,
        })),
        total: matching.length,
      };
    };
    return { servers: byKind("servers"), databases: byKind("databases") };
  });

  featuredComparisons(kind: ListingKind): ListingShortcutList {
    const cards = compareCards(
      (kind === "servers"
        ? serverComparesData
        : databaseComparesData) as CompareEntry[],
    );
    return {
      items: cards
        .filter((card) => card.featured)
        .map((card) => ({
          title: card.shortTitle ?? card.title,
          link: `/${kind}/compare/${card.id}`,
          description: card.summary,
        })),
      total: cards.length,
    };
  }

  restoreOpen(): void {
    this.open.set(!this.isHidden());
  }

  toggleOpen(): void {
    const open = !this.open();
    this.open.set(open);
    this.setHidden(!open);
  }

  isHidden(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return true;
    }
    try {
      return (
        sessionStorage.getItem(HIDDEN_KEY) !== null ||
        localStorage.getItem(HIDDEN_KEY) !== null
      );
    } catch {
      return false;
    }
  }

  setHidden(hidden: boolean): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      if (hidden) {
        sessionStorage.setItem(HIDDEN_KEY, "1");
        if (this.signedIn()) {
          localStorage.setItem(HIDDEN_KEY, "1");
        }
      } else {
        sessionStorage.removeItem(HIDDEN_KEY);
        localStorage.removeItem(HIDDEN_KEY);
      }
    } catch {
      return;
    }
  }
}
