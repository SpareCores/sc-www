import {
  Component,
  DestroyRef,
  OnInit,
  PLATFORM_ID,
  Renderer2,
  DOCUMENT,
  inject,
} from "@angular/core";
import {
  BreadcrumbSegment,
  Breadcrumbs,
} from "../../components/breadcrumbs/breadcrumbs";
import { PageHeader } from "../../components/page-header/page-header";
import { SeoHandler } from "../../services/seo-handler";
import { KeeperAPI } from "../../services/keeper-api";
import {
  OrderDir,
  TableRegionTableRegionGetData,
} from "../../../../sdk/data-contracts";
import { CountryIdtoNamePipe } from "../../pipes/country-idto-name-pipe";
import { FormsModule } from "@angular/forms";
import { isPlatformBrowser } from "@angular/common";
import {
  LucideDynamicIcon,
  LucideChevronRight,
  LucideLeaf,
} from "@lucide/angular";
import { Button } from "../../components/button/button";
import { Router, RouterModule } from "@angular/router";

import {
  chartColors,
  chartSeriesTokens,
} from "../../components/charts/shared/chart-colors.constants";

declare let Datamap: any;

const SCRIPT_PATH = "assets/datamaps/d3.min.js";
const SCRIPT_PATH2 = "assets/datamaps/topojson.js";
const SCRIPT_PATH3 = "assets/datamaps/datamaps.world.min.js";

const colors = chartSeriesTokens.map((token) => chartColors[token]);

@Component({
  selector: "sc-regions",
  imports: [
    Button,
    Breadcrumbs,
    PageHeader,
    CountryIdtoNamePipe,
    FormsModule,
    RouterModule,
    LucideDynamicIcon,
    LucideChevronRight,
    LucideLeaf,
  ],
  templateUrl: "./regions.html",
  styleUrl: "./regions.css",
})
export class Regions implements OnInit {
  private platformId = inject(PLATFORM_ID);
  private document = inject<Document>(DOCUMENT);
  private SEOHandler = inject(SeoHandler);
  private renderer = inject(Renderer2);
  private API = inject(KeeperAPI);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  breadcrumbs: BreadcrumbSegment[] = [
    {
      name: "Home",
      url: "/",
    },
    {
      name: "Regions",
      url: "/regions",
    },
  ];

  regions: TableRegionTableRegionGetData = [];

  vendors: any[] = [];

  orderBy: string | null = null;
  orderDir: OrderDir | null = null;

  bubble_map: any;

  getVendorRegionFilter(item: TableRegionTableRegionGetData[number]) {
    return `${item.vendor_id}~${item.region_id}`;
  }

  ngOnInit() {
    this.SEOHandler.updateTitleAndMetaTags(
      "Regions - Spare Cores",
      "List of all regions",
      "AWS regions, Google Cloud regions",
    );

    const regionsLoaded = this.API.getRegions().then((regions) => {
      this.regions = regions.body;
      this.sortRegions();
    });

    const vendorsLoaded = this.API.getVendors()
      .then((vendors) => {
        this.vendors = vendors.body;

        this.vendors = this.vendors.map((vendor, index) => {
          return {
            ...vendor,
            selected: true,
            color: colors[index % colors.length],
          };
        });

        this.sortRegions();
      })
      .catch(() => undefined);

    if (isPlatformBrowser(this.platformId)) {
      this.loadJsScript(SCRIPT_PATH)
        .then(() => this.loadJsScript(SCRIPT_PATH2))
        .then(() => this.loadJsScript(SCRIPT_PATH3))
        .then(() => Promise.all([regionsLoaded, vendorsLoaded]))
        .then(() => {
          const element = this.document.getElementById("datamapdiv");
          if (!element || this.destroyRef.destroyed) {
            return;
          }

          const resizeObserver = new ResizeObserver(() =>
            this.drawMap(element),
          );
          resizeObserver.observe(element);
          this.destroyRef.onDestroy(() => resizeObserver.disconnect());
        });
    }
  }

  private drawMap(element: HTMLElement) {
    element.innerHTML = "";

    let fills: any = {
      defaultFill: chartColors["sky-975"],
    };

    this.vendors.forEach((vendor) => {
      fills[vendor.vendor_id] = vendor.color;
    });

    this.bubble_map = new Datamap({
      element: element,
      geographyConfig: {
        popupOnHover: false,
        highlightOnHover: false,
      },
      bubblesConfig: {
        fillOpacity: 1,
        borderOpacity: 0,
        highlightFillColor: chartColors["emerald-400"],
        highlightBorderOpacity: 0,
      },
      fills: fills,
    });

    this.generateBubbles();
  }

