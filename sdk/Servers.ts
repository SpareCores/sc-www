/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

import {
  HTTPValidationError,
  SearchServersServersGetData,
  SearchServersServersGetParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Servers<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Server types matching the filters, with their best price and benchmark scores. Returns one item per server type, with its lowest price (`min_price`) found across the selected regions, along with the spot and on-demand minimums and a `price_breakdown`. The best price can include the cost of `monthly_inbound_traffic`, `monthly_outbound_traffic` and `extra_storage_size`, and `best_price_allocation` selects spot, on-demand or any allocation. Prices are converted to the requested `currency` (USD by default). Key filters: `vcpus_min` (1 by default), `memory_min`, `architecture`, `gpu_min` and other accelerator filters, `vendor`, `family`, `series`, `regions`, `vendor_regions`, `countries`, `compliance_framework`, and `price_max`. Only orderable servers are returned by default (`only_orderable`); set it to false to filter for other statuses via `status`. To filter or sort by a specific benchmark, set `benchmark_id` (and optionally `benchmark_config`, see `/benchmark_configs`) together with `benchmark_score_min` or `order_by=selected_benchmark_score`. Results are ordered by `min_price` ascending by default. Returns 25 results by default: use `limit` and `page` to paginate, and `add_total_count_header=true` to get the number of all matching servers in the `X-Total-Count` response header. For the prices of a single server type in each region and zone, use `/server/{vendor}/{server}/prices`.
   *
   * @tags Query Resources
   * @name SearchServersServersGet
   * @summary Search Servers
   * @request GET:/servers
   */
  searchServersServersGet = (
    query: SearchServersServersGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<SearchServersServersGetData, HTTPValidationError>({
      path: `/servers`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
}
