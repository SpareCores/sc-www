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
  CompareServersMarkdownTextServersCompareGetData,
  DatabaseMarkdownTextDatabaseVendorDatabaseGetData,
  OrderDir,
  RegionsMarkdownTextRegionsGetData,
  SearchDatabasesMarkdownTextDatabasesGetData,
  SearchServersMarkdownTextServersGetData,
  SearchStoragesMarkdownTextStoragesGetData,
  SearchTrafficPricesMarkdownTextTrafficPricesGetData,
  ServerMarkdownTextServerVendorServerGetData,
  VendorMarkdownTextVendorVendorGetData,
  VendorsMarkdownTextVendorsGetData,
} from "./data-contracts";

export namespace Text {
  /**
   * @description Search servers with the filters of `/servers`, returned as a Markdown table. Servers are in the order of the search (cheapest first by default). `limit=-1` returns all of them, and `add_total_count_header=true` adds the number of all matching servers. Used for the curated server lists of sparecores.com, which add their own title and `Link` header.
   * @tags Web Pages as Text
   * @name SearchServersMarkdownTextServersGet
   * @summary Search Servers Markdown
   * @request GET:/text/servers
   */
  export namespace SearchServersMarkdownTextServersGet {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Best price allocation strategy
       * Controls how the server's "best price" is computed: use only spot prices, only on-demand prices, or the lowest available price from any allocation type.
       * @default "ANY"
       */
      best_price_allocation?: "ANY" | "SPOT_ONLY" | "ONDEMAND_ONLY" | "MONTHLY";
      /**
       * Benchmark Id
       * Benchmark id to use as the main score for the server.
       */
      benchmark_id?: string;
      /**
       * Page
       * Page number.
       */
      page?: number | null;
      /**
       * Currency
       * Currency used for prices.
       * @default "USD"
       */
      currency?: string | null;
      /**
       * Partial name or id
       * Freetext, case-insensitive search on the server_id, name, api_reference or display_name.
       */
      partial_name_or_id?: string | null;
      /**
       * Family
       * Name of the family in the vendor's own naming, e.g. General Purpose (case-insensitive, full name).
       */
      family?: string | null;
      /**
       * Series
       * Name of the series, i.e. the hardware line and generation, e.g. m7g (case-insensitive, full name).
       */
      series?: string | null;
      /**
       * Minimum vCPUs
       * Minimum number of virtual CPUs.
       * @min 1
       * @default 1
       */
      vcpus_min?: number;
      /**
       * Maximum vCPUs
       * Maximum number of virtual CPUs.
       */
      vcpus_max?: number | null;
      /**
       * Processor architecture
       * Processor architecture.
       */
      architecture?: "arm64" | "arm64_mac" | "i386" | "x86_64" | "x86_64_mac";
      /** Processor manufacturer */
      cpu_manufacturer?:
        | "AMD"
        | "AWS"
        | "Alibaba"
        | "Ampere"
        | "Apple"
        | "Hygon"
        | "Intel";
      /** Processor family */
      cpu_family?:
        | "ARMv8"
        | "ARMv9"
        | "Altra"
        | "Ampere Altra"
        | "AmpereOne"
        | "AmpereOne-M"
        | "EPYC"
        | "Xeon"
        | "Yitian";
      /**
       * CPU allocation
       * Allocation of the CPU(s) to the server, e.g. shared, burstable or dedicated.
       */
      cpu_allocation?: "Shared" | "Burstable" | "Dedicated";
      /**
       * Required CPU speed
       * Required CPU speed in GHz.
       */
      cpu_speed_min?: 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5;
      /**
       * Required L1 data cache size
       * Required L1 data cache size in KiBs.
       */
      cpu_l1d_cache_min?: 32 | 48 | 64 | 128;
      /**
       * Required L1 data cache size across all cores
       * Required L1 data cache size across all cores in KiBs.
       */
      cpu_l1d_cache_total_min?:
        | 32
        | 64
        | 128
        | 192
        | 256
        | 384
        | 512
        | 768
        | 1024
        | 1536
        | 2048
        | 3072
        | 4096
        | 6144
        | 12288;
      /**
       * Required L1 instruction cache size
       * Required L1 instruction cache size in KiBs.
       */
      cpu_l1i_cache_min?: 32 | 48 | 64 | 128;
      /**
       * Required L1 instruction cache size across all cores
       * Required L1 instruction cache size across all cores in KiBs.
       */
      cpu_l1i_cache_total_min?:
        | 32
        | 64
        | 128
        | 192
        | 256
        | 384
        | 512
        | 768
        | 1024
        | 1536
        | 2048
        | 3072
        | 4096
        | 6144
        | 12288;
      /**
       * Required L2 cache size
       * Required L2 cache size in KiBs.
       */
      cpu_l2_cache_min?: 256 | 512 | 1024 | 2048 | 4096;
      /**
       * Required L2 cache size across all cores
       * Required L2 cache size across all cores in KiBs.
       */
      cpu_l2_cache_total_min?:
        | 256
        | 512
        | 1024
        | 2048
        | 4096
        | 8192
        | 16384
        | 24576
        | 32768
        | 49152
        | 65536
        | 98304
        | 131072
        | 196608
        | 393216;
      /**
       * Required L3 cache size
       * Required L3 cache size in MiBs.
       */
      cpu_l3_cache_min?: 4 | 8 | 16 | 32 | 48 | 64 | 128 | 256 | 480;
      /**
       * Required L3 cache size across all cores
       * Required L3 cache size across all cores in MiBs.
       */
      cpu_l3_cache_total_min?:
        | 8
        | 16
        | 32
        | 48
        | 64
        | 96
        | 128
        | 192
        | 256
        | 480
        | 1024
        | 2048
        | 4096;
      /**
       * Hardware virtualization
       * Filter for servers with hardware virtualization.
       */
      hw_virt?: boolean | null;
      /**
       * Hyperthreading
       * Whether CPU hyperthreading is enabled or not. Determined by comparing the number of vCPUs with physical CPU cores.
       */
      cpu_hyperthreading?: boolean | null;
      /**
       * CPU flags
       * Required CPU flags.
       */
      cpu_flags?:
        | "3dnowprefetch"
        | "abm"
        | "acpi"
        | "adx"
        | "aes"
        | "afp"
        | "amd_dcm"
        | "amd_ibpb_ret"
        | "amd_lbr_pmc_freeze"
        | "amd_lbr_v2"
        | "amd_ppin"
        | "amx_bf16"
        | "amx_int8"
        | "amx_tile"
        | "aperfmperf"
        | "apic"
        | "arat"
        | "arch_capabilities"
        | "arch_lbr"
        | "arch_perfmon"
        | "art"
        | "asimd"
        | "asimddp"
        | "asimdfhm"
        | "asimdhp"
        | "asimdrdm"
        | "atomics"
        | "avic"
        | "avx"
        | "avx2"
        | "avx512_bf16"
        | "avx512_bitalg"
        | "avx512_fp16"
        | "avx512_vbmi2"
        | "avx512_vnni"
        | "avx512_vp2intersect"
        | "avx512_vpopcntdq"
        | "avx512bw"
        | "avx512cd"
        | "avx512dq"
        | "avx512f"
        | "avx512ifma"
        | "avx512vbmi"
        | "avx512vl"
        | "avx_vnni"
        | "bf16"
        | "bmi1"
        | "bmi2"
        | "bpext"
        | "brs"
        | "bti"
        | "bts"
        | "bus_lock_detect"
        | "cat_l2"
        | "cat_l3"
        | "cdp_l2"
        | "cdp_l3"
        | "cldemote"
        | "clflush"
        | "clflushopt"
        | "clwb"
        | "clzero"
        | "cmov"
        | "cmp_legacy"
        | "constant_tsc"
        | "cpb"
        | "cppc"
        | "cpuid"
        | "cpuid_fault"
        | "cqm"
        | "cqm_llc"
        | "cqm_mbm_local"
        | "cqm_mbm_total"
        | "cqm_occup_llc"
        | "cr8_legacy"
        | "crc32"
        | "cx16"
        | "cx8"
        | "dca"
        | "dcpodp"
        | "dcpop"
        | "de"
        | "debug_swap"
        | "decodeassists"
        | "dgh"
        | "dit"
        | "ds_cpl"
        | "dtes64"
        | "dtherm"
        | "dts"
        | "ecv"
        | "enqcmd"
        | "epb"
        | "ept"
        | "ept_ad"
        | "erms"
        | "est"
        | "evtstrm"
        | "extapic"
        | "extd_apicid"
        | "f16c"
        | "fcma"
        | "flagm"
        | "flagm2"
        | "flexpriority"
        | "flush_l1d"
        | "flushbyasid"
        | "fma"
        | "fp"
        | "fphp"
        | "fpu"
        | "frint"
        | "fsgsbase"
        | "fsrm"
        | "fxsr"
        | "fxsr_opt"
        | "gfni"
        | "hfi"
        | "hle"
        | "ht"
        | "hw_pstate"
        | "hwp"
        | "hwp_act_window"
        | "hwp_epp"
        | "hwp_notify"
        | "hwp_pkg_req"
        | "hypervisor"
        | "i8mm"
        | "ibpb"
        | "ibpb_exit_to_user"
        | "ibrs"
        | "ibrs_enhanced"
        | "ibs"
        | "ibt"
        | "ida"
        | "ilrcpc"
        | "intel_ppin"
        | "intel_pt"
        | "invpcid"
        | "invpcid_single"
        | "irperf"
        | "jscvt"
        | "la57"
        | "lahf_lm"
        | "lbrv"
        | "lm"
        | "lrcpc"
        | "mba"
        | "mca"
        | "mce"
        | "md_clear"
        | "misalignsse"
        | "mmx"
        | "mmxext"
        | "monitor"
        | "movbe"
        | "movdir64b"
        | "movdiri"
        | "mpx"
        | "msr"
        | "mtrr"
        | "mwaitx"
        | "nonstop_tsc"
        | "nopl"
        | "npt"
        | "nrip_save"
        | "nx"
        | "ospke"
        | "osvw"
        | "overflow_recov"
        | "paca"
        | "pacg"
        | "pae"
        | "pat"
        | "pausefilter"
        | "pbe"
        | "pcid"
        | "pclmulqdq"
        | "pconfig"
        | "pdcm"
        | "pdpe1gb"
        | "pebs"
        | "perfctr_core"
        | "perfctr_llc"
        | "perfctr_nb"
        | "perfmon_v2"
        | "pfthreshold"
        | "pge"
        | "pku"
        | "pln"
        | "pmull"
        | "pni"
        | "popcnt"
        | "pse"
        | "pse36"
        | "pti"
        | "pts"
        | "rapl"
        | "rdpid"
        | "rdpru"
        | "rdrand"
        | "rdseed"
        | "rdt_a"
        | "rdtscp"
        | "rep_good"
        | "rng"
        | "rtm"
        | "sb"
        | "sdbg"
        | "sep"
        | "serialize"
        | "sev"
        | "sev_es"
        | "sev_snp"
        | "sgx"
        | "sgx_lc"
        | "sha1"
        | "sha2"
        | "sha3"
        | "sha512"
        | "sha_ni"
        | "skinit"
        | "sm3"
        | "sm4"
        | "smap"
        | "smca"
        | "smep"
        | "smx"
        | "split_lock_detect"
        | "srso_user_kernel_no"
        | "ss"
        | "ssbd"
        | "ssbs"
        | "sse"
        | "sse2"
        | "sse4_1"
        | "sse4_2"
        | "sse4a"
        | "ssse3"
        | "stibp"
        | "succor"
        | "sve"
        | "sve2"
        | "sveaes"
        | "svebf16"
        | "svebitperm"
        | "svei8mm"
        | "svepmull"
        | "svesha3"
        | "svesm4"
        | "svm"
        | "svm_lock"
        | "syscall"
        | "tce"
        | "tm"
        | "tm2"
        | "tme"
        | "topoext"
        | "tpr_shadow"
        | "tsc"
        | "tsc_adjust"
        | "tsc_deadline_timer"
        | "tsc_known_freq"
        | "tsc_reliable"
        | "tsc_scale"
        | "tsxldtrk"
        | "umip"
        | "uscat"
        | "user_shstk"
        | "v_spec_ctrl"
        | "v_vmsave_vmload"
        | "vaes"
        | "vgif"
        | "vmcb_clean"
        | "vme"
        | "vmmcall"
        | "vmx"
        | "vnmi"
        | "vpclmulqdq"
        | "vpid"
        | "waitpkg"
        | "wbnoinvd"
        | "wdt"
        | "wfxt"
        | "x2apic"
        | "x2avic"
        | "xgetbv1"
        | "xsave"
        | "xsavec"
        | "xsaveerptr"
        | "xsaveopt"
        | "xsaves"
        | "xtopology"
        | "xtpr";
      /**
       * Required SCore
       * Required stress-ng div16 CPU workload score.
       */
      benchmark_score_stressng_cpu_min?: number | null;
      /**
       * Required $Core
       * Required stress-ng div16 CPU workload score per USD/hr (using the best ondemand or spot price of all zones).
       */
      benchmark_score_per_price_stressng_cpu_min?: number | null;
      /**
       * Benchmark Config
       * Optional benchmark config dict JSON to filter results of a benchmark_id.
       */
      benchmark_config?: string | null;
      /**
       * Required benchmark score
       * Required value of the selected benchmark score.
       */
      benchmark_score_min?: number | null;
      /**
       * Maximum benchmark score
       * Maximum value of the selected benchmark score, e.g. for benchmarks where lower is better.
       */
      benchmark_score_max?: number | null;
      /**
       * Required benchmark score/price
       * Required value of the selected benchmark score per USD/hr (using the best ondemand or spot price of all zones).
       */
      benchmark_score_per_price_min?: number | null;
      /**
       * Required benchmark score/vCPU
       * Required value of the selected benchmark score divided by the number of virtual CPUs.
       */
      benchmark_score_per_vcpu_min?: number | null;
      /**
       * Required memory
       * Required amount of memory in GBs.
       */
      memory_min?: number | null;
      /**
       * Maximum memory
       * Maximum amount of memory in GBs.
       */
      memory_max?: number | null;
      /**
       * Minimum memory per vCPU
       * Minimum amount of memory (GBs) per virtual CPU.
       */
      memory_per_vcpu_min?: number | null;
      /**
       * Maximum memory per vCPU
       * Maximum amount of memory (GBs) per virtual CPU.
       */
      memory_per_vcpu_max?: number | null;
      /**
       * Required baseline network speed
       * Required baseline network speed in Gbps.
       */
      network_speed_baseline_min?:
        | 0.01
        | 0.05
        | 0.1
        | 0.5
        | 1
        | 5
        | 10
        | 25
        | 50
        | 100
        | 500
        | 1000
        | 10000
        | 25000;
      /**
       * Required maximum network speed
       * Required maximum network speed in Gbps.
       */
      network_speed_max_min?:
        | 0.01
        | 0.05
        | 0.1
        | 0.5
        | 1
        | 5
        | 10
        | 25
        | 50
        | 100
        | 500
        | 1000
        | 10000
        | 25000;
      /**
       * Active only
       * Filter for active resources only.
       */
      only_active?: boolean | null;
      /**
       * Orderable only
       * Filter for orderable (active or planned for retirement) resources only.
       * @default true
       */
      only_orderable?: boolean | null;
      /**
       * Status
       * Filter for resources with any of the selected statuses. Combined with only_active and only_orderable, so e.g. retired resources are returned only if only_orderable is disabled.
       */
      status?: "active" | "planned-for-retirement" | "retired" | "inactive";
      /**
       * Server categories
       * Filter for servers in any of the selected categories, as listed in the categories field of the server descriptions. Servers without a description never match.
       */
      categories?:
        | "General Purpose"
        | "Compute Optimized"
        | "Memory Optimized"
        | "Storage & Database"
        | "GPU Accelerated"
        | "Burstable & Budget";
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
       * Compliance framework
       * Compliance framework implemented at the vendor.
       */
      compliance_framework?: "hipaa" | "iso27001" | "soc2t2";
      /**
       * Region
       * Deprecated: use vendor_regions instead. Identifier of the region, which is not unique across vendors, so a region might select the regions of several vendors. Kept for backward compatibility.
       * @deprecated
       */
      regions?:
        | "1000"
        | "1100"
        | "1210"
        | "1220"
        | "1230"
        | "1250"
        | "1260"
        | "1270"
        | "1280"
        | "1290"
        | "1300"
        | "1310"
        | "1320"
        | "1330"
        | "1340"
        | "1350"
        | "1360"
        | "1370"
        | "1380"
        | "1390"
        | "1410"
        | "1420"
        | "1430"
        | "1440"
        | "1450"
        | "1460"
        | "1470"
        | "1480"
        | "1490"
        | "1510"
        | "1520"
        | "1530"
        | "1540"
        | "1550"
        | "1560"
        | "1570"
        | "1580"
        | "1590"
        | "1600"
        | "1610"
        | "1640"
        | "1650"
        | "1680"
        | "af-south-1"
        | "ams"
        | "ap-east-1"
        | "ap-east-2"
        | "ap-northeast-1"
        | "ap-northeast-2"
        | "ap-northeast-3"
        | "ap-south-1"
        | "ap-south-2"
        | "ap-southeast-1"
        | "ap-southeast-2"
        | "ap-southeast-3"
        | "ap-southeast-4"
        | "ap-southeast-5"
        | "ap-southeast-6"
        | "ap-southeast-7"
        | "ap-southeast-8"
        | "AP-SOUTHEAST-SYD-2"
        | "AP-SOUTH-MUM"
        | "AP-SOUTH-MUM-1"
        | "ash"
        | "atl"
        | "australiacentral"
        | "australiacentral2"
        | "australiaeast"
        | "australiasoutheast"
        | "austriaeast"
        | "au-syd1"
        | "belgiumcentral"
        | "BHS"
        | "BHS5"
        | "blr"
        | "bom"
        | "brazilsouth"
        | "brazilsoutheast"
        | "ca-central-1"
        | "canadacentral"
        | "canadaeast"
        | "ca-west-1"
        | "cdg"
        | "centralindia"
        | "centralus"
        | "centraluseuap"
        | "chilecentral"
        | "cn-beijing"
        | "cn-chengdu"
        | "cn-guangzhou"
        | "cn-hangzhou"
        | "cn-heyuan"
        | "cn-hongkong"
        | "cn-huhehaote"
        | "cn-qingdao"
        | "cn-shanghai"
        | "cn-shenzhen"
        | "cn-wuhan-lr"
        | "cn-wulanchabu"
        | "cn-zhangjiakou"
        | "cn-zhongwei"
        | "DE"
        | "DE1"
        | "de-fra1"
        | "del"
        | "denmarkeast"
        | "dfw"
        | "dk-cph1"
        | "eastasia"
        | "eastus"
        | "eastus2"
        | "eastus2euap"
        | "es-mad1"
        | "eu-central-1"
        | "eu-central-2"
        | "eu-frankfurt-1"
        | "eu-north-1"
        | "eu-south-1"
        | "eu-south-2"
        | "EU-SOUTH-MIL"
        | "eu-west-1"
        | "eu-west-2"
        | "eu-west-3"
        | "EU-WEST-PAR"
        | "ewr"
        | "fi-hel1"
        | "fi-hel2"
        | "fra"
        | "francecentral"
        | "francesouth"
        | "fsn1"
        | "germanynorth"
        | "germanywestcentral"
        | "GRA"
        | "GRA11"
        | "GRA7"
        | "GRA9"
        | "hel1"
        | "hil"
        | "hnl"
        | "icn"
        | "il-central-1"
        | "indiasouthcentral"
        | "indonesiacentral"
        | "israelcentral"
        | "italynorth"
        | "itm"
        | "japaneast"
        | "japanwest"
        | "jioindiacentral"
        | "jioindiawest"
        | "jnb"
        | "koreacentral"
        | "koreasouth"
        | "lax"
        | "lhr"
        | "mad"
        | "malaysiawest"
        | "man"
        | "me-central-1"
        | "me-east-1"
        | "mel"
        | "mex"
        | "mexicocentral"
        | "mia"
        | "mx-central-1"
        | "mxp"
        | "na-south-1"
        | "nbg1"
        | "newzealandnorth"
        | "nl-ams1"
        | "northcentralus"
        | "northeurope"
        | "norwayeast"
        | "norwaywest"
        | "no-svg1"
        | "nrt"
        | "ord"
        | "pl-waw1"
        | "polandcentral"
        | "qatarcentral"
        | "RBX"
        | "RBX-A"
        | "sa-east-1"
        | "sao"
        | "SBG"
        | "SBG5"
        | "SBG7"
        | "scl"
        | "sea"
        | "se-pit1"
        | "se-sto1"
        | "sgp"
        | "SGP"
        | "SGP1"
        | "sg-sin1"
        | "sin"
        | "sjc"
        | "southafricanorth"
        | "southafricawest"
        | "southcentralus"
        | "southeastasia"
        | "southeastasia3"
        | "southindia"
        | "spaincentral"
        | "sto"
        | "swedencentral"
        | "switzerlandnorth"
        | "switzerlandwest"
        | "syd"
        | "SYD"
        | "SYD1"
        | "taiwannorth"
        | "tlv"
        | "uaecentral"
        | "uaenorth"
        | "UK"
        | "UK1"
        | "uk-lon1"
        | "uksouth"
        | "ukwest"
        | "us-ashburn-1"
        | "us-chi1"
        | "us-east-1"
        | "us-east-2"
        | "us-nyc1"
        | "us-phoenix-1"
        | "us-sjo1"
        | "us-west-1"
        | "us-west-2"
        | "waw"
        | "WAW"
        | "WAW1"
        | "westcentralus"
        | "westeurope"
        | "westindia"
        | "westus"
        | "westus2"
        | "westus3"
        | "yto";
      /**
       * Vendor and region
       * Identifier of the vendor and region, separated by a tilde.
       */
      vendor_regions?:
        | "alicloud~ap-northeast-1"
        | "alicloud~ap-northeast-2"
        | "alicloud~ap-southeast-1"
        | "alicloud~ap-southeast-3"
        | "alicloud~ap-southeast-5"
        | "alicloud~ap-southeast-6"
        | "alicloud~ap-southeast-7"
        | "alicloud~ap-southeast-8"
        | "alicloud~cn-beijing"
        | "alicloud~cn-chengdu"
        | "alicloud~cn-guangzhou"
        | "alicloud~cn-hangzhou"
        | "alicloud~cn-heyuan"
        | "alicloud~cn-hongkong"
        | "alicloud~cn-huhehaote"
        | "alicloud~cn-qingdao"
        | "alicloud~cn-shanghai"
        | "alicloud~cn-shenzhen"
        | "alicloud~cn-wuhan-lr"
        | "alicloud~cn-wulanchabu"
        | "alicloud~cn-zhangjiakou"
        | "alicloud~cn-zhongwei"
        | "alicloud~eu-central-1"
        | "alicloud~eu-west-1"
        | "alicloud~eu-west-2"
        | "alicloud~eu-west-3"
        | "alicloud~me-central-1"
        | "alicloud~me-east-1"
        | "alicloud~na-south-1"
        | "alicloud~sa-east-1"
        | "alicloud~us-east-1"
        | "alicloud~us-west-1"
        | "aws~af-south-1"
        | "aws~ap-east-1"
        | "aws~ap-east-2"
        | "aws~ap-northeast-1"
        | "aws~ap-northeast-2"
        | "aws~ap-northeast-3"
        | "aws~ap-south-1"
        | "aws~ap-south-2"
        | "aws~ap-southeast-1"
        | "aws~ap-southeast-2"
        | "aws~ap-southeast-3"
        | "aws~ap-southeast-4"
        | "aws~ap-southeast-5"
        | "aws~ap-southeast-6"
        | "aws~ap-southeast-7"
        | "aws~ca-central-1"
        | "aws~ca-west-1"
        | "aws~eu-central-1"
        | "aws~eu-central-2"
        | "aws~eu-north-1"
        | "aws~eu-south-1"
        | "aws~eu-south-2"
        | "aws~eu-west-1"
        | "aws~eu-west-2"
        | "aws~eu-west-3"
        | "aws~il-central-1"
        | "aws~me-central-1"
        | "aws~mx-central-1"
        | "aws~sa-east-1"
        | "aws~us-east-1"
        | "aws~us-east-2"
        | "aws~us-west-1"
        | "aws~us-west-2"
        | "azure~australiacentral"
        | "azure~australiacentral2"
        | "azure~australiaeast"
        | "azure~australiasoutheast"
        | "azure~austriaeast"
        | "azure~belgiumcentral"
        | "azure~brazilsouth"
        | "azure~brazilsoutheast"
        | "azure~canadacentral"
        | "azure~canadaeast"
        | "azure~centralindia"
        | "azure~centralus"
        | "azure~centraluseuap"
        | "azure~chilecentral"
        | "azure~denmarkeast"
        | "azure~eastasia"
        | "azure~eastus"
        | "azure~eastus2"
        | "azure~eastus2euap"
        | "azure~francecentral"
        | "azure~francesouth"
        | "azure~germanynorth"
        | "azure~germanywestcentral"
        | "azure~indiasouthcentral"
        | "azure~indonesiacentral"
        | "azure~israelcentral"
        | "azure~italynorth"
        | "azure~japaneast"
        | "azure~japanwest"
        | "azure~jioindiacentral"
        | "azure~jioindiawest"
        | "azure~koreacentral"
        | "azure~koreasouth"
        | "azure~malaysiawest"
        | "azure~mexicocentral"
        | "azure~newzealandnorth"
        | "azure~northcentralus"
        | "azure~northeurope"
        | "azure~norwayeast"
        | "azure~norwaywest"
        | "azure~polandcentral"
        | "azure~qatarcentral"
        | "azure~southafricanorth"
        | "azure~southafricawest"
        | "azure~southcentralus"
        | "azure~southeastasia"
        | "azure~southeastasia3"
        | "azure~southindia"
        | "azure~spaincentral"
        | "azure~swedencentral"
        | "azure~switzerlandnorth"
        | "azure~switzerlandwest"
        | "azure~taiwannorth"
        | "azure~uaecentral"
        | "azure~uaenorth"
        | "azure~uksouth"
        | "azure~ukwest"
        | "azure~westcentralus"
        | "azure~westeurope"
        | "azure~westindia"
        | "azure~westus"
        | "azure~westus2"
        | "azure~westus3"
        | "gcp~1000"
        | "gcp~1100"
        | "gcp~1210"
        | "gcp~1220"
        | "gcp~1230"
        | "gcp~1250"
        | "gcp~1260"
        | "gcp~1270"
        | "gcp~1280"
        | "gcp~1290"
        | "gcp~1300"
        | "gcp~1310"
        | "gcp~1320"
        | "gcp~1330"
        | "gcp~1340"
        | "gcp~1350"
        | "gcp~1360"
        | "gcp~1370"
        | "gcp~1380"
        | "gcp~1390"
        | "gcp~1410"
        | "gcp~1420"
        | "gcp~1430"
        | "gcp~1440"
        | "gcp~1450"
        | "gcp~1460"
        | "gcp~1470"
        | "gcp~1480"
        | "gcp~1490"
        | "gcp~1510"
        | "gcp~1520"
        | "gcp~1530"
        | "gcp~1540"
        | "gcp~1550"
        | "gcp~1560"
        | "gcp~1570"
        | "gcp~1580"
        | "gcp~1590"
        | "gcp~1600"
        | "gcp~1610"
        | "gcp~1640"
        | "gcp~1650"
        | "gcp~1680"
        | "hcloud~ash"
        | "hcloud~fsn1"
        | "hcloud~hel1"
        | "hcloud~hil"
        | "hcloud~nbg1"
        | "hcloud~sin"
        | "oci~eu-frankfurt-1"
        | "oci~us-ashburn-1"
        | "oci~us-phoenix-1"
        | "ovh~AP-SOUTH-MUM"
        | "ovh~AP-SOUTH-MUM-1"
        | "ovh~AP-SOUTHEAST-SYD-2"
        | "ovh~BHS"
        | "ovh~BHS5"
        | "ovh~DE"
        | "ovh~DE1"
        | "ovh~EU-SOUTH-MIL"
        | "ovh~EU-WEST-PAR"
        | "ovh~GRA"
        | "ovh~GRA11"
        | "ovh~GRA7"
        | "ovh~GRA9"
        | "ovh~RBX"
        | "ovh~RBX-A"
        | "ovh~SBG"
        | "ovh~SBG5"
        | "ovh~SBG7"
        | "ovh~SGP"
        | "ovh~SGP1"
        | "ovh~SYD"
        | "ovh~SYD1"
        | "ovh~UK"
        | "ovh~UK1"
        | "ovh~WAW"
        | "ovh~WAW1"
        | "upcloud~au-syd1"
        | "upcloud~de-fra1"
        | "upcloud~dk-cph1"
        | "upcloud~es-mad1"
        | "upcloud~fi-hel1"
        | "upcloud~fi-hel2"
        | "upcloud~nl-ams1"
        | "upcloud~no-svg1"
        | "upcloud~pl-waw1"
        | "upcloud~se-pit1"
        | "upcloud~se-sto1"
        | "upcloud~sg-sin1"
        | "upcloud~uk-lon1"
        | "upcloud~us-chi1"
        | "upcloud~us-nyc1"
        | "upcloud~us-sjo1"
        | "vultr~ams"
        | "vultr~atl"
        | "vultr~blr"
        | "vultr~bom"
        | "vultr~cdg"
        | "vultr~del"
        | "vultr~dfw"
        | "vultr~ewr"
        | "vultr~fra"
        | "vultr~hnl"
        | "vultr~icn"
        | "vultr~itm"
        | "vultr~jnb"
        | "vultr~lax"
        | "vultr~lhr"
        | "vultr~mad"
        | "vultr~man"
        | "vultr~mel"
        | "vultr~mex"
        | "vultr~mia"
        | "vultr~mxp"
        | "vultr~nrt"
        | "vultr~ord"
        | "vultr~sao"
        | "vultr~scl"
        | "vultr~sea"
        | "vultr~sgp"
        | "vultr~sjc"
        | "vultr~sto"
        | "vultr~syd"
        | "vultr~tlv"
        | "vultr~waw"
        | "vultr~yto";
      /**
       * Countries
       * Filter for regions in the provided list of countries.
       */
      countries?:
        | "AE"
        | "AT"
        | "AU"
        | "BE"
        | "BH"
        | "BR"
        | "CA"
        | "CH"
        | "CL"
        | "CN"
        | "CO"
        | "DE"
        | "DK"
        | "ES"
        | "FI"
        | "FR"
        | "GB"
        | "HK"
        | "ID"
        | "IE"
        | "IL"
        | "IN"
        | "IT"
        | "JP"
        | "KR"
        | "MA"
        | "MX"
        | "MY"
        | "NL"
        | "NO"
        | "NZ"
        | "PH"
        | "PL"
        | "QA"
        | "SA"
        | "SE"
        | "SG"
        | "TH"
        | "TW"
        | "US"
        | "ZA";
      /**
       * Required bundled storage size
       * Required amount of storage (SSD, HDD, NVMe) bundled with the server in GBs.
       */
      storage_size?: number | null;
      /**
       * Bundled storage type
       * Type of the storage bundled with the server (e.g. HDD, SSD, NVMe).
       */
      storage_type?: "hdd" | "ssd" | "nvme ssd";
      /**
       * Required bundled storage count
       * Required number of bundled storage devices.
       */
      storage_count_min?: number | null;
      /**
       * Required baseline network storage speed
       * Required baseline network storage speed in Gbps.
       */
      network_storage_speed_baseline_min?:
        | 0.01
        | 0.05
        | 0.1
        | 0.2
        | 0.5
        | 0.75
        | 1
        | 2
        | 5
        | 10
        | 15
        | 20
        | 25
        | 50
        | 75
        | 100
        | 150
        | 300;
      /**
       * Required maximum network storage speed
       * Required maximum network storage speed in Gbps.
       */
      network_storage_speed_max_min?:
        | 0.01
        | 0.05
        | 0.1
        | 0.2
        | 0.5
        | 0.75
        | 1
        | 2
        | 5
        | 10
        | 15
        | 20
        | 25
        | 50
        | 75
        | 100
        | 150
        | 300;
      /**
       * Monthly inbound traffic
       * Monthly inbound traffic in GBs to add to the total price. The cheapest available inbound traffic price for the vendor is used.
       * @default 0
       */
      monthly_inbound_traffic?: number | null;
      /**
       * Monthly outbound traffic
       * Monthly outbound traffic in GBs to add to the total price. The cheapest available outbound traffic price for the vendor is used.
       * @default 0
       */
      monthly_outbound_traffic?: number | null;
      /**
       * Required storage size
       * Total storage needed in GBs, combining bundled (where applicable) and ondemand network storage. The server's bundled storage is subtracted from this amount, and only the difference is priced as additional external storage. Servers whose bundled storage already meets or exceeds this value incur no extra storage cost.
       * @default 0
       */
      extra_storage_size?: number | null;
      /**
       * Required storage type
       * Storage product type (e.g. HDD, SSD, NVMe) for the required storage price lookup. When omitted, the cheapest available type (usually HDD over network) is used.
       */
      extra_storage_type?: "hdd" | "ssd" | "nvme ssd";
      /**
       * GPU count
       * Required number of GPUs.
       */
      gpu_min?: number | null;
      /**
       * Maximum GPU count
       * Maximum number of GPUs. Set to 0 to search for servers without GPUs.
       */
      gpu_max?: number | null;
      /**
       * Required GPU memory
       * Required amount of GPU memory (GB) in each GPU.
       */
      gpu_memory_min?: number | null;
      /**
       * Total GPU memory
       * Required amount of total GPU memory (GBs) in all GPUs.
       */
      gpu_memory_total?: number | null;
      /** GPU manufacturer */
      gpu_manufacturer?: "AMD" | "NVIDIA";
      /** GPU family */
      gpu_family?:
        | "Ada Lovelace"
        | "Ampere"
        | "Blackwell"
        | "Hopper"
        | "Pascal"
        | "Turing"
        | "Volta";
      /** GPU model */
      gpu_model?:
        | "A10"
        | "A100"
        | "A10G"
        | "A16"
        | "A40"
        | "B200"
        | "B300"
        | "G59"
        | "GB200"
        | "GB300"
        | "H100"
        | "H200"
        | "L20"
        | "L4"
        | "L40S"
        | "M60"
        | "MI300X"
        | "P100"
        | "P4"
        | "RTX 5000"
        | "RTX PRO 4500"
        | "RTX PRO 6000"
        | "Rubin"
        | "T4"
        | "T4G"
        | "V100"
        | "V100S"
        | "V620"
        | "V710";
      /**
       * ASIC count
       * Required number of ASICs (Application-Specific Integrated Circuits, e.g. Google TPUs), including all non-GPU accelerators.
       */
      asic_min?: number | null;
      /**
       * Maximum ASIC count
       * Maximum number of ASICs (Application-Specific Integrated Circuits, e.g. Google TPUs). Set to 0 to search for servers without ASICs.
       */
      asic_max?: number | null;
      /**
       * Required ASIC memory
       * Required amount of ASIC (Application-Specific Integrated Circuit, e.g. Google TPU) memory (GB) in each ASIC.
       */
      asic_memory_min?: number | null;
      /**
       * Total ASIC memory
       * Required amount of total ASIC (Application-Specific Integrated Circuit, e.g. Google TPU) memory (GBs) in all ASICs.
       */
      asic_memory_total?: number | null;
      /**
       * ASIC manufacturer
       * Manufacturer of the ASIC (Application-Specific Integrated Circuit), e.g. Google.
       */
      asic_manufacturer?: "AWS" | "Google" | "Qualcomm" | "Xilinx";
      /**
       * ASIC family
       * Family of the ASIC (Application-Specific Integrated Circuit), e.g. TPU.
       */
      asic_family?: "TPU";
      /**
       * ASIC model
       * Model of the ASIC (Application-Specific Integrated Circuit), e.g. v5e.
       */
      asic_model?:
        | "Inferentia"
        | "Inferentia2"
        | "Qualcomm AI100"
        | "Trainium"
        | "Trainium2"
        | "Trainium3"
        | "U30"
        | "Virtex UltraScale+ (VU47P)"
        | "tpu7"
        | "v3"
        | "v5e"
        | "v5p"
        | "v6e"
        | "v7x";
      /**
       * Accelerator type
       * Type of the accelerator, e.g. GPU or TPU.
       */
      accelerator_type?: "GPU" | "TPU" | "NPU" | "FPGA" | "VPU";
      /**
       * Accelerator count
       * Required number of accelerators (e.g. GPUs or TPUs).
       */
      accelerator_min?: number | null;
      /**
       * Maximum accelerator count
       * Maximum number of accelerators. Set to 0 to search for servers without accelerators.
       */
      accelerator_max?: number | null;
      /**
       * Required accelerator memory
       * Required amount of accelerator memory (GB) in each accelerator.
       */
      accelerator_memory_min?: number | null;
      /**
       * Total accelerator memory
       * Required amount of total accelerator memory (GBs) in all accelerators.
       */
      accelerator_memory_total?: number | null;
      /**
       * Maximum price
       * Maximum best price of the server in the requested currency, using the price allocation selected via best_price_allocation (hourly price, or monthly price when MONTHLY is selected), including the optional extra traffic and storage costs.
       */
      price_max?: number | null;
      /**
       * Limit
       * Maximum number of results. Set to -1 for unlimited.
       * @default 25
       */
      limit?: number;
      /**
       * Order By
       * Order by column.
       * @default "min_price"
       */
      order_by?: string;
      /**
       * Order direction.
       * @default "asc"
       */
      order_dir?: OrderDir;
      /**
       * Add Total Count Header
       * Add the X-Total-Count header to the response with the overall number of items (without paging). Note that it might reduce response times.
       * @default false
       */
      add_total_count_header?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SearchServersMarkdownTextServersGetData;
  }

