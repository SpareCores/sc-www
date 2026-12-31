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
  SearchDatabasesDatabasesGetData,
  SearchDatabasesDatabasesGetParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Databases<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Managed database types matching the filters, with their best price and benchmark scores. Returns one item per database type, with its lowest price (`min_price`) found across the selected regions, along with the on-demand hourly and monthly minimums and a `price_breakdown`. The best price can include the cost of `extra_storage_size`, and prices are converted to the requested `currency` (USD by default). Key filters: `partial_name_or_id`, `engine_version`, `vcpus_min` (1 by default), `memory_min`, `ha`, the backup, monitoring and security feature filters, `vendor`, `family`, `series`, `regions`, `vendor_regions` and `countries`. Only orderable databases are returned by default (`only_orderable`); set it to false to filter for other statuses via `status`. To filter or sort by a specific benchmark, set `benchmark_id` (and optionally `benchmark_config`, see `/benchmark_configs`). Results are ordered by `min_price` ascending by default, and 25 results are returned by default (see `limit` and `page`).
   *
   * @tags Query Resources
   * @name SearchDatabasesDatabasesGet
   * @summary Search Databases
   * @request GET:/databases
   */
  searchDatabasesDatabasesGet = (
    query: SearchDatabasesDatabasesGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<SearchDatabasesDatabasesGetData, HTTPValidationError>({
      path: `/databases`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
}