  public loadJsScript(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = this.renderer.createElement("script");
      script.src = src;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
      this.renderer.appendChild(this.document.head, script);
    });
  }

  generateBubbles() {
    if (!this.bubble_map) {
      return;
    }

    this.bubble_map.bubbles(
      this.regions
        .filter((region) => !this.isVendorHidden(region.vendor_id))
        .map((region) => {
          return {
            name: region.name,
            display_name: `${region.display_name}`,
            region: region.region_id,
            vendor: region.vendor_id,
            founding_year: region.founding_year,
            green_energy: region.green_energy,
            status: region.status,
            location: `${region.lat},${region.lon}`,
            radius: 5,
            country: region.country_id,
            fillKey: region.vendor_id,
            latitude: region.lat,
            longitude: region.lon,
          };
        }),
      {
        popupTemplate: this.popupTemplate.bind(this),
      },
    );
  }

  popupTemplate(geo: any, data: any) {
    let countryName = new CountryIdtoNamePipe().transform(data.country);
    let html = `<div class="hoverinfo"> <ul>`;
    html += `<li><b>Vendor</b>: ${this.getVendorName(data.vendor)}</li>`;
    html += `<li><b>Region ID</b>: ${data.region}</li>`;
    html += `<li><b>Region name</b>: ${data.name}</li>`;
    html += `<li><b>Country</b>: ${countryName}</li>`;
    html += `<li><b>Location</b>: ${data.display_name}</li>`;
    if (data.founding_year) {
      html += `<li><b>Founding year</b>: ${data.founding_year}</li>`;
    }
    html += `<li><b>100% green energy</b>: ${data.green_energy ? "✅" : "🔴"}</li>`;
    html += `<li><b>Status</b>: ${data.status?.toLowerCase() === "active" ? "✅" : "❌"}</li>`;
    html += `</ul> </div>`;
    return html;
  }

  getVendorName(vendorId: string): string {
    const vendor = this.vendors.find((vendor) => vendor.vendor_id === vendorId);
    return vendor ? vendor.name : "";
  }

  toggleOrdering(column: string) {
    if (this.orderBy === column) {
      if (this.orderDir === OrderDir.Desc) {
        this.orderDir = OrderDir.Asc;
      } else {
        this.orderDir = null;
        this.orderBy = null;
      }
    } else {
      this.orderBy = column;
      this.orderDir = OrderDir.Desc;
    }

    this.sortRegions();
  }

  private sortRegions() {
    if (this.orderBy === "region") {
      this.regions.sort((a, b) => {
        return this.orderDir === OrderDir.Desc
          ? a.display_name.localeCompare(b.display_name)
          : b.display_name.localeCompare(a.display_name);
      });
    } else if (this.orderBy === "vendor") {
      this.regions.sort((a, b) => {
        return this.orderDir === OrderDir.Desc
          ? this.getVendorName(a.vendor_id).localeCompare(
              this.getVendorName(b.vendor_id),
            )
          : this.getVendorName(b.vendor_id).localeCompare(
              this.getVendorName(a.vendor_id),
            );
      });
    } else if (this.orderBy === "country") {
      this.regions.sort((a, b) => {
        return this.orderDir === OrderDir.Desc
          ? a.country_id.localeCompare(b.country_id)
          : b.country_id.localeCompare(a.country_id);
      });
    }
  }

  getOrderingIcon(column: string) {
    if (this.orderBy === column) {
      return this.orderDir === OrderDir.Desc
        ? "arrow-down-wide-narrow"
        : "arrow-down-narrow-wide";
    }
    return null;
  }

  openLink(item: any) {
    this.router.navigate(["/servers"], {
      queryParams: { vendor_regions: this.getVendorRegionFilter(item) },
    });
  }

  toggleVendorSelected(vendorId: string) {
    this.vendors.find((vendor) => vendor.vendor_id === vendorId).selected =
      !this.vendors.find((vendor) => vendor.vendor_id === vendorId).selected;
    this.generateBubbles();
  }

  isVendorSelected(vendorId: string) {
    return this.vendors?.find((vendor) => vendor.vendor_id === vendorId)
      ?.selected;
  }

  isVendorHidden(vendorId: string) {
    return this.isVendorSelected(vendorId) === false;
  }

  get hasVisibleRegions() {
    return this.regions.some(
      (region) => !this.isVendorHidden(region.vendor_id),
    );
  }
}