  /**
   * @description Search databases with the filters of `/databases`, returned as a Markdown table. Databases are in the order of the search (cheapest first by default). `limit=-1` returns all of them, and `add_total_count_header=true` adds the number of all matching databases.
   * @tags Web Pages as Text
   * @name SearchDatabasesMarkdownTextDatabasesGet
   * @summary Search Databases Markdown
   * @request GET:/text/databases
   */
  export namespace SearchDatabasesMarkdownTextDatabasesGet {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Benchmark Id
       * Benchmark id to use as the main score for the server.
       */
      benchmark_id?: string;
      /**
       * Required storage size
       * Total storage needed in GBs, combining bundled (where applicable) and on-demand database storage. Bundled storage is subtracted; any remainder is billed as extra storage (at least the instance's storage_extra_min). Instances where bundled + storage_extra_max is below this value are excluded.
       * @default 0
       */
      extra_storage_size?: number | null;
      /**
       * Page
       * Page number.
       */
      page?: number | null;
      /**
       * Currency
       * Currency used for prices.
       * @default "USD"
       */
      currency?: string | null;
      /**
       * Partial name or id
       * Freetext, case-insensitive search on the database_id, name, api_reference or display_name.
       */
      partial_name_or_id?: string | null;
      /**
       * Family
       * Name of the family in the vendor's own naming, e.g. General Purpose (case-insensitive, full name).
       */
      family?: string | null;
      /**
       * Series
       * Name of the series, i.e. the hardware line and generation, e.g. m7g (case-insensitive, full name).
       */
      series?: string | null;
      /**
       * Engine version
       * Required major engine version.
       */
      engine_version?: string | null;
      /**
       * Minimum vCPUs
       * Minimum number of virtual CPUs.
       * @min 1
       * @default 1
       */
      vcpus_min?: number;
      /**
       * Maximum vCPUs
       * Maximum number of virtual CPUs.
       */
      vcpus_max?: number | null;
      /**
       * Processor architecture
       * Processor architecture.
       */
      architecture?: "arm64" | "arm64_mac" | "i386" | "x86_64" | "x86_64_mac";
      /**
       * CPU allocation
       * Allocation of the CPU(s) to the server, e.g. shared, burstable or dedicated.
       */
      cpu_allocation?: "Shared" | "Burstable" | "Dedicated";
      /**
       * Required memory
       * Required amount of memory in GBs.
       */
      memory_min?: number | null;
      /**
       * Required baseline network speed
       * Required baseline network speed in Gbps.
       */
      network_speed_baseline_min?:
        | 0.01
        | 0.05
        | 0.1
        | 0.5
        | 1
        | 5
        | 10
        | 25
        | 50
        | 100
        | 500
        | 1000
        | 10000
        | 25000;
      /**
       * Required maximum network speed
       * Required maximum network speed in Gbps.
       */
      network_speed_max_min?:
        | 0.01
        | 0.05
        | 0.1
        | 0.5
        | 1
        | 5
        | 10
        | 25
        | 50
        | 100
        | 500
        | 1000
        | 10000
        | 25000;
      /**
       * Required baseline network storage speed
       * Required baseline network storage speed in Gbps.
       */
      network_storage_speed_baseline_min?:
        | 0.01
        | 0.05
        | 0.1
        | 0.2
        | 0.5
        | 0.75
        | 1
        | 2
        | 5
        | 10
        | 15
        | 20
        | 25
        | 50
        | 75
        | 100
        | 150
        | 300;
      /**
       * Required maximum network storage speed
       * Required maximum network storage speed in Gbps.
       */
      network_storage_speed_max_min?:
        | 0.01
        | 0.05
        | 0.1
        | 0.2
        | 0.5
        | 0.75
        | 1
        | 2
        | 5
        | 10
        | 15
        | 20
        | 25
        | 50
        | 75
        | 100
        | 150
        | 300;
      /**
       * Benchmark Config
       * Optional benchmark config dict JSON to filter results of a benchmark_id.
       */
      benchmark_config?: string | null;
      /**
       * Required benchmark score
       * Required value of the selected benchmark score.
       */
      benchmark_score_min?: number | null;
      /**
       * Required benchmark score/price
       * Required value of the selected benchmark score per USD/hr (using the best on-demand price).
       */
      benchmark_score_per_price_min?: number | null;
      /**
       * High availability levels
       * Required HA levels; all must appear in the database instance's supported list.
       */
      ha?: "none" | "single-zone" | "multi-zone" | "multi-region";
      /**
       * High availability strategies
       * Required HA strategies; all must appear in the database instance's supported list.
       */
      ha_strategy?:
        | "none"
        | "passive-standby"
        | "readable-cluster"
        | "multi-master";
      /**
       * Minimum max read replicas
       * Minimum number of read-only replica nodes the database instance must support.
       */
      max_read_replicas_min?: number | null;
      /**
       * Storage autosize
       * Filter for database instances that can automatically expand storage as disk usage grows.
       */
      storage_extra_autosize?: boolean | null;
      /**
       * Disk encryption
       * Filter for database instances with storage encrypted at rest.
       */
      disk_encryption?: boolean | null;
      /**
       * Scheduled backups
       * Filter for database instances that support scheduled/automated backups.
       */
      scheduled_backups?: boolean | null;
      /**
       * Minimum continuous backup retention
       * Minimum point-in-time recovery retention in days.
       */
      continuous_backups_min?: number | null;
      /**
       * Connection pool
       * Filter for database instances with managed connection proxy support.
       */
      connection_pool?: boolean | null;
      /**
       * System monitoring
       * Filter for database instances with host-level CPU, RAM, and disk metrics.
       */
      system_monitoring?: boolean | null;
      /**
       * Database monitoring
       * Filter for database instances with engine performance insights (slow queries, locks, execution plans).
       */
      database_monitoring?: boolean | null;
      /**
       * Auto-upgrade versions
       * Filter for database instances that support auto-upgrade between minor engine versions.
       */
      auto_upgrade_versions?: boolean | null;
      /**
       * Autotuning advice
       * Filter for database instances that analyze workload and generate performance tuning advice.
       */
      autotuning_advice?: boolean | null;
      /**
       * Autotuning apply
       * Filter for database instances that automatically apply performance fixes without operator intervention.
       */
      autotuning_apply?: boolean | null;
      /**
       * Custom configuration
       * Filter for database instances that support custom configuration.
       */
      custom_config?: boolean | null;
      /**
       * Custom extensions
       * Filter for database instances that support custom extensions.
       */
      custom_extensions?: boolean | null;
      /**
       * Security features
       * Required security features; all must be supported by the database instance.
       */
      security_features?:
        | "ip-filtering"
        | "private-network"
        | "network-peering"
        | "identity-based-auth"
        | "client-cert-auth"
        | "enforced-tls"
        | "customer-managed-keys"
        | "audit-logging";
      /**
       * Minimum SLA
       * Minimum service level agreement as a percentage, e.g. 99.95.
       */
      sla_min?: number | null;
      /**
       * Active only
       * Filter for active resources only.
       */
      only_active?: boolean | null;
      /**
       * Orderable only
       * Filter for orderable (active or planned for retirement) resources only.
       * @default true
       */
      only_orderable?: boolean | null;
      /**
       * Status
       * Filter for resources with any of the selected statuses. Combined with only_active and only_orderable, so e.g. retired resources are returned only if only_orderable is disabled.
       */
      status?: "active" | "planned-for-retirement" | "retired" | "inactive";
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
       * Region
       * Deprecated: use vendor_regions instead. Identifier of the region, which is not unique across vendors, so a region might select the regions of several vendors. Kept for backward compatibility.
       * @deprecated
       */
      regions?:
        | "1000"
        | "1100"
        | "1210"
        | "1220"
        | "1230"
        | "1250"
        | "1260"
        | "1270"
        | "1280"
        | "1290"
        | "1300"
        | "1310"
        | "1320"
        | "1330"
        | "1340"
        | "1350"
        | "1360"
        | "1370"
        | "1380"
        | "1390"
        | "1410"
        | "1420"
        | "1430"
        | "1440"
        | "1450"
        | "1460"
        | "1470"
        | "1480"
        | "1490"
        | "1510"
        | "1520"
        | "1530"
        | "1540"
        | "1550"
        | "1560"
        | "1570"
        | "1580"
        | "1590"
        | "1600"
        | "1610"
        | "1640"
        | "1650"
        | "1680"
        | "af-south-1"
        | "ams"
        | "ap-east-1"
        | "ap-east-2"
        | "ap-northeast-1"
        | "ap-northeast-2"
        | "ap-northeast-3"
        | "ap-south-1"
        | "ap-south-2"
        | "ap-southeast-1"
        | "ap-southeast-2"
        | "ap-southeast-3"
        | "ap-southeast-4"
        | "ap-southeast-5"
        | "ap-southeast-6"
        | "ap-southeast-7"
        | "ap-southeast-8"
        | "AP-SOUTHEAST-SYD-2"
        | "AP-SOUTH-MUM"
        | "AP-SOUTH-MUM-1"
        | "ash"
        | "atl"
        | "australiacentral"
        | "australiacentral2"
        | "australiaeast"
        | "australiasoutheast"
        | "austriaeast"
        | "au-syd1"
        | "belgiumcentral"
        | "BHS"
        | "BHS5"
        | "blr"
        | "bom"
        | "brazilsouth"
        | "brazilsoutheast"
        | "ca-central-1"
        | "canadacentral"
        | "canadaeast"
        | "ca-west-1"
        | "cdg"
        | "centralindia"
        | "centralus"
        | "centraluseuap"
        | "chilecentral"
        | "cn-beijing"
        | "cn-chengdu"
        | "cn-guangzhou"
        | "cn-hangzhou"
        | "cn-heyuan"
        | "cn-hongkong"
        | "cn-huhehaote"
        | "cn-qingdao"
        | "cn-shanghai"
        | "cn-shenzhen"
        | "cn-wuhan-lr"
        | "cn-wulanchabu"
        | "cn-zhangjiakou"
        | "cn-zhongwei"
        | "DE"
        | "DE1"
        | "de-fra1"
        | "del"
        | "denmarkeast"
        | "dfw"
        | "dk-cph1"
        | "eastasia"
        | "eastus"
        | "eastus2"
        | "eastus2euap"
        | "es-mad1"
        | "eu-central-1"
        | "eu-central-2"
        | "eu-frankfurt-1"
        | "eu-north-1"
        | "eu-south-1"
        | "eu-south-2"
        | "EU-SOUTH-MIL"
        | "eu-west-1"
        | "eu-west-2"
        | "eu-west-3"
        | "EU-WEST-PAR"
        | "ewr"
        | "fi-hel1"
        | "fi-hel2"
        | "fra"
        | "francecentral"
        | "francesouth"
        | "fsn1"
        | "germanynorth"
        | "germanywestcentral"
        | "GRA"
        | "GRA11"
        | "GRA7"
        | "GRA9"
        | "hel1"
        | "hil"
        | "hnl"
        | "icn"
        | "il-central-1"
        | "indiasouthcentral"
        | "indonesiacentral"
        | "israelcentral"
        | "italynorth"
        | "itm"
        | "japaneast"
        | "japanwest"
        | "jioindiacentral"
        | "jioindiawest"
        | "jnb"
        | "koreacentral"
        | "koreasouth"
        | "lax"
        | "lhr"
        | "mad"
        | "malaysiawest"
        | "man"
        | "me-central-1"
        | "me-east-1"
        | "mel"
        | "mex"
        | "mexicocentral"
        | "mia"
        | "mx-central-1"
        | "mxp"
        | "na-south-1"
        | "nbg1"
        | "newzealandnorth"
        | "nl-ams1"
        | "northcentralus"
        | "northeurope"
        | "norwayeast"
        | "norwaywest"
        | "no-svg1"
        | "nrt"
        | "ord"
        | "pl-waw1"
        | "polandcentral"
        | "qatarcentral"
        | "RBX"
        | "RBX-A"
        | "sa-east-1"
        | "sao"
        | "SBG"
        | "SBG5"
        | "SBG7"
        | "scl"
        | "sea"
        | "se-pit1"
        | "se-sto1"
        | "sgp"
        | "SGP"
        | "SGP1"
        | "sg-sin1"
        | "sin"
        | "sjc"
        | "southafricanorth"
        | "southafricawest"
        | "southcentralus"
        | "southeastasia"
        | "southeastasia3"
        | "southindia"
        | "spaincentral"
        | "sto"
        | "swedencentral"
        | "switzerlandnorth"
        | "switzerlandwest"
        | "syd"
        | "SYD"
        | "SYD1"
        | "taiwannorth"
        | "tlv"
        | "uaecentral"
        | "uaenorth"
        | "UK"
        | "UK1"
        | "uk-lon1"
        | "uksouth"
        | "ukwest"
        | "us-ashburn-1"
        | "us-chi1"
        | "us-east-1"
        | "us-east-2"
        | "us-nyc1"
        | "us-phoenix-1"
        | "us-sjo1"
        | "us-west-1"
        | "us-west-2"
        | "waw"
        | "WAW"
        | "WAW1"
        | "westcentralus"
        | "westeurope"
        | "westindia"
        | "westus"
        | "westus2"
        | "westus3"
        | "yto";
      /**
       * Vendor and region
       * Identifier of the vendor and region, separated by a tilde.
       */
      vendor_regions?:
        | "alicloud~ap-northeast-1"
        | "alicloud~ap-northeast-2"
        | "alicloud~ap-southeast-1"
        | "alicloud~ap-southeast-3"
        | "alicloud~ap-southeast-5"
        | "alicloud~ap-southeast-6"
        | "alicloud~ap-southeast-7"
        | "alicloud~ap-southeast-8"
        | "alicloud~cn-beijing"
        | "alicloud~cn-chengdu"
        | "alicloud~cn-guangzhou"
        | "alicloud~cn-hangzhou"
        | "alicloud~cn-heyuan"
        | "alicloud~cn-hongkong"
        | "alicloud~cn-huhehaote"
        | "alicloud~cn-qingdao"
        | "alicloud~cn-shanghai"
        | "alicloud~cn-shenzhen"
        | "alicloud~cn-wuhan-lr"
        | "alicloud~cn-wulanchabu"
        | "alicloud~cn-zhangjiakou"
        | "alicloud~cn-zhongwei"
        | "alicloud~eu-central-1"
        | "alicloud~eu-west-1"
        | "alicloud~eu-west-2"
        | "alicloud~eu-west-3"
        | "alicloud~me-central-1"
        | "alicloud~me-east-1"
        | "alicloud~na-south-1"
        | "alicloud~sa-east-1"
        | "alicloud~us-east-1"
        | "alicloud~us-west-1"
        | "aws~af-south-1"
        | "aws~ap-east-1"
        | "aws~ap-east-2"
        | "aws~ap-northeast-1"
        | "aws~ap-northeast-2"
        | "aws~ap-northeast-3"
        | "aws~ap-south-1"
        | "aws~ap-south-2"
        | "aws~ap-southeast-1"
        | "aws~ap-southeast-2"
        | "aws~ap-southeast-3"
        | "aws~ap-southeast-4"
        | "aws~ap-southeast-5"
        | "aws~ap-southeast-6"
        | "aws~ap-southeast-7"
        | "aws~ca-central-1"
        | "aws~ca-west-1"
        | "aws~eu-central-1"
        | "aws~eu-central-2"
        | "aws~eu-north-1"
        | "aws~eu-south-1"
        | "aws~eu-south-2"
        | "aws~eu-west-1"
        | "aws~eu-west-2"
        | "aws~eu-west-3"
        | "aws~il-central-1"
        | "aws~me-central-1"
        | "aws~mx-central-1"
        | "aws~sa-east-1"
        | "aws~us-east-1"
        | "aws~us-east-2"
        | "aws~us-west-1"
        | "aws~us-west-2"
        | "azure~australiacentral"
        | "azure~australiacentral2"
        | "azure~australiaeast"
        | "azure~australiasoutheast"
        | "azure~austriaeast"
        | "azure~belgiumcentral"
        | "azure~brazilsouth"
        | "azure~brazilsoutheast"
        | "azure~canadacentral"
        | "azure~canadaeast"
        | "azure~centralindia"
        | "azure~centralus"
        | "azure~centraluseuap"
        | "azure~chilecentral"
        | "azure~denmarkeast"
        | "azure~eastasia"
        | "azure~eastus"
        | "azure~eastus2"
        | "azure~eastus2euap"
        | "azure~francecentral"
        | "azure~francesouth"
        | "azure~germanynorth"
        | "azure~germanywestcentral"
        | "azure~indiasouthcentral"
        | "azure~indonesiacentral"
        | "azure~israelcentral"
        | "azure~italynorth"
        | "azure~japaneast"
        | "azure~japanwest"
        | "azure~jioindiacentral"
        | "azure~jioindiawest"
        | "azure~koreacentral"
        | "azure~koreasouth"
        | "azure~malaysiawest"
        | "azure~mexicocentral"
        | "azure~newzealandnorth"
        | "azure~northcentralus"
        | "azure~northeurope"
        | "azure~norwayeast"
        | "azure~norwaywest"
        | "azure~polandcentral"
        | "azure~qatarcentral"
        | "azure~southafricanorth"
        | "azure~southafricawest"
        | "azure~southcentralus"
        | "azure~southeastasia"
        | "azure~southeastasia3"
        | "azure~southindia"
        | "azure~spaincentral"
        | "azure~swedencentral"
        | "azure~switzerlandnorth"
        | "azure~switzerlandwest"
        | "azure~taiwannorth"
        | "azure~uaecentral"
        | "azure~uaenorth"
        | "azure~uksouth"
        | "azure~ukwest"
        | "azure~westcentralus"
        | "azure~westeurope"
        | "azure~westindia"
        | "azure~westus"
        | "azure~westus2"
        | "azure~westus3"
        | "gcp~1000"
        | "gcp~1100"
        | "gcp~1210"
        | "gcp~1220"
        | "gcp~1230"
        | "gcp~1250"
        | "gcp~1260"
        | "gcp~1270"
        | "gcp~1280"
        | "gcp~1290"
        | "gcp~1300"
        | "gcp~1310"
        | "gcp~1320"
        | "gcp~1330"
        | "gcp~1340"
        | "gcp~1350"
        | "gcp~1360"
        | "gcp~1370"
        | "gcp~1380"
        | "gcp~1390"
        | "gcp~1410"
        | "gcp~1420"
        | "gcp~1430"
        | "gcp~1440"
        | "gcp~1450"
        | "gcp~1460"
        | "gcp~1470"
        | "gcp~1480"
        | "gcp~1490"
        | "gcp~1510"
        | "gcp~1520"
        | "gcp~1530"
        | "gcp~1540"
        | "gcp~1550"
        | "gcp~1560"
        | "gcp~1570"
        | "gcp~1580"
        | "gcp~1590"
        | "gcp~1600"
        | "gcp~1610"
        | "gcp~1640"
        | "gcp~1650"
        | "gcp~1680"
        | "hcloud~ash"
        | "hcloud~fsn1"
        | "hcloud~hel1"
        | "hcloud~hil"
        | "hcloud~nbg1"
        | "hcloud~sin"
        | "oci~eu-frankfurt-1"
        | "oci~us-ashburn-1"
        | "oci~us-phoenix-1"
        | "ovh~AP-SOUTH-MUM"
        | "ovh~AP-SOUTH-MUM-1"
        | "ovh~AP-SOUTHEAST-SYD-2"
        | "ovh~BHS"
        | "ovh~BHS5"
        | "ovh~DE"
        | "ovh~DE1"
        | "ovh~EU-SOUTH-MIL"
        | "ovh~EU-WEST-PAR"
        | "ovh~GRA"
        | "ovh~GRA11"
        | "ovh~GRA7"
        | "ovh~GRA9"
        | "ovh~RBX"
        | "ovh~RBX-A"
        | "ovh~SBG"
        | "ovh~SBG5"
        | "ovh~SBG7"
        | "ovh~SGP"
        | "ovh~SGP1"
        | "ovh~SYD"
        | "ovh~SYD1"
        | "ovh~UK"
        | "ovh~UK1"
        | "ovh~WAW"
        | "ovh~WAW1"
        | "upcloud~au-syd1"
        | "upcloud~de-fra1"
        | "upcloud~dk-cph1"
        | "upcloud~es-mad1"
        | "upcloud~fi-hel1"
        | "upcloud~fi-hel2"
        | "upcloud~nl-ams1"
        | "upcloud~no-svg1"
        | "upcloud~pl-waw1"
        | "upcloud~se-pit1"
        | "upcloud~se-sto1"
        | "upcloud~sg-sin1"
        | "upcloud~uk-lon1"
        | "upcloud~us-chi1"
        | "upcloud~us-nyc1"
        | "upcloud~us-sjo1"
        | "vultr~ams"
        | "vultr~atl"
        | "vultr~blr"
        | "vultr~bom"
        | "vultr~cdg"
        | "vultr~del"
        | "vultr~dfw"
        | "vultr~ewr"
        | "vultr~fra"
        | "vultr~hnl"
        | "vultr~icn"
        | "vultr~itm"
        | "vultr~jnb"
        | "vultr~lax"
        | "vultr~lhr"
        | "vultr~mad"
        | "vultr~man"
        | "vultr~mel"
        | "vultr~mex"
        | "vultr~mia"
        | "vultr~mxp"
        | "vultr~nrt"
        | "vultr~ord"
        | "vultr~sao"
        | "vultr~scl"
        | "vultr~sea"
        | "vultr~sgp"
        | "vultr~sjc"
        | "vultr~sto"
        | "vultr~syd"
        | "vultr~tlv"
        | "vultr~waw"
        | "vultr~yto";
      /**
       * Countries
       * Filter for regions in the provided list of countries.
       */
      countries?:
        | "AE"
        | "AT"
        | "AU"
        | "BE"
        | "BH"
        | "BR"
        | "CA"
        | "CH"
        | "CL"
        | "CN"
        | "CO"
        | "DE"
        | "DK"
        | "ES"
        | "FI"
        | "FR"
        | "GB"
        | "HK"
        | "ID"
        | "IE"
        | "IL"
        | "IN"
        | "IT"
        | "JP"
        | "KR"
        | "MA"
        | "MX"
        | "MY"
        | "NL"
        | "NO"
        | "NZ"
        | "PH"
        | "PL"
        | "QA"
        | "SA"
        | "SE"
        | "SG"
        | "TH"
        | "TW"
        | "US"
        | "ZA";
      /**
       * Required bundled storage size
       * Required amount of storage (GB) bundled with the database instance.
       */
      storage_size?: number | null;
      /**
       * Best price allocation strategy
       * Controls how the database's "best price" is computed: on-demand hourly, monthly, or the lowest available on-demand price.
       * @default "ANY"
       */
      best_price_allocation?: "ANY" | "ONDEMAND_ONLY" | "MONTHLY";
      /**
       * Limit
       * Maximum number of results. Set to -1 for unlimited.
       * @default 25
       */
      limit?: number;
      /**
       * Order By
       * Order by column.
       * @default "min_price"
       */
      order_by?: string;
      /**
       * Order direction.
       * @default "asc"
       */
      order_dir?: OrderDir;
      /**
       * Add Total Count Header
       * Add the X-Total-Count header to the response with the overall number of items (without paging). Note that it might reduce response times.
       * @default false
       */
      add_total_count_header?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SearchDatabasesMarkdownTextDatabasesGetData;
  }

