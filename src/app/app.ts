import { isPlatformBrowser } from "@angular/common";
import {
  Component,
  DOCUMENT,
  inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
} from "@angular/core";
import { Meta } from "@angular/platform-browser";
import {
  Event,
  NavigationEnd,
  Router,
  RouterModule,
  RoutesRecognized,
} from "@angular/router";
import { Subscription } from "rxjs";
import { register } from "swiper/element/bundle";
import { PromoBanner } from "./components/promo-banner/promo-banner";
import { LoginModal } from "./components/modals/auth/login-modal/login-modal";
import { RegisterModal } from "./components/modals/auth/register-modal/register-modal";
import { ProfileModal } from "./components/modals/profile-modal/profile-modal";
import {
  PROMO_BANNER_BY_PATH,
  type PromoBannerDismissalGroup,
  type PromoBannerMessage,
} from "./components/promo-banner/promo-banner.constants";
import { Footer } from "./layout/footer/footer";
import { Header } from "./layout/header/header";
import { Analytics } from "./services/analytics";
import { AuthState } from "./core/auth";
import { NeetoCal } from "./services/neeto-cal";
import { SeoHandler } from "./services/seo-handler";

const PROMO_BANNER_DISMISSAL_STORAGE_PREFIX = "sc-promo-banner-dismissed-v1";

@Component({
  selector: "sc-root",
  imports: [
    PromoBanner,
    LoginModal,
    RegisterModal,
    ProfileModal,
    Header,
    Footer,
    RouterModule,
  ],
  templateUrl: "./app.html",
  styleUrl: "./app.css",
})
export class App implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private document = inject<Document>(DOCUMENT);
  private router = inject(Router);
  private analytics = inject(Analytics);
  private metaTagService = inject(Meta);
  private neetoCalService = inject(NeetoCal);
  private seoHandler = inject(SeoHandler);
  protected readonly auth = inject(AuthState);

  title = "sc-www";

  showHeader = true;
  showFooter = true;
  promoBannerMessage: PromoBannerMessage | null = null;
  private dismissedPromoBannerGroups = new Set<PromoBannerDismissalGroup>();
  private subscription = new Subscription();

  constructor() {
    this.updateShellChrome(this.router.url);

    this.subscription.add(
      this.router.events.subscribe((event: Event) => {
        if (
          event instanceof RoutesRecognized ||
          event instanceof NavigationEnd
        ) {
          this.updateShellChrome(event.urlAfterRedirects);
        }

        if (!(event instanceof NavigationEnd)) {
          return;
        }

        const canonicalUrl =
          event.urlAfterRedirects.length > 1
            ? `https://sparecores.com${event.urlAfterRedirects}`
            : "https://sparecores.com";

        this.analytics.trackEvent("pageView", {});
        this.updateCanonical(canonicalUrl.toLowerCase());
        this.seoHandler.updateMarkdownLink(
          this.document,
          event.urlAfterRedirects,
        );
      }),
    );
  }

  ngOnInit(): void {
    register();
    this.neetoCalService.initialize();
    this.openRegisterFromQuery();
  }

  private openRegisterFromQuery(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get("register") !== "1") {
      return;
    }

    params.delete("register");
    const query = params.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    window.history.replaceState({}, "", nextUrl);

    if (this.auth.githubConsentActive()) {
      return;
    }

    this.auth.signUp();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  updateCanonical(url: string) {
    const canonicalUrl = url;
    const head = this.document.getElementsByTagName("head")[0];
    let element: HTMLLinkElement | null =
      this.document.querySelector(`link[rel='canonical']`) || null;
    if (element == null) {
      element = this.document.createElement("link") as HTMLLinkElement;
      head.appendChild(element);
    }
    element.setAttribute("rel", "canonical");
    element.setAttribute("href", canonicalUrl);

    this.metaTagService.updateTag(
      { property: "og:url", content: canonicalUrl },
      "property='og:url'",
    );
  }

  dismissPromoBanner(): void {
    const group = this.promoBannerMessage?.dismissalGroup;
    if (group) {
      this.dismissedPromoBannerGroups.add(group);
      this.storePromoBannerDismissal(group);
    }

    this.promoBannerMessage = null;
  }

  private updateShellChrome(url: string | undefined): void {
    const path = this.normalizePath(url);
    const shouldHideChrome = this.isChromeHiddenRoute(path);

    this.showHeader = !shouldHideChrome;
    this.showFooter = !shouldHideChrome;
    this.promoBannerMessage = shouldHideChrome
      ? null
      : this.getPromoBannerMessage(path);
  }

  private normalizePath(url: string | undefined): string {
    const path = (url || "/").split(/[?#]/)[0];
    return path.length > 1 ? path.replace(/\/+$/, "") || "/" : path || "/";
  }

  private isChromeHiddenRoute(path: string): boolean {
    return (
      path.startsWith("/og/") ||
      path.startsWith("/embed/") ||
      path.startsWith("/hu/") ||
      path.startsWith("/auth/callback")
    );
  }

  private getPromoBannerMessage(path: string): PromoBannerMessage | null {
    const promoBannerMessage = PROMO_BANNER_BY_PATH[path];

    if (!promoBannerMessage) {
      return null;
    }

    return this.isPromoBannerGroupDismissed(promoBannerMessage.dismissalGroup)
      ? null
      : promoBannerMessage;
  }

  private isPromoBannerGroupDismissed(
    group: PromoBannerDismissalGroup,
  ): boolean {
    if (this.dismissedPromoBannerGroups.has(group)) {
      return true;
    }

    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }

    try {
      const isDismissed =
        window.sessionStorage.getItem(this.getPromoBannerStorageKey(group)) ===
        "true";

      if (isDismissed) {
        this.dismissedPromoBannerGroups.add(group);
      }

      return isDismissed;
    } catch {
      return false;
    }
  }

  private storePromoBannerDismissal(group: PromoBannerDismissalGroup): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    try {
      window.sessionStorage.setItem(
        this.getPromoBannerStorageKey(group),
        "true",
      );
    } catch {
      return;
    }
  }

  private getPromoBannerStorageKey(group: PromoBannerDismissalGroup): string {
    return `${PROMO_BANNER_DISMISSAL_STORAGE_PREFIX}:${group}`;
  }
}
