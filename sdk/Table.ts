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
  TableBenchmarkTableBenchmarkGetData,
  TableComplianceFrameworksTableComplianceFrameworkGetData,
  TableCountryTableCountryGetData,
  TableCurrencyTableCurrencyGetData,
  TableDatabasePriceTableDatabasePriceGetData,
  TableDatabasePriceTableDatabasePriceGetParams,
  TableDatabaseStorageTableDatabaseStorageGetData,
  TableDatabaseTableDatabaseGetData,
  TableMetadataServerTableServerMetaGetData,
  TableRegionTableRegionGetData,
  TableServerPricesTableServerPricesGetData,
  TableServerPricesTableServerPricesGetParams,
  TableServerSelectTableServerSelectGetData,
  TableServerSelectTableServerSelectGetParams,
  TableServerTableServerGetData,
  TableStorageTableStorageGetData,
  TableVendorComplianceLinkTableVendorComplianceLinkGetData,
  TableVendorTableVendorGetData,
  TableZoneTableZoneGetData,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Table<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Return the Benchmark table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableBenchmarkTableBenchmarkGet
   * @summary Table Benchmark
   * @request GET:/table/benchmark
   */
  tableBenchmarkTableBenchmarkGet = (params: RequestParams = {}) =>
    this.http.request<TableBenchmarkTableBenchmarkGetData, any>({
      path: `/table/benchmark`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the Country table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableCountryTableCountryGet
   * @summary Table Country
   * @request GET:/table/country
   */
  tableCountryTableCountryGet = (params: RequestParams = {}) =>
    this.http.request<TableCountryTableCountryGetData, any>({
      path: `/table/country`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the ComplianceFramework table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableComplianceFrameworksTableComplianceFrameworkGet
   * @summary Table Compliance Frameworks
   * @request GET:/table/compliance_framework
   */
  tableComplianceFrameworksTableComplianceFrameworkGet = (
    params: RequestParams = {},
  ) =>
    this.http.request<
      TableComplianceFrameworksTableComplianceFrameworkGetData,
      any
    >({
      path: `/table/compliance_framework`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the VendorComplianceLink table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableVendorComplianceLinkTableVendorComplianceLinkGet
   * @summary Table Vendor Compliance Link
   * @request GET:/table/vendor_compliance_link
   */
  tableVendorComplianceLinkTableVendorComplianceLinkGet = (
    params: RequestParams = {},
  ) =>
    this.http.request<
      TableVendorComplianceLinkTableVendorComplianceLinkGetData,
      any
    >({
      path: `/table/vendor_compliance_link`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the Vendor table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableVendorTableVendorGet
   * @summary Table Vendor
   * @request GET:/table/vendor
   */
  tableVendorTableVendorGet = (params: RequestParams = {}) =>
    this.http.request<TableVendorTableVendorGetData, any>({
      path: `/table/vendor`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the Region table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableRegionTableRegionGet
   * @summary Table Region
   * @request GET:/table/region
   */
  tableRegionTableRegionGet = (params: RequestParams = {}) =>
    this.http.request<TableRegionTableRegionGetData, any>({
      path: `/table/region`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the Zone table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableZoneTableZoneGet
   * @summary Table Zone
   * @request GET:/table/zone
   */
  tableZoneTableZoneGet = (params: RequestParams = {}) =>
    this.http.request<TableZoneTableZoneGetData, any>({
      path: `/table/zone`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the Server table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableServerTableServerGet
   * @summary Table Server
   * @request GET:/table/server
   */
  tableServerTableServerGet = (params: RequestParams = {}) =>
    this.http.request<TableServerTableServerGetData, any>({
      path: `/table/server`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the Server table with column selection.
   *
   * @tags Table Dumps
   * @name TableServerSelectTableServerSelectGet
   * @summary Table Server Select
   * @request GET:/table/server/select
   */
  tableServerSelectTableServerSelectGet = (
    query: TableServerSelectTableServerSelectGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      TableServerSelectTableServerSelectGetData,
      HTTPValidationError
    >({
      path: `/table/server/select`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
   * @description Query ServerPrices records without relationships resolved.
   *
   * @tags Table Dumps
   * @name TableServerPricesTableServerPricesGet
   * @summary Table Server Prices
   * @request GET:/table/server_prices
   * @secure
   */
  tableServerPricesTableServerPricesGet = (
    query: TableServerPricesTableServerPricesGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      TableServerPricesTableServerPricesGetData,
      HTTPValidationError
    >({
      path: `/table/server_prices`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Return the Storage table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableStorageTableStorageGet
   * @summary Table Storage
   * @request GET:/table/storage
   */
  tableStorageTableStorageGet = (params: RequestParams = {}) =>
    this.http.request<TableStorageTableStorageGetData, any>({
      path: `/table/storage`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the Database table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableDatabaseTableDatabaseGet
   * @summary Table Database
   * @request GET:/table/database
   */
  tableDatabaseTableDatabaseGet = (params: RequestParams = {}) =>
    this.http.request<TableDatabaseTableDatabaseGetData, any>({
      path: `/table/database`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Query DatabasePrice records without relationships resolved.
   *
   * @tags Table Dumps
   * @name TableDatabasePriceTableDatabasePriceGet
   * @summary Table Database Price
   * @request GET:/table/database_price
   * @secure
   */
  tableDatabasePriceTableDatabasePriceGet = (
    query: TableDatabasePriceTableDatabasePriceGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<
      TableDatabasePriceTableDatabasePriceGetData,
      HTTPValidationError
    >({
      path: `/table/database_price`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Return the DatabaseStorage table without filtering options or relationships resolved; ARCHIVED records are left out.
   *
   * @tags Table Dumps
   * @name TableDatabaseStorageTableDatabaseStorageGet
   * @summary Table Database Storage
   * @request GET:/table/database_storage
   */
  tableDatabaseStorageTableDatabaseStorageGet = (params: RequestParams = {}) =>
    this.http.request<TableDatabaseStorageTableDatabaseStorageGetData, any>({
      path: `/table/database_storage`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Return the Currency table without filtering options or relationships resolved.
   *
   * @tags Table Dumps
   * @name TableCurrencyTableCurrencyGet
   * @summary Table Currency
   * @request GET:/table/currency
   */
  tableCurrencyTableCurrencyGet = (params: RequestParams = {}) =>
    this.http.request<TableCurrencyTableCurrencyGetData, any>({
      path: `/table/currency`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * @description Server table and column names and comments.
   *
   * @tags Table Metadata
   * @name TableMetadataServerTableServerMetaGet
   * @summary Table Metadata Server
   * @request GET:/table/server/meta
   */
  tableMetadataServerTableServerMetaGet = (params: RequestParams = {}) =>
    this.http.request<TableMetadataServerTableServerMetaGetData, any>({
      path: `/table/server/meta`,
      method: "GET",
      format: "json",
      ...params,
    });
}