  /**
   * @description Return the sparecores.com page of a server as Markdown. Includes the summary, specs, prices per region, benchmark results, similar servers and FAQ. Servers of any status (but archived) have a page.
   * @tags Web Pages as Text
   * @name ServerMarkdownTextServerVendorServerGet
   * @summary Server Markdown
   * @request GET:/text/server/{vendor}/{server}
   */
  export namespace ServerMarkdownTextServerVendorServerGet {
    export type RequestParams = {
      /**
       * Vendor
       * Vendor ID.
       */
      vendor: string;
      /**
       * Server
       * Server ID or API reference.
       */
      server: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ServerMarkdownTextServerVendorServerGetData;
  }

  /**
   * @description Return the sparecores.com page of a managed database as Markdown. Includes the summary, specs, prices per region and high availability setup, and benchmark results. Databases of any status (but archived) have a page.
   * @tags Web Pages as Text
   * @name DatabaseMarkdownTextDatabaseVendorDatabaseGet
   * @summary Database Markdown
   * @request GET:/text/database/{vendor}/{database}
   */
  export namespace DatabaseMarkdownTextDatabaseVendorDatabaseGet {
    export type RequestParams = {
      /**
       * Vendor
       * Vendor ID.
       */
      vendor: string;
      /**
       * Database
       * Database ID or API reference.
       */
      database: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody =
      DatabaseMarkdownTextDatabaseVendorDatabaseGetData;
  }

