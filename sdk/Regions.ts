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
  SearchRegionsRegionsGetData,
  SearchRegionsRegionsGetParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Regions<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Regions of the vendors, with their location and vendor details. Archived regions are excluded. Filter by `vendor` to list the regions of specific vendors. Returns all matching regions in a single response, without pagination. Use the returned IDs in the `regions` or `vendor_regions` filters of the other search endpoints.
   *
   * @tags Query Resources
   * @name SearchRegionsRegionsGet
   * @summary Search Regions
   * @request GET:/regions
   */
  searchRegionsRegionsGet = (
    query: SearchRegionsRegionsGetParams = {},
    params: RequestParams = {},
  ) =>
    this.http.request<SearchRegionsRegionsGetData, HTTPValidationError>({
      path: `/regions`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
}
