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
  SearchDatabaseStoragePricesDatabaseStoragePricesGetData,
  SearchDatabaseStoragePricesDatabaseStoragePricesGetParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class DatabaseStoragePrices<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Prices of managed database storage types per region, with storage, vendor and region details. Prices are per GB per month. Key filters: `storage_min` (minimum size), `green_energy`, `vendor`, `regions`, `vendor_regions`, `countries` and `compliance_framework`. Prices are converted to the requested `currency` (USD by default). Results are ordered by `price` ascending by default, and 10 results are returned by default (see `limit` and `page`).
   *
   * @tags Query Resources
   * @name SearchDatabaseStoragePricesDatabaseStoragePricesGet
   * @summary Search Database Storage Prices
   * @request GET:/database_storage_prices
   */
  searchDatabaseStoragePricesDatabaseStoragePricesGet = (
    query: SearchDatabaseStoragePricesDatabaseStoragePricesGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      SearchDatabaseStoragePricesDatabaseStoragePricesGetData,
      HTTPValidationError
    >({
      path: `/database_storage_prices`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
}