  /**
   * @description Return the sparecores.com page listing the regions of all vendors as Markdown. Includes their location, founding year, and the number of zones, servers and databases.
   * @tags Web Pages as Text
   * @name RegionsMarkdownTextRegionsGet
   * @summary Regions Markdown
   * @request GET:/text/regions
   */
  export namespace RegionsMarkdownTextRegionsGet {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RegionsMarkdownTextRegionsGetData;
  }

  /**
   * @description Return the sparecores.com page listing the cloud vendors as Markdown. Includes the number of their available regions, zones, servers and databases, and their compliance frameworks.
   * @tags Web Pages as Text
   * @name VendorsMarkdownTextVendorsGet
   * @summary Vendors Markdown
   * @request GET:/text/vendors
   */
  export namespace VendorsMarkdownTextVendorsGet {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = VendorsMarkdownTextVendorsGetData;
  }

  /**
   * @description Return the sparecores.com page of a vendor as Markdown. Includes its details, regions and storage types, and links to the lists of its servers and databases by family and series.
   * @tags Web Pages as Text
   * @name VendorMarkdownTextVendorVendorGet
   * @summary Vendor Markdown
   * @request GET:/text/vendor/{vendor}
   */
  export namespace VendorMarkdownTextVendorVendorGet {
    export type RequestParams = {
      /**
       * Vendor
       * Vendor ID.
       */
      vendor: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = VendorMarkdownTextVendorVendorGetData;
  }

