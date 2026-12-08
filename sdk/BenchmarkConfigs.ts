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

import { SearchBenchmarkConfigsBenchmarkConfigsGetData } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class BenchmarkConfigs<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Benchmark IDs and configs with active scores, with their category and subcategory. Returns all pairs of `benchmark_id` and `config` (as a JSON string) that have active benchmark scores, ordered by category, subcategory, benchmark and config. From the stress-ng benchmarks, only the `stress_ng:best*` scores are included. Use the returned values in the `benchmark_id` and `benchmark_config` parameters of `/servers` and `/databases` to filter or sort by a benchmark score.
   *
   * @tags Query Resources
   * @name SearchBenchmarkConfigsBenchmarkConfigsGet
   * @summary Search Benchmark Configs
   * @request GET:/benchmark_configs
   */
  searchBenchmarkConfigsBenchmarkConfigsGet = (params: RequestParams = {}) =>
    this.http.request<SearchBenchmarkConfigsBenchmarkConfigsGetData, any>({
      path: `/benchmark_configs`,
      method: "GET",
      format: "json",
      ...params,
    });
}
