import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Router, UrlTree } from "@angular/router";
import { firstValueFrom } from "rxjs";
import type {
  FactItem,
  FactPart,
} from "../components/fact-carousel/fact-carousel";

type FactLink = { text: string; url: string };
type PublishedFact = { text: string; links?: FactLink[] };

const SITE_ORIGIN = "https://sparecores.com";

const POSTGRES_COMPARISON_URL =
  "/servers/compare?instances=W3siZGlzcGxheV9uYW1lIjoidDJkLXN0YW5kYXJkLTQiLCJ2ZW5kb3IiOiJnY3AiLCJzZXJ2ZXIiOiJ0MmQtc3RhbmRhcmQtNCIsInpvbmVzUmVnaW9ucyI6W119LHsiZGlzcGxheV9uYW1lIjoibTVhLnhsYXJnZSIsInZlbmRvciI6ImF3cyIsInNlcnZlciI6Im01YS54bGFyZ2UiLCJ6b25lc1JlZ2lvbnMiOltdfV0%3D";

function isPublishedFact(value: unknown): value is PublishedFact {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as PublishedFact).text === "string"
  );
}

@Injectable({ providedIn: "root" })
export class HeroFacts {
  private http = inject(HttpClient);
  private router = inject(Router);

  readonly fixedFacts: FactItem[] = [
    {
      text: "Same 4 vCPUs, same 16 GB of memory, same price: one server handles 2.7× as many PostgreSQL queries as the other.",
      parts: [
        {
          text: "Same 4 vCPUs, same 16 GB of memory, same price: one server handles 2.7× as many PostgreSQL queries as the other. ",
        },
        {
          text: "See the comparison",
          link: this.router.parseUrl(POSTGRES_COMPARISON_URL),
        },
      ],
    },
  ];

  async load(): Promise<FactItem[]> {
    try {
      const data = await firstValueFrom(
        this.http.get<{ items?: unknown }>("./assets/hero-facts.json"),
      );
      const items = Array.isArray(data.items)
        ? data.items.filter(isPublishedFact)
        : [];
      return [...this.fixedFacts, ...items.map((item) => this.toFact(item))];
    } catch {
      return this.fixedFacts;
    }
  }

  private toFact({ text, links = [] }: PublishedFact): FactItem {
    const parts: FactPart[] = [];
    let rest = text;
    for (const link of links) {
      const url = this.sitePath(link.url);
      const at = rest.indexOf(link.text);
      if (!url || !link.text || at < 0) {
        continue;
      }
      if (at > 0) {
        parts.push({ text: rest.slice(0, at) });
      }
      parts.push({ text: link.text, link: url });
      rest = rest.slice(at + link.text.length);
    }
    if (rest) {
      parts.push({ text: rest });
    }
    return { text, parts };
  }

  private sitePath(url: string): UrlTree | null {
    if (!url.startsWith(`${SITE_ORIGIN}/`)) {
      return null;
    }
    return this.router.parseUrl(url.slice(SITE_ORIGIN.length));
  }
}