  /**
   * @description Compare servers side by side as Markdown: specs, cheapest prices and benchmark results. There is no `Link` header, as sparecores.com adds it for its curated comparisons.
   * @tags Web Pages as Text
   * @name CompareServersMarkdownTextServersCompareGet
   * @summary Compare Servers Markdown
   * @request GET:/text/servers/compare
   */
  export namespace CompareServersMarkdownTextServersCompareGet {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Server
       * Servers as `vendor/server` (ID or API reference), at most 10, e.g. `aws/m7g.large`.
       */
      server: string[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CompareServersMarkdownTextServersCompareGetData;
  }

  /**
   * @description Compare databases side by side as Markdown: specs, cheapest prices and benchmark results. There is no `Link` header, as sparecores.com adds it for its curated comparisons.
   * @tags Web Pages as Text
   * @name CompareDatabasesMarkdownTextDatabasesCompareGet
   * @summary Compare Databases Markdown
   * @request GET:/text/databases/compare
   */
  export namespace CompareDatabasesMarkdownTextDatabasesCompareGet {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Database
       * Databases as `vendor/database` (ID or API reference), at most 10, e.g. `aws/db.m7g.large`.
       */
      database: string[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody =
      CompareDatabasesMarkdownTextDatabasesCompareGetData;
  }

