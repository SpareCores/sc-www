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

import { SearchRegionsRegionsGetData } from "./data-contracts";

export namespace Regions {
  /**
   * @description Regions of the vendors, with their location and vendor details. Archived regions are excluded. Filter by `vendor` to list the regions of specific vendors. Returns all matching regions in a single response, without pagination. Use the returned IDs in the `regions` or `vendor_regions` filters of the other search endpoints.
   * @tags Query Resources
   * @name SearchRegionsRegionsGet
   * @summary Search Regions
   * @request GET:/regions
   */
  export namespace SearchRegionsRegionsGet {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Vendor
       * Identifier of the cloud provider vendor.
       */
      vendor?:
        | "alicloud"
        | "aws"
        | "azure"
        | "gcp"
        | "hcloud"
        | "oci"
        | "ovh"
        | "upcloud"
        | "vultr";
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SearchRegionsRegionsGetData;
  }
}
