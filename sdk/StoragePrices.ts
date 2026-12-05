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
  SearchStoragePricesStoragePricesGetData,
  SearchStoragePricesStoragePricesGetParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class StoragePrices<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Prices of block storage types per region, with storage, vendor and region details. Prices are per GB per month. Key filters: `storage_min` (minimum size), `storage_type`, `green_energy`, `vendor`, `regions`, `vendor_regions`, `countries` and `compliance_framework`. Prices are converted to the requested `currency` (USD by default). Results are ordered by `price` ascending by default, and 10 results are returned by default (see `limit` and `page`).
   *
   * @tags Query Resources
   * @name SearchStoragePricesStoragePricesGet
   * @summary Search Storage Prices
   * @request GET:/storage_prices
   */
  searchStoragePricesStoragePricesGet = (
    query: SearchStoragePricesStoragePricesGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      SearchStoragePricesStoragePricesGetData,
      HTTPValidationError
    >({
      path: `/storage_prices`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
}