  /**
   * @description Search block storage prices with the filters of `/storage_prices`, as a Markdown table. Prices are in the order of the search (cheapest first by default). `limit=-1` returns all of them, and `add_total_count_header=true` adds the number of all matching prices.
   * @tags Web Pages as Text
   * @name SearchStoragesMarkdownTextStoragesGet
   * @summary Search Storages Markdown
   * @request GET:/text/storages
   */
  export namespace SearchStoragesMarkdownTextStoragesGet {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page
       * Page number.
       */
      page?: number | null;
      /**
       * Currency
       * Currency used for prices.
       * @default "USD"
       */
      currency?: string | null;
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
       * Green energy
       * Filter for regions that are 100% powered by renewable energy.
       */
      green_energy?: boolean | null;
      /**
       * Required bundled storage size
       * Required amount of storage (SSD, HDD, NVMe) bundled with the server in GBs.
       */
      storage_min?: number | null;
      /**
       * Bundled storage type
       * Type of the storage bundled with the server (e.g. HDD, SSD, NVMe).
       */
      storage_type?: "hdd" | "ssd" | "nvme ssd";
      /**
       * Compliance framework
       * Compliance framework implemented at the vendor.
       */
      compliance_framework?: "hipaa" | "iso27001" | "soc2t2";
      /**
       * Region
       * Deprecated: use vendor_regions instead. Identifier of the region, which is not unique across vendors, so a region might select the regions of several vendors. Kept for backward compatibility.
       * @deprecated
       */
      regions?:
        | "1000"
        | "1100"
        | "1210"
        | "1220"
        | "1230"
        | "1250"
        | "1260"
        | "1270"
        | "1280"
        | "1290"
        | "1300"
        | "1310"
        | "1320"
        | "1330"
        | "1340"
        | "1350"
        | "1360"
        | "1370"
        | "1380"
        | "1390"
        | "1410"
        | "1420"
        | "1430"
        | "1440"
        | "1450"
        | "1460"
        | "1470"
        | "1480"
        | "1490"
        | "1510"
        | "1520"
        | "1530"
        | "1540"
        | "1550"
        | "1560"
        | "1570"
        | "1580"
        | "1590"
        | "1600"
        | "1610"
        | "1640"
        | "1650"
        | "1680"
        | "af-south-1"
        | "ams"
        | "ap-east-1"
        | "ap-east-2"
        | "ap-northeast-1"
        | "ap-northeast-2"
        | "ap-northeast-3"
        | "ap-south-1"
        | "ap-south-2"
        | "ap-southeast-1"
        | "ap-southeast-2"
        | "ap-southeast-3"
        | "ap-southeast-4"
        | "ap-southeast-5"
        | "ap-southeast-6"
        | "ap-southeast-7"
        | "ap-southeast-8"
        | "AP-SOUTHEAST-SYD-2"
        | "AP-SOUTH-MUM"
        | "AP-SOUTH-MUM-1"
        | "ash"
        | "atl"
        | "australiacentral"
        | "australiacentral2"
        | "australiaeast"
        | "australiasoutheast"
        | "austriaeast"
        | "au-syd1"
        | "belgiumcentral"
        | "BHS"
        | "BHS5"
        | "blr"
        | "bom"
        | "brazilsouth"
        | "brazilsoutheast"
        | "ca-central-1"
        | "canadacentral"
        | "canadaeast"
        | "ca-west-1"
        | "cdg"
        | "centralindia"
        | "centralus"
        | "centraluseuap"
        | "chilecentral"
        | "cn-beijing"
        | "cn-chengdu"
        | "cn-guangzhou"
        | "cn-hangzhou"
        | "cn-heyuan"
        | "cn-hongkong"
        | "cn-huhehaote"
        | "cn-qingdao"
        | "cn-shanghai"
        | "cn-shenzhen"
        | "cn-wuhan-lr"
        | "cn-wulanchabu"
        | "cn-zhangjiakou"
        | "cn-zhongwei"
        | "DE"
        | "DE1"
        | "de-fra1"
        | "del"
        | "denmarkeast"
        | "dfw"
        | "dk-cph1"
        | "eastasia"
        | "eastus"
        | "eastus2"
        | "eastus2euap"
        | "es-mad1"
        | "eu-central-1"
        | "eu-central-2"
        | "eu-frankfurt-1"
        | "eu-north-1"
        | "eu-south-1"
        | "eu-south-2"
        | "EU-SOUTH-MIL"
        | "eu-west-1"
        | "eu-west-2"
        | "eu-west-3"
        | "EU-WEST-PAR"
        | "ewr"
        | "fi-hel1"
        | "fi-hel2"
        | "fra"
        | "francecentral"
        | "francesouth"
        | "fsn1"
        | "germanynorth"
        | "germanywestcentral"
        | "GRA"
        | "GRA11"
        | "GRA7"
        | "GRA9"
        | "hel1"
        | "hil"
        | "hnl"
        | "icn"
        | "il-central-1"
        | "indiasouthcentral"
        | "indonesiacentral"
        | "israelcentral"
        | "italynorth"
        | "itm"
        | "japaneast"
        | "japanwest"
        | "jioindiacentral"
        | "jioindiawest"
        | "jnb"
        | "koreacentral"
        | "koreasouth"
        | "lax"
        | "lhr"
        | "mad"
        | "malaysiawest"
        | "man"
        | "me-central-1"
        | "me-east-1"
        | "mel"
        | "mex"
        | "mexicocentral"
        | "mia"
        | "mx-central-1"
        | "mxp"
        | "na-south-1"
        | "nbg1"
        | "newzealandnorth"
        | "nl-ams1"
        | "northcentralus"
        | "northeurope"
        | "norwayeast"
        | "norwaywest"
        | "no-svg1"
        | "nrt"
        | "ord"
        | "pl-waw1"
        | "polandcentral"
        | "qatarcentral"
        | "RBX"
        | "RBX-A"
        | "sa-east-1"
        | "sao"
        | "SBG"
        | "SBG5"
        | "SBG7"
        | "scl"
        | "sea"
        | "se-pit1"
        | "se-sto1"
        | "sgp"
        | "SGP"
        | "SGP1"
        | "sg-sin1"
        | "sin"
        | "sjc"
        | "southafricanorth"
        | "southafricawest"
        | "southcentralus"
        | "southeastasia"
        | "southeastasia3"
        | "southindia"
        | "spaincentral"
        | "sto"
        | "swedencentral"
        | "switzerlandnorth"
        | "switzerlandwest"
        | "syd"
        | "SYD"
        | "SYD1"
        | "taiwannorth"
        | "tlv"
        | "uaecentral"
        | "uaenorth"
        | "UK"
        | "UK1"
        | "uk-lon1"
        | "uksouth"
        | "ukwest"
        | "us-ashburn-1"
        | "us-chi1"
        | "us-east-1"
        | "us-east-2"
        | "us-nyc1"
        | "us-phoenix-1"
        | "us-sjo1"
        | "us-west-1"
        | "us-west-2"
        | "waw"
        | "WAW"
        | "WAW1"
        | "westcentralus"
        | "westeurope"
        | "westindia"
        | "westus"
        | "westus2"
        | "westus3"
        | "yto";
      /**
       * Vendor and region
       * Identifier of the vendor and region, separated by a tilde.
       */
      vendor_regions?:
        | "alicloud~ap-northeast-1"
        | "alicloud~ap-northeast-2"
        | "alicloud~ap-southeast-1"
        | "alicloud~ap-southeast-3"
        | "alicloud~ap-southeast-5"
        | "alicloud~ap-southeast-6"
        | "alicloud~ap-southeast-7"
        | "alicloud~ap-southeast-8"
        | "alicloud~cn-beijing"
        | "alicloud~cn-chengdu"
        | "alicloud~cn-guangzhou"
        | "alicloud~cn-hangzhou"
        | "alicloud~cn-heyuan"
        | "alicloud~cn-hongkong"
        | "alicloud~cn-huhehaote"
        | "alicloud~cn-qingdao"
        | "alicloud~cn-shanghai"
        | "alicloud~cn-shenzhen"
        | "alicloud~cn-wuhan-lr"
        | "alicloud~cn-wulanchabu"
        | "alicloud~cn-zhangjiakou"
        | "alicloud~cn-zhongwei"
        | "alicloud~eu-central-1"
        | "alicloud~eu-west-1"
        | "alicloud~eu-west-2"
        | "alicloud~eu-west-3"
        | "alicloud~me-central-1"
        | "alicloud~me-east-1"
        | "alicloud~na-south-1"
        | "alicloud~sa-east-1"
        | "alicloud~us-east-1"
        | "alicloud~us-west-1"
        | "aws~af-south-1"
        | "aws~ap-east-1"
        | "aws~ap-east-2"
        | "aws~ap-northeast-1"
        | "aws~ap-northeast-2"
        | "aws~ap-northeast-3"
        | "aws~ap-south-1"
        | "aws~ap-south-2"
        | "aws~ap-southeast-1"
        | "aws~ap-southeast-2"
        | "aws~ap-southeast-3"
        | "aws~ap-southeast-4"
        | "aws~ap-southeast-5"
        | "aws~ap-southeast-6"
        | "aws~ap-southeast-7"
        | "aws~ca-central-1"
        | "aws~ca-west-1"
        | "aws~eu-central-1"
        | "aws~eu-central-2"
        | "aws~eu-north-1"
        | "aws~eu-south-1"
        | "aws~eu-south-2"
        | "aws~eu-west-1"
        | "aws~eu-west-2"
        | "aws~eu-west-3"
        | "aws~il-central-1"
        | "aws~me-central-1"
        | "aws~mx-central-1"
        | "aws~sa-east-1"
        | "aws~us-east-1"
        | "aws~us-east-2"
        | "aws~us-west-1"
        | "aws~us-west-2"
        | "azure~australiacentral"
        | "azure~australiacentral2"
        | "azure~australiaeast"
        | "azure~australiasoutheast"
        | "azure~austriaeast"
        | "azure~belgiumcentral"
        | "azure~brazilsouth"
        | "azure~brazilsoutheast"
        | "azure~canadacentral"
        | "azure~canadaeast"
        | "azure~centralindia"
        | "azure~centralus"
        | "azure~centraluseuap"
        | "azure~chilecentral"
        | "azure~denmarkeast"
        | "azure~eastasia"
        | "azure~eastus"
        | "azure~eastus2"
        | "azure~eastus2euap"
        | "azure~francecentral"
        | "azure~francesouth"
        | "azure~germanynorth"
        | "azure~germanywestcentral"
        | "azure~indiasouthcentral"
        | "azure~indonesiacentral"
        | "azure~israelcentral"
        | "azure~italynorth"
        | "azure~japaneast"
        | "azure~japanwest"
        | "azure~jioindiacentral"
        | "azure~jioindiawest"
        | "azure~koreacentral"
        | "azure~koreasouth"
        | "azure~malaysiawest"
        | "azure~mexicocentral"
        | "azure~newzealandnorth"
        | "azure~northcentralus"
        | "azure~northeurope"
        | "azure~norwayeast"
        | "azure~norwaywest"
        | "azure~polandcentral"
        | "azure~qatarcentral"
        | "azure~southafricanorth"
        | "azure~southafricawest"
        | "azure~southcentralus"
        | "azure~southeastasia"
        | "azure~southeastasia3"
        | "azure~southindia"
        | "azure~spaincentral"
        | "azure~swedencentral"
        | "azure~switzerlandnorth"
        | "azure~switzerlandwest"
        | "azure~taiwannorth"
        | "azure~uaecentral"
        | "azure~uaenorth"
        | "azure~uksouth"
        | "azure~ukwest"
        | "azure~westcentralus"
        | "azure~westeurope"
        | "azure~westindia"
        | "azure~westus"
        | "azure~westus2"
        | "azure~westus3"
        | "gcp~1000"
        | "gcp~1100"
        | "gcp~1210"
        | "gcp~1220"
        | "gcp~1230"
        | "gcp~1250"
        | "gcp~1260"
        | "gcp~1270"
        | "gcp~1280"
        | "gcp~1290"
        | "gcp~1300"
        | "gcp~1310"
        | "gcp~1320"
        | "gcp~1330"
        | "gcp~1340"
        | "gcp~1350"
        | "gcp~1360"
        | "gcp~1370"
        | "gcp~1380"
        | "gcp~1390"
        | "gcp~1410"
        | "gcp~1420"
        | "gcp~1430"
        | "gcp~1440"
        | "gcp~1450"
        | "gcp~1460"
        | "gcp~1470"
        | "gcp~1480"
        | "gcp~1490"
        | "gcp~1510"
        | "gcp~1520"
        | "gcp~1530"
        | "gcp~1540"
        | "gcp~1550"
        | "gcp~1560"
        | "gcp~1570"
        | "gcp~1580"
        | "gcp~1590"
        | "gcp~1600"
        | "gcp~1610"
        | "gcp~1640"
        | "gcp~1650"
        | "gcp~1680"
        | "hcloud~ash"
        | "hcloud~fsn1"
        | "hcloud~hel1"
        | "hcloud~hil"
        | "hcloud~nbg1"
        | "hcloud~sin"
        | "oci~eu-frankfurt-1"
        | "oci~us-ashburn-1"
        | "oci~us-phoenix-1"
        | "ovh~AP-SOUTH-MUM"
        | "ovh~AP-SOUTH-MUM-1"
        | "ovh~AP-SOUTHEAST-SYD-2"
        | "ovh~BHS"
        | "ovh~BHS5"
        | "ovh~DE"
        | "ovh~DE1"
        | "ovh~EU-SOUTH-MIL"
        | "ovh~EU-WEST-PAR"
        | "ovh~GRA"
        | "ovh~GRA11"
        | "ovh~GRA7"
        | "ovh~GRA9"
        | "ovh~RBX"
        | "ovh~RBX-A"
        | "ovh~SBG"
        | "ovh~SBG5"
        | "ovh~SBG7"
        | "ovh~SGP"
        | "ovh~SGP1"
        | "ovh~SYD"
        | "ovh~SYD1"
        | "ovh~UK"
        | "ovh~UK1"
        | "ovh~WAW"
        | "ovh~WAW1"
        | "upcloud~au-syd1"
        | "upcloud~de-fra1"
        | "upcloud~dk-cph1"
        | "upcloud~es-mad1"
        | "upcloud~fi-hel1"
        | "upcloud~fi-hel2"
        | "upcloud~nl-ams1"
        | "upcloud~no-svg1"
        | "upcloud~pl-waw1"
        | "upcloud~se-pit1"
        | "upcloud~se-sto1"
        | "upcloud~sg-sin1"
        | "upcloud~uk-lon1"
        | "upcloud~us-chi1"
        | "upcloud~us-nyc1"
        | "upcloud~us-sjo1"
        | "vultr~ams"
        | "vultr~atl"
        | "vultr~blr"
        | "vultr~bom"
        | "vultr~cdg"
        | "vultr~del"
        | "vultr~dfw"
        | "vultr~ewr"
        | "vultr~fra"
        | "vultr~hnl"
        | "vultr~icn"
        | "vultr~itm"
        | "vultr~jnb"
        | "vultr~lax"
        | "vultr~lhr"
        | "vultr~mad"
        | "vultr~man"
        | "vultr~mel"
        | "vultr~mex"
        | "vultr~mia"
        | "vultr~mxp"
        | "vultr~nrt"
        | "vultr~ord"
        | "vultr~sao"
        | "vultr~scl"
        | "vultr~sea"
        | "vultr~sgp"
        | "vultr~sjc"
        | "vultr~sto"
        | "vultr~syd"
        | "vultr~tlv"
        | "vultr~waw"
        | "vultr~yto";
      /**
       * Countries
       * Filter for regions in the provided list of countries.
       */
      countries?:
        | "AE"
        | "AT"
        | "AU"
        | "BE"
        | "BH"
        | "BR"
        | "CA"
        | "CH"
        | "CL"
        | "CN"
        | "CO"
        | "DE"
        | "DK"
        | "ES"
        | "FI"
        | "FR"
        | "GB"
        | "HK"
        | "ID"
        | "IE"
        | "IL"
        | "IN"
        | "IT"
        | "JP"
        | "KR"
        | "MA"
        | "MX"
        | "MY"
        | "NL"
        | "NO"
        | "NZ"
        | "PH"
        | "PL"
        | "QA"
        | "SA"
        | "SE"
        | "SG"
        | "TH"
        | "TW"
        | "US"
        | "ZA";
      /**
       * Limit
       * Maximum number of results. Set to -1 for unlimited.
       * @default 25
       */
      limit?: number;
      /**
       * Order By
       * Order by column.
       * @default "price"
       */
      order_by?: string;
      /**
       * Order direction.
       * @default "asc"
       */
      order_dir?: OrderDir;
      /**
       * Add Total Count Header
       * Add the X-Total-Count header to the response with the overall number of items (without paging). Note that it might reduce response times.
       * @default false
       */
      add_total_count_header?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SearchStoragesMarkdownTextStoragesGetData;
  }

