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
  CompareDatabasesMarkdownTextDatabasesCompareGetData,
  CompareDatabasesMarkdownTextDatabasesCompareGetParams,
  CompareServersMarkdownTextServersCompareGetData,
  CompareServersMarkdownTextServersCompareGetParams,
  DatabaseMarkdownTextDatabaseVendorDatabaseGetData,
  DatabaseMarkdownTextDatabaseVendorDatabaseGetParams,
  HTTPValidationError,
  RegionsMarkdownTextRegionsGetData,
  SearchDatabasesMarkdownTextDatabasesGetData,
  SearchDatabasesMarkdownTextDatabasesGetParams,
  SearchServersMarkdownTextServersGetData,
  SearchServersMarkdownTextServersGetParams,
  SearchStoragesMarkdownTextStoragesGetData,
  SearchStoragesMarkdownTextStoragesGetParams,
  SearchTrafficPricesMarkdownTextTrafficPricesGetData,
  SearchTrafficPricesMarkdownTextTrafficPricesGetParams,
  ServerMarkdownTextServerVendorServerGetData,
  ServerMarkdownTextServerVendorServerGetParams,
  VendorMarkdownTextVendorVendorGetData,
  VendorMarkdownTextVendorVendorGetParams,
  VendorsMarkdownTextVendorsGetData,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Text<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Search servers with the filters of `/servers`, returned as a Markdown table. Servers are in the order of the search (cheapest first by default). `limit=-1` returns all of them, and `add_total_count_header=true` adds the number of all matching servers. Used for the curated server lists of sparecores.com, which add their own title and `Link` header.
   *
   * @tags Web Pages as Text
   * @name SearchServersMarkdownTextServersGet
   * @summary Search Servers Markdown
   * @request GET:/text/servers
   */
  searchServersMarkdownTextServersGet = (
    query: SearchServersMarkdownTextServersGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      SearchServersMarkdownTextServersGetData,
      HTTPValidationError
    >({
      path: `/text/servers`,
      method: "GET",
      query: query,
      ...params,
    });
  /**
   * @description Search databases with the filters of `/databases`, returned as a Markdown table. Databases are in the order of the search (cheapest first by default). `limit=-1` returns all of them, and `add_total_count_header=true` adds the number of all matching databases.
   *
   * @tags Web Pages as Text
   * @name SearchDatabasesMarkdownTextDatabasesGet
   * @summary Search Databases Markdown
   * @request GET:/text/databases
   */
  searchDatabasesMarkdownTextDatabasesGet = (
    query: SearchDatabasesMarkdownTextDatabasesGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      SearchDatabasesMarkdownTextDatabasesGetData,
      HTTPValidationError
    >({
      path: `/text/databases`,
      method: "GET",
      query: query,
      ...params,
    });
  /**
   * @description Return the sparecores.com page of a server as Markdown. Includes the summary, specs, prices per region, benchmark results, similar servers and FAQ. Servers of any status (but archived) have a page.
   *
   * @tags Web Pages as Text
   * @name ServerMarkdownTextServerVendorServerGet
   * @summary Server Markdown
   * @request GET:/text/server/{vendor}/{server}
   */
  serverMarkdownTextServerVendorServerGet = (
    { vendor, server }: ServerMarkdownTextServerVendorServerGetParams,
    params: RequestParams = {},
  ) =>
    this.http.request<
      ServerMarkdownTextServerVendorServerGetData,
      HTTPValidationError
    >({
      path: `/text/server/${vendor}/${server}`,
      method: "GET",
      ...params,
    });
  /**
   * @description Return the sparecores.com page of a managed database as Markdown. Includes the summary, specs, prices per region and high availability setup, and benchmark results. Databases of any status (but archived) have a page.
   *
   * @tags Web Pages as Text
   * @name DatabaseMarkdownTextDatabaseVendorDatabaseGet
   * @summary Database Markdown
   * @request GET:/text/database/{vendor}/{database}
   */
  databaseMarkdownTextDatabaseVendorDatabaseGet = (
    { vendor, database }: DatabaseMarkdownTextDatabaseVendorDatabaseGetParams,
    params: RequestParams = {},
  ) =>
    this.http.request<
      DatabaseMarkdownTextDatabaseVendorDatabaseGetData,
      HTTPValidationError
    >({
      path: `/text/database/${vendor}/${database}`,
      method: "GET",
      ...params,
    });
  /**
   * @description Return the sparecores.com page listing the regions of all vendors as Markdown. Includes their location, founding year, and the number of zones, servers and databases.
   *
   * @tags Web Pages as Text
   * @name RegionsMarkdownTextRegionsGet
   * @summary Regions Markdown
   * @request GET:/text/regions
   */
  regionsMarkdownTextRegionsGet = (params: RequestParams = {}) =>
    this.http.request<RegionsMarkdownTextRegionsGetData, any>({
      path: `/text/regions`,
      method: "GET",
      ...params,
    });
  /**
   * @description Return the sparecores.com page listing the cloud vendors as Markdown. Includes the number of their available regions, zones, servers and databases, and their compliance frameworks.
   *
   * @tags Web Pages as Text
   * @name VendorsMarkdownTextVendorsGet
   * @summary Vendors Markdown
   * @request GET:/text/vendors
   */
  vendorsMarkdownTextVendorsGet = (params: RequestParams = {}) =>
    this.http.request<VendorsMarkdownTextVendorsGetData, any>({
      path: `/text/vendors`,
      method: "GET",
      ...params,
    });
  /**
   * @description Return the sparecores.com page of a vendor as Markdown. Includes its details, regions and storage types, and links to the lists of its servers and databases by family and series.
   *
   * @tags Web Pages as Text
   * @name VendorMarkdownTextVendorVendorGet
   * @summary Vendor Markdown
   * @request GET:/text/vendor/{vendor}
   */
  vendorMarkdownTextVendorVendorGet = (
    { vendor }: VendorMarkdownTextVendorVendorGetParams,
    params: RequestParams = {},
  ) =>
    this.http.request<
      VendorMarkdownTextVendorVendorGetData,
      HTTPValidationError
    >({
      path: `/text/vendor/${vendor}`,
      method: "GET",
      ...params,
    });
  /**
   * @description Compare servers side by side as Markdown: specs, cheapest prices and benchmark results. There is no `Link` header, as sparecores.com adds it for its curated comparisons.
   *
   * @tags Web Pages as Text
   * @name CompareServersMarkdownTextServersCompareGet
   * @summary Compare Servers Markdown
   * @request GET:/text/servers/compare
   */
  compareServersMarkdownTextServersCompareGet = (
    query: CompareServersMarkdownTextServersCompareGetParams,
    params: RequestParams = {},
  ) =>
    this.http.request<
      CompareServersMarkdownTextServersCompareGetData,
      HTTPValidationError
    >({
      path: `/text/servers/compare`,
      method: "GET",
      query: query,
      ...params,
    });
  /**
   * @description Compare databases side by side as Markdown: specs, cheapest prices and benchmark results. There is no `Link` header, as sparecores.com adds it for its curated comparisons.
   *
   * @tags Web Pages as Text
   * @name CompareDatabasesMarkdownTextDatabasesCompareGet
   * @summary Compare Databases Markdown
   * @request GET:/text/databases/compare
   */
  compareDatabasesMarkdownTextDatabasesCompareGet = (
    query: CompareDatabasesMarkdownTextDatabasesCompareGetParams,
    params: RequestParams = {},
  ) =>
    this.http.request<
      CompareDatabasesMarkdownTextDatabasesCompareGetData,
      HTTPValidationError
    >({
      path: `/text/databases/compare`,
      method: "GET",
      query: query,
      ...params,
    });
  /**
   * @description Search block storage prices with the filters of `/storage_prices`, as a Markdown table. Prices are in the order of the search (cheapest first by default). `limit=-1` returns all of them, and `add_total_count_header=true` adds the number of all matching prices.
   *
   * @tags Web Pages as Text
   * @name SearchStoragesMarkdownTextStoragesGet
   * @summary Search Storages Markdown
   * @request GET:/text/storages
   */
  searchStoragesMarkdownTextStoragesGet = (
    query: SearchStoragesMarkdownTextStoragesGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      SearchStoragesMarkdownTextStoragesGetData,
      HTTPValidationError
    >({
      path: `/text/storages`,
      method: "GET",
      query: query,
      ...params,
    });
  /**
   * @description Search Internet traffic prices with the filters of `/traffic_prices`, as a Markdown table. Only the prices of outbound traffic are returned by default (see `direction`), in the order of the search (cheapest first by default). `limit=-1` returns all of them, and `add_total_count_header=true` adds the number of all matching prices.
   *
   * @tags Web Pages as Text
   * @name SearchTrafficPricesMarkdownTextTrafficPricesGet
   * @summary Search Traffic Prices Markdown
   * @request GET:/text/traffic-prices
   */
  searchTrafficPricesMarkdownTextTrafficPricesGet = (
    query: SearchTrafficPricesMarkdownTextTrafficPricesGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      SearchTrafficPricesMarkdownTextTrafficPricesGetData,
      HTTPValidationError
    >({
      path: `/text/traffic-prices`,
      method: "GET",
      query: query,
      ...params,
    });
}
