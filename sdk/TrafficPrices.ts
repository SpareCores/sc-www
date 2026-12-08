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
  SearchTrafficPricesTrafficPricesGetData,
  SearchTrafficPricesTrafficPricesGetParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class TrafficPrices<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Internet traffic prices per region, with the total cost of the given monthly traffic. Returns the (possibly tiered) per-GB prices of each region, and `price_monthly_traffic`, the cost of `monthly_traffic` GBs (1 by default) calculated from the price tiers. Filter by `direction` (outbound by default), `green_energy`, `vendor`, `regions`, `vendor_regions`, `countries` and `compliance_framework`. Prices are converted to the requested `currency` (USD by default). Results are ordered by `price` ascending by default, and 10 results are returned by default (see `limit` and `page`).
   *
   * @tags Query Resources
   * @name SearchTrafficPricesTrafficPricesGet
   * @summary Search Traffic Prices
   * @request GET:/traffic_prices
   */
  searchTrafficPricesTrafficPricesGet = (
    query: SearchTrafficPricesTrafficPricesGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      SearchTrafficPricesTrafficPricesGetData,
      HTTPValidationError
    >({
      path: `/traffic_prices`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
}
