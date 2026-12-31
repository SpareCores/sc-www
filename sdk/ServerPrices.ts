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
  SearchServerPricesServerPricesGetData,
  SearchServerPricesServerPricesGetParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class ServerPrices<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Prices of server types per region, zone and allocation (deprecated). **Deprecated:** this endpoint will be removed, so do not build new integrations on it. Use `/servers` to search server types with their best price, `/server/{vendor}/{server}/prices` for the prices of a single server type, and the `/table/server_prices` dump or the `/snapshot` files (API key required) for all prices. Returns one item per server type, zone and allocation (spot or on-demand) combination, so a single server type can have many results. Prices are hourly, converted to the requested `currency` (USD by default), and include the monthly price (`price_monthly`) where available. Key filters: `partial_name_or_id`, `vcpus_min` (1 by default), `memory_min`, `architecture`, `gpu_min`, `allocation`, `price_max`, `green_energy`, `vendor`, `regions`, `vendor_regions`, `countries` and `compliance_framework`. Only active prices are returned by default (`only_active`). Results are ordered by `price` ascending by default. Returns 25 results by default and at most 250 per page: use `limit` and `page` to paginate, and `add_total_count_header=true` to get the number of all matching prices in the `X-Total-Count` response header. Concurrent requests are limited, and a 503 response is returned when the limit is reached.
   *
   * @tags Query Resources
   * @name SearchServerPricesServerPricesGet
   * @summary Search Server Prices
   * @request GET:/server_prices
   * @deprecated
   */
  searchServerPricesServerPricesGet = (
    query: SearchServerPricesServerPricesGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      SearchServerPricesServerPricesGetData,
      HTTPValidationError
    >({
      path: `/server_prices`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
}
