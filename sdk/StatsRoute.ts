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

import { GetStatsStatsGetData, StatsTable } from "./data-contracts";

export namespace Stats {
  /**
   * @description Return counts of records in each table, optionally filtered by vendor and status. Only the requested tables are counted and returned, e.g. `tables=servers` returns `total_servers` only.
   * @tags Administrative Endpoints
   * @name GetStatsStatsGet
   * @summary Get Stats
   * @request GET:/stats
   */
  export namespace GetStatsStatsGet {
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
      /**
       * Active only
       * Filter for active resources only.
       * @default false
       */
      only_active?: boolean | null;
      /**
       * Tables
       * Tables to count, all of them by default. Counting fewer tables is faster, especially without the largest ones, `server_prices` and `benchmark_scores`.
       */
      tables?: StatsTable[] | null;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetStatsStatsGetData;
  }
}
