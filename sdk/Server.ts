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
  GetServerBenchmarksServerVendorServerBenchmarksGetData,
  GetServerBenchmarksServerVendorServerBenchmarksGetParams,
  GetServerDescriptionsServerVendorServerDescriptionsGetData,
  GetServerDescriptionsServerVendorServerDescriptionsGetParams,
  GetServerFaqServerVendorServerFaqGetData,
  GetServerFaqServerVendorServerFaqGetParams,
  GetServerPricesServerVendorServerPricesGetData,
  GetServerPricesServerVendorServerPricesGetParams,
  GetSimilarServersServerVendorServerSimilarServersByNumGetData,
  GetSimilarServersServerVendorServerSimilarServersByNumGetParams,
  HTTPValidationError,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Server<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Search similar servers to the provided one. The "family" method returns the servers from the same series of the same vendor (e.g. "t2d" or "m8g"), so the other sizes of the same instance type. When the series of the provided server is unknown or has only a few other servers, it falls back to the servers from the same family (e.g. "General Purpose"), which is a broader category. Without a known family, no servers are returned. The "specs" approach will prioritize the number of GPUs, then CPUs, lastly the amount of memory. Servers with equally close specs are ordered by how close their multi-core SCore is, the ones without a SCore last. The "score" method will find the servers with the closest performance using the multi-core SCore. The "score_per_price" method is similar to "score", but instead of using the multi-core SCore, it uses the SCore per price.
   *
   * @tags Server Details
   * @name GetSimilarServersServerVendorServerSimilarServersByNumGet
   * @summary Get Similar Servers
   * @request GET:/server/{vendor}/{server}/similar_servers/{by}/{num}
   */
  getSimilarServersServerVendorServerSimilarServersByNumGet = (
    {
      vendor,
      server,
      by,
      num,
      ...query
    }: GetSimilarServersServerVendorServerSimilarServersByNumGetParams,
    params: RequestParams = {},
  ) =>
    this.http.request<
      GetSimilarServersServerVendorServerSimilarServersByNumGetData,
      HTTPValidationError
    >({
      path: `/server/${vendor}/${server}/similar_servers/${by}/${num}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
   * @description Query the prices of a single server by its vendor id and server id. On-demand prices include the monthly price (`price_monthly`), which considers the price tiers, e.g. the monthly cap of some vendors.
   *
   * @tags Server Details
   * @name GetServerPricesServerVendorServerPricesGet
   * @summary Get Server Prices
   * @request GET:/server/{vendor}/{server}/prices
   */
  getServerPricesServerVendorServerPricesGet = (
    {
      vendor,
      server,
      ...query
    }: GetServerPricesServerVendorServerPricesGetParams,
    params: RequestParams = {},
  ) =>
    this.http.request<
      GetServerPricesServerVendorServerPricesGetData,
      HTTPValidationError
    >({
      path: `/server/${vendor}/${server}/prices`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
   * @description Query the current benchmark scores of a single server.
   *
   * @tags Server Details
   * @name GetServerBenchmarksServerVendorServerBenchmarksGet
   * @summary Get Server Benchmarks
   * @request GET:/server/{vendor}/{server}/benchmarks
   */
  getServerBenchmarksServerVendorServerBenchmarksGet = (
    {
      vendor,
      server,
    }: GetServerBenchmarksServerVendorServerBenchmarksGetParams,
    params: RequestParams = {},
  ) =>
    this.http.request<
      GetServerBenchmarksServerVendorServerBenchmarksGetData,
      HTTPValidationError
    >({
      path: `/server/${vendor}/${server}/benchmarks`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Query the descriptions of a single server.
   *
   * @tags Server Details
   * @name GetServerDescriptionsServerVendorServerDescriptionsGet
   * @summary Get Server Descriptions
   * @request GET:/server/{vendor}/{server}/descriptions
   */
  getServerDescriptionsServerVendorServerDescriptionsGet = (
    {
      vendor,
      server,
    }: GetServerDescriptionsServerVendorServerDescriptionsGetParams,
    params: RequestParams = {},
  ) =>
    this.http.request<
      GetServerDescriptionsServerVendorServerDescriptionsGetData,
      HTTPValidationError
    >({
      path: `/server/${vendor}/${server}/descriptions`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the frequently asked questions about a server, as on its sparecores.com page. The `id` of each question is stable: `what`, `specs`, `speed`, `price`, `provider`, `regions`, `family` and `similar`; questions without data (e.g. no benchmarks or prices) are left out. `answer` is plain text, and `answer_html` is the same with links (`<a href>` with absolute URLs) and no other markup.
   *
   * @tags Server Details
   * @name GetServerFaqServerVendorServerFaqGet
   * @summary Get Server Faq
   * @request GET:/server/{vendor}/{server}/faq
   */
  getServerFaqServerVendorServerFaqGet = (
    { vendor, server }: GetServerFaqServerVendorServerFaqGetParams,
    params: RequestParams = {},
  ) =>
    this.http.request<
      GetServerFaqServerVendorServerFaqGetData,
      HTTPValidationError
    >({
      path: `/server/${vendor}/${server}/faq`,
      method: "GET",
      format: "json",
      ...params,
    });
}
