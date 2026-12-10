import { DialogRef } from "@angular/cdk/dialog";
import { Location, ViewportScroller, isPlatformBrowser } from "@angular/common";
import {
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  Renderer2,
  TemplateRef,
  ViewChild,
  inject,
  viewChild,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { LucideOctagonMinus, LucideTriangleAlert } from "@lucide/angular";
import { Chart, ChartConfiguration, ChartData } from "chart.js";
import { BaseChartDirective } from "ng2-charts";
import { Subscription } from "rxjs";
import {
  Benchmark,
  GetSimilarServersServerVendorServerSimilarServersByNumGetData,
  ServerDescription,
  ServerPKs,
  Status,
  Storage,
} from "../../../../sdk/data-contracts";
import { Accordion, AccordionItem } from "../../components/accordion/accordion";
import {
  BreadcrumbSegment,
  Breadcrumbs,
} from "../../components/breadcrumbs/breadcrumbs";
import { Button } from "../../components/button/button";
import { formatNumberWithCommas } from "../../components/charts/shared/server-compare-table.utils";
import { LoadingSpinner } from "../../components/loading-spinner/loading-spinner";
import { Modal } from "../../components/modals/modal/modal";
import { ServerCharts } from "../../components/server-charts/server-charts";
import { ServerLstopo } from "../../components/server-lstopo/server-lstopo";
import { HeaderAnchor } from "../../components/header-anchor/header-anchor";
import { ServerDescriptionSummary } from "../../components/server-description-summary/server-description-summary";
import { DetailsCard } from "../../components/details-card/details-card";
import { TruncatedTitle } from "../../components/truncated-title/truncated-title";
import { DetailsHeader } from "../../components/details-header/details-header";
import { DetailsHeaderScore } from "../../components/details-header/details-header.types";
import { DetailsCardSection } from "../../components/details-card/details-card.types";
import { Dropdown } from "../../directives/dropdown";
import { CountryIdtoNamePipe } from "../../pipes/country-idto-name-pipe";
import { AcceleratorCountPipe } from "../../pipes/accelerator-count-pipe";
import { formatStorageSize } from "../../pipes/pipe-utils";
import { Analytics } from "../../services/analytics";
import { HeaderAnchorLink } from "../../services/header-anchor-link";
import { KeeperAPI } from "../../services/keeper-api";
import { ModalDialog } from "../../services/modal-dialog";
import { SeoHandler } from "../../services/seo-handler";
import { ServerSpecCards } from "../../services/server-spec-cards";
import { AvailabilityRegion } from "../../services/server-spec-cards.types";
import { CompareSelection } from "../../services/compare-selection";
import { Toast } from "../../services/toast";
import { SERVER_DETAILS_ERROR_TOAST_ID } from "../../services/toast-ids";
import { initGiscus } from "../../tools/initGiscus";
import { EmbedWidgetButton } from "../../components/embed-dialog/embed-widget-button";
import { EmbedWidgetOption } from "../../components/embed-dialog/embed-dialog.types";
import { hasWorkloadProfileChartData } from "../../components/charts/workload-profile/workload-profile.utils";
import { isStressNgStressor } from "../../components/charts/stress-ng-full/stress-ng-full.utils";
import { MemoryChartBuilder } from "../../components/charts/memory/memory-chart-builder";
import { BenchmarkMultiBarChartBuilder } from "../../components/charts/multi-bar/benchmark-multi-bar-chart-builder";
import { MultiBarBenchmarkGroup } from "../../components/charts/multi-bar/benchmark-multi-bar-chart.types";
import {
  ChartFromBenchmarkTemplate,
  redisChartTemplate,
  staticWebChartTemplate,
} from "./chartFromBenchmarks";
import { barChartDataEmpty, barChartOptions } from "./chartOptions";
import { buildServerFaqs } from "./server-details-faqs";
import {
  BURSTABLE_INSTANCE_WARNING_BODY,
  BURSTABLE_INSTANCE_WARNING_TITLE,
} from "./server-details.constants";

import { chartColors } from "../../components/charts/shared/chart-colors.constants";
import {
  ExtendedServerDetails,
  ExtendedServerPrice,
  SimilarServerOption,
} from "./server-details.types";
import {
  DEFAULT_EMBEDDABLE_WIDGETS,
  DEFAULT_SERVER_DETAILS_ERROR_MESSAGE,
  LSTOPO_SCROLL_TIMEOUT_MS,
} from "./server-details.constants";

function createEmptyBarChartData(): ChartData<"bar"> {
  return JSON.parse(JSON.stringify(barChartDataEmpty));
}

@Component({
  selector: "sc-server-details",
  imports: [
    Button,
    Breadcrumbs,
    LucideOctagonMinus,
    LucideTriangleAlert,
    Accordion,
    FormsModule,
    RouterModule,
    BaseChartDirective,
    AcceleratorCountPipe,
    ServerCharts,
    ServerLstopo,
    DetailsCard,
    ServerDescriptionSummary,
    EmbedWidgetButton,
    LoadingSpinner,
    Dropdown,
    Modal,
    DetailsHeader,
    HeaderAnchor,
    TruncatedTitle,
  ],
  templateUrl: "./server-details.html",
  styleUrl: "./server-details.css",
})
export class ServerDetails implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private document = inject<Document>(DOCUMENT);
  private route = inject(ActivatedRoute);
  private analytics = inject(Analytics);
  private keeperAPI = inject(KeeperAPI);
  private SEOHandler = inject(SeoHandler);
  private toastService = inject(Toast);
  private serverCompare = inject(CompareSelection);
  private renderer = inject(Renderer2);
  private location = inject(Location);
  private destroyRef = inject(DestroyRef);
  private memoryChartBuilder = inject(MemoryChartBuilder);
  private multiBarChartBuilder = inject(BenchmarkMultiBarChartBuilder);
  private modalDialog = inject(ModalDialog);
  private serverSpecCards = inject(ServerSpecCards);
  private headerAnchorLink = inject(HeaderAnchorLink);
  private viewportScroller = inject(ViewportScroller);
  private serverLoadId = 0;
  private loadAbortController: AbortController | null = null;
  private similarAbortController: AbortController | null = null;
  similarDropdown = viewChild<Dropdown>("similarDropdown");

  readonly burstableInstanceWarningTitle = BURSTABLE_INSTANCE_WARNING_TITLE;
  readonly burstableInstanceWarningBody = BURSTABLE_INSTANCE_WARNING_BODY;

  readonly Status = Status;

  serverDetails!: ExtendedServerDetails;
  lstopoSvgExists: boolean | null = null;
  lstopoSvgWidth: number = 0;
  private lstopoLoaded: Promise<void> = Promise.resolve();
  private resolveLstopoLoaded: () => void = () => {};
  serverZones: string[] = [];
  serverRegions: string[] = [];

  breadcrumbs: BreadcrumbSegment[] = [
    { name: "Home", url: "/" },
    { name: "Servers", url: "/servers" },
  ];

  features: any[] = [];
  headerScore: DetailsHeaderScore | null = null;

  description = "";
  cardPriceDescription = "";
  hasInactivePrices = false;
  title = "";
  seoKeywords = "";

  serverDescription: ServerDescription | null = null;
  descriptionsAvailable = false;
  isSummarizeModalOpen = false;

  faqs: AccordionItem[] = [];

  availabilityRegions: AvailabilityRegion[] = [];
  availabilitySections: DetailsCardSection[] =
    this.serverSpecCards.buildAvailabilitySections([]);
  availabilityZones: any[] = [];

  regionFilters: any[] = [];

  similarByFamily: GetSimilarServersServerVendorServerSimilarServersByNumGetData =
    [];
  similarBySpecs: GetSimilarServersServerVendorServerSimilarServersByNumGetData =
    [];
  similarServers: GetSimilarServersServerVendorServerSimilarServersByNumGetData =
    [];

  similarOptions: SimilarServerOption[] = [
    {
      name: "By accelerator, CPU and memory specs",
      key: "bySpecs",
      apiCategory: "specs",
    },
    { name: "By CPU performance", key: "byScore", apiCategory: "score" },
    {
      name: "By CPU performance per price",
      key: "byPerformancePerPrice",
      apiCategory: "score_per_price",
    },
  ];
  availableSimilarOptions: SimilarServerOption[] = this.similarOptions;
  selectedSimilarOption: SimilarServerOption = this.similarOptions[0];

  metadataSections: DetailsCardSection[] = [];
  processorSections: DetailsCardSection[] = [];
  resourceSections: DetailsCardSection[] = [];
  compatibleStorageSections: DetailsCardSection[] = [];
  expandedCards: Record<string, boolean> = {
    details: false,
    processor: false,
    system_resources: false,
    compatible_storage: false,
    availability: false,
  };

  barChartOptions: ChartConfiguration<"bar">["options"] = barChartOptions;
  barChartType = "bar" as const;
  pricePerRegionChartData: ChartData<"bar"> = createEmptyBarChartData();
  pricesPerZoneChartData: ChartData<"bar"> = createEmptyBarChartData();
  lowestPricesChartData: ChartData<"bar"> = createEmptyBarChartData();

  benchmarksByCategory: any[] = [];

  instanceProperties: any[] = [];
  benchmarkMeta!: Benchmark[];

  geekScoreSingle: string = "0";
  geekScoreMulti: string = "0";

  keeperResponseErrorMsg: string = DEFAULT_SERVER_DETAILS_ERROR_MESSAGE;

  activeFAQ: number = -1;

  private summarizeModalTemplate = viewChild.required<TemplateRef<unknown>>(
    "summarizeModalTemplate",
  );
  private summarizeDialogRef: DialogRef | null = null;

  embeddableWidgets: EmbedWidgetOption[] = [];
  visibleEmbeddableWidgets: EmbedWidgetOption[] = [];

  @ViewChild("giscusParent") giscusParent!: ElementRef;

  isLoading = false;

  private subscription = new Subscription();
  private giscusInterval: ReturnType<typeof setInterval> | null = null;
  private visibilityChangeHandler: (() => void) | null = null;

  ngOnInit() {
    const countryIdtoNamePipe = new CountryIdtoNamePipe();
    this.subscription.add(
      this.route.params.subscribe((params) => {
        this.loadAbortController?.abort();
        const loadAbortController = new AbortController();
        this.loadAbortController = loadAbortController;
        const vendor = params["vendor"];
        const id = params["id"];
        const loadId = ++this.serverLoadId;
        this.resetServerState();
        this.isLoading = true;
        const fragment = this.route.snapshot.fragment;
        if (
          isPlatformBrowser(this.platformId) &&
          fragment &&
          !this.document.getElementById(fragment)
        ) {
          this.viewportScroller.scrollToPosition([0, 0]);
        }
        this.toastService.removeToast(SERVER_DETAILS_ERROR_TOAST_ID);

        const serverRequest = this.keeperAPI.getServerV2(vendor, id, {
          signal: loadAbortController.signal,
        });

        Promise.all([
          this.keeperAPI.getServerMeta({ signal: loadAbortController.signal }),
          this.keeperAPI.getServerBenchmarkMeta({
            signal: loadAbortController.signal,
          }),
          this.keeperAPI.getServerSimilarServers(vendor, id, "family", 7, {
            signal: loadAbortController.signal,
          }),
          this.keeperAPI.getServerSimilarServers(vendor, id, "specs", 7, {
            signal: loadAbortController.signal,
          }),
          this.keeperAPI.getServerPrices(vendor, id, undefined, false, {
            signal: loadAbortController.signal,
          }),
          this.keeperAPI.getServerBenchmark(vendor, id, {
            signal: loadAbortController.signal,
          }),
          serverRequest,
          this.keeperAPI.getVendors({ signal: loadAbortController.signal }),
          this.keeperAPI.getRegions({ signal: loadAbortController.signal }),
          this.keeperAPI.getZones({ signal: loadAbortController.signal }),
          this.keeperAPI
            .getServerDescriptions(vendor, id, {
              signal: loadAbortController.signal,
            })
            .catch(() => null),
          serverRequest.then((response) =>
            response?.body?.compatible_storage_ids?.length
              ? this.keeperAPI
                  .getStorages({ signal: loadAbortController.signal })
                  .catch(() => null)
              : null,
          ),
        ])
          .then((dataAll) => {
            if (this.destroyRef.destroyed || loadId !== this.serverLoadId) {
              return;
            }

            this.toastService.removeToast(SERVER_DETAILS_ERROR_TOAST_ID);

            const promiseAllResponses = dataAll.map((d) => d?.body);
            const [
              serverMeta,
              benchmarkMeta,
              similarByFamily,
              similarBySpecs,
              prices,
              benchmarks,
              serverDetails,
              vendors,
              regions,
              zones,
              serverDescription,
              storages,
            ] = promiseAllResponses;

            this.instanceProperties = serverMeta?.fields || [];

            this.benchmarkMeta = benchmarkMeta || [];

            this.similarByFamily = similarByFamily;
            this.similarBySpecs = similarBySpecs;

            if (serverDetails) {
              this.serverDetails = JSON.parse(
                JSON.stringify(serverDetails),
              ) as any;

              this.serverDetails.benchmark_scores = benchmarks;
              this.headerScore = this.buildHeaderScore();
              this.serverDetails.vendor = vendors.find(
                (v: any) => v.vendor_id === this.serverDetails.vendor_id,
              );
              this.serverDetails.score =
                this.serverDetails.benchmark_scores?.find(
                  (b) => b.benchmark_id === "stress_ng:bestn",
                )?.score;
              this.availableSimilarOptions = this.serverDetails.score
                ? this.similarOptions
                : this.similarOptions.filter((o) => o.key === "bySpecs");

              this.hasInactivePrices = false;

              if (prices) {
                this.serverDetails.prices = this.serverSpecCards.preparePrices(
                  prices,
                  this.serverDetails.status,
                  regions,
                  zones,
                );
                this.hasInactivePrices = this.serverSpecCards.hasInactivePrices(
                  this.serverDetails.prices,
                );

                if (this.serverDetails.prices.length > 0) {
                  this.serverDetails.min_price =
                    this.serverDetails.prices[0].price;
                }
              }

              this.serverDetails.score_per_price =
                this.serverDetails.min_price && this.serverDetails.score
                  ? this.serverDetails.score / this.serverDetails.min_price
                  : this.serverDetails.score || 0;

              // list all regions where the server is available
              this.serverDetails.prices?.forEach(
                (price: ExtendedServerPrice) => {
                  if (!price.zone || !price.region) {
                    return;
                  }

                  this.serverZones.push(price.zone.display_name);
                  if (!this.serverRegions.includes(price.region.display_name)) {
                    this.serverRegions.push(price.region.display_name);
                  }
                },
              );

              this.breadcrumbs = [
                { name: "Home", url: "/" },
                { name: "Servers", url: "/servers" },
                {
                  name: this.serverDetails.vendor.name,
                  url: "/vendors/" + this.serverDetails.vendor.vendor_id,
                },
                {
                  name: this.serverDetails.display_name,
                  url:
                    "/server/" +
                    this.serverDetails.vendor.vendor_id +
                    "/" +
                    this.serverDetails.api_reference,
                },
              ];

              const url =
                this.SEOHandler.getBaseURL() +
                "/server/" +
                this.serverDetails.vendor.vendor_id +
                "/" +
                this.serverDetails.api_reference;
              this.SEOHandler.updateCanonical(this.document, url);

              this.features = [];
              if (this.serverDetails.cpu_cores || this.serverDetails.vcpus) {
                this.features.push({
                  name: "vCPU",
                  value: `${this.serverDetails.vcpus || this.serverDetails.cpu_cores}`,
                });
              }
              if (this.serverDetails.memory_amount) {
                this.features.push({ name: "Memory", value: this.getMemory() });
              }
              if (this.serverDetails.storage_size) {
                this.features.push({
                  name: "Storage",
                  value: formatStorageSize(
                    this.serverDetails.storage_size ?? 0,
                  ),
                });
              }
              if (this.serverDetails.accelerator_count) {
                this.features.push({
                  name: this.serverDetails.accelerator_type ?? "Accelerator",
                  value: this.serverDetails.accelerator_count,
                });
              }

              const { metadataSections, processorSections, resourceSections } =
                this.serverSpecCards.buildSections(
                  this.serverDetails,
                  this.instanceProperties,
                );
              this.metadataSections = metadataSections;
              this.processorSections = processorSections;
              this.resourceSections = resourceSections;

              this.benchmarksByCategory = [];
              this.serverDetails.benchmark_scores?.forEach((b: any) => {
                let group_id = b.benchmark_id;
                if (group_id.includes("passmark:")) {
                  if (group_id.includes("passmark:cpu_")) {
                    group_id = "passmark:cpu";
                  } else {
                    group_id = "passmark:other";
                  }
                }
                const group = this.benchmarksByCategory.find(
                  (g) => g.benchmark_id === group_id,
                );
                if (!group) {
                  this.benchmarksByCategory.push({
                    benchmark_id: group_id,
                    benchmarks: [b],
                  });
                } else {
                  group.benchmarks.push(b);
                }
              });

              this.regionFilters = [];

              this.serverDetails.prices?.sort((a, b) => a.price - b.price);
              this.serverDetails.prices?.forEach(
                (price: ExtendedServerPrice) => {
                  if (!price.region) {
                    return;
                  }

                  const region = this.regionFilters.find(
                    (z) =>
                      z.vendor_id === price.vendor_id &&
                      z.region_id === price.region_id,
                  );
                  if (!region) {
                    this.regionFilters.push({
                      name: price.region.display_name,
                      vendor_id: price.vendor_id,
                      region_id: price.region_id,
                      selected: false,
                    });
                  }
                },
              );

              if (this.regionFilters[0]) {
                this.regionFilters[0].selected = true;
              }

              if (
                this.serverDetails.prices?.length > 0 &&
                (this.barChartOptions?.scales as any)?.y?.title?.text
              ) {
                (this.barChartOptions!.scales as any).y.title.text =
                  `${this.serverDetails.prices[0].currency}/h`;
              }

              // This also initializes important underlying data has to be called here
              this.refreshPricesGraphs();

              this.title = `${this.serverDetails.display_name} by ${this.serverDetails.vendor.name} - Spare Cores`;
              this.description = `${this.serverDetails.display_name} is a ${this.serverDetails.description} server offered by ${this.serverDetails.vendor.name} with`;
              if (this.serverDetails.vcpus) {
                this.description += ` ${this.serverDetails.vcpus} vCPUs`;
              } else if (this.serverDetails.cpu_cores) {
                this.description += ` ${this.serverDetails.cpu_cores} CPUs`;
              }
              this.description += `, ${this.getMemory()} of memory and ${formatStorageSize(this.serverDetails.storage_size ?? 0)} of storage.`;

              this.cardPriceDescription = "";
              if (this.serverDetails.prices[0]) {
                const roundedPrice =
                  Math.round(this.serverDetails.prices[0].price * 1000000) /
                  1000000;
                this.cardPriceDescription = this.hasInactivePrices
                  ? ` The last known price was ${roundedPrice} ${this.serverDetails.prices[0].currency} per hour.`
                  : ` The pricing starts at ${roundedPrice} ${this.serverDetails.prices[0].currency} per hour.`;
              }

              const fullDescription =
                this.description + this.cardPriceDescription;

              this.faqs = buildServerFaqs({
                serverDetails: this.serverDetails,
                description: fullDescription,
                formattedMemory: this.getMemory(),
                countryName: countryIdtoNamePipe.transform(
                  this.serverDetails.vendor.country_id,
                ) as string,
                serverRegions: this.serverRegions,
                serverZoneCount: this.serverZones.length,
                similarByFamily: this.similarByFamily,
                similarBySpecs: this.similarBySpecs,
              });
              const keywords =
                this.title +
                ", " +
                this.serverDetails.server_id +
                ", " +
                this.serverDetails.vendor.vendor_id;
              this.seoKeywords = keywords;

              this.SEOHandler.updateTitleAndMetaTags(
                this.title,
                fullDescription,
                keywords,
              );
              this.SEOHandler.updateThumbnail(
                `https://og.sparecores.com/images/${this.serverDetails.vendor_id}/${this.serverDetails.api_reference}.png`,
              );

              this.generateSchemaJSON();

              const benchmarkIds: string[] = this.benchmarksByCategory.map(
                (c) => c.benchmark_id,
              );
              const hasBenchmarkPrefix = (prefix: string) =>
                benchmarkIds.some((id) => id.startsWith(prefix));
              const hasMultiBarChart = (
                chartTemplate: ChartFromBenchmarkTemplate,
              ) =>
                !!this.multiBarChartBuilder.buildDetailsChart(
                  JSON.parse(JSON.stringify(chartTemplate)),
                  this.benchmarksByCategory as MultiBarBenchmarkGroup[],
                );
              const isMultiCore =
                !!this.serverDetails.vcpus && this.serverDetails.vcpus > 1;
              this.embeddableWidgets = [
                {
                  id: "metadata",
                  name: "Server Metadata",
                  show: this.metadataSections.some(
                    (section) => section.rows.length > 0,
                  ),
                },
                {
                  id: "availability",
                  name: "Availability",
                  show: this.availabilityRegions.length > 0,
                },
                {
                  id: "processor",
                  name: "Processor",
                  show: this.processorSections.some(
                    (section) => section.rows.length > 0,
                  ),
                },
                {
                  id: "system_resources",
                  name: "System Resources and Accelerators",
                  show: this.resourceSections.length > 0,
                },
                {
                  id: "compatible_storage",
                  name: "Compatible Block Storage",
                  show: !!this.serverDetails.compatible_storage_ids?.length,
                },
                {
                  id: "lstopo",
                  name: "CPU and System Topology",
                  show: true,
                },
                {
                  id: "description",
                  name: "Server Description",
                  show: true,
                },
                {
                  id: "workload_profile",
                  name: "Workload Profiles",
                  show: hasWorkloadProfileChartData({
                    benchmarkMeta: this.benchmarkMeta,
                    benchmarkScores: this.serverDetails.benchmark_scores,
                  }),
                },
                {
                  id: "nvbandwidth",
                  name: "GPU Bandwidth and Latency",
                  show: benchmarkIds.some((id) =>
                    id.startsWith("nvbandwidth:"),
                  ),
                },
                {
                  id: "bw_mem",
                  name: "Memory Bandwidth",
                  show:
                    this.memoryChartBuilder.getAvailableDetailsOptions(
                      this.benchmarksByCategory,
                    ).length > 0,
                },
                {
                  id: "compress",
                  name: "Compression",
                  show: hasBenchmarkPrefix("compression_text:"),
                },
                {
                  id: "ssl",
                  name: "OpenSSL",
                  show: benchmarkIds.includes("openssl"),
                },
                {
                  id: "geek_single",
                  name: "Geekbench Single-core",
                  show: hasBenchmarkPrefix("geekbench:"),
                },
                {
                  id: "geek_multi",
                  name: "Geekbench Multi-core",
                  show: hasBenchmarkPrefix("geekbench:"),
                },
                {
                  id: "passmark_cpu",
                  name: "PassMark CPU",
                  show: benchmarkIds.includes("passmark:cpu"),
                },
                {
                  id: "passmark_other",
                  name: "PassMark Memory",
                  show: benchmarkIds.includes("passmark:other"),
                },
                {
                  id: "stress_ng_full",
                  name: "Stress-ng stressors",
                  show: (this.benchmarkMeta ?? []).some(
                    (benchmark) =>
                      isStressNgStressor(benchmark) &&
                      benchmarkIds.includes(benchmark.benchmark_id),
                  ),
                },
                {
                  id: "stress_ng_div16",
                  name: "Stress-ng div16",
                  show: isMultiCore,
                },
                {
                  id: "stress_ng_relative",
                  name: "Stress-ng relative",
                  show: isMultiCore,
                },
                {
                  id: "llm_prompt",
                  name: "LLM Prompt Processing",
                  show: benchmarkIds.includes("llm_speed:prompt_processing"),
                },
                {
                  id: "llm_generation",
                  name: "LLM Text Generation",
                  show: benchmarkIds.includes("llm_speed:text_generation"),
                },
                {
                  id: "static_web",
                  name: "Static Web Server",
                  show: hasMultiBarChart(staticWebChartTemplate),
                },
                {
                  id: "redis",
                  name: "Redis",
                  show: hasMultiBarChart(redisChartTemplate),
                },
                {
                  id: "pgbench",
                  name: "pgbench Heavy Read-Only",
                  show: benchmarkIds.includes("pgbench:heavy_read_only"),
                },
              ]
                .filter((chart) => chart.show)
                .map(({ id, name }) => ({ id, name }));

              if (isPlatformBrowser(this.platformId)) {
                setTimeout(() => {
                  const showDetails =
                    this.route.snapshot.queryParams["showDetails"];
                  const activeFAQ = this.route.snapshot.queryParams["openFAQ"];

                  if (activeFAQ) {
                    this.activeFAQ = parseInt(activeFAQ);
                  }

                  if (showDetails) {
                    this.setCardState("details", true, false);
                  }

                  Promise.race([
                    this.lstopoLoaded,
                    new Promise((resolve) =>
                      setTimeout(resolve, LSTOPO_SCROLL_TIMEOUT_MS),
                    ),
                  ]).then(() =>
                    setTimeout(() => {
                      if (
                        !this.destroyRef.destroyed &&
                        loadId === this.serverLoadId
                      ) {
                        this.headerAnchorLink.scrollToCurrentFragment();
                      }
                    }),
                  );
                }, 100);

                // https://github.com/chartjs/Chart.js/issues/5387
                // TODO: check and remove later
                this.visibilityChangeHandler = () => {
                  if (document.visibilityState === "visible") {
                    // keep a instance for the chart
                    const allCharts = Object.values(Chart.instances);
                    allCharts?.forEach((chart: any) => {
                      chart.update();
                    });
                  }
                };
                document.addEventListener(
                  "visibilitychange",
                  this.visibilityChangeHandler,
                );

                this.giscusInterval = setInterval(() => {
                  if (this.giscusParent?.nativeElement) {
                    const baseUrl = this.SEOHandler.getBaseURL();
                    initGiscus(
                      this.renderer,
                      this.giscusParent,
                      baseUrl,
                      "Servers",
                      "DIC_kwDOLesFQM4CgznN",
                      "pathname",
                    );
                    if (this.giscusInterval) {
                      clearInterval(this.giscusInterval);
                      this.giscusInterval = null;
                    }
                  }
                }, 250);

                this.applySimilarCategoryParam();
                this.selectSimilarServerOption(
                  this.selectedSimilarOption,
                  false,
                );
              }

              this.applyServerDescription(serverDescription);
              this.applyCompatibleStorage(storages || []);
            }
          })
          .catch((error) => {
            if (
              this.destroyRef.destroyed ||
              loadId !== this.serverLoadId ||
              loadAbortController.signal.aborted
            ) {
              return;
            }

            console.error(error);
            if (error?.status === 404) {
              this.keeperResponseErrorMsg =
                "The requested server was not found.";
            } else if (error?.status === 500) {
              this.analytics.SentryException(error, {
                tags: {
                  location: this.constructor.name,
                  function: "getServers",
                },
              });
              this.keeperResponseErrorMsg =
                "Internal server error. Please try again later.";
            } else {
              this.analytics.SentryException(error, {
                tags: {
                  location: this.constructor.name,
                  function: "getServers",
                },
              });
              this.keeperResponseErrorMsg =
                "Failed to load server details. Please try again later.";
            }
            this.toastService.showHttpError(error, {
              id: SERVER_DETAILS_ERROR_TOAST_ID,
              title: "Failed to load server details.",
            });
          })
          .finally(() => {
            if (!this.destroyRef.destroyed && loadId === this.serverLoadId) {
              this.isLoading = false;
            }
          });
      }),
    );
  }

  private cleanupBrowserArtifacts() {
    if (this.visibilityChangeHandler) {
      document.removeEventListener(
        "visibilitychange",
        this.visibilityChangeHandler,
      );
      this.visibilityChangeHandler = null;
    }

    if (this.giscusInterval) {
      clearInterval(this.giscusInterval);
      this.giscusInterval = null;
    }
  }

  private resetServerState() {
    this.summarizeDialogRef?.close();
    this.similarAbortController?.abort();
    this.cleanupBrowserArtifacts();
    this.SEOHandler.cleanupStructuredData(this.document);
    this.serverDetails = undefined as never;
    this.lstopoSvgExists = null;
    this.lstopoSvgWidth = 0;
    this.lstopoLoaded = new Promise((resolve) => {
      this.resolveLstopoLoaded = resolve;
    });
    this.serverZones = [];
    this.serverRegions = [];
    this.breadcrumbs = [
      { name: "Home", url: "/" },
      { name: "Servers", url: "/servers" },
    ];
    this.features = [];
    this.headerScore = null;
    this.title = "";
    this.description = "";
    this.cardPriceDescription = "";
    this.seoKeywords = "";
    this.serverDescription = null;
    this.descriptionsAvailable = false;
    this.isSummarizeModalOpen = false;
    this.faqs = [];
    this.availabilityRegions = [];
    this.availabilitySections = this.serverSpecCards.buildAvailabilitySections(
      [],
    );
    this.availabilityZones = [];
    this.regionFilters = [];
    this.similarByFamily = [];
    this.similarBySpecs = [];
    this.similarServers = [];
    this.availableSimilarOptions = this.similarOptions;
    this.selectedSimilarOption = this.similarOptions[0];
    this.metadataSections = [];
    this.processorSections = [];
    this.resourceSections = [];
    this.compatibleStorageSections = [];
    this.expandedCards = {
      details: false,
      processor: false,
      system_resources: false,
      compatible_storage: false,
      availability: false,
    };
    this.pricePerRegionChartData = createEmptyBarChartData();
    this.pricesPerZoneChartData = createEmptyBarChartData();
    this.lowestPricesChartData = createEmptyBarChartData();
    this.benchmarksByCategory = [];
    this.instanceProperties = [];
    this.benchmarkMeta = [];
    this.geekScoreSingle = "0";
    this.geekScoreMulti = "0";
    this.keeperResponseErrorMsg = DEFAULT_SERVER_DETAILS_ERROR_MESSAGE;
    this.activeFAQ = -1;
    this.embeddableWidgets = [...DEFAULT_EMBEDDABLE_WIDGETS];
  }

  ngOnDestroy() {
    this.loadAbortController?.abort();
    this.similarAbortController?.abort();
    this.cleanupBrowserArtifacts();

    this.summarizeDialogRef?.close();

    this.toastService.removeToast(SERVER_DETAILS_ERROR_TOAST_ID);
    this.SEOHandler.cleanupStructuredData(this.document);
    this.subscription.unsubscribe();
  }

  isBrowser() {
    return isPlatformBrowser(this.platformId);
  }

  getMemory(memory: number | undefined = undefined) {
    const memoryAmount = memory || this.serverDetails.memory_amount || 0;
    return (memoryAmount / 1024).toFixed(memoryAmount >= 1024 ? 0 : 1) + " GiB";
  }

  toggleCard(cardId: string, updateURL: boolean = true) {
    this.setCardState(cardId, !this.expandedCards[cardId], updateURL);
  }

  setCardState(cardId: string, open: boolean, updateURL: boolean = true) {
    this.expandedCards[cardId] = open;

    if (updateURL && cardId === "details") {
      if (this.expandedCards[cardId]) {
        this.location.go(
          `server/${this.serverDetails.vendor_id}/${this.serverDetails.api_reference}`,
          "showDetails=true",
        );
      } else {
        this.location.go(
          `server/${this.serverDetails.vendor_id}/${this.serverDetails.api_reference}`,
        );
      }
    }
  }

  refreshPricesGraphs() {
    this.updatePricePerRegionChart();
    this.updatePricesPerZoneChart();
    this.updateLowestPricesChart();
  }

  updatePricePerRegionChart() {
    this.availabilityRegions = [];
    this.availabilitySections = this.serverSpecCards.buildAvailabilitySections(
      [],
    );
    if (this.serverDetails.prices.length > 0) {
      this.availabilityRegions = this.serverSpecCards.buildAvailabilityRegions(
        this.serverDetails.prices,
      );
      this.availabilitySections =
        this.serverSpecCards.buildAvailabilitySections(
          this.availabilityRegions,
        );

      const series: ChartData<"bar"> = {
        labels: [],
        datasets: [
          {
            data: [],
            label: "Spot",
            backgroundColor: chartColors["emerald-400"],
          },
          {
            data: [],
            label: "Ondemand",
            backgroundColor: chartColors["gray-200"],
          },
        ],
      };

      const spotIdx = series.datasets.findIndex((s: any) => s.label === "Spot");
      const ondemandIdx = series.datasets.findIndex(
        (s: any) => s.label === "Ondemand",
      );

      this.availabilityRegions.forEach((region) => {
        series.labels!.push(region.display_name);
        if (spotIdx > -1) {
          series.datasets[spotIdx].data.push(region.spot?.price || 0);
        }
        if (ondemandIdx > -1) {
          series.datasets[ondemandIdx].data.push(region.ondemand?.price || 0);
        }
      });

      this.pricePerRegionChartData = series;
    }
  }

  updatePricesPerZoneChart() {
    this.availabilityZones = [];
    if (this.serverDetails.prices.length > 0) {
      this.serverDetails.prices.forEach((price: ExtendedServerPrice) => {
        const zone = this.availabilityZones.find(
          (z) =>
            z.vendor_id === price.vendor_id &&
            z.region_id === price.region_id &&
            z.zone_id === price.zone_id,
        );
        if (!zone) {
          const data: any = {
            vendor_id: price.vendor_id,
            region_id: price.region_id,
            zone_id: price.zone_id,
            display_name: price.zone.display_name,
            spot: {
              price: 0,
              unit: price.unit,
              count: 0,
            },
            ondemand: {
              price: 0,
              unit: price.unit,
              count: 0,
            },
          };
          data[price.allocation || "spot"].price += price.price;
          data[price.allocation || "spot"].count++;
          this.availabilityZones.push(data);
        } else {
          zone[price.allocation || "spot"].price += price.price;
          zone[price.allocation || "spot"].count++;
        }
      });

      this.availabilityZones.forEach((zone: any) => {
        if (zone.spot.count)
          zone.spot.price =
            Math.round((zone.spot.price / zone.spot.count) * 1000000) / 1000000;
        if (zone.ondemand.count)
          zone.ondemand.price =
            Math.round((zone.ondemand.price / zone.ondemand.count) * 1000000) /
            1000000;
      });

      this.availabilityZones.sort(
        (a, b) => a["ondemand"].price - b["ondemand"].price,
      );

      const series: ChartData<"bar"> = {
        labels: [],
        datasets: [
          {
            data: [],
            label: "Spot",
            backgroundColor: chartColors["emerald-400"],
          },
          {
            data: [],
            label: "Ondemand",
            backgroundColor: chartColors["gray-200"],
          },
        ],
      };

      const spotIdx = series.datasets.findIndex((s: any) => s.label === "Spot");
      const ondemandIdx = series.datasets.findIndex(
        (s: any) => s.label === "Ondemand",
      );

      this.availabilityZones.forEach((zone: any) => {
        if (
          this.regionFilters.find(
            (z) =>
              z.vendor_id === zone.vendor_id && z.region_id === zone.region_id,
          )?.selected
        ) {
          series.labels!.push(zone.display_name);
          if (spotIdx > -1) {
            series.datasets[spotIdx].data.push(zone.spot?.price || 0);
          }
          if (ondemandIdx > -1) {
            series.datasets[ondemandIdx].data.push(zone.ondemand?.price || 0);
          }
        }
      });

      this.pricesPerZoneChartData = series;
    }
  }

  updateLowestPricesChart() {
    const allPricesPerZone: any[] = [];
    if (this.serverDetails.prices.length > 0) {
      for (const price of this.serverDetails.prices) {
        const zone = allPricesPerZone.find(
          (z) =>
            z.vendor_id === price.vendor_id &&
            z.region_id === price.region_id &&
            z.zone_id === price.zone_id,
        );
        if (!zone) {
          const data: any = {
            vendor_id: price.vendor_id,
            region_id: price.region_id,
            zone_id: price.zone_id,
            display_name: price.zone.display_name,
            spot: {
              price: 0,
              unit: price.unit,
              count: 0,
            },
            ondemand: {
              price: 0,
              unit: price.unit,
              count: 0,
            },
          };
          data[price.allocation || "spot"].price += price.price;
          data[price.allocation || "spot"].count++;

          allPricesPerZone.push(data);
        } else {
          zone[price.allocation || "spot"].price += price.price;
          zone[price.allocation || "spot"].count++;
        }
      }

      const pricesPerZone = allPricesPerZone.slice(0, 10);

      pricesPerZone.forEach((zone: any) => {
        if (zone.spot.count)
          zone.spot.price =
            Math.round((zone.spot.price / zone.spot.count) * 1000000) / 1000000;
        if (zone.ondemand.count)
          zone.ondemand.price =
            Math.round((zone.ondemand.price / zone.ondemand.count) * 1000000) /
            1000000;
      });

      const series: ChartData<"bar"> = {
        labels: [],
        datasets: [],
      };

      series.datasets.push({
        data: [],
        label: "Spot",
        backgroundColor: chartColors["emerald-400"],
      });

      series.datasets.push({
        data: [],
        label: "Ondemand",
        backgroundColor: chartColors["gray-200"],
      });

      pricesPerZone.forEach((zone: any) => {
        series.labels!.push(zone.display_name);
        series.datasets[0].data.push(zone.spot?.price || 0);
        series.datasets[1].data.push(zone.ondemand?.price || 0);
      });

      this.lowestPricesChartData = series;
    }
  }

  private buildHeaderScore(): DetailsHeaderScore | null {
    const scoreOf = (benchmarkId: string) =>
      this.serverDetails.benchmark_scores?.find(
        (b) => b.benchmark_id === benchmarkId,
      )?.score ?? null;
    const primaryValue = scoreOf("stress_ng:bestn");
    const secondaryValue = scoreOf("stress_ng:best1");
    if (primaryValue === null && secondaryValue === null) {
      return null;
    }

    const format = (value: number | null) =>
      value === null ? "-" : formatNumberWithCommas(Math.round(value));
    return {
      primary: format(primaryValue),
      primaryValue,
      primaryLabel: "All-cores",
      secondary: format(secondaryValue),
      secondaryValue,
      secondaryLabel: "Single-core",
    };
  }

  formatScore(value: number | undefined | null) {
    if (value == null) {
      return "0";
    }
    return formatNumberWithCommas(Math.round(value));
  }

  generateSchemaJSON() {
    // we need 'offers' to be filled to avoid Google critical error
    if (
      !this.serverDetails ||
      !this.serverDetails.prices ||
      !this.serverDetails.prices.length ||
      this.hasInactivePrices
    ) {
      return;
    }

    const json: any = {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: this.serverDetails.display_name,
      description: this.serverDescription?.description ?? this.description,
      category: `Servers > Cloud servers > ${this.serverDetails.vendor.name}`,
      brand: {
        "@type": "Organization",
        name: this.serverDetails.vendor.name,
        logo: this.serverDetails.vendor.logo,
        url: this.serverDetails.vendor.homepage,
      },
      offers: {
        "@type": "AggregateOffer",
        offerCount: this.serverDetails.prices.length,
        lowPrice: this.serverDetails.prices[0].price,
        highPrice:
          this.serverDetails.prices[this.serverDetails.prices.length - 1].price,
        priceCurrency: this.serverDetails.prices[0].currency,
      },
      hasMeasurement: [
        {
          "@type": "QuantitativeValue",
          name: "Logical cores",
          unitText: "VCPU(s)",
          value: this.serverDetails.vcpus,
        },
        {
          "@type": "QuantitativeValue",
          name: "Memory",
          unitText: "GiB",
          value: this.serverDetails.memory_amount,
        },
        {
          "@type": "QuantitativeValue",
          name: "Storage",
          unitText: "GB",
          value: this.serverDetails.storage_size,
        },
        {
          "@type": "QuantitativeValue",
          name: "Accelerators",
          unitText: "accelerator(s)",
          value: this.serverDetails.accelerator_count,
        },
      ],
    };

    if (this.similarByFamily.length) {
      json["isSimilarTo"] = this.similarByFamily.map((s: any) => {
        return {
          "@type": "Product",
          name: `${s.display_name} (${s.vendor_id})`,
          url: `https://www.sparecores.com/server/${s.vendor_id}/${s.api_reference}`,
        };
      });
    }

    this.SEOHandler.setupStructuredData(this.document, [JSON.stringify(json)]);
  }

  diffBy(s: ServerPKs, field: keyof ServerPKs) {
    return Math.abs(Number(this.serverDetails[field]) - Number(s[field]));
  }

  diffSpec(s: ServerPKs) {
    return (
      Math.abs(
        Number(this.serverDetails.accelerator_count) -
          Number(s.accelerator_count),
      ) *
        10e6 +
      Math.abs(Number(this.serverDetails.vcpus) - Number(s.vcpus)) * 10e3 +
      Math.abs(
        Number(this.serverDetails.memory_amount) - Number(s.memory_amount),
      ) /
        1e3
    );
  }

  private applySimilarCategoryParam() {
    const { queryParams, fragment } = this.route.snapshot;
    const similarCategory = queryParams["similarCategory"];
    if (!similarCategory) {
      return;
    }

    const option = this.availableSimilarOptions.find(
      (o) => o.key === similarCategory,
    );
    if (option) {
      this.selectedSimilarOption = option;
      return;
    }

    const otherParams = { ...queryParams };
    delete otherParams["similarCategory"];
    const query = new URLSearchParams(otherParams).toString();
    this.location.replaceState(
      `server/${this.serverDetails.vendor_id}/${this.serverDetails.api_reference}` +
        (query ? `?${query}` : "") +
        (fragment ? `#${fragment}` : ""),
    );
  }

  selectSimilarServerOption(
    option: SimilarServerOption,
    updateURL: boolean = true,
  ) {
    this.selectedSimilarOption = option;
    this.similarAbortController?.abort();
    this.similarAbortController = new AbortController();
    const { signal } = this.similarAbortController;

    this.keeperAPI
      .getServerSimilarServers(
        this.serverDetails.vendor_id,
        this.serverDetails.api_reference,
        this.selectedSimilarOption.apiCategory,
        7,
        { signal },
      )
      .then((servers: any) => {
        if (!signal.aborted) {
          this.similarServers = servers?.body;
        }
      })
      .catch((error) => {
        if (!signal.aborted) {
          console.error(error);
        }
      });

    if (updateURL) {
      if (this.selectedSimilarOption.key !== this.similarOptions[0].key) {
        this.location.go(
          `server/${this.serverDetails.vendor_id}/${this.serverDetails.api_reference}`,
          `similarCategory=${this.selectedSimilarOption.key}`,
        );
      } else {
        this.location.go(
          `server/${this.serverDetails.vendor_id}/${this.serverDetails.api_reference}`,
        );
      }
    }

    this.similarDropdown()?.hide();
  }

  activeFAQChanged(event: any) {
    this.activeFAQ = event;
    if (this.activeFAQ > -1) {
      this.location.go(
        `server/${this.serverDetails.vendor_id}/${this.serverDetails.api_reference}`,
        `openFAQ=${event}`,
      );
    } else {
      this.location.go(
        `server/${this.serverDetails.vendor_id}/${this.serverDetails.api_reference}`,
      );
    }
  }

  updateVisibleEmbeddableWidgets() {
    this.visibleEmbeddableWidgets = this.embeddableWidgets.filter(
      (widget) =>
        (widget.id !== "lstopo" || this.lstopoSvgExists === true) &&
        (widget.id !== "description" || this.descriptionsAvailable) &&
        (widget.id !== "compatible_storage" ||
          this.compatibleStorageSections.length > 0),
    );
  }

  applyCompatibleStorage(storages: Storage[]) {
    this.compatibleStorageSections =
      this.serverSpecCards.buildCompatibleStorageSections(
        this.serverDetails,
        this.serverSpecCards.buildStorageLookup(
          storages,
          this.serverDetails.vendor_id,
        ),
      );
    this.updateVisibleEmbeddableWidgets();
  }

  onLstopoSvgExists(exists: boolean) {
    this.lstopoSvgExists = exists;
    this.resolveLstopoLoaded();
    this.updateVisibleEmbeddableWidgets();
  }

  applyServerDescription(description: ServerDescription | null | undefined) {
    if (description) {
      this.serverDescription = description;
      this.descriptionsAvailable = true;
      this.applyServerDescriptionSeo();
      this.generateSchemaJSON();
    } else {
      this.descriptionsAvailable = false;
    }
    this.updateVisibleEmbeddableWidgets();
  }

  applyServerDescriptionSeo() {
    if (!this.serverDescription || !this.seoKeywords) {
      return;
    }

    this.SEOHandler.updateTitleAndMetaTags(
      this.title,
      this.serverDescription.meta_description,
      this.seoKeywords,
    );
    this.SEOHandler.updateDescriptions(
      this.serverDescription.meta_description,
      this.serverDescription.og_description,
    );
  }

  descriptionCardIsFullWidth(): boolean {
    return this.lstopoSvgExists === false || this.lstopoSvgWidth > 600;
  }

  openSummarizeModal(): void {
    if (!this.descriptionsAvailable || !this.serverDescription) {
      return;
    }

    if (this.summarizeDialogRef) {
      return;
    }

    this.isSummarizeModalOpen = true;
    this.summarizeDialogRef = this.modalDialog.open(
      this.summarizeModalTemplate(),
    );
    this.summarizeDialogRef.closed.subscribe(() => {
      this.summarizeDialogRef = null;
      this.isSummarizeModalOpen = false;
    });
  }
}
