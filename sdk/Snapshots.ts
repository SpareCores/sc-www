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

import { SnapshotListSnapshotsGetData } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Snapshots<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Database hashes with snapshots, newest first, as columnar JSON: the hash (`hash`) and when its snapshots became available (`created_at`). Pin the first one at the start of a refresh, and fetch every `/snapshot/{hash}/...` file with it. Older hashes stay listed until they expire, at least a day after they were created, so one may be gone already: its files then return a `404` of type `/problems/snapshot-not-available`, naming the `current` hash. Public, no API key needed, and cached for a minute.
   *
   * @tags Table Snapshots
   * @name SnapshotListSnapshotsGet
   * @summary List snapshots
   * @request GET:/snapshots
   */
  snapshotListSnapshotsGet = (params: RequestParams = {}) =>
    this.http.request<SnapshotListSnapshotsGetData, any>({
      path: `/snapshots`,
      method: "GET",
      format: "json",
      ...params,
    });
}
