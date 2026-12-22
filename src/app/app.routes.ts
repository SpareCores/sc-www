import { Routes } from "@angular/router";
import { LandingPage } from "./pages/landing-page/landing-page";
import { ServerListing } from "./pages/server-listing/server-listing";
import { serverPricesRedirectGuard } from "./pages/server-listing/server-prices-redirect-guard";
import { specialListGuard } from "./pages/server-listing/special-list-guard";
import { authGuard, blockLandingDuringAuthGuard } from "./core/auth";

export const routes: Routes = [
  {
    path: "",
    component: LandingPage,
    canActivate: [blockLandingDuringAuthGuard],
  },
  {
    path: "auth/callback",
    loadComponent: () =>
      import("./pages/auth-callback/auth-callback").then((m) => m.AuthCallback),
  },

  {
    path: "servers/compare",
    loadComponent: () =>
      import("./pages/server-compare/server-compare").then(
        (m) => m.ServerCompare,
      ),
  },
  {
    path: "servers/compare/:id",
    loadComponent: () =>
      import("./pages/server-compare/server-compare").then(
        (m) => m.ServerCompare,
      ),
  },
  {
    path: "servers",
    component: ServerListing,
    canActivate: [serverPricesRedirectGuard],
  },
  {
    path: "servers/views",
    loadComponent: () =>
      import("./pages/server-views/server-views").then((m) => m.ServerViews),
  },
  {
    path: "servers/:id",
    component: ServerListing,
    canMatch: [specialListGuard],
  },
  {
    path: "databases/compare",
    loadComponent: () =>
      import("./pages/database-compare/database-compare").then(
        (m) => m.DatabaseCompare,
      ),
  },
  {
    path: "databases/compare/:id",
    loadComponent: () =>
      import("./pages/database-compare/database-compare").then(
        (m) => m.DatabaseCompare,
      ),
  },
  {
    path: "databases",
    loadComponent: () =>
      import("./pages/database-listing/database-listing").then(
        (m) => m.DatabaseListing,
      ),
  },
  {
    path: "database/:vendor/:id",
    loadComponent: () =>
      import("./pages/database-details/database-details").then(
        (m) => m.DatabaseDetails,
      ),
  },
  {
    path: "advisor",
    loadComponent: () =>
      import("./pages/advisor/advisor").then((m) => m.Advisor),
  },
  {
    path: "server/:vendor/:id",
    loadComponent: () =>
      import("./pages/server-details/server-details").then(
        (m) => m.ServerDetails,
      ),
  },
  {
    path: "og/:vendor/:id",
    loadComponent: () =>
      import("./pages/server-og/server-og").then((m) => m.ServerOG),
  },

  {
    path: "debug",
    redirectTo: "navigator/benchmark-coverage",
    pathMatch: "full",
  },

  {
    path: "navigator/benchmark-coverage",
    loadComponent: () =>
      import("./pages/benchmark-coverage/benchmark-coverage").then(
        (m) => m.BenchmarkCoverage,
      ),
  },

  {
    path: "article/:id",
    loadComponent: () =>
      import("./pages/article/article").then((m) => m.Article),
  },
  {
    path: "articles",
    loadComponent: () =>
      import("./pages/articles/articles").then((m) => m.Articles),
  },

  {
    path: "talks",
    loadComponent: () => import("./pages/talks/talks").then((m) => m.Talks),
  },

  {
    path: "legal",
    loadComponent: () =>
      import("./pages/legal-documents/legal-documents").then(
        (m) => m.LegalDocuments,
      ),
  },
  { path: "legal/tos", redirectTo: "legal/terms-of-service" },
  {
    path: "legal/:id",
    loadComponent: () => import("./pages/tos/tos").then((m) => m.TOS),
  },

  {
    path: "regions",
    loadComponent: () =>
      import("./pages/regions/regions").then((m) => m.Regions),
  },
  {
    path: "vendors",
    loadComponent: () =>
      import("./pages/vendors/vendors").then((m) => m.Vendors),
  },
  {
    path: "vendor/:vendorId",
    loadComponent: () =>
      import("./pages/vendor-details/vendor-details").then(
        (m) => m.VendorDetails,
      ),
  },
  { path: "vendors/:vendorId", redirectTo: "vendor/:vendorId" },
  {
    path: "storages",
    loadComponent: () =>
      import("./pages/storages/storages").then((m) => m.Storages),
  },
  {
    path: "traffic-prices",
    loadComponent: () =>
      import("./pages/traffic-prices/traffic-prices").then(
        (m) => m.TrafficPrices,
      ),
  },
  { path: "datacenters", redirectTo: "regions" },

  {
    path: "survey/:id",
    loadComponent: () =>
      import("./pages/survey-fill/survey-fill").then((m) => m.SurveyFill),
  },
  {
    path: "feedback/:id",
    loadComponent: () =>
      import("./pages/survey-fill/survey-fill").then((m) => m.SurveyFill),
  },

  {
    path: "embed/server/:vendor/:id/:widget",
    data: { resource: "server" },
    loadComponent: () =>
      import("./pages/embedded-details-widget/embedded-details-widget").then(
        (m) => m.EmbeddedDetailsWidget,
      ),
  },

  {
    path: "embed/compare/:widget",
    data: { resource: "server" },
    loadComponent: () =>
      import("./pages/embedded-compare-widget/embedded-compare-widget").then(
        (m) => m.EmbeddedCompareWidget,
      ),
  },

  {
    path: "embed/database/:vendor/:id/:widget",
    data: { resource: "database" },
    loadComponent: () =>
      import("./pages/embedded-details-widget/embedded-details-widget").then(
        (m) => m.EmbeddedDetailsWidget,
      ),
  },

  {
    path: "embed/database-compare/:widget",
    data: { resource: "database" },
    loadComponent: () =>
      import("./pages/embedded-compare-widget/embedded-compare-widget").then(
        (m) => m.EmbeddedCompareWidget,
      ),
  },

  {
    path: "contact",
    loadComponent: () =>
      import("./pages/contact/contact").then((m) => m.Contact),
  },
  {
    path: "bookmarks",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./pages/bookmarks/bookmarks").then((m) => m.Bookmarks),
  },
  {
    path: "about/partners",
    loadComponent: () =>
      import("./pages/partners/partners").then((c) => c.Partners),
  },
  {
    path: "about/spare-cores",
    loadComponent: () =>
      import("./pages/about/about-spare-cores").then((m) => m.AboutSpareCores),
  },
  {
    path: "about/products",
    loadComponent: () =>
      import("./pages/about/about-products").then((m) => m.AboutProducts),
  },
  {
    path: "about/resource-tracker",
    redirectTo: "article/metaflow-resource-tracker",
  },
  { path: "about/sentinel", redirectTo: "article/metaflow-resource-tracker" },
  { path: "about", redirectTo: "about/spare-cores" },

  {
    path: "hu/funding/bnl",
    data: { fundingProject: "bnl" },
    loadComponent: () =>
      import("./pages/funding-information/funding-information").then(
        (c) => c.FundingInformation,
      ),
  },

  {
    path: "hu/funding/fpi",
    data: { fundingProject: "fpi" },
    loadComponent: () =>
      import("./pages/funding-information/funding-information").then(
        (c) => c.FundingInformation,
      ),
  },

  {
    path: "design",
    loadComponent: () => import("./pages/design/design").then((c) => c.Design),
  },

  {
    path: "**",
    loadComponent: () =>
      import("./pages/not-found/not-found").then((m) => m.NotFound),
  },
];