  /**
   * @description Search Internet traffic prices with the filters of `/traffic_prices`, as a Markdown table. Only the prices of outbound traffic are returned by default (see `direction`), in the order of the search (cheapest first by default). `limit=-1` returns all of them, and `add_total_count_header=true` adds the number of all matching prices.
   * @tags Web Pages as Text
   * @name SearchTrafficPricesMarkdownTextTrafficPricesGet
   * @summary Search Traffic Prices Markdown
   * @request GET:/text/traffic-prices
   */
  export namespace SearchTrafficPricesMarkdownTextTrafficPricesGet {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Monthly overall traffic
       * Overall amount of monthly traffic (GBs).
       * @default 1
       */
      monthly_traffic?: number | null;
      /**
       * Page
       * Page number.
       */
      page?: number | null;
      /**
       * Currency
       * Currency used for prices.
       * @default "USD"
       */
      currency?: string | null;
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
       * Green energy
       * Filter for regions that are 100% powered by renewable energy.
       */
      green_energy?: boolean | null;
      /**
       * Compliance framework
       * Compliance framework implemented at the vendor.
       */
      compliance_framework?: "hipaa" | "iso27001" | "soc2t2";
      /**
       * Region
       * Deprecated: use vendor_regions instead. Identifier of the region, which is not unique across vendors, so a region might select the regions of several vendors. Kept for backward compatibility.
       * @deprecated
       */
      regions?:
        | "1000"
        | "1100"
        | "1210"
        | "1220"
        | "1230"
        | "1250"
        | "1260"
        | "1270"
        | "1280"
        | "1290"
        | "1300"
        | "1310"
        | "1320"
        | "1330"
        | "1340"
        | "1350"
        | "1360"
        | "1370"
        | "1380"
        | "1390"
        | "1410"
        | "1420"
        | "1430"
        | "1440"
        | "1450"
        | "1460"
        | "1470"
        | "1480"
        | "1490"
        | "1510"
        | "1520"
        | "1530"
        | "1540"
        | "1550"
        | "1560"
        | "1570"
        | "1580"
        | "1590"
        | "1600"
        | "1610"
        | "1640"
        | "1650"
        | "1680"
        | "af-south-1"
        | "ams"
        | "ap-east-1"
        | "ap-east-2"
        | "ap-northeast-1"
        | "ap-northeast-2"
        | "ap-northeast-3"
        | "ap-south-1"
        | "ap-south-2"
        | "ap-southeast-1"
        | "ap-southeast-2"
        | "ap-southeast-3"
        | "ap-southeast-4"
        | "ap-southeast-5"
        | "ap-southeast-6"
        | "ap-southeast-7"
        | "ap-southeast-8"
        | "AP-SOUTHEAST-SYD-2"
        | "AP-SOUTH-MUM"
        | "AP-SOUTH-MUM-1"
        | "ash"
        | "atl"
        | "australiacentral"
        | "australiacentral2"
        | "australiaeast"
        | "australiasoutheast"
        | "austriaeast"
        | "au-syd1"
        | "belgiumcentral"
        | "BHS"
        | "BHS5"
        | "blr"
        | "bom"
        | "brazilsouth"
        | "brazilsoutheast"
        | "ca-central-1"
        | "canadacentral"
        | "canadaeast"
        | "ca-west-1"
        | "cdg"
        | "centralindia"
        | "centralus"
        | "centraluseuap"
        | "chilecentral"
        | "cn-beijing"
        | "cn-chengdu"
        | "cn-guangzhou"
        | "cn-hangzhou"
        | "cn-heyuan"
        | "cn-hongkong"
        | "cn-huhehaote"
        | "cn-qingdao"
        | "cn-shanghai"
        | "cn-shenzhen"
        | "cn-wuhan-lr"
        | "cn-wulanchabu"
        | "cn-zhangjiakou"
        | "cn-zhongwei"
        | "DE"
        | "DE1"
        | "de-fra1"
        | "del"
        | "denmarkeast"
        | "dfw"
        | "dk-cph1"
        | "eastasia"
        | "eastus"
        | "eastus2"
        | "eastus2euap"
        | "es-mad1"
        | "eu-central-1"
        | "eu-central-2"
        | "eu-frankfurt-1"
        | "eu-north-1"
        | "eu-south-1"
        | "eu-south-2"
        | "EU-SOUTH-MIL"
        | "eu-west-1"
        | "eu-west-2"
        | "eu-west-3"
        | "EU-WEST-PAR"
        | "ewr"
        | "fi-hel1"
        | "fi-hel2"
        | "fra"
        | "francecentral"
        | "francesouth"
        | "fsn1"
        | "germanynorth"
        | "germanywestcentral"
        | "GRA"
        | "GRA11"
        | "GRA7"
        | "GRA9"
        | "hel1"
        | "hil"
        | "hnl"
        | "icn"
        | "il-central-1"
        | "indiasouthcentral"
        | "indonesiacentral"
        | "israelcentral"
        | "italynorth"
        | "itm"
        | "japaneast"
        | "japanwest"
        | "jioindiacentral"
        | "jioindiawest"
        | "jnb"
        | "koreacentral"
        | "koreasouth"
        | "lax"
        | "lhr"
        | "mad"
        | "malaysiawest"
        | "man"
        | "me-central-1"
        | "me-east-1"
        | "mel"
        | "mex"
        | "mexicocentral"
        | "mia"
        | "mx-central-1"
        | "mxp"
        | "na-south-1"
        | "nbg1"
        | "newzealandnorth"
        | "nl-ams1"
        | "northcentralus"
        | "northeurope"
        | "norwayeast"
        | "norwaywest"
        | "no-svg1"
        | "nrt"
        | "ord"
        | "pl-waw1"
        | "polandcentral"
        | "qatarcentral"
        | "RBX"
        | "RBX-A"
        | "sa-east-1"
        | "sao"
        | "SBG"
        | "SBG5"
        | "SBG7"
        | "scl"
        | "sea"
        | "se-pit1"
        | "se-sto1"
        | "sgp"
        | "SGP"
        | "SGP1"
        | "sg-sin1"
        | "sin"
        | "sjc"
        | "southafricanorth"
        | "southafricawest"
        | "southcentralus"
        | "southeastasia"
        | "southeastasia3"
        | "southindia"
        | "spaincentral"
        | "sto"
        | "swedencentral"
        | "switzerlandnorth"
        | "switzerlandwest"
        | "syd"
        | "SYD"
        | "SYD1"
        | "taiwannorth"
        | "tlv"
        | "uaecentral"
        | "uaenorth"
        | "UK"
        | "UK1"
        | "uk-lon1"
        | "uksouth"
        | "ukwest"
        | "us-ashburn-1"
        | "us-chi1"
        | "us-east-1"
        | "us-east-2"
        | "us-nyc1"
        | "us-phoenix-1"
        | "us-sjo1"
        | "us-west-1"
        | "us-west-2"
        | "waw"
        | "WAW"
        | "WAW1"
        | "westcentralus"
        | "westeurope"
        | "westindia"
        | "westus"
        | "westus2"
        | "westus3"
        | "yto";
      /**
       * Vendor and region
       * Identifier of the vendor and region, separated by a tilde.
       */
      vendor_regions?:
        | "alicloud~ap-northeast-1"
        | "alicloud~ap-northeast-2"
        | "alicloud~ap-southeast-1"
        | "alicloud~ap-southeast-3"
        | "alicloud~ap-southeast-5"
        | "alicloud~ap-southeast-6"
        | "alicloud~ap-southeast-7"
        | "alicloud~ap-southeast-8"
        | "alicloud~cn-beijing"
        | "alicloud~cn-chengdu"
        | "alicloud~cn-guangzhou"
        | "alicloud~cn-hangzhou"
        | "alicloud~cn-heyuan"
        | "alicloud~cn-hongkong"
        | "alicloud~cn-huhehaote"
        | "alicloud~cn-qingdao"
        | "alicloud~cn-shanghai"
        | "alicloud~cn-shenzhen"
        | "alicloud~cn-wuhan-lr"
        | "alicloud~cn-wulanchabu"
        | "alicloud~cn-zhangjiakou"
        | "alicloud~cn-zhongwei"
        | "alicloud~eu-central-1"
        | "alicloud~eu-west-1"
        | "alicloud~eu-west-2"
        | "alicloud~eu-west-3"
        | "alicloud~me-central-1"
        | "alicloud~me-east-1"
        | "alicloud~na-south-1"
        | "alicloud~sa-east-1"
        | "alicloud~us-east-1"
        | "alicloud~us-west-1"
        | "aws~af-south-1"
        | "aws~ap-east-1"
        | "aws~ap-east-2"
        | "aws~ap-northeast-1"
        | "aws~ap-northeast-2"
        | "aws~ap-northeast-3"
        | "aws~ap-south-1"
        | "aws~ap-south-2"
        | "aws~ap-southeast-1"
        | "aws~ap-southeast-2"
        | "aws~ap-southeast-3"
        | "aws~ap-southeast-4"
        | "aws~ap-southeast-5"
        | "aws~ap-southeast-6"
        | "aws~ap-southeast-7"
        | "aws~ca-central-1"
        | "aws~ca-west-1"
        | "aws~eu-central-1"
        | "aws~eu-central-2"
        | "aws~eu-north-1"
        | "aws~eu-south-1"
        | "aws~eu-south-2"
        | "aws~eu-west-1"
        | "aws~eu-west-2"
        | "aws~eu-west-3"
        | "aws~il-central-1"
        | "aws~me-central-1"
        | "aws~mx-central-1"
        | "aws~sa-east-1"
        | "aws~us-east-1"
        | "aws~us-east-2"
        | "aws~us-west-1"
        | "aws~us-west-2"
        | "azure~australiacentral"
        | "azure~australiacentral2"
        | "azure~australiaeast"
        | "azure~australiasoutheast"
        | "azure~austriaeast"
        | "azure~belgiumcentral"
        | "azure~brazilsouth"
        | "azure~brazilsoutheast"
        | "azure~canadacentral"
        | "azure~canadaeast"
        | "azure~centralindia"
        | "azure~centralus"
        | "azure~centraluseuap"
        | "azure~chilecentral"
        | "azure~denmarkeast"
        | "azure~eastasia"
        | "azure~eastus"
        | "azure~eastus2"
        | "azure~eastus2euap"
        | "azure~francecentral"
        | "azure~francesouth"
        | "azure~germanynorth"
        | "azure~germanywestcentral"
        | "azure~indiasouthcentral"
        | "azure~indonesiacentral"
        | "azure~israelcentral"
        | "azure~italynorth"
        | "azure~japaneast"
        | "azure~japanwest"
        | "azure~jioindiacentral"
        | "azure~jioindiawest"
        | "azure~koreacentral"
        | "azure~koreasouth"
        | "azure~malaysiawest"
        | "azure~mexicocentral"
        | "azure~newzealandnorth"
        | "azure~northcentralus"
        | "azure~northeurope"
        | "azure~norwayeast"
        | "azure~norwaywest"
        | "azure~polandcentral"
        | "azure~qatarcentral"
        | "azure~southafricanorth"
        | "azure~southafricawest"
        | "azure~southcentralus"
        | "azure~southeastasia"
        | "azure~southeastasia3"
        | "azure~southindia"
        | "azure~spaincentral"
        | "azure~swedencentral"
        | "azure~switzerlandnorth"
        | "azure~switzerlandwest"
        | "azure~taiwannorth"
        | "azure~uaecentral"
        | "azure~uaenorth"
        | "azure~uksouth"
        | "azure~ukwest"
        | "azure~westcentralus"
        | "azure~westeurope"
        | "azure~westindia"
        | "azure~westus"
        | "azure~westus2"
        | "azure~westus3"
        | "gcp~1000"
        | "gcp~1100"
        | "gcp~1210"
        | "gcp~1220"
        | "gcp~1230"
        | "gcp~1250"
        | "gcp~1260"
        | "gcp~1270"
        | "gcp~1280"
        | "gcp~1290"
        | "gcp~1300"
        | "gcp~1310"
        | "gcp~1320"
        | "gcp~1330"
        | "gcp~1340"
        | "gcp~1350"
        | "gcp~1360"
        | "gcp~1370"
        | "gcp~1380"
        | "gcp~1390"
        | "gcp~1410"
        | "gcp~1420"
        | "gcp~1430"
        | "gcp~1440"
        | "gcp~1450"
        | "gcp~1460"
        | "gcp~1470"
        | "gcp~1480"
        | "gcp~1490"
        | "gcp~1510"
        | "gcp~1520"
        | "gcp~1530"
        | "gcp~1540"
        | "gcp~1550"
        | "gcp~1560"
        | "gcp~1570"
        | "gcp~1580"
        | "gcp~1590"
        | "gcp~1600"
        | "gcp~1610"
        | "gcp~1640"
        | "gcp~1650"
        | "gcp~1680"
        | "hcloud~ash"
        | "hcloud~fsn1"
        | "hcloud~hel1"
        | "hcloud~hil"
        | "hcloud~nbg1"
        | "hcloud~sin"
        | "oci~eu-frankfurt-1"
        | "oci~us-ashburn-1"
        | "oci~us-phoenix-1"
        | "ovh~AP-SOUTH-MUM"
        | "ovh~AP-SOUTH-MUM-1"
        | "ovh~AP-SOUTHEAST-SYD-2"
        | "ovh~BHS"
        | "ovh~BHS5"
        | "ovh~DE"
        | "ovh~DE1"
        | "ovh~EU-SOUTH-MIL"
        | "ovh~EU-WEST-PAR"
        | "ovh~GRA"
        | "ovh~GRA11"
        | "ovh~GRA7"
        | "ovh~GRA9"
        | "ovh~RBX"
        | "ovh~RBX-A"
        | "ovh~SBG"
        | "ovh~SBG5"
        | "ovh~SBG7"
        | "ovh~SGP"
        | "ovh~SGP1"
        | "ovh~SYD"
        | "ovh~SYD1"
        | "ovh~UK"
        | "ovh~UK1"
        | "ovh~WAW"
        | "ovh~WAW1"
        | "upcloud~au-syd1"
        | "upcloud~de-fra1"
        | "upcloud~dk-cph1"
        | "upcloud~es-mad1"
        | "upcloud~fi-hel1"
        | "upcloud~fi-hel2"
        | "upcloud~nl-ams1"
        | "upcloud~no-svg1"
        | "upcloud~pl-waw1"
        | "upcloud~se-pit1"
        | "upcloud~se-sto1"
        | "upcloud~sg-sin1"
        | "upcloud~uk-lon1"
        | "upcloud~us-chi1"
        | "upcloud~us-nyc1"
        | "upcloud~us-sjo1"
        | "vultr~ams"
        | "vultr~atl"
        | "vultr~blr"
        | "vultr~bom"
        | "vultr~cdg"
        | "vultr~del"
        | "vultr~dfw"
        | "vultr~ewr"
        | "vultr~fra"
        | "vultr~hnl"
        | "vultr~icn"
        | "vultr~itm"
        | "vultr~jnb"
        | "vultr~lax"
        | "vultr~lhr"
        | "vultr~mad"
        | "vultr~man"
        | "vultr~mel"
        | "vultr~mex"
        | "vultr~mia"
        | "vultr~mxp"
        | "vultr~nrt"
        | "vultr~ord"
        | "vultr~sao"
        | "vultr~scl"
        | "vultr~sea"
        | "vultr~sgp"
        | "vultr~sjc"
        | "vultr~sto"
        | "vultr~syd"
        | "vultr~tlv"
        | "vultr~waw"
        | "vultr~yto";
      /**
       * Countries
       * Filter for regions in the provided list of countries.
       */
      countries?:
        | "AE"
        | "AT"
        | "AU"
        | "BE"
        | "BH"
        | "BR"
        | "CA"
        | "CH"
        | "CL"
        | "CN"
        | "CO"
        | "DE"
        | "DK"
        | "ES"
        | "FI"
        | "FR"
        | "GB"
        | "HK"
        | "ID"
        | "IE"
        | "IL"
        | "IN"
        | "IT"
        | "JP"
        | "KR"
        | "MA"
        | "MX"
        | "MY"
        | "NL"
        | "NO"
        | "NZ"
        | "PH"
        | "PL"
        | "QA"
        | "SA"
        | "SE"
        | "SG"
        | "TH"
        | "TW"
        | "US"
        | "ZA";
      /**
       * Direction
       * Direction of the Internet traffic.
       * @default ["outbound"]
       */
      direction?: "inbound" | "outbound";
      /**
       * Limit
       * Maximum number of results. Set to -1 for unlimited.
       * @default 25
       */
      limit?: number;
      /**
       * Order By
       * Order by column.
       * @default "price"
       */
      order_by?: string;
      /**
       * Order direction.
       * @default "asc"
       */
      order_dir?: OrderDir;
      /**
       * Add Total Count Header
       * Add the X-Total-Count header to the response with the overall number of items (without paging). Note that it might reduce response times.
       * @default false
       */
      add_total_count_header?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody =
      SearchTrafficPricesMarkdownTextTrafficPricesGetData;
  }
}
