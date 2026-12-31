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

/** Vendors */
export enum Vendors {
  Alicloud = "alicloud",
  Aws = "aws",
  Azure = "azure",
  Gcp = "gcp",
  Hcloud = "hcloud",
  Oci = "oci",
  Ovh = "ovh",
  Upcloud = "upcloud",
  Vultr = "vultr",
}

/** VendorRegions */
export enum VendorRegions {
  AlicloudApNortheast1 = "alicloud~ap-northeast-1",
  AlicloudApNortheast2 = "alicloud~ap-northeast-2",
  AlicloudApSoutheast1 = "alicloud~ap-southeast-1",
  AlicloudApSoutheast3 = "alicloud~ap-southeast-3",
  AlicloudApSoutheast5 = "alicloud~ap-southeast-5",
  AlicloudApSoutheast6 = "alicloud~ap-southeast-6",
  AlicloudApSoutheast7 = "alicloud~ap-southeast-7",
  AlicloudApSoutheast8 = "alicloud~ap-southeast-8",
  AlicloudCnBeijing = "alicloud~cn-beijing",
  AlicloudCnChengdu = "alicloud~cn-chengdu",
  AlicloudCnGuangzhou = "alicloud~cn-guangzhou",
  AlicloudCnHangzhou = "alicloud~cn-hangzhou",
  AlicloudCnHeyuan = "alicloud~cn-heyuan",
  AlicloudCnHongkong = "alicloud~cn-hongkong",
  AlicloudCnHuhehaote = "alicloud~cn-huhehaote",
  AlicloudCnQingdao = "alicloud~cn-qingdao",
  AlicloudCnShanghai = "alicloud~cn-shanghai",
  AlicloudCnShenzhen = "alicloud~cn-shenzhen",
  AlicloudCnWuhanLr = "alicloud~cn-wuhan-lr",
  AlicloudCnWulanchabu = "alicloud~cn-wulanchabu",
  AlicloudCnZhangjiakou = "alicloud~cn-zhangjiakou",
  AlicloudCnZhongwei = "alicloud~cn-zhongwei",
  AlicloudEuCentral1 = "alicloud~eu-central-1",
  AlicloudEuWest1 = "alicloud~eu-west-1",
  AlicloudEuWest2 = "alicloud~eu-west-2",
  AlicloudEuWest3 = "alicloud~eu-west-3",
  AlicloudMeCentral1 = "alicloud~me-central-1",
  AlicloudMeEast1 = "alicloud~me-east-1",
  AlicloudNaSouth1 = "alicloud~na-south-1",
  AlicloudSaEast1 = "alicloud~sa-east-1",
  AlicloudUsEast1 = "alicloud~us-east-1",
  AlicloudUsWest1 = "alicloud~us-west-1",
  AwsAfSouth1 = "aws~af-south-1",
  AwsApEast1 = "aws~ap-east-1",
  AwsApEast2 = "aws~ap-east-2",
  AwsApNortheast1 = "aws~ap-northeast-1",
  AwsApNortheast2 = "aws~ap-northeast-2",
  AwsApNortheast3 = "aws~ap-northeast-3",
  AwsApSouth1 = "aws~ap-south-1",
  AwsApSouth2 = "aws~ap-south-2",
  AwsApSoutheast1 = "aws~ap-southeast-1",
  AwsApSoutheast2 = "aws~ap-southeast-2",
  AwsApSoutheast3 = "aws~ap-southeast-3",
  AwsApSoutheast4 = "aws~ap-southeast-4",
  AwsApSoutheast5 = "aws~ap-southeast-5",
  AwsApSoutheast6 = "aws~ap-southeast-6",
  AwsApSoutheast7 = "aws~ap-southeast-7",
  AwsCaCentral1 = "aws~ca-central-1",
  AwsCaWest1 = "aws~ca-west-1",
  AwsEuCentral1 = "aws~eu-central-1",
  AwsEuCentral2 = "aws~eu-central-2",
  AwsEuNorth1 = "aws~eu-north-1",
  AwsEuSouth1 = "aws~eu-south-1",
  AwsEuSouth2 = "aws~eu-south-2",
  AwsEuWest1 = "aws~eu-west-1",
  AwsEuWest2 = "aws~eu-west-2",
  AwsEuWest3 = "aws~eu-west-3",
  AwsIlCentral1 = "aws~il-central-1",
  AwsMeCentral1 = "aws~me-central-1",
  AwsMxCentral1 = "aws~mx-central-1",
  AwsSaEast1 = "aws~sa-east-1",
  AwsUsEast1 = "aws~us-east-1",
  AwsUsEast2 = "aws~us-east-2",
  AwsUsWest1 = "aws~us-west-1",
  AwsUsWest2 = "aws~us-west-2",
  AzureAustraliacentral = "azure~australiacentral",
  AzureAustraliacentral2 = "azure~australiacentral2",
  AzureAustraliaeast = "azure~australiaeast",
  AzureAustraliasoutheast = "azure~australiasoutheast",
  AzureAustriaeast = "azure~austriaeast",
  AzureBelgiumcentral = "azure~belgiumcentral",
  AzureBrazilsouth = "azure~brazilsouth",
  AzureBrazilsoutheast = "azure~brazilsoutheast",
  AzureCanadacentral = "azure~canadacentral",
  AzureCanadaeast = "azure~canadaeast",
  AzureCentralindia = "azure~centralindia",
  AzureCentralus = "azure~centralus",
  AzureCentraluseuap = "azure~centraluseuap",
  AzureChilecentral = "azure~chilecentral",
  AzureDenmarkeast = "azure~denmarkeast",
  AzureEastasia = "azure~eastasia",
  AzureEastus = "azure~eastus",
  AzureEastus2 = "azure~eastus2",
  AzureEastus2Euap = "azure~eastus2euap",
  AzureFrancecentral = "azure~francecentral",
  AzureFrancesouth = "azure~francesouth",
  AzureGermanynorth = "azure~germanynorth",
  AzureGermanywestcentral = "azure~germanywestcentral",
  AzureIndiasouthcentral = "azure~indiasouthcentral",
  AzureIndonesiacentral = "azure~indonesiacentral",
  AzureIsraelcentral = "azure~israelcentral",
  AzureItalynorth = "azure~italynorth",
  AzureJapaneast = "azure~japaneast",
  AzureJapanwest = "azure~japanwest",
  AzureJioindiacentral = "azure~jioindiacentral",
  AzureJioindiawest = "azure~jioindiawest",
  AzureKoreacentral = "azure~koreacentral",
  AzureKoreasouth = "azure~koreasouth",
  AzureMalaysiawest = "azure~malaysiawest",
  AzureMexicocentral = "azure~mexicocentral",
  AzureNewzealandnorth = "azure~newzealandnorth",
  AzureNorthcentralus = "azure~northcentralus",
  AzureNortheurope = "azure~northeurope",
  AzureNorwayeast = "azure~norwayeast",
  AzureNorwaywest = "azure~norwaywest",
  AzurePolandcentral = "azure~polandcentral",
  AzureQatarcentral = "azure~qatarcentral",
  AzureSouthafricanorth = "azure~southafricanorth",
  AzureSouthafricawest = "azure~southafricawest",
  AzureSouthcentralus = "azure~southcentralus",
  AzureSoutheastasia = "azure~southeastasia",
  AzureSoutheastasia3 = "azure~southeastasia3",
  AzureSouthindia = "azure~southindia",
  AzureSpaincentral = "azure~spaincentral",
  AzureSwedencentral = "azure~swedencentral",
  AzureSwitzerlandnorth = "azure~switzerlandnorth",
  AzureSwitzerlandwest = "azure~switzerlandwest",
  AzureTaiwannorth = "azure~taiwannorth",
  AzureUaecentral = "azure~uaecentral",
  AzureUaenorth = "azure~uaenorth",
  AzureUksouth = "azure~uksouth",
  AzureUkwest = "azure~ukwest",
  AzureWestcentralus = "azure~westcentralus",
  AzureWesteurope = "azure~westeurope",
  AzureWestindia = "azure~westindia",
  AzureWestus = "azure~westus",
  AzureWestus2 = "azure~westus2",
  AzureWestus3 = "azure~westus3",
  Gcp1000 = "gcp~1000",
  Gcp1100 = "gcp~1100",
  Gcp1210 = "gcp~1210",
  Gcp1220 = "gcp~1220",
  Gcp1230 = "gcp~1230",
  Gcp1250 = "gcp~1250",
  Gcp1260 = "gcp~1260",
  Gcp1270 = "gcp~1270",
  Gcp1280 = "gcp~1280",
  Gcp1290 = "gcp~1290",
  Gcp1300 = "gcp~1300",
  Gcp1310 = "gcp~1310",
  Gcp1320 = "gcp~1320",
  Gcp1330 = "gcp~1330",
  Gcp1340 = "gcp~1340",
  Gcp1350 = "gcp~1350",
  Gcp1360 = "gcp~1360",
  Gcp1370 = "gcp~1370",
  Gcp1380 = "gcp~1380",
  Gcp1390 = "gcp~1390",
  Gcp1410 = "gcp~1410",
  Gcp1420 = "gcp~1420",
  Gcp1430 = "gcp~1430",
  Gcp1440 = "gcp~1440",
  Gcp1450 = "gcp~1450",
  Gcp1460 = "gcp~1460",
  Gcp1470 = "gcp~1470",
  Gcp1480 = "gcp~1480",
  Gcp1490 = "gcp~1490",
  Gcp1510 = "gcp~1510",
  Gcp1520 = "gcp~1520",
  Gcp1530 = "gcp~1530",
  Gcp1540 = "gcp~1540",
  Gcp1550 = "gcp~1550",
  Gcp1560 = "gcp~1560",
  Gcp1570 = "gcp~1570",
  Gcp1580 = "gcp~1580",
  Gcp1590 = "gcp~1590",
  Gcp1600 = "gcp~1600",
  Gcp1610 = "gcp~1610",
  Gcp1640 = "gcp~1640",
  Gcp1650 = "gcp~1650",
  Gcp1680 = "gcp~1680",
  HcloudAsh = "hcloud~ash",
  HcloudFsn1 = "hcloud~fsn1",
  HcloudHel1 = "hcloud~hel1",
  HcloudHil = "hcloud~hil",
  HcloudNbg1 = "hcloud~nbg1",
  HcloudSin = "hcloud~sin",
  OciEuFrankfurt1 = "oci~eu-frankfurt-1",
  OciUsAshburn1 = "oci~us-ashburn-1",
  OciUsPhoenix1 = "oci~us-phoenix-1",
  OvhAPSOUTHMUM = "ovh~AP-SOUTH-MUM",
  OvhAPSOUTHMUM1 = "ovh~AP-SOUTH-MUM-1",
  OvhAPSOUTHEASTSYD2 = "ovh~AP-SOUTHEAST-SYD-2",
  OvhBHS = "ovh~BHS",
  OvhBHS5 = "ovh~BHS5",
  OvhDE = "ovh~DE",
  OvhDE1 = "ovh~DE1",
  OvhEUSOUTHMIL = "ovh~EU-SOUTH-MIL",
  OvhEUWESTPAR = "ovh~EU-WEST-PAR",
  OvhGRA = "ovh~GRA",
  OvhGRA11 = "ovh~GRA11",
  OvhGRA7 = "ovh~GRA7",
  OvhGRA9 = "ovh~GRA9",
  OvhRBX = "ovh~RBX",
  OvhRBXA = "ovh~RBX-A",
  OvhSBG = "ovh~SBG",
  OvhSBG5 = "ovh~SBG5",
  OvhSBG7 = "ovh~SBG7",
  OvhSGP = "ovh~SGP",
  OvhSGP1 = "ovh~SGP1",
  OvhSYD = "ovh~SYD",
  OvhSYD1 = "ovh~SYD1",
  OvhUK = "ovh~UK",
  OvhUK1 = "ovh~UK1",
  OvhWAW = "ovh~WAW",
  OvhWAW1 = "ovh~WAW1",
  UpcloudAuSyd1 = "upcloud~au-syd1",
  UpcloudDeFra1 = "upcloud~de-fra1",
  UpcloudDkCph1 = "upcloud~dk-cph1",
  UpcloudEsMad1 = "upcloud~es-mad1",
  UpcloudFiHel1 = "upcloud~fi-hel1",
  UpcloudFiHel2 = "upcloud~fi-hel2",
  UpcloudNlAms1 = "upcloud~nl-ams1",
  UpcloudNoSvg1 = "upcloud~no-svg1",
  UpcloudPlWaw1 = "upcloud~pl-waw1",
  UpcloudSePit1 = "upcloud~se-pit1",
  UpcloudSeSto1 = "upcloud~se-sto1",
  UpcloudSgSin1 = "upcloud~sg-sin1",
  UpcloudUkLon1 = "upcloud~uk-lon1",
  UpcloudUsChi1 = "upcloud~us-chi1",
  UpcloudUsNyc1 = "upcloud~us-nyc1",
  UpcloudUsSjo1 = "upcloud~us-sjo1",
  VultrAms = "vultr~ams",
  VultrAtl = "vultr~atl",
  VultrBlr = "vultr~blr",
  VultrBom = "vultr~bom",
  VultrCdg = "vultr~cdg",
  VultrDel = "vultr~del",
  VultrDfw = "vultr~dfw",
  VultrEwr = "vultr~ewr",
  VultrFra = "vultr~fra",
  VultrHnl = "vultr~hnl",
  VultrIcn = "vultr~icn",
  VultrItm = "vultr~itm",
  VultrJnb = "vultr~jnb",
  VultrLax = "vultr~lax",
  VultrLhr = "vultr~lhr",
  VultrMad = "vultr~mad",
  VultrMan = "vultr~man",
  VultrMel = "vultr~mel",
  VultrMex = "vultr~mex",
  VultrMia = "vultr~mia",
  VultrMxp = "vultr~mxp",
  VultrNrt = "vultr~nrt",
  VultrOrd = "vultr~ord",
  VultrSao = "vultr~sao",
  VultrScl = "vultr~scl",
  VultrSea = "vultr~sea",
  VultrSgp = "vultr~sgp",
  VultrSjc = "vultr~sjc",
  VultrSto = "vultr~sto",
  VultrSyd = "vultr~syd",
  VultrTlv = "vultr~tlv",
  VultrWaw = "vultr~waw",
  VultrYto = "vultr~yto",
}

/**
 * TrafficDirection
 * Direction of the network traffic.
 */
export enum TrafficDirection {
  Inbound = "inbound",
  Outbound = "outbound",
}

/**
 * StorageType
 * Type of a storage, e.g. HDD or SSD.
 */
export enum StorageType {
  Hdd = "hdd",
  Ssd = "ssd",
  NvmeSsd = "nvme ssd",
}

/**
 * Status
 * Last known status of a record.
 *
 * The docstrings of the values are shown to end-users (e.g. in the API and
 * on the website), so keep those to what a status means, and document here
 * how the statuses are set:
 *
 * - `ACTIVE` and `INACTIVE` are valid for all tables. Records returned by
 *   the vendor or defined in code are `ACTIVE`. Records no longer returned
 *   or defined are set to `INACTIVE` by `pull`, as well as records missing
 *   from the source by `sync`.
 * - `PLANNED_FOR_RETIREMENT` and `RETIRED` are only valid for Server and
 *   Database, and are set only from explicit vendor signals. These are kept
 *   by `pull` when the record is no longer returned by the vendor.
 * - `ARCHIVED` is valid for all tables. It is set only from the
 *   [archive rules][sc_crawler.archive_rules] by `pull` and `sync`, also for
 *   child records (e.g. prices of a region), and archived records are not
 *   updated afterwards. It is our decision on the identity of a record,
 *   never a vendor signal: end of sale is `RETIRED`, and records no longer
 *   returned by a vendor are `INACTIVE`.
 */
export enum Status {
  Active = "active",
  Inactive = "inactive",
  PlannedForRetirement = "planned-for-retirement",
  Retired = "retired",
  Archived = "archived",
}

/** StatsTable */
export enum StatsTable {
  Vendors = "vendors",
  Regions = "regions",
  Zones = "zones",
  Servers = "servers",
  ServerPrices = "server_prices",
  Storages = "storages",
  StoragePrices = "storage_prices",
  TrafficPrices = "traffic_prices",
  Ipv4Prices = "ipv4_prices",
  Databases = "databases",
  DatabasePrices = "database_prices",
  DatabaseStorages = "database_storages",
  DatabaseStoragePrices = "database_storage_prices",
  BenchmarkScores = "benchmark_scores",
}

/** ServerColumns */
export enum ServerColumns {
  VendorId = "vendor_id",
  ServerId = "server_id",
  Name = "name",
  ApiReference = "api_reference",
  ApiReferenceObject = "api_reference_object",
  DisplayName = "display_name",
  Description = "description",
  Family = "family",
  Series = "series",
  Vcpus = "vcpus",
  Hypervisor = "hypervisor",
  CpuAllocation = "cpu_allocation",
  CpuCores = "cpu_cores",
  CpuSpeed = "cpu_speed",
  CpuArchitecture = "cpu_architecture",
  CpuManufacturer = "cpu_manufacturer",
  CpuFamily = "cpu_family",
  CpuModel = "cpu_model",
  CpuL1DCache = "cpu_l1d_cache",
  CpuL1DCacheTotal = "cpu_l1d_cache_total",
  CpuL1ICache = "cpu_l1i_cache",
  CpuL1ICacheTotal = "cpu_l1i_cache_total",
  CpuL2Cache = "cpu_l2_cache",
  CpuL2CacheTotal = "cpu_l2_cache_total",
  CpuL3Cache = "cpu_l3_cache",
  CpuL3CacheTotal = "cpu_l3_cache_total",
  CpuFlags = "cpu_flags",
  Cpus = "cpus",
  Ecpus = "ecpus",
  Scalability = "scalability",
  HwVirt = "hw_virt",
  MemoryAmount = "memory_amount",
  MemoryAmountActual = "memory_amount_actual",
  MemoryGeneration = "memory_generation",
  MemorySpeed = "memory_speed",
  MemoryEcc = "memory_ecc",
  AcceleratorCount = "accelerator_count",
  AcceleratorMemoryMin = "accelerator_memory_min",
  AcceleratorMemoryTotal = "accelerator_memory_total",
  AcceleratorType = "accelerator_type",
  AcceleratorManufacturer = "accelerator_manufacturer",
  AcceleratorFamily = "accelerator_family",
  AcceleratorModel = "accelerator_model",
  Accelerators = "accelerators",
  StorageSize = "storage_size",
  StorageType = "storage_type",
  Storages = "storages",
  StorageReadIopsMax = "storage_read_iops_max",
  StorageWriteIopsMax = "storage_write_iops_max",
  StorageReadThroughputMax = "storage_read_throughput_max",
  StorageWriteThroughputMax = "storage_write_throughput_max",
  CompatibleStorageIds = "compatible_storage_ids",
  BootableStorageIds = "bootable_storage_ids",
  NetworkSpeedBaseline = "network_speed_baseline",
  NetworkSpeedMax = "network_speed_max",
  NetworkStorageSpeedBaseline = "network_storage_speed_baseline",
  NetworkStorageSpeedMax = "network_storage_speed_max",
  InboundTraffic = "inbound_traffic",
  OutboundTraffic = "outbound_traffic",
  Ipv4 = "ipv4",
  AverageTimeToStart = "average_time_to_start",
  RetirementDate = "retirement_date",
  Status = "status",
  ObservedAt = "observed_at",
}

/**
 * ResourceType
 * Kind of resource a benchmark score refers to.
 */
export enum ResourceType {
  Server = "server",
  Database = "database",
}

/** Regions */
export enum Regions {
  Value1000 = "1000",
  Value1100 = "1100",
  Value1210 = "1210",
  Value1220 = "1220",
  Value1230 = "1230",
  Value1250 = "1250",
  Value1260 = "1260",
  Value1270 = "1270",
  Value1280 = "1280",
  Value1290 = "1290",
  Value1300 = "1300",
  Value1310 = "1310",
  Value1320 = "1320",
  Value1330 = "1330",
  Value1340 = "1340",
  Value1350 = "1350",
  Value1360 = "1360",
  Value1370 = "1370",
  Value1380 = "1380",
  Value1390 = "1390",
  Value1410 = "1410",
  Value1420 = "1420",
  Value1430 = "1430",
  Value1440 = "1440",
  Value1450 = "1450",
  Value1460 = "1460",
  Value1470 = "1470",
  Value1480 = "1480",
  Value1490 = "1490",
  Value1510 = "1510",
  Value1520 = "1520",
  Value1530 = "1530",
  Value1540 = "1540",
  Value1550 = "1550",
  Value1560 = "1560",
  Value1570 = "1570",
  Value1580 = "1580",
  Value1590 = "1590",
  Value1600 = "1600",
  Value1610 = "1610",
  Value1640 = "1640",
  Value1650 = "1650",
  Value1680 = "1680",
  AfSouth1 = "af-south-1",
  Ams = "ams",
  ApEast1 = "ap-east-1",
  ApEast2 = "ap-east-2",
  ApNortheast1 = "ap-northeast-1",
  ApNortheast2 = "ap-northeast-2",
  ApNortheast3 = "ap-northeast-3",
  ApSouth1 = "ap-south-1",
  ApSouth2 = "ap-south-2",
  ApSoutheast1 = "ap-southeast-1",
  ApSoutheast2 = "ap-southeast-2",
  ApSoutheast3 = "ap-southeast-3",
  ApSoutheast4 = "ap-southeast-4",
  ApSoutheast5 = "ap-southeast-5",
  ApSoutheast6 = "ap-southeast-6",
  ApSoutheast7 = "ap-southeast-7",
  ApSoutheast8 = "ap-southeast-8",
  APSOUTHEASTSYD2 = "AP-SOUTHEAST-SYD-2",
  APSOUTHMUM = "AP-SOUTH-MUM",
  APSOUTHMUM1 = "AP-SOUTH-MUM-1",
  Ash = "ash",
  Atl = "atl",
  Australiacentral = "australiacentral",
  Australiacentral2 = "australiacentral2",
  Australiaeast = "australiaeast",
  Australiasoutheast = "australiasoutheast",
  Austriaeast = "austriaeast",
  AuSyd1 = "au-syd1",
  Belgiumcentral = "belgiumcentral",
  BHS = "BHS",
  BHS5 = "BHS5",
  Blr = "blr",
  Bom = "bom",
  Brazilsouth = "brazilsouth",
  Brazilsoutheast = "brazilsoutheast",
  CaCentral1 = "ca-central-1",
  Canadacentral = "canadacentral",
  Canadaeast = "canadaeast",
  CaWest1 = "ca-west-1",
  Cdg = "cdg",
  Centralindia = "centralindia",
  Centralus = "centralus",
  Centraluseuap = "centraluseuap",
  Chilecentral = "chilecentral",
  CnBeijing = "cn-beijing",
  CnChengdu = "cn-chengdu",
  CnGuangzhou = "cn-guangzhou",
  CnHangzhou = "cn-hangzhou",
  CnHeyuan = "cn-heyuan",
  CnHongkong = "cn-hongkong",
  CnHuhehaote = "cn-huhehaote",
  CnQingdao = "cn-qingdao",
  CnShanghai = "cn-shanghai",
  CnShenzhen = "cn-shenzhen",
  CnWuhanLr = "cn-wuhan-lr",
  CnWulanchabu = "cn-wulanchabu",
  CnZhangjiakou = "cn-zhangjiakou",
  CnZhongwei = "cn-zhongwei",
  DE = "DE",
  DE1 = "DE1",
  DeFra1 = "de-fra1",
  Del = "del",
  Denmarkeast = "denmarkeast",
  Dfw = "dfw",
  DkCph1 = "dk-cph1",
  Eastasia = "eastasia",
  Eastus = "eastus",
  Eastus2 = "eastus2",
  Eastus2Euap = "eastus2euap",
  EsMad1 = "es-mad1",
  EuCentral1 = "eu-central-1",
  EuCentral2 = "eu-central-2",
  EuFrankfurt1 = "eu-frankfurt-1",
  EuNorth1 = "eu-north-1",
  EuSouth1 = "eu-south-1",
  EuSouth2 = "eu-south-2",
  EUSOUTHMIL = "EU-SOUTH-MIL",
  EuWest1 = "eu-west-1",
  EuWest2 = "eu-west-2",
  EuWest3 = "eu-west-3",
  EUWESTPAR = "EU-WEST-PAR",
  Ewr = "ewr",
  FiHel1 = "fi-hel1",
  FiHel2 = "fi-hel2",
  Fra = "fra",
  Francecentral = "francecentral",
  Francesouth = "francesouth",
  Fsn1 = "fsn1",
  Germanynorth = "germanynorth",
  Germanywestcentral = "germanywestcentral",
  GRA = "GRA",
  GRA11 = "GRA11",
  GRA7 = "GRA7",
  GRA9 = "GRA9",
  Hel1 = "hel1",
  Hil = "hil",
  Hnl = "hnl",
  Icn = "icn",
  IlCentral1 = "il-central-1",
  Indiasouthcentral = "indiasouthcentral",
  Indonesiacentral = "indonesiacentral",
  Israelcentral = "israelcentral",
  Italynorth = "italynorth",
  Itm = "itm",
  Japaneast = "japaneast",
  Japanwest = "japanwest",
  Jioindiacentral = "jioindiacentral",
  Jioindiawest = "jioindiawest",
  Jnb = "jnb",
  Koreacentral = "koreacentral",
  Koreasouth = "koreasouth",
  Lax = "lax",
  Lhr = "lhr",
  Mad = "mad",
  Malaysiawest = "malaysiawest",
  Man = "man",
  MeCentral1 = "me-central-1",
  MeEast1 = "me-east-1",
  Mel = "mel",
  Mex = "mex",
  Mexicocentral = "mexicocentral",
  Mia = "mia",
  MxCentral1 = "mx-central-1",
  Mxp = "mxp",
  NaSouth1 = "na-south-1",
  Nbg1 = "nbg1",
  Newzealandnorth = "newzealandnorth",
  NlAms1 = "nl-ams1",
  Northcentralus = "northcentralus",
  Northeurope = "northeurope",
  Norwayeast = "norwayeast",
  Norwaywest = "norwaywest",
  NoSvg1 = "no-svg1",
  Nrt = "nrt",
  Ord = "ord",
  PlWaw1 = "pl-waw1",
  Polandcentral = "polandcentral",
  Qatarcentral = "qatarcentral",
  RBX = "RBX",
  RBXA = "RBX-A",
  SaEast1 = "sa-east-1",
  Sao = "sao",
  SBG = "SBG",
  SBG5 = "SBG5",
  SBG7 = "SBG7",
  Scl = "scl",
  Sea = "sea",
  SePit1 = "se-pit1",
  SeSto1 = "se-sto1",
  Sgp = "sgp",
  SGP = "SGP",
  SGP1 = "SGP1",
  SgSin1 = "sg-sin1",
  Sin = "sin",
  Sjc = "sjc",
  Southafricanorth = "southafricanorth",
  Southafricawest = "southafricawest",
  Southcentralus = "southcentralus",
  Southeastasia = "southeastasia",
  Southeastasia3 = "southeastasia3",
  Southindia = "southindia",
  Spaincentral = "spaincentral",
  Sto = "sto",
  Swedencentral = "swedencentral",
  Switzerlandnorth = "switzerlandnorth",
  Switzerlandwest = "switzerlandwest",
  Syd = "syd",
  SYD = "SYD",
  SYD1 = "SYD1",
  Taiwannorth = "taiwannorth",
  Tlv = "tlv",
  Uaecentral = "uaecentral",
  Uaenorth = "uaenorth",
  UK = "UK",
  UK1 = "UK1",
  UkLon1 = "uk-lon1",
  Uksouth = "uksouth",
  Ukwest = "ukwest",
  UsAshburn1 = "us-ashburn-1",
  UsChi1 = "us-chi1",
  UsEast1 = "us-east-1",
  UsEast2 = "us-east-2",
  UsNyc1 = "us-nyc1",
  UsPhoenix1 = "us-phoenix-1",
  UsSjo1 = "us-sjo1",
  UsWest1 = "us-west-1",
  UsWest2 = "us-west-2",
  Waw = "waw",
  WAW = "WAW",
  WAW1 = "WAW1",
  Westcentralus = "westcentralus",
  Westeurope = "westeurope",
  Westindia = "westindia",
  Westus = "westus",
  Westus2 = "westus2",
  Westus3 = "westus3",
  Yto = "yto",
}

/**
 * PriceUnit
 * Supported units for the price tables.
 */
export enum PriceUnit {
  Year = "year",
  Month = "month",
  Hour = "hour",
  GiB = "GiB",
  GB = "GB",
  GBMonth = "GB/month",
}

/**
 * OrderDir
 * Sort direction of the results.
 */
export enum OrderDir {
  Asc = "asc",
  Desc = "desc",
}

/**
 * Hypervisor
 * Hypervisor running the server, or none for bare metal servers.
 *
 * Set from the vendor API or the vendor's documentation, so a missing value
 * means unknown, not bare metal.
 */
export enum Hypervisor {
  KVM = "KVM",
  Xen = "Xen",
  Nitro = "Nitro",
  HyperV = "Hyper-V",
  BareMetal = "Bare metal",
}

/** GpuModels */
export enum GpuModels {
  A10 = "A10",
  A100 = "A100",
  A10G = "A10G",
  A16 = "A16",
  A40 = "A40",
  B200 = "B200",
  B300 = "B300",
  G59 = "G59",
  GB200 = "GB200",
  GB300 = "GB300",
  H100 = "H100",
  H200 = "H200",
  L20 = "L20",
  L4 = "L4",
  L40S = "L40S",
  M60 = "M60",
  MI300X = "MI300X",
  P100 = "P100",
  P4 = "P4",
  RTX5000 = "RTX 5000",
  RTXPRO4500 = "RTX PRO 4500",
  RTXPRO6000 = "RTX PRO 6000",
  Rubin = "Rubin",
  T4 = "T4",
  T4G = "T4G",
  V100 = "V100",
  V100S = "V100S",
  V620 = "V620",
  V710 = "V710",
}

/** GpuManufacturers */
export enum GpuManufacturers {
  AMD = "AMD",
  NVIDIA = "NVIDIA",
}

/** GpuFamilies */
export enum GpuFamilies {
  AdaLovelace = "Ada Lovelace",
  Ampere = "Ampere",
  Blackwell = "Blackwell",
  Hopper = "Hopper",
  Pascal = "Pascal",
  Turing = "Turing",
  Volta = "Volta",
}

/**
 * DdrGeneration
 * Generation of the DDR SDRAM.
 */
export enum DdrGeneration {
  DDR3 = "DDR3",
  DDR4 = "DDR4",
  DDR5 = "DDR5",
}

/**
 * DatabaseWireProtocol
 * Wire protocol for a managed database type.
 */
export enum DatabaseWireProtocol {
  Postgresql = "postgresql",
}

/**
 * DatabaseStorageScope
 * Scope of a managed database storage product.
 */
export enum DatabaseStorageScope {
  Data = "data",
  Backup = "backup",
}

/**
 * DatabaseSecurityFeature
 * Security capabilities supported by DBaaS providers.
 */
export enum DatabaseSecurityFeature {
  IpFiltering = "ip-filtering",
  PrivateNetwork = "private-network",
  NetworkPeering = "network-peering",
  IdentityBasedAuth = "identity-based-auth",
  ClientCertAuth = "client-cert-auth",
  EnforcedTls = "enforced-tls",
  CustomerManagedKeys = "customer-managed-keys",
  AuditLogging = "audit-logging",
}

/**
 * DatabaseHaStrategy
 * High availability replication strategy for a managed database type.
 */
export enum DatabaseHaStrategy {
  None = "none",
  PassiveStandby = "passive-standby",
  ReadableCluster = "readable-cluster",
  MultiMaster = "multi-master",
}

/**
 * DatabaseHaLevel
 * High availability level for a managed database type.
 */
export enum DatabaseHaLevel {
  None = "none",
  SingleZone = "single-zone",
  MultiZone = "multi-zone",
  MultiRegion = "multi-region",
}

/**
 * DatabaseEngine
 * Managed database engine.
 */
export enum DatabaseEngine {
  Postgresql = "postgresql",
}

/** CpuManufacturers */
export enum CpuManufacturers {
  AMD = "AMD",
  AWS = "AWS",
  Alibaba = "Alibaba",
  Ampere = "Ampere",
  Apple = "Apple",
  Hygon = "Hygon",
  Intel = "Intel",
}

/** CpuFlags */
export enum CpuFlags {
  Value3Dnowprefetch = "3dnowprefetch",
  Abm = "abm",
  Acpi = "acpi",
  Adx = "adx",
  Aes = "aes",
  Afp = "afp",
  AmdDcm = "amd_dcm",
  AmdIbpbRet = "amd_ibpb_ret",
  AmdLbrPmcFreeze = "amd_lbr_pmc_freeze",
  AmdLbrV2 = "amd_lbr_v2",
  AmdPpin = "amd_ppin",
  AmxBf16 = "amx_bf16",
  AmxInt8 = "amx_int8",
  AmxTile = "amx_tile",
  Aperfmperf = "aperfmperf",
  Apic = "apic",
  Arat = "arat",
  ArchCapabilities = "arch_capabilities",
  ArchLbr = "arch_lbr",
  ArchPerfmon = "arch_perfmon",
  Art = "art",
  Asimd = "asimd",
  Asimddp = "asimddp",
  Asimdfhm = "asimdfhm",
  Asimdhp = "asimdhp",
  Asimdrdm = "asimdrdm",
  Atomics = "atomics",
  Avic = "avic",
  Avx = "avx",
  Avx2 = "avx2",
  Avx512Bf16 = "avx512_bf16",
  Avx512Bitalg = "avx512_bitalg",
  Avx512Fp16 = "avx512_fp16",
  Avx512Vbmi2 = "avx512_vbmi2",
  Avx512Vnni = "avx512_vnni",
  Avx512Vp2Intersect = "avx512_vp2intersect",
  Avx512Vpopcntdq = "avx512_vpopcntdq",
  Avx512Bw = "avx512bw",
  Avx512Cd = "avx512cd",
  Avx512Dq = "avx512dq",
  Avx512F = "avx512f",
  Avx512Ifma = "avx512ifma",
  Avx512Vbmi = "avx512vbmi",
  Avx512Vl = "avx512vl",
  AvxVnni = "avx_vnni",
  Bf16 = "bf16",
  Bmi1 = "bmi1",
  Bmi2 = "bmi2",
  Bpext = "bpext",
  Brs = "brs",
  Bti = "bti",
  Bts = "bts",
  BusLockDetect = "bus_lock_detect",
  CatL2 = "cat_l2",
  CatL3 = "cat_l3",
  CdpL2 = "cdp_l2",
  CdpL3 = "cdp_l3",
  Cldemote = "cldemote",
  Clflush = "clflush",
  Clflushopt = "clflushopt",
  Clwb = "clwb",
  Clzero = "clzero",
  Cmov = "cmov",
  CmpLegacy = "cmp_legacy",
  ConstantTsc = "constant_tsc",
  Cpb = "cpb",
  Cppc = "cppc",
  Cpuid = "cpuid",
  CpuidFault = "cpuid_fault",
  Cqm = "cqm",
  CqmLlc = "cqm_llc",
  CqmMbmLocal = "cqm_mbm_local",
  CqmMbmTotal = "cqm_mbm_total",
  CqmOccupLlc = "cqm_occup_llc",
  Cr8Legacy = "cr8_legacy",
  Crc32 = "crc32",
  Cx16 = "cx16",
  Cx8 = "cx8",
  Dca = "dca",
  Dcpodp = "dcpodp",
  Dcpop = "dcpop",
  De = "de",
  DebugSwap = "debug_swap",
  Decodeassists = "decodeassists",
  Dgh = "dgh",
  Dit = "dit",
  DsCpl = "ds_cpl",
  Dtes64 = "dtes64",
  Dtherm = "dtherm",
  Dts = "dts",
  Ecv = "ecv",
  Enqcmd = "enqcmd",
  Epb = "epb",
  Ept = "ept",
  EptAd = "ept_ad",
  Erms = "erms",
  Est = "est",
  Evtstrm = "evtstrm",
  Extapic = "extapic",
  ExtdApicid = "extd_apicid",
  F16C = "f16c",
  Fcma = "fcma",
  Flagm = "flagm",
  Flagm2 = "flagm2",
  Flexpriority = "flexpriority",
  FlushL1D = "flush_l1d",
  Flushbyasid = "flushbyasid",
  Fma = "fma",
  Fp = "fp",
  Fphp = "fphp",
  Fpu = "fpu",
  Frint = "frint",
  Fsgsbase = "fsgsbase",
  Fsrm = "fsrm",
  Fxsr = "fxsr",
  FxsrOpt = "fxsr_opt",
  Gfni = "gfni",
  Hfi = "hfi",
  Hle = "hle",
  Ht = "ht",
  HwPstate = "hw_pstate",
  Hwp = "hwp",
  HwpActWindow = "hwp_act_window",
  HwpEpp = "hwp_epp",
  HwpNotify = "hwp_notify",
  HwpPkgReq = "hwp_pkg_req",
  Hypervisor = "hypervisor",
  I8Mm = "i8mm",
  Ibpb = "ibpb",
  IbpbExitToUser = "ibpb_exit_to_user",
  Ibrs = "ibrs",
  IbrsEnhanced = "ibrs_enhanced",
  Ibs = "ibs",
  Ibt = "ibt",
  Ida = "ida",
  Ilrcpc = "ilrcpc",
  IntelPpin = "intel_ppin",
  IntelPt = "intel_pt",
  Invpcid = "invpcid",
  InvpcidSingle = "invpcid_single",
  Irperf = "irperf",
  Jscvt = "jscvt",
  La57 = "la57",
  LahfLm = "lahf_lm",
  Lbrv = "lbrv",
  Lm = "lm",
  Lrcpc = "lrcpc",
  Mba = "mba",
  Mca = "mca",
  Mce = "mce",
  MdClear = "md_clear",
  Misalignsse = "misalignsse",
  Mmx = "mmx",
  Mmxext = "mmxext",
  Monitor = "monitor",
  Movbe = "movbe",
  Movdir64B = "movdir64b",
  Movdiri = "movdiri",
  Mpx = "mpx",
  Msr = "msr",
  Mtrr = "mtrr",
  Mwaitx = "mwaitx",
  NonstopTsc = "nonstop_tsc",
  Nopl = "nopl",
  Npt = "npt",
  NripSave = "nrip_save",
  Nx = "nx",
  Ospke = "ospke",
  Osvw = "osvw",
  OverflowRecov = "overflow_recov",
  Paca = "paca",
  Pacg = "pacg",
  Pae = "pae",
  Pat = "pat",
  Pausefilter = "pausefilter",
  Pbe = "pbe",
  Pcid = "pcid",
  Pclmulqdq = "pclmulqdq",
  Pconfig = "pconfig",
  Pdcm = "pdcm",
  Pdpe1Gb = "pdpe1gb",
  Pebs = "pebs",
  PerfctrCore = "perfctr_core",
  PerfctrLlc = "perfctr_llc",
  PerfctrNb = "perfctr_nb",
  PerfmonV2 = "perfmon_v2",
  Pfthreshold = "pfthreshold",
  Pge = "pge",
  Pku = "pku",
  Pln = "pln",
  Pmull = "pmull",
  Pni = "pni",
  Popcnt = "popcnt",
  Pse = "pse",
  Pse36 = "pse36",
  Pti = "pti",
  Pts = "pts",
  Rapl = "rapl",
  Rdpid = "rdpid",
  Rdpru = "rdpru",
  Rdrand = "rdrand",
  Rdseed = "rdseed",
  RdtA = "rdt_a",
  Rdtscp = "rdtscp",
  RepGood = "rep_good",
  Rng = "rng",
  Rtm = "rtm",
  Sb = "sb",
  Sdbg = "sdbg",
  Sep = "sep",
  Serialize = "serialize",
  Sev = "sev",
  SevEs = "sev_es",
  SevSnp = "sev_snp",
  Sgx = "sgx",
  SgxLc = "sgx_lc",
  Sha1 = "sha1",
  Sha2 = "sha2",
  Sha3 = "sha3",
  Sha512 = "sha512",
  ShaNi = "sha_ni",
  Skinit = "skinit",
  Sm3 = "sm3",
  Sm4 = "sm4",
  Smap = "smap",
  Smca = "smca",
  Smep = "smep",
  Smx = "smx",
  SplitLockDetect = "split_lock_detect",
  SrsoUserKernelNo = "srso_user_kernel_no",
  Ss = "ss",
  Ssbd = "ssbd",
  Ssbs = "ssbs",
  Sse = "sse",
  Sse2 = "sse2",
  Sse41 = "sse4_1",
  Sse42 = "sse4_2",
  Sse4A = "sse4a",
  Ssse3 = "ssse3",
  Stibp = "stibp",
  Succor = "succor",
  Sve = "sve",
  Sve2 = "sve2",
  Sveaes = "sveaes",
  Svebf16 = "svebf16",
  Svebitperm = "svebitperm",
  Svei8Mm = "svei8mm",
  Svepmull = "svepmull",
  Svesha3 = "svesha3",
  Svesm4 = "svesm4",
  Svm = "svm",
  SvmLock = "svm_lock",
  Syscall = "syscall",
  Tce = "tce",
  Tm = "tm",
  Tm2 = "tm2",
  Tme = "tme",
  Topoext = "topoext",
  TprShadow = "tpr_shadow",
  Tsc = "tsc",
  TscAdjust = "tsc_adjust",
  TscDeadlineTimer = "tsc_deadline_timer",
  TscKnownFreq = "tsc_known_freq",
  TscReliable = "tsc_reliable",
  TscScale = "tsc_scale",
  Tsxldtrk = "tsxldtrk",
  Umip = "umip",
  Uscat = "uscat",
  UserShstk = "user_shstk",
  VSpecCtrl = "v_spec_ctrl",
  VVmsaveVmload = "v_vmsave_vmload",
  Vaes = "vaes",
  Vgif = "vgif",
  VmcbClean = "vmcb_clean",
  Vme = "vme",
  Vmmcall = "vmmcall",
  Vmx = "vmx",
  Vnmi = "vnmi",
  Vpclmulqdq = "vpclmulqdq",
  Vpid = "vpid",
  Waitpkg = "waitpkg",
  Wbnoinvd = "wbnoinvd",
  Wdt = "wdt",
  Wfxt = "wfxt",
  X2Apic = "x2apic",
  X2Avic = "x2avic",
  Xgetbv1 = "xgetbv1",
  Xsave = "xsave",
  Xsavec = "xsavec",
  Xsaveerptr = "xsaveerptr",
  Xsaveopt = "xsaveopt",
  Xsaves = "xsaves",
  Xtopology = "xtopology",
  Xtpr = "xtpr",
}

/** CpuFamilies */
export enum CpuFamilies {
  ARMv8 = "ARMv8",
  ARMv9 = "ARMv9",
  Altra = "Altra",
  AmpereAltra = "Ampere Altra",
  AmpereOne = "AmpereOne",
  AmpereOneM = "AmpereOne-M",
  EPYC = "EPYC",
  Xeon = "Xeon",
  Yitian = "Yitian",
}

/**
 * CpuArchitecture
 * CPU architectures.
 */
export enum CpuArchitecture {
  Arm64 = "arm64",
  Arm64Mac = "arm64_mac",
  I386 = "i386",
  X8664 = "x86_64",
  X8664Mac = "x86_64_mac",
}

/**
 * CpuAllocation
 * CPU allocation methods at cloud vendors.
 */
export enum CpuAllocation {
  Shared = "Shared",
  Burstable = "Burstable",
  Dedicated = "Dedicated",
}

/** Countries */
export enum Countries {
  AE = "AE",
  AT = "AT",
  AU = "AU",
  BE = "BE",
  BH = "BH",
  BR = "BR",
  CA = "CA",
  CH = "CH",
  CL = "CL",
  CN = "CN",
  CO = "CO",
  DE = "DE",
  DK = "DK",
  ES = "ES",
  FI = "FI",
  FR = "FR",
  GB = "GB",
  HK = "HK",
  ID = "ID",
  IE = "IE",
  IL = "IL",
  IN = "IN",
  IT = "IT",
  JP = "JP",
  KR = "KR",
  MA = "MA",
  MX = "MX",
  MY = "MY",
  NL = "NL",
  NO = "NO",
  NZ = "NZ",
  PH = "PH",
  PL = "PL",
  QA = "QA",
  SA = "SA",
  SE = "SE",
  SG = "SG",
  TH = "TH",
  TW = "TW",
  US = "US",
  ZA = "ZA",
}

/** ComplianceFrameworks */
export enum ComplianceFrameworks {
  Hipaa = "hipaa",
  Iso27001 = "iso27001",
  Soc2T2 = "soc2t2",
}

/**
 * Category
 * Workload category for a cloud server type.
 */
export enum Category {
  GeneralPurpose = "General Purpose",
  ComputeOptimized = "Compute Optimized",
  MemoryOptimized = "Memory Optimized",
  StorageDatabase = "Storage & Database",
  GPUAccelerated = "GPU Accelerated",
  BurstableBudget = "Burstable & Budget",
}

/**
 * BestPriceAllocation
 * Controls how the server's "best price" is computed: use only spot prices, only on-demand prices, or the lowest available price from any allocation type.
 */
export enum BestPriceAllocation {
  ANY = "ANY",
  SPOT_ONLY = "SPOT_ONLY",
  ONDEMAND_ONLY = "ONDEMAND_ONLY",
  MONTHLY = "MONTHLY",
}

/**
 * BestDatabasePriceAllocation
 * Controls how the database's "best price" is computed: on-demand hourly, monthly, or the lowest available on-demand price.
 */
export enum BestDatabasePriceAllocation {
  ANY = "ANY",
  ONDEMAND_ONLY = "ONDEMAND_ONLY",
  MONTHLY = "MONTHLY",
}

/**
 * BenchmarkComponentNormalizationMethod
 * How each raw benchmark value is scaled to be comparable across benchmarks.
 */
export enum BenchmarkComponentNormalizationMethod {
  MedianRatio = "median_ratio",
}

/**
 * BenchmarkComponentMissingPolicy
 * What to do when a component has no usable measurement for a server.
 */
export enum BenchmarkComponentMissingPolicy {
  Ignore = "ignore",
  Penalize = "penalize",
  Require = "require",
}

/**
 * BenchmarkComponentAggregationMethod
 * How component benchmark scores are combined into one composite score.
 */
export enum BenchmarkComponentAggregationMethod {
  WeightedGeometricMean = "weighted_geometric_mean",
}

/** AsicModels */
export enum AsicModels {
  Inferentia = "Inferentia",
  Inferentia2 = "Inferentia2",
  QualcommAI100 = "Qualcomm AI100",
  Trainium = "Trainium",
  Trainium2 = "Trainium2",
  Trainium3 = "Trainium3",
  U30 = "U30",
  VirtexUltraScaleVU47P = "Virtex UltraScale+ (VU47P)",
  Tpu7 = "tpu7",
  V3 = "v3",
  V5E = "v5e",
  V5P = "v5p",
  V6E = "v6e",
  V7X = "v7x",
}

/** AsicManufacturers */
export enum AsicManufacturers {
  AWS = "AWS",
  Google = "Google",
  Qualcomm = "Qualcomm",
  Xilinx = "Xilinx",
}

/** AsicFamilies */
export enum AsicFamilies {
  TPU = "TPU",
}

/**
 * Allocation
 * Server allocation options.
 */
export enum Allocation {
  Ondemand = "ondemand",
  Reserved = "reserved",
  Spot = "spot",
}

/**
 * AcceleratorType
 * Type of a hardware accelerator, e.g. GPU or NPU.
 */
export enum AcceleratorType {
  GPU = "GPU",
  TPU = "TPU",
  NPU = "NPU",
  FPGA = "FPGA",
  VPU = "VPU",
}

/**
 * Accelerator
 * Hardware accelerator (e.g. GPU or TPU) details.
 */
export interface Accelerator {
  /** Manufacturer */
  manufacturer?: string | null;
  /** Family */
  family?: string | null;
  /** Model */
  model?: string | null;
  /** Memory */
  memory?: number | null;
  /** Firmware Version */
  firmware_version?: string | null;
  /** Bios Version */
  bios_version?: string | null;
  /** Graphics Clock */
  graphics_clock?: number | null;
  /** Sm Clock */
  sm_clock?: number | null;
  /** Mem Clock */
  mem_clock?: number | null;
  /** Video Clock */
  video_clock?: number | null;
}

/**
 * Benchmark
 * Benchmark scenario definitions.
 *
 * Attributes:
 *     benchmark_id (str): Unique identifier of a specific Benchmark.
 *     category (typing.Optional[str]): Category of the resource.
 *     subcategory (typing.Optional[str]): Subcategory of the benchmark within its category, e.g. the scope of an nvbandwidth test.
 *     source (typing.Union[sc_crawler.workload_profiles.MeasuredSource, sc_crawler.workload_profiles.ExtrapolatedSource, sc_crawler.workload_profiles.CompoundSource]): How the benchmark score is produced. A discriminated object keyed by 'kind': 'measured' (directly observed), 'extrapolated' (derived from this server's own measurements; carries 'derived_from' + 'note'), or 'compound' (aggregated across component benchmarks; carries 'aggregation', 'normalization', and the 'components' recipe).
 *     name (str): Human-friendly name.
 *     description (typing.Optional[str]): Short description.
 *     note (typing.Optional[str]): Optional caveat/comment on how to interpret the metric, surfaced as a warning/info badge (e.g. limited scaling on high vCPU counts, or independence from vCPU count). Null when there is nothing to flag.
 *     framework (str): The name of the benchmark framework/software/tool used.
 *     config_fields (dict): A dictionary of descriptions on the framework-specific config options, e.g. {"bandwidth": "Memory amount to use for compression in MB."}.
 *     environment_fields (dict): A dictionary of descriptions on the environment details recorded with the benchmark scores, e.g. {"kernel_version": "Linux kernel version of the server."}.
 *     measurement (typing.Optional[str]): The name of measurement recorded in the benchmark.
 *     unit (typing.Optional[str]): Optional unit of measurement for the benchmark score.
 *     higher_is_better (bool): If higher benchmark score means better performance, or vica versa.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface Benchmark {
  /**
   * Benchmark Id
   * Unique identifier of a specific Benchmark.
   */
  benchmark_id: string;
  /**
   * Category
   * Category of the resource.
   */
  category: string | null;
  /**
   * Subcategory
   * Subcategory of the benchmark within its category, e.g. the scope of an nvbandwidth test.
   */
  subcategory?: string | null;
  /**
   * Source
   * How the benchmark score is produced. A discriminated object keyed by 'kind': 'measured' (directly observed), 'extrapolated' (derived from this server's own measurements; carries 'derived_from' + 'note'), or 'compound' (aggregated across component benchmarks; carries 'aggregation', 'normalization', and the 'components' recipe).
   */
  source?: MeasuredSource | ExtrapolatedSource | CompoundSource;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Description
   * Short description.
   */
  description: string | null;
  /**
   * Note
   * Optional caveat/comment on how to interpret the metric, surfaced as a warning/info badge (e.g. limited scaling on high vCPU counts, or independence from vCPU count). Null when there is nothing to flag.
   */
  note?: string | null;
  /**
   * Framework
   * The name of the benchmark framework/software/tool used.
   */
  framework: string;
  /**
   * Config Fields
   * A dictionary of descriptions on the framework-specific config options, e.g. {"bandwidth": "Memory amount to use for compression in MB."}.
   * @default {}
   */
  config_fields?: Record<string, any>;
  /**
   * Environment Fields
   * A dictionary of descriptions on the environment details recorded with the benchmark scores, e.g. {"kernel_version": "Linux kernel version of the server."}.
   * @default {}
   */
  environment_fields?: Record<string, any>;
  /**
   * Measurement
   * The name of measurement recorded in the benchmark.
   */
  measurement?: string | null;
  /**
   * Unit
   * Optional unit of measurement for the benchmark score.
   */
  unit?: string | null;
  /**
   * Higher Is Better
   * If higher benchmark score means better performance, or vica versa.
   * @default true
   */
  higher_is_better?: boolean;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** BenchmarkConfig */
export interface BenchmarkConfig {
  /** Benchmark Id */
  benchmark_id: string;
  /** Config */
  config: string;
  /** Category */
  category?: string | null;
  /** Subcategory */
  subcategory?: string | null;
}

/**
 * BenchmarkEntry
 * A single benchmark component contributing to a workload profile score.
 */
export interface BenchmarkEntry {
  /** Benchmark Id */
  benchmark_id: string;
  /** Weight */
  weight: number;
  /** Label */
  label: string;
  /** Config Filter */
  config_filter?: Record<string, any> | null;
  /**
   * What to do when a component has no usable measurement for a server.
   * @default "ignore"
   */
  on_missing?: BenchmarkComponentMissingPolicy;
  /** Penalty */
  penalty?: number | null;
}

/**
 * BenchmarkHistogram
 * Histogram data for a benchmark score distribution.
 */
export interface BenchmarkHistogram {
  /**
   * Breakpoints
   * NUM_BINS + 1 boundary values defining the edges of each bucket
   */
  breakpoints: number[];
  /**
   * Counts
   * Number of scores falling in each bucket (length == len(breakpoints) - 1)
   */
  counts: number[];
}

/**
 * BenchmarkScore
 * Results of running Benchmark scenarios on Servers or managed Databases.
 *
 * Attributes:
 *     vendor_id (str): Reference to the Vendor.
 *     benchmark_id (str): Reference to the Benchmark.
 *     resource_type (ResourceType): Kind of resource the score refers to.
 *     resource_id (str): Reference to the resource (see resource_type).
 *     config (sc_crawler.table_fields.HashableDict | dict): Dictionary of config parameters of the specific benchmark, e.g. {"bandwidth": 4096}
 *     framework_version (typing.Optional[str]): The version of the benchmark tool used.
 *     environment (typing.Optional[dict]): Extensible environment details (e.g. kernel_version, database_engine_version).
 *     score (float): The resulting score of the benchmark.
 *     score_breakdown (typing.Optional[sc_crawler.table_fields.WorkloadScoreBreakdown]): Structured derivation of composite scores (e.g. workload profiles): per-component raw values, references, normalized values, weights, and coverage. Null for simple benchmark scores.
 *     note (typing.Optional[str]): Optional note, comment or context on the benchmark score.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface BenchmarkScore {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Benchmark Id
   * Reference to the Benchmark.
   */
  benchmark_id: string;
  /** Kind of resource the score refers to. */
  resource_type: ResourceType;
  /**
   * Resource Id
   * Reference to the resource (see resource_type).
   */
  resource_id: string;
  /**
   * Config
   * Dictionary of config parameters of the specific benchmark, e.g. {"bandwidth": 4096}
   * @default {}
   */
  config?: Record<string, any>;
  /**
   * Framework Version
   * The version of the benchmark tool used.
   */
  framework_version?: string | null;
  /**
   * Environment
   * Extensible environment details (e.g. kernel_version, database_engine_version).
   */
  environment?: Record<string, any> | null;
  /**
   * Score
   * The resulting score of the benchmark.
   */
  score: number;
  /** Structured derivation of composite scores (e.g. workload profiles): per-component raw values, references, normalized values, weights, and coverage. Null for simple benchmark scores. */
  score_breakdown?: WorkloadScoreBreakdown | null;
  /**
   * Note
   * Optional note, comment or context on the benchmark score.
   */
  note?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/**
 * BenchmarkScoreSnapshot
 * Columnar snapshot of the `benchmark_score` table.
 */
export interface BenchmarkScoreSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Benchmark Id
   * Reference to the Benchmark.
   */
  benchmark_id: string[];
  /**
   * Resource Type
   * Kind of resource the score refers to.
   */
  resource_type: ResourceType[];
  /**
   * Resource Id
   * Reference to the resource (see resource_type).
   */
  resource_id: string[];
  /**
   * Config
   * Dictionary of config parameters of the specific benchmark, e.g. {"bandwidth": 4096}
   */
  config: any[];
  /**
   * Framework Version
   * The version of the benchmark tool used.
   */
  framework_version: (string | null)[];
  /**
   * Environment
   * Extensible environment details (e.g. kernel_version, database_engine_version).
   */
  environment: (Record<string, any> | null)[];
  /**
   * Score
   * The resulting score of the benchmark.
   */
  score: number[];
  /**
   * Score Breakdown
   * Structured derivation of composite scores (e.g. workload profiles): per-component raw values, references, normalized values, weights, and coverage. Null for simple benchmark scores.
   */
  score_breakdown: (WorkloadScoreBreakdown | null)[];
  /**
   * Note
   * Optional note, comment or context on the benchmark score.
   */
  note: (string | null)[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * BenchmarkScoreStatsItem
 * Aggregate statistics and score distribution for a single benchmark.
 */
export interface BenchmarkScoreStatsItem {
  /**
   * Benchmark Id
   * Unique identifier of the benchmark
   */
  benchmark_id: string;
  /**
   * Name
   * Human-friendly name of the benchmark
   */
  name: string;
  /**
   * Description
   * Short description of the benchmark
   */
  description?: string | null;
  /**
   * Framework
   * The benchmark framework/software/tool used
   */
  framework: string;
  /**
   * Measurement
   * Name of the measurement recorded
   */
  measurement?: string | null;
  /**
   * Unit
   * Optional unit of measurement for the score
   */
  unit?: string | null;
  /**
   * Higher Is Better
   * Whether a higher score indicates better performance
   */
  higher_is_better: boolean;
  /**
   * Status
   * Benchmark status (e.g., 'ACTIVE', 'INACTIVE')
   */
  status: string;
  /**
   * Configs
   * Benchmark config fields enriched with example values. Keys come from Benchmark.config_fields; each value includes the original description plus an 'examples' list of unique observed config values.
   */
  configs?: Record<string, any>;
  /**
   * Count
   * Total number of active, non-null benchmark score records
   */
  count: number;
  /**
   * Count Servers
   * Number of distinct (vendor_id, server_id) pairs with scores
   */
  count_servers: number;
  /** Score distribution histogram; None when no scores are available */
  histogram?: BenchmarkHistogram | null;
}

/**
 * BenchmarkSnapshot
 * Columnar snapshot of the `benchmark` table.
 */
export interface BenchmarkSnapshot {
  /**
   * Benchmark Id
   * Unique identifier of a specific Benchmark.
   */
  benchmark_id: string[];
  /**
   * Category
   * Category of the resource.
   */
  category: (string | null)[];
  /**
   * Subcategory
   * Subcategory of the benchmark within its category, e.g. the scope of an nvbandwidth test.
   */
  subcategory: (string | null)[];
  /**
   * Source
   * How the benchmark score is produced. A discriminated object keyed by 'kind': 'measured' (directly observed), 'extrapolated' (derived from this server's own measurements; carries 'derived_from' + 'note'), or 'compound' (aggregated across component benchmarks; carries 'aggregation', 'normalization', and the 'components' recipe).
   */
  source: (MeasuredSource | ExtrapolatedSource | CompoundSource)[];
  /**
   * Name
   * Human-friendly name.
   */
  name: string[];
  /**
   * Description
   * Short description.
   */
  description: (string | null)[];
  /**
   * Note
   * Optional caveat/comment on how to interpret the metric, surfaced as a warning/info badge (e.g. limited scaling on high vCPU counts, or independence from vCPU count). Null when there is nothing to flag.
   */
  note: (string | null)[];
  /**
   * Framework
   * The name of the benchmark framework/software/tool used.
   */
  framework: string[];
  /**
   * Config Fields
   * A dictionary of descriptions on the framework-specific config options, e.g. {"bandwidth": "Memory amount to use for compression in MB."}.
   */
  config_fields: Record<string, any>[];
  /**
   * Environment Fields
   * A dictionary of descriptions on the environment details recorded with the benchmark scores, e.g. {"kernel_version": "Linux kernel version of the server."}.
   */
  environment_fields: Record<string, any>[];
  /**
   * Measurement
   * The name of measurement recorded in the benchmark.
   */
  measurement: (string | null)[];
  /**
   * Unit
   * Optional unit of measurement for the benchmark score.
   */
  unit: (string | null)[];
  /**
   * Higher Is Better
   * If higher benchmark score means better performance, or vica versa.
   */
  higher_is_better: boolean[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * ComplianceFramework
 * List of Compliance Frameworks, such as HIPAA or SOC 2 Type 1.
 *
 * Attributes:
 *     compliance_framework_id (str): Unique identifier.
 *     name (str): Human-friendly name.
 *     abbreviation (typing.Optional[str]): Short abbreviation of the Framework name.
 *     description (typing.Optional[str]): Description of the framework in a few paragraphs, outlining key features and characteristics for reference.
 *     logo (typing.Optional[str]): Publicly accessible URL to the image of the Framework's logo.
 *     homepage (typing.Optional[str]): Public homepage with more information on the Framework.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface ComplianceFramework {
  /**
   * Compliance Framework Id
   * Unique identifier.
   */
  compliance_framework_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Abbreviation
   * Short abbreviation of the Framework name.
   */
  abbreviation: string | null;
  /**
   * Description
   * Description of the framework in a few paragraphs, outlining key features and characteristics for reference.
   */
  description: string | null;
  /**
   * Logo
   * Publicly accessible URL to the image of the Framework's logo.
   */
  logo?: string | null;
  /**
   * Homepage
   * Public homepage with more information on the Framework.
   */
  homepage?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/**
 * ComplianceFrameworkSnapshot
 * Columnar snapshot of the `compliance_framework` table.
 */
export interface ComplianceFrameworkSnapshot {
  /**
   * Compliance Framework Id
   * Unique identifier.
   */
  compliance_framework_id: string[];
  /**
   * Name
   * Human-friendly name.
   */
  name: string[];
  /**
   * Abbreviation
   * Short abbreviation of the Framework name.
   */
  abbreviation: (string | null)[];
  /**
   * Description
   * Description of the framework in a few paragraphs, outlining key features and characteristics for reference.
   */
  description: (string | null)[];
  /**
   * Logo
   * Publicly accessible URL to the image of the Framework's logo.
   */
  logo: (string | null)[];
  /**
   * Homepage
   * Public homepage with more information on the Framework.
   */
  homepage: (string | null)[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * CompoundSource
 * Benchmark score aggregated from the scores of several component benchmarks.
 */
export interface CompoundSource {
  /**
   * Kind
   * @default "compound"
   */
  kind?: "compound";
  /** How component benchmark scores are combined into one composite score. */
  aggregation: BenchmarkComponentAggregationMethod;
  /** How each raw benchmark value is scaled to be comparable across benchmarks. */
  normalization: BenchmarkComponentNormalizationMethod;
  /** Components */
  components: BenchmarkEntry[];
  /** Impact Formula */
  impact_formula?: string | null;
}

/**
 * Country
 * Country and continent mapping.
 *
 * Attributes:
 *     country_id (str): Country code by ISO 3166 alpha-2.
 *     continent (str): Continent name.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface Country {
  /**
   * Country Id
   * Country code by ISO 3166 alpha-2.
   */
  country_id: string;
  /**
   * Continent
   * Continent name.
   */
  continent: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** CountryBase */
export interface CountryBase {
  /**
   * Country Id
   * Country code by ISO 3166 alpha-2.
   */
  country_id: string;
  /**
   * Continent
   * Continent name.
   */
  continent: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/**
 * CountrySnapshot
 * Columnar snapshot of the `country` table.
 */
export interface CountrySnapshot {
  /**
   * Country Id
   * Country code by ISO 3166 alpha-2.
   */
  country_id: string[];
  /**
   * Continent
   * Continent name.
   */
  continent: string[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * Cpu
 * CPU details.
 */
export interface Cpu {
  /** Manufacturer */
  manufacturer?: string | null;
  /** Family */
  family?: string | null;
  /** Model */
  model?: string | null;
  /** Cores */
  cores?: number | null;
  /** Threads */
  threads?: number | null;
  /** L1 Cache Size */
  l1_cache_size?: number | null;
  /** L2 Cache Size */
  l2_cache_size?: number | null;
  /** L3 Cache Size */
  l3_cache_size?: number | null;
  /** Microcode */
  microcode?: string | null;
  /**
   * Capabilities
   * @default []
   */
  capabilities?: string[];
  /**
   * Bugs
   * @default []
   */
  bugs?: string[];
  /** Bogomips */
  bogomips?: number | null;
}

/**
 * Currency
 * Currency symbol pairs exchange rates.
 *
 * Attributes:
 *     base (str): Base currency, e.g. USD.
 *     quote (str): Quote currency, e.g. HUF.
 *     rate (float): Exchange rate of base and quote currencies.
 */
export interface Currency {
  /**
   * Base
   * Base currency, e.g. USD.
   */
  base: string;
  /**
   * Quote
   * Quote currency, e.g. HUF.
   */
  quote: string;
  /**
   * Rate
   * Exchange rate of base and quote currencies.
   */
  rate: number;
}

/**
 * CurrencySnapshot
 * Columnar snapshot of the `currency` table.
 */
export interface CurrencySnapshot {
  /**
   * Base
   * Base currency, e.g. USD.
   */
  base: string[];
  /**
   * Quote
   * Quote currency, e.g. HUF.
   */
  quote: string[];
  /**
   * Rate
   * Exchange rate of base and quote currencies.
   */
  rate: number[];
}

/**
 * Database
 * Managed database SKUs.
 *
 * Attributes:
 *     vendor_id (str): Reference to the Vendor.
 *     database_id (str): Unique identifier, as called at the Vendor.
 *     name (str): Human-friendly name.
 *     api_reference (str): How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
 *     api_reference_object (typing.Optional[dict]): How this resource is referenced in the vendor API calls, including the parameter name(s).
 *     display_name (str): Human-friendly reference (usually the id or name) of the resource.
 *     description (typing.Optional[str]): Short description.
 *     family (typing.Optional[str]): Broad workload class of the database in the vendor's own naming, e.g. General Purpose or Memory Optimized.
 *     series (typing.Optional[str]): Hardware line and generation of the database, matching the series of the server it runs on, where known.
 *     server_id (typing.Optional[str]): Reference to the underlying cloud server's identifier.
 *     vcpus (typing.Optional[int]): Number of virtual CPU cores allocated to the database server instance.
 *     memory_amount (typing.Optional[int]): Amount of RAM (MiB) provisioned for the instance.
 *     engine (typing.Optional[sc_crawler.table_fields.DatabaseEngine]): Managed database engine running on the instance.
 *     wire_protocol (typing.Optional[sc_crawler.table_fields.DatabaseWireProtocol]): Network protocol used for client connections.
 *     engine_versions (typing.List[str]): Major database engine versions supported.
 *     auto_upgrade_versions (typing.Optional[bool]): Auto-upgrade between minor database engine versions.
 *     ha (typing.List[sc_crawler.table_fields.DatabaseHaLevel]): Ordered HA levels supported, highest tier first.
 *     ha_strategy (typing.List[sc_crawler.table_fields.DatabaseHaStrategy]): Ordered HA strategies supported, highest tier first.
 *     max_read_replicas (typing.Optional[int]): Maximum number of read-only replica nodes supported to scale read workloads.
 *     custom_config (typing.Optional[bool]): Whether database engine parameters/flags can be customized.
 *     custom_extensions (typing.Optional[bool]): Support for custom database engine extensions/plugins.
 *     storage_size (typing.Optional[int]): Bundled storage capacity included in the database (GB).
 *     storage_extra_min (typing.Optional[int]): Minimum custom storage size (in GB) that can be attached to the instance.
 *     storage_extra_max (typing.Optional[int]): Maximum storage limit (in GB) supported by the instance or storage tier.
 *     storage_extra_autosize (typing.Optional[bool]): Whether storage capacity can automatically expand as disk usage grows.
 *     compatible_storage_ids (typing.Optional[typing.List[str]]): List of database_storage_ids that can be attached to the database as extra storage.
 *     disk_encryption (typing.Optional[bool]): Indicates whether underlying storage drives are encrypted at rest.
 *     scheduled_backups (typing.Optional[bool]): Support for automated snapshot schedules and backup retention management.
 *     continuous_backups (typing.Optional[int]): Maximum point-in-time recovery (PITR) log retention window expressed in days (0 if unsupported).
 *     connection_pool (typing.Optional[bool]): Managed connection proxy support.
 *     system_monitoring (typing.Optional[bool]): Availability of host-level CPU, RAM, and disk metrics dashboards.
 *     database_monitoring (typing.Optional[bool]): Database engine performance insights (slow queries, locks, execution plans).
 *     autotuning_advice (typing.Optional[bool]): Analyzes workload and generates actionable performance tuning advice.
 *     autotuning_apply (typing.Optional[bool]): System automatically executes performance fixes (e.g., index creation, parameter tuning) without operator intervention.
 *     sla (typing.Optional[float]): Service level agreement as a percentage, e.g. 99.95.
 *     security_features (typing.List[sc_crawler.table_fields.DatabaseSecurityFeature]): Security capabilities supported by DBaaS providers.
 *     retirement_date (typing.Optional[datetime.date]): Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface Database {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Database Id
   * Unique identifier, as called at the Vendor.
   */
  database_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Api Reference Object
   * How this resource is referenced in the vendor API calls, including the parameter name(s).
   */
  api_reference_object?: Record<string, any> | null;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Description
   * Short description.
   */
  description: string | null;
  /**
   * Family
   * Broad workload class of the database in the vendor's own naming, e.g. General Purpose or Memory Optimized.
   */
  family?: string | null;
  /**
   * Series
   * Hardware line and generation of the database, matching the series of the server it runs on, where known.
   */
  series?: string | null;
  /**
   * Server Id
   * Reference to the underlying cloud server's identifier.
   */
  server_id?: string | null;
  /**
   * Vcpus
   * Number of virtual CPU cores allocated to the database server instance.
   */
  vcpus?: number | null;
  /**
   * Memory Amount
   * Amount of RAM (MiB) provisioned for the instance.
   */
  memory_amount?: number | null;
  /** Managed database engine running on the instance. */
  engine?: DatabaseEngine | null;
  /** Network protocol used for client connections. */
  wire_protocol?: DatabaseWireProtocol | null;
  /**
   * Engine Versions
   * Major database engine versions supported.
   * @default []
   */
  engine_versions?: string[];
  /**
   * Auto Upgrade Versions
   * Auto-upgrade between minor database engine versions.
   */
  auto_upgrade_versions?: boolean | null;
  /**
   * Ha
   * Ordered HA levels supported, highest tier first.
   * @default ["none"]
   */
  ha?: DatabaseHaLevel[];
  /**
   * Ha Strategy
   * Ordered HA strategies supported, highest tier first.
   * @default ["none"]
   */
  ha_strategy?: DatabaseHaStrategy[];
  /**
   * Max Read Replicas
   * Maximum number of read-only replica nodes supported to scale read workloads.
   */
  max_read_replicas?: number | null;
  /**
   * Custom Config
   * Whether database engine parameters/flags can be customized.
   */
  custom_config?: boolean | null;
  /**
   * Custom Extensions
   * Support for custom database engine extensions/plugins.
   */
  custom_extensions?: boolean | null;
  /**
   * Storage Size
   * Bundled storage capacity included in the database (GB).
   */
  storage_size?: number | null;
  /**
   * Storage Extra Min
   * Minimum custom storage size (in GB) that can be attached to the instance.
   */
  storage_extra_min?: number | null;
  /**
   * Storage Extra Max
   * Maximum storage limit (in GB) supported by the instance or storage tier.
   */
  storage_extra_max?: number | null;
  /**
   * Storage Extra Autosize
   * Whether storage capacity can automatically expand as disk usage grows.
   */
  storage_extra_autosize?: boolean | null;
  /**
   * Compatible Storage Ids
   * List of database_storage_ids that can be attached to the database as extra storage.
   */
  compatible_storage_ids?: string[] | null;
  /**
   * Disk Encryption
   * Indicates whether underlying storage drives are encrypted at rest.
   */
  disk_encryption?: boolean | null;
  /**
   * Scheduled Backups
   * Support for automated snapshot schedules and backup retention management.
   */
  scheduled_backups?: boolean | null;
  /**
   * Continuous Backups
   * Maximum point-in-time recovery (PITR) log retention window expressed in days (0 if unsupported).
   */
  continuous_backups?: number | null;
  /**
   * Connection Pool
   * Managed connection proxy support.
   */
  connection_pool?: boolean | null;
  /**
   * System Monitoring
   * Availability of host-level CPU, RAM, and disk metrics dashboards.
   */
  system_monitoring?: boolean | null;
  /**
   * Database Monitoring
   * Database engine performance insights (slow queries, locks, execution plans).
   */
  database_monitoring?: boolean | null;
  /**
   * Autotuning Advice
   * Analyzes workload and generates actionable performance tuning advice.
   */
  autotuning_advice?: boolean | null;
  /**
   * Autotuning Apply
   * System automatically executes performance fixes (e.g., index creation, parameter tuning) without operator intervention.
   */
  autotuning_apply?: boolean | null;
  /**
   * Sla
   * Service level agreement as a percentage, e.g. 99.95.
   */
  sla?: number | null;
  /**
   * Security Features
   * Security capabilities supported by DBaaS providers.
   * @default []
   */
  security_features?: DatabaseSecurityFeature[];
  /**
   * Retirement Date
   * Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
   */
  retirement_date?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** DatabaseBase */
export interface DatabaseBase {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Database Id
   * Unique identifier, as called at the Vendor.
   */
  database_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Api Reference Object
   * How this resource is referenced in the vendor API calls, including the parameter name(s).
   */
  api_reference_object?: Record<string, any> | null;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Description
   * Short description.
   */
  description: string | null;
  /**
   * Family
   * Broad workload class of the database in the vendor's own naming, e.g. General Purpose or Memory Optimized.
   */
  family?: string | null;
  /**
   * Series
   * Hardware line and generation of the database, matching the series of the server it runs on, where known.
   */
  series?: string | null;
  /**
   * Server Id
   * Reference to the underlying cloud server's identifier.
   */
  server_id?: string | null;
  /**
   * Vcpus
   * Number of virtual CPU cores allocated to the database server instance.
   */
  vcpus?: number | null;
  /**
   * Memory Amount
   * Amount of RAM (MiB) provisioned for the instance.
   */
  memory_amount?: number | null;
  /** Managed database engine running on the instance. */
  engine?: DatabaseEngine | null;
  /** Network protocol used for client connections. */
  wire_protocol?: DatabaseWireProtocol | null;
  /**
   * Engine Versions
   * Major database engine versions supported.
   * @default []
   */
  engine_versions?: string[];
  /**
   * Auto Upgrade Versions
   * Auto-upgrade between minor database engine versions.
   */
  auto_upgrade_versions?: boolean | null;
  /**
   * Ha
   * Ordered HA levels supported, highest tier first.
   * @default ["none"]
   */
  ha?: DatabaseHaLevel[];
  /**
   * Ha Strategy
   * Ordered HA strategies supported, highest tier first.
   * @default ["none"]
   */
  ha_strategy?: DatabaseHaStrategy[];
  /**
   * Max Read Replicas
   * Maximum number of read-only replica nodes supported to scale read workloads.
   */
  max_read_replicas?: number | null;
  /**
   * Custom Config
   * Whether database engine parameters/flags can be customized.
   */
  custom_config?: boolean | null;
  /**
   * Custom Extensions
   * Support for custom database engine extensions/plugins.
   */
  custom_extensions?: boolean | null;
  /**
   * Storage Size
   * Bundled storage capacity included in the database (GB).
   */
  storage_size?: number | null;
  /**
   * Storage Extra Min
   * Minimum custom storage size (in GB) that can be attached to the instance.
   */
  storage_extra_min?: number | null;
  /**
   * Storage Extra Max
   * Maximum storage limit (in GB) supported by the instance or storage tier.
   */
  storage_extra_max?: number | null;
  /**
   * Storage Extra Autosize
   * Whether storage capacity can automatically expand as disk usage grows.
   */
  storage_extra_autosize?: boolean | null;
  /**
   * Compatible Storage Ids
   * List of database_storage_ids that can be attached to the database as extra storage.
   */
  compatible_storage_ids?: string[] | null;
  /**
   * Disk Encryption
   * Indicates whether underlying storage drives are encrypted at rest.
   */
  disk_encryption?: boolean | null;
  /**
   * Scheduled Backups
   * Support for automated snapshot schedules and backup retention management.
   */
  scheduled_backups?: boolean | null;
  /**
   * Continuous Backups
   * Maximum point-in-time recovery (PITR) log retention window expressed in days (0 if unsupported).
   */
  continuous_backups?: number | null;
  /**
   * Connection Pool
   * Managed connection proxy support.
   */
  connection_pool?: boolean | null;
  /**
   * System Monitoring
   * Availability of host-level CPU, RAM, and disk metrics dashboards.
   */
  system_monitoring?: boolean | null;
  /**
   * Database Monitoring
   * Database engine performance insights (slow queries, locks, execution plans).
   */
  database_monitoring?: boolean | null;
  /**
   * Autotuning Advice
   * Analyzes workload and generates actionable performance tuning advice.
   */
  autotuning_advice?: boolean | null;
  /**
   * Autotuning Apply
   * System automatically executes performance fixes (e.g., index creation, parameter tuning) without operator intervention.
   */
  autotuning_apply?: boolean | null;
  /**
   * Sla
   * Service level agreement as a percentage, e.g. 99.95.
   */
  sla?: number | null;
  /**
   * Security Features
   * Security capabilities supported by DBaaS providers.
   * @default []
   */
  security_features?: DatabaseSecurityFeature[];
  /**
   * Retirement Date
   * Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
   */
  retirement_date?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** DatabasePKs */
export interface DatabasePKs {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Database Id
   * Unique identifier, as called at the Vendor.
   */
  database_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Api Reference Object
   * How this resource is referenced in the vendor API calls, including the parameter name(s).
   */
  api_reference_object?: Record<string, any> | null;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Description
   * Short description.
   */
  description: string | null;
  /**
   * Family
   * Broad workload class of the database in the vendor's own naming, e.g. General Purpose or Memory Optimized.
   */
  family?: string | null;
  /**
   * Series
   * Hardware line and generation of the database, matching the series of the server it runs on, where known.
   */
  series?: string | null;
  /**
   * Server Id
   * Reference to the underlying cloud server's identifier.
   */
  server_id?: string | null;
  /**
   * Vcpus
   * Number of virtual CPU cores allocated to the database server instance.
   */
  vcpus?: number | null;
  /**
   * Memory Amount
   * Amount of RAM (MiB) provisioned for the instance.
   */
  memory_amount?: number | null;
  /** Managed database engine running on the instance. */
  engine?: DatabaseEngine | null;
  /** Network protocol used for client connections. */
  wire_protocol?: DatabaseWireProtocol | null;
  /**
   * Engine Versions
   * Major database engine versions supported.
   * @default []
   */
  engine_versions?: string[];
  /**
   * Auto Upgrade Versions
   * Auto-upgrade between minor database engine versions.
   */
  auto_upgrade_versions?: boolean | null;
  /**
   * Ha
   * Ordered HA levels supported, highest tier first.
   * @default ["none"]
   */
  ha?: DatabaseHaLevel[];
  /**
   * Ha Strategy
   * Ordered HA strategies supported, highest tier first.
   * @default ["none"]
   */
  ha_strategy?: DatabaseHaStrategy[];
  /**
   * Max Read Replicas
   * Maximum number of read-only replica nodes supported to scale read workloads.
   */
  max_read_replicas?: number | null;
  /**
   * Custom Config
   * Whether database engine parameters/flags can be customized.
   */
  custom_config?: boolean | null;
  /**
   * Custom Extensions
   * Support for custom database engine extensions/plugins.
   */
  custom_extensions?: boolean | null;
  /**
   * Storage Size
   * Bundled storage capacity included in the database (GB).
   */
  storage_size?: number | null;
  /**
   * Storage Extra Min
   * Minimum custom storage size (in GB) that can be attached to the instance.
   */
  storage_extra_min?: number | null;
  /**
   * Storage Extra Max
   * Maximum storage limit (in GB) supported by the instance or storage tier.
   */
  storage_extra_max?: number | null;
  /**
   * Storage Extra Autosize
   * Whether storage capacity can automatically expand as disk usage grows.
   */
  storage_extra_autosize?: boolean | null;
  /**
   * Compatible Storage Ids
   * List of database_storage_ids that can be attached to the database as extra storage.
   */
  compatible_storage_ids?: string[] | null;
  /**
   * Disk Encryption
   * Indicates whether underlying storage drives are encrypted at rest.
   */
  disk_encryption?: boolean | null;
  /**
   * Scheduled Backups
   * Support for automated snapshot schedules and backup retention management.
   */
  scheduled_backups?: boolean | null;
  /**
   * Continuous Backups
   * Maximum point-in-time recovery (PITR) log retention window expressed in days (0 if unsupported).
   */
  continuous_backups?: number | null;
  /**
   * Connection Pool
   * Managed connection proxy support.
   */
  connection_pool?: boolean | null;
  /**
   * System Monitoring
   * Availability of host-level CPU, RAM, and disk metrics dashboards.
   */
  system_monitoring?: boolean | null;
  /**
   * Database Monitoring
   * Database engine performance insights (slow queries, locks, execution plans).
   */
  database_monitoring?: boolean | null;
  /**
   * Autotuning Advice
   * Analyzes workload and generates actionable performance tuning advice.
   */
  autotuning_advice?: boolean | null;
  /**
   * Autotuning Apply
   * System automatically executes performance fixes (e.g., index creation, parameter tuning) without operator intervention.
   */
  autotuning_apply?: boolean | null;
  /**
   * Sla
   * Service level agreement as a percentage, e.g. 99.95.
   */
  sla?: number | null;
  /**
   * Security Features
   * Security capabilities supported by DBaaS providers.
   * @default []
   */
  security_features?: DatabaseSecurityFeature[];
  /**
   * Retirement Date
   * Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
   */
  retirement_date?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  /** Price */
  price?: number | null;
  /** Min Price */
  min_price?: number | null;
  /** Min Price Ondemand */
  min_price_ondemand?: number | null;
  /** Min Price Ondemand Monthly */
  min_price_ondemand_monthly?: number | null;
  /** Selected Benchmark Score */
  selected_benchmark_score?: number | null;
  /** Selected Benchmark Score Per Price */
  selected_benchmark_score_per_price?: number | null;
  vendor: VendorBase;
  /** @default {} */
  price_breakdown?: DatabasePriceBreakdown;
}

/**
 * DatabasePrice
 * Managed database SKU prices per Region.
 *
 * Attributes:
 *     vendor_id (str): Reference to the Vendor.
 *     region_id (str): Reference to the Region.
 *     database_id (str): Reference to the Database.
 *     allocation (Allocation): Allocation method, e.g. on-demand or spot.
 *     ha (DatabaseHaLevel): HA level this price applies to.
 *     ha_strategy (DatabaseHaStrategy): HA strategy this price applies to.
 *     unit (PriceUnit): Billing unit of the pricing model.
 *     price (float): Actual price of a billing unit.
 *     price_upfront (float): Price to be paid when setting up the resource.
 *     price_tiered (typing.List[sc_crawler.table_fields.PriceTier]): List of pricing tiers with min/max thresholds and actual prices.
 *     currency (str): Currency of the prices.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface DatabasePrice {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string;
  /**
   * Database Id
   * Reference to the Database.
   */
  database_id: string;
  /**
   * Allocation method, e.g. on-demand or spot.
   * @default "ondemand"
   */
  allocation?: Allocation;
  /**
   * HA level this price applies to.
   * @default "none"
   */
  ha?: DatabaseHaLevel;
  /**
   * HA strategy this price applies to.
   * @default "none"
   */
  ha_strategy?: DatabaseHaStrategy;
  /** Billing unit of the pricing model. */
  unit: PriceUnit;
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number;
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   * @default 0
   */
  price_upfront?: number;
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   * @default []
   */
  price_tiered?: PriceTier[];
  /**
   * Currency
   * Currency of the prices.
   * @default "USD"
   */
  currency?: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** DatabasePriceBreakdown */
export interface DatabasePriceBreakdown {
  /** Compute Min Price */
  compute_min_price?: number | null;
  /** Compute Min Price Ondemand */
  compute_min_price_ondemand?: number | null;
  /** Compute Min Price Ondemand Monthly */
  compute_min_price_ondemand_monthly?: number | null;
  /** Extra Storage Hourly */
  extra_storage_hourly?: number | null;
  /** Extra Storage Monthly */
  extra_storage_monthly?: number | null;
}

/**
 * DatabasePriceSnapshot
 * Columnar snapshot of the `database_price` table.
 */
export interface DatabasePriceSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string[];
  /**
   * Database Id
   * Reference to the Database.
   */
  database_id: string[];
  /**
   * Allocation
   * Allocation method, e.g. on-demand or spot.
   */
  allocation: Allocation[];
  /**
   * Ha
   * HA level this price applies to.
   */
  ha: DatabaseHaLevel[];
  /**
   * Ha Strategy
   * HA strategy this price applies to.
   */
  ha_strategy: DatabaseHaStrategy[];
  /**
   * Unit
   * Billing unit of the pricing model.
   */
  unit: PriceUnit[];
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number[];
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   */
  price_upfront: number[];
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   */
  price_tiered: PriceTier[][];
  /**
   * Currency
   * Currency of the prices.
   */
  currency: string[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
  /** Price Monthly */
  price_monthly: (number | null)[];
}

/**
 * DatabaseSnapshot
 * Columnar snapshot of the `database` table.
 */
export interface DatabaseSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Database Id
   * Unique identifier, as called at the Vendor.
   */
  database_id: string[];
  /**
   * Name
   * Human-friendly name.
   */
  name: string[];
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string[];
  /**
   * Api Reference Object
   * How this resource is referenced in the vendor API calls, including the parameter name(s).
   */
  api_reference_object: (Record<string, any> | null)[];
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string[];
  /**
   * Description
   * Short description.
   */
  description: (string | null)[];
  /**
   * Family
   * Broad workload class of the database in the vendor's own naming, e.g. General Purpose or Memory Optimized.
   */
  family: (string | null)[];
  /**
   * Series
   * Hardware line and generation of the database, matching the series of the server it runs on, where known.
   */
  series: (string | null)[];
  /**
   * Server Id
   * Reference to the underlying cloud server's identifier.
   */
  server_id: (string | null)[];
  /**
   * Vcpus
   * Number of virtual CPU cores allocated to the database server instance.
   */
  vcpus: (number | null)[];
  /**
   * Memory Amount
   * Amount of RAM (MiB) provisioned for the instance.
   */
  memory_amount: (number | null)[];
  /**
   * Engine
   * Managed database engine running on the instance.
   */
  engine: (DatabaseEngine | null)[];
  /**
   * Wire Protocol
   * Network protocol used for client connections.
   */
  wire_protocol: (DatabaseWireProtocol | null)[];
  /**
   * Engine Versions
   * Major database engine versions supported.
   */
  engine_versions: string[][];
  /**
   * Auto Upgrade Versions
   * Auto-upgrade between minor database engine versions.
   */
  auto_upgrade_versions: (boolean | null)[];
  /**
   * Ha
   * Ordered HA levels supported, highest tier first.
   */
  ha: DatabaseHaLevel[][];
  /**
   * Ha Strategy
   * Ordered HA strategies supported, highest tier first.
   */
  ha_strategy: DatabaseHaStrategy[][];
  /**
   * Max Read Replicas
   * Maximum number of read-only replica nodes supported to scale read workloads.
   */
  max_read_replicas: (number | null)[];
  /**
   * Custom Config
   * Whether database engine parameters/flags can be customized.
   */
  custom_config: (boolean | null)[];
  /**
   * Custom Extensions
   * Support for custom database engine extensions/plugins.
   */
  custom_extensions: (boolean | null)[];
  /**
   * Storage Size
   * Bundled storage capacity included in the database (GB).
   */
  storage_size: (number | null)[];
  /**
   * Storage Extra Min
   * Minimum custom storage size (in GB) that can be attached to the instance.
   */
  storage_extra_min: (number | null)[];
  /**
   * Storage Extra Max
   * Maximum storage limit (in GB) supported by the instance or storage tier.
   */
  storage_extra_max: (number | null)[];
  /**
   * Storage Extra Autosize
   * Whether storage capacity can automatically expand as disk usage grows.
   */
  storage_extra_autosize: (boolean | null)[];
  /**
   * Compatible Storage Ids
   * List of database_storage_ids that can be attached to the database as extra storage.
   */
  compatible_storage_ids: (string[] | null)[];
  /**
   * Disk Encryption
   * Indicates whether underlying storage drives are encrypted at rest.
   */
  disk_encryption: (boolean | null)[];
  /**
   * Scheduled Backups
   * Support for automated snapshot schedules and backup retention management.
   */
  scheduled_backups: (boolean | null)[];
  /**
   * Continuous Backups
   * Maximum point-in-time recovery (PITR) log retention window expressed in days (0 if unsupported).
   */
  continuous_backups: (number | null)[];
  /**
   * Connection Pool
   * Managed connection proxy support.
   */
  connection_pool: (boolean | null)[];
  /**
   * System Monitoring
   * Availability of host-level CPU, RAM, and disk metrics dashboards.
   */
  system_monitoring: (boolean | null)[];
  /**
   * Database Monitoring
   * Database engine performance insights (slow queries, locks, execution plans).
   */
  database_monitoring: (boolean | null)[];
  /**
   * Autotuning Advice
   * Analyzes workload and generates actionable performance tuning advice.
   */
  autotuning_advice: (boolean | null)[];
  /**
   * Autotuning Apply
   * System automatically executes performance fixes (e.g., index creation, parameter tuning) without operator intervention.
   */
  autotuning_apply: (boolean | null)[];
  /**
   * Sla
   * Service level agreement as a percentage, e.g. 99.95.
   */
  sla: (number | null)[];
  /**
   * Security Features
   * Security capabilities supported by DBaaS providers.
   */
  security_features: DatabaseSecurityFeature[][];
  /**
   * Retirement Date
   * Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
   */
  retirement_date: (string | null)[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * DatabaseStorage
 * Managed database storage products.
 *
 * Attributes:
 *     vendor_id (str): Reference to the Vendor.
 *     database_storage_id (str): Unique identifier, as called at the Vendor.
 *     name (str): Human-friendly name.
 *     description (typing.Optional[str]): Short description.
 *     scope (DatabaseStorageScope): Scope of the storage product, e.g. data or backup.
 *     redundancy (typing.Optional[str]): Redundancy model, e.g. LRS or GRS.
 *     min_size (typing.Optional[int]): Minimum required size (GB).
 *     max_size (typing.Optional[int]): Maximum possible size (GB).
 *     max_iops (typing.Optional[int]): Maximum Input/Output Operations Per Second.
 *     max_throughput (typing.Optional[int]): Maximum Throughput (MB/s).
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface DatabaseStorage {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Database Storage Id
   * Unique identifier, as called at the Vendor.
   */
  database_storage_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Description
   * Short description.
   */
  description: string | null;
  /** Scope of the storage product, e.g. data or backup. */
  scope: DatabaseStorageScope;
  /**
   * Redundancy
   * Redundancy model, e.g. LRS or GRS.
   */
  redundancy?: string | null;
  /**
   * Min Size
   * Minimum required size (GB).
   */
  min_size?: number | null;
  /**
   * Max Size
   * Maximum possible size (GB).
   */
  max_size?: number | null;
  /**
   * Max Iops
   * Maximum Input/Output Operations Per Second.
   */
  max_iops?: number | null;
  /**
   * Max Throughput
   * Maximum Throughput (MB/s).
   */
  max_throughput?: number | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** DatabaseStorageBase */
export interface DatabaseStorageBase {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Database Storage Id
   * Unique identifier, as called at the Vendor.
   */
  database_storage_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Description
   * Short description.
   */
  description: string | null;
  /** Scope of the storage product, e.g. data or backup. */
  scope: DatabaseStorageScope;
  /**
   * Redundancy
   * Redundancy model, e.g. LRS or GRS.
   */
  redundancy?: string | null;
  /**
   * Min Size
   * Minimum required size (GB).
   */
  min_size?: number | null;
  /**
   * Max Size
   * Maximum possible size (GB).
   */
  max_size?: number | null;
  /**
   * Max Iops
   * Maximum Input/Output Operations Per Second.
   */
  max_iops?: number | null;
  /**
   * Max Throughput
   * Maximum Throughput (MB/s).
   */
  max_throughput?: number | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/**
 * DatabaseStoragePriceSnapshot
 * Columnar snapshot of the `database_storage_price` table.
 */
export interface DatabaseStoragePriceSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string[];
  /**
   * Database Storage Id
   * Reference to the DatabaseStorage.
   */
  database_storage_id: string[];
  /**
   * Unit
   * Billing unit of the pricing model.
   */
  unit: PriceUnit[];
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number[];
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   */
  price_upfront: number[];
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   */
  price_tiered: PriceTier[][];
  /**
   * Currency
   * Currency of the prices.
   */
  currency: string[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/** DatabaseStoragePriceWithPKs */
export interface DatabaseStoragePriceWithPKs {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string;
  /**
   * Database Storage Id
   * Reference to the DatabaseStorage.
   */
  database_storage_id: string;
  /** Billing unit of the pricing model. */
  unit: PriceUnit;
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number;
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   * @default 0
   */
  price_upfront?: number;
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   * @default []
   */
  price_tiered?: PriceTier[];
  /**
   * Currency
   * Currency of the prices.
   * @default "USD"
   */
  currency?: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  region: RegionBaseWithPKs;
  vendor: VendorBase;
  database_storage: DatabaseStorageBase;
}

/**
 * DatabaseStorageSnapshot
 * Columnar snapshot of the `database_storage` table.
 */
export interface DatabaseStorageSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Database Storage Id
   * Unique identifier, as called at the Vendor.
   */
  database_storage_id: string[];
  /**
   * Name
   * Human-friendly name.
   */
  name: string[];
  /**
   * Description
   * Short description.
   */
  description: (string | null)[];
  /**
   * Scope
   * Scope of the storage product, e.g. data or backup.
   */
  scope: DatabaseStorageScope[];
  /**
   * Redundancy
   * Redundancy model, e.g. LRS or GRS.
   */
  redundancy: (string | null)[];
  /**
   * Min Size
   * Minimum required size (GB).
   */
  min_size: (number | null)[];
  /**
   * Max Size
   * Maximum possible size (GB).
   */
  max_size: (number | null)[];
  /**
   * Max Iops
   * Maximum Input/Output Operations Per Second.
   */
  max_iops: (number | null)[];
  /**
   * Max Throughput
   * Maximum Throughput (MB/s).
   */
  max_throughput: (number | null)[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * DebugInfoResponse
 * Complete debug information about server and benchmark data availability.
 */
export interface DebugInfoResponse {
  /**
   * Vendors
   * Per-vendor statistics about benchmark coverage
   */
  vendors: VendorDebugInfo[];
  /**
   * Servers
   * Detailed information about each server type
   */
  servers: ServerDebugInfo[];
  /**
   * Benchmark Families
   * List of all available benchmark families (e.g., 'stress_ng', 'geekbench', 'passmark')
   */
  benchmark_families: string[];
}

/**
 * Disk
 * Disk definition based on size and storage type.
 */
export interface Disk {
  /**
   * Size
   * @default 0
   */
  size?: number;
  /** Type of a storage, e.g. HDD or SSD. */
  storage_type: StorageType;
  /** Description */
  description?: string | null;
  /** Read Iops Max */
  read_iops_max?: number | null;
  /** Write Iops Max */
  write_iops_max?: number | null;
  /** Read Throughput Max */
  read_throughput_max?: number | null;
  /** Write Throughput Max */
  write_throughput_max?: number | null;
}

/**
 * ExtrapolatedSource
 * Benchmark score derived from the server's own measurements of other benchmarks.
 */
export interface ExtrapolatedSource {
  /**
   * Kind
   * @default "extrapolated"
   */
  kind?: "extrapolated";
  /** Derived From */
  derived_from: string[];
  /** Note */
  note?: string | null;
}

/** HTTPValidationError */
export interface HTTPValidationError {
  /** Detail */
  detail?: ValidationError[];
}

/** HealthcheckResponse */
export interface HealthcheckResponse {
  /** Packages */
  packages: Record<string, any>;
  /** Database Last Updated */
  database_last_updated: number;
  /**
   * Database Hash
   * The hash of the loaded sc-data file, as in the SC-Data-Hash header.
   */
  database_hash?: string | null;
  /**
   * Database Published At
   * When the loaded sc-data file was published, in UTC, formatted as in the SC-Data-Published-At header, e.g. 2026-11-07T22:47:08Z.
   */
  database_published_at?: string | null;
  /** Database Alembic Version */
  database_alembic_version: string;
  /** Inspector Rules */
  inspector_rules: string;
  /**
   * Snapshot Hashes
   * Database hashes with snapshots on this replica, newest first.
   * @default []
   */
  snapshot_hashes?: string[];
}

/** IdNameAndDescriptionAndCategory */
export interface IdNameAndDescriptionAndCategory {
  /** Name */
  name: string;
  /** Description */
  description: string;
  /** Id */
  id: string;
  /** Category */
  category: string;
  /** Unit */
  unit: string | null;
}

/**
 * InspectorTaskBlockReasonCodesResponse
 * Inspector task name mapped to its block reason codes.
 */
export type InspectorTaskBlockReasonCodesResponse = Record<string, string[]>;

/**
 * Ipv4PriceSnapshot
 * Columnar snapshot of the `ipv4_price` table.
 */
export interface Ipv4PriceSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string[];
  /**
   * Unit
   * Billing unit of the pricing model.
   */
  unit: PriceUnit[];
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number[];
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   */
  price_upfront: number[];
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   */
  price_tiered: PriceTier[][];
  /**
   * Currency
   * Currency of the prices.
   */
  currency: string[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * MeasuredSource
 * Benchmark score measured directly by the Inspector.
 */
export interface MeasuredSource {
  /**
   * Kind
   * @default "measured"
   */
  kind?: "measured";
}

/** NameAndDescription */
export interface NameAndDescription {
  /** Name */
  name: string;
  /** Description */
  description: string;
}

/** PingResponse */
export interface PingResponse {
  /**
   * Status
   * Always `ok`.
   */
  status: string;
}

/** PriceBreakdown */
export interface PriceBreakdown {
  /** Compute Min Price */
  compute_min_price?: number | null;
  /** Compute Min Price Spot */
  compute_min_price_spot?: number | null;
  /** Compute Min Price Ondemand */
  compute_min_price_ondemand?: number | null;
  /** Compute Min Price Ondemand Monthly */
  compute_min_price_ondemand_monthly?: number | null;
  /** Traffic Inbound Hourly */
  traffic_inbound_hourly?: number | null;
  /** Traffic Inbound Monthly */
  traffic_inbound_monthly?: number | null;
  /** Traffic Outbound Hourly */
  traffic_outbound_hourly?: number | null;
  /** Traffic Outbound Monthly */
  traffic_outbound_monthly?: number | null;
  /** Traffic Hourly */
  traffic_hourly?: number | null;
  /** Traffic Monthly */
  traffic_monthly?: number | null;
  /** Extra Storage Hourly */
  extra_storage_hourly?: number | null;
  /** Extra Storage Monthly */
  extra_storage_monthly?: number | null;
}

/**
 * PriceTier
 * Price tier definition.
 *
 * Infinite bounds (e.g. for an open-ended upper tier) are stored as
 * `float("inf")` in Python and automatically serialized to the
 * JSON-safe string `"Infinity"` on export. Both representations are
 * accepted as input: the model validator converts `"Infinity"` back
 * to `float("inf")` when loading from JSON.
 */
export interface PriceTier {
  /** Lower */
  lower: number;
  /** Upper */
  upper: number;
  /** Price */
  price: number;
}

/**
 * Region
 * Regions of Vendors.
 *
 * Attributes:
 *     vendor_id (str): Reference to the Vendor.
 *     region_id (str): Unique identifier, as called at the Vendor.
 *     name (str): Human-friendly name.
 *     api_reference (str): How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
 *     display_name (str): Human-friendly reference (usually the id or name) of the resource.
 *     aliases (typing.List[str]): List of other commonly used names for the same Region.
 *     country_id (str): Reference to the Country, where the Region is located.
 *     state (typing.Optional[str]): Optional state/administrative area of the Region's location within the Country.
 *     city (typing.Optional[str]): Optional city name of the Region's location.
 *     address_line (typing.Optional[str]): Optional address line of the Region's location.
 *     zip_code (typing.Optional[str]): Optional ZIP code of the Region's location.
 *     lon (typing.Optional[float]): Longitude coordinate of the Region's known or approximate location.
 *     lat (typing.Optional[float]): Latitude coordinate of the Region's known or approximate location.
 *     founding_year (typing.Optional[int]): 4-digit year when the Region was founded.
 *     green_energy (typing.Optional[bool]): If the Region is 100% powered by renewable energy.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface Region {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Unique identifier, as called at the Vendor.
   */
  region_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Aliases
   * List of other commonly used names for the same Region.
   * @default []
   */
  aliases?: string[];
  /**
   * Country Id
   * Reference to the Country, where the Region is located.
   */
  country_id: string;
  /**
   * State
   * Optional state/administrative area of the Region's location within the Country.
   */
  state?: string | null;
  /**
   * City
   * Optional city name of the Region's location.
   */
  city?: string | null;
  /**
   * Address Line
   * Optional address line of the Region's location.
   */
  address_line?: string | null;
  /**
   * Zip Code
   * Optional ZIP code of the Region's location.
   */
  zip_code?: string | null;
  /**
   * Lon
   * Longitude coordinate of the Region's known or approximate location.
   */
  lon?: number | null;
  /**
   * Lat
   * Latitude coordinate of the Region's known or approximate location.
   */
  lat?: number | null;
  /**
   * Founding Year
   * 4-digit year when the Region was founded.
   */
  founding_year?: number | null;
  /**
   * Green Energy
   * If the Region is 100% powered by renewable energy.
   */
  green_energy?: boolean | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** RegionBaseWithPKs */
export interface RegionBaseWithPKs {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Unique identifier, as called at the Vendor.
   */
  region_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Aliases
   * List of other commonly used names for the same Region.
   * @default []
   */
  aliases?: string[];
  /**
   * Country Id
   * Reference to the Country, where the Region is located.
   */
  country_id: string;
  /**
   * State
   * Optional state/administrative area of the Region's location within the Country.
   */
  state?: string | null;
  /**
   * City
   * Optional city name of the Region's location.
   */
  city?: string | null;
  /**
   * Address Line
   * Optional address line of the Region's location.
   */
  address_line?: string | null;
  /**
   * Zip Code
   * Optional ZIP code of the Region's location.
   */
  zip_code?: string | null;
  /**
   * Lon
   * Longitude coordinate of the Region's known or approximate location.
   */
  lon?: number | null;
  /**
   * Lat
   * Latitude coordinate of the Region's known or approximate location.
   */
  lat?: number | null;
  /**
   * Founding Year
   * 4-digit year when the Region was founded.
   */
  founding_year?: number | null;
  /**
   * Green Energy
   * If the Region is 100% powered by renewable energy.
   */
  green_energy?: boolean | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  country: CountryBase;
}

/** RegionPKs */
export interface RegionPKs {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Unique identifier, as called at the Vendor.
   */
  region_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Aliases
   * List of other commonly used names for the same Region.
   * @default []
   */
  aliases?: string[];
  /**
   * Country Id
   * Reference to the Country, where the Region is located.
   */
  country_id: string;
  /**
   * State
   * Optional state/administrative area of the Region's location within the Country.
   */
  state?: string | null;
  /**
   * City
   * Optional city name of the Region's location.
   */
  city?: string | null;
  /**
   * Address Line
   * Optional address line of the Region's location.
   */
  address_line?: string | null;
  /**
   * Zip Code
   * Optional ZIP code of the Region's location.
   */
  zip_code?: string | null;
  /**
   * Lon
   * Longitude coordinate of the Region's known or approximate location.
   */
  lon?: number | null;
  /**
   * Lat
   * Latitude coordinate of the Region's known or approximate location.
   */
  lat?: number | null;
  /**
   * Founding Year
   * 4-digit year when the Region was founded.
   */
  founding_year?: number | null;
  /**
   * Green Energy
   * If the Region is 100% powered by renewable energy.
   */
  green_energy?: boolean | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  vendor: VendorBase;
}

/**
 * RegionSnapshot
 * Columnar snapshot of the `region` table.
 */
export interface RegionSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Region Id
   * Unique identifier, as called at the Vendor.
   */
  region_id: string[];
  /**
   * Name
   * Human-friendly name.
   */
  name: string[];
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string[];
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string[];
  /**
   * Aliases
   * List of other commonly used names for the same Region.
   */
  aliases: string[][];
  /**
   * Country Id
   * Reference to the Country, where the Region is located.
   */
  country_id: string[];
  /**
   * State
   * Optional state/administrative area of the Region's location within the Country.
   */
  state: (string | null)[];
  /**
   * City
   * Optional city name of the Region's location.
   */
  city: (string | null)[];
  /**
   * Address Line
   * Optional address line of the Region's location.
   */
  address_line: (string | null)[];
  /**
   * Zip Code
   * Optional ZIP code of the Region's location.
   */
  zip_code: (string | null)[];
  /**
   * Lon
   * Longitude coordinate of the Region's known or approximate location.
   */
  lon: (number | null)[];
  /**
   * Lat
   * Latitude coordinate of the Region's known or approximate location.
   */
  lat: (number | null)[];
  /**
   * Founding Year
   * 4-digit year when the Region was founded.
   */
  founding_year: (number | null)[];
  /**
   * Green Energy
   * If the Region is 100% powered by renewable energy.
   */
  green_energy: (boolean | null)[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * ScoreComponent
 * One component's contribution to a composite workload profile score.
 */
export interface ScoreComponent {
  /** Label */
  label: string;
  /** Weight */
  weight: number;
  /** Weight Share */
  weight_share: number;
  /** Raw */
  raw?: number | null;
  /** Reference */
  reference?: number | null;
  /** Normalized */
  normalized?: number | null;
  /**
   * Higher Is Better
   * @default true
   */
  higher_is_better?: boolean;
  /** Note */
  note?: string | null;
  /** Impact */
  impact?: number | null;
}

/**
 * Server
 * Server types.
 *
 * Attributes:
 *     vendor_id (str): Reference to the Vendor.
 *     server_id (str): Unique identifier, as called at the Vendor.
 *     name (str): Human-friendly name.
 *     api_reference (str): How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
 *     api_reference_object (typing.Optional[dict]): How this resource is referenced in the vendor API calls, including the parameter name(s).
 *     display_name (str): Human-friendly reference (usually the id or name) of the resource.
 *     description (str): Short description.
 *     family (typing.Optional[str]): Broad workload class of the server in the vendor's own naming, e.g. General Purpose, Compute Optimized or Memory Optimized.
 *     series (typing.Optional[str]): Hardware line and generation of the server, e.g. m5 (AWS), n2 (GCP) or b3 (OVH).
 *     vcpus (int): Default number of virtual CPUs (vCPU) of the server.
 *     hypervisor (typing.Optional[sc_crawler.table_fields.Hypervisor]): Hypervisor of the server, e.g. KVM, Xen, Nitro or Hyper-V, or Bare metal for servers without a hypervisor. Empty when not known.
 *     cpu_allocation (CpuAllocation): Allocation of CPU(s) to the server, e.g. shared, burstable or dedicated.
 *     cpu_cores (typing.Optional[int]): Default number of CPU cores of the server. Equals to vCPUs when HyperThreading is disabled.
 *     cpu_speed (typing.Optional[float]): Vendor-reported maximum CPU clock speed (GHz).
 *     cpu_architecture (CpuArchitecture): CPU architecture (arm64, arm64_mac, i386, or x86_64).
 *     cpu_manufacturer (typing.Optional[str]): The manufacturer of the primary processor, e.g. Intel or AMD.
 *     cpu_family (typing.Optional[str]): The product line/family of the primary processor, e.g. Xeon, Core i7, Ryzen 9.
 *     cpu_model (typing.Optional[str]): The model number of the primary processor, e.g. 9750H.
 *     cpu_l1d_cache (typing.Optional[int]): L1 data cache size (KiB).
 *     cpu_l1d_cache_total (typing.Optional[int]): Total L1 data cache size (KiB) across all cores.
 *     cpu_l1i_cache (typing.Optional[int]): L1 instruction cache size (KiB).
 *     cpu_l1i_cache_total (typing.Optional[int]): Total L1 instruction cache size (KiB) across all cores.
 *     cpu_l2_cache (typing.Optional[int]): L2 cache size (KiB).
 *     cpu_l2_cache_total (typing.Optional[int]): Total L2 cache size (KiB) across all cores.
 *     cpu_l3_cache (typing.Optional[int]): L3 cache size (KiB).
 *     cpu_l3_cache_total (typing.Optional[int]): Total L3 cache size (KiB) across all cores.
 *     cpu_flags (typing.List[str]): CPU features/flags.
 *     cpus (typing.List[sc_crawler.table_fields.Cpu]): JSON array of known CPU details, e.g. the manufacturer, family, model; L1/L2/L3 cache size; microcode version; feature flags; bugs etc.
 *     ecpus (typing.Optional[float]): The effective "real-world" core count, calculated by dividing the maximum multi-core SCore by the single-core SCore.
 *     scalability (typing.Optional[float]): Measures how efficiently the server scales from a single core performance to using multiple cores. A score of 100% means perfect linear scaling with zero performance loss.
 *     hw_virt (typing.Optional[bool]): If hardware virtualization (e.g. KVM) is supported.
 *     memory_amount (int): RAM amount (MiB) reported by the vendor.
 *     memory_amount_actual (typing.Optional[int]): Actual RAM amount (MiB) measured on the instance via lstopo or other tool. This amount might not match the vendor-reported memory due to the BIOS or the hypervisor reserving a small percentage.
 *     memory_generation (typing.Optional[sc_crawler.table_fields.DdrGeneration]): Generation of the DDR SDRAM, e.g. DDR4 or DDR5.
 *     memory_speed (typing.Optional[int]): DDR SDRAM clock rate (Mhz).
 *     memory_ecc (typing.Optional[bool]): If the DDR SDRAM uses error correction code to detect and correct n-bit data corruption.
 *     accelerator_count (float): Number of accelerator(s), e.g. GPUs or NPUs.
 *     accelerator_memory_min (typing.Optional[int]): Memory (MiB) allocated to the lowest-end accelerator.
 *     accelerator_memory_total (typing.Optional[int]): Overall memory (MiB) allocated to all the accelerator(s).
 *     accelerator_type (typing.Optional[sc_crawler.table_fields.AcceleratorType]): The type of the primary accelerator, e.g. GPU or NPU.
 *     accelerator_manufacturer (typing.Optional[str]): The manufacturer of the primary accelerator, e.g. Nvidia or AMD.
 *     accelerator_family (typing.Optional[str]): The product family of the primary accelerator, e.g. Turing.
 *     accelerator_model (typing.Optional[str]): The model number of the primary accelerator, e.g. Tesla T4.
 *     accelerators (typing.List[sc_crawler.table_fields.Accelerator]): JSON array of accelerator details, including the manufacturer, name, and memory (MiB) of each accelerator.
 *     storage_size (int): Overall size (GB) of the disk(s).
 *     storage_type (typing.Optional[sc_crawler.table_fields.StorageType]): Primary disk type, e.g. HDD, SSD, or NVMe SSD.
 *     storages (typing.List[sc_crawler.table_fields.Disk]): JSON array of disks attached to the server, including the size (GB) and type of each disk.
 *     storage_read_iops_max (typing.Optional[int]): The vendor-published maximum read IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
 *     storage_write_iops_max (typing.Optional[int]): The vendor-published maximum write IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
 *     storage_read_throughput_max (typing.Optional[int]): The vendor-published maximum read throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
 *     storage_write_throughput_max (typing.Optional[int]): The vendor-published maximum write throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
 *     compatible_storage_ids (typing.Optional[typing.List[str]]): List of storage_ids that can be attached to the server as extra storage.
 *     bootable_storage_ids (typing.Optional[typing.List[str]]): List of storage_ids that can be used as the boot (OS) disk of the server. Empty list if none of them can, null if not known.
 *     network_speed_baseline (typing.Optional[float]): The baseline network performance (Gbps) of the server, aggregated over all network cards.
 *     network_speed_max (typing.Optional[float]): The maximum network performance (Gbps) of the server, aggregated over all network cards.
 *     network_storage_speed_baseline (typing.Optional[float]): The baseline bandwidth performance of network-attached storage (Gbps).
 *     network_storage_speed_max (typing.Optional[float]): The maximum bandwidth performance of network-attached storage (Gbps).
 *     inbound_traffic (float): Amount of complimentary inbound traffic (GB) per month.
 *     outbound_traffic (float): Amount of complimentary outbound traffic (GB) per month.
 *     ipv4 (int): Number of complimentary IPv4 address(es).
 *     average_time_to_start (typing.Optional[float]): Average time to start the server (seconds).
 *     retirement_date (typing.Optional[datetime.date]): Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface Server {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Server Id
   * Unique identifier, as called at the Vendor.
   */
  server_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Api Reference Object
   * How this resource is referenced in the vendor API calls, including the parameter name(s).
   */
  api_reference_object?: Record<string, any> | null;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Description
   * Short description.
   */
  description: string;
  /**
   * Family
   * Broad workload class of the server in the vendor's own naming, e.g. General Purpose, Compute Optimized or Memory Optimized.
   */
  family?: string | null;
  /**
   * Series
   * Hardware line and generation of the server, e.g. m5 (AWS), n2 (GCP) or b3 (OVH).
   */
  series?: string | null;
  /**
   * Vcpus
   * Default number of virtual CPUs (vCPU) of the server.
   */
  vcpus?: number;
  /** Hypervisor of the server, e.g. KVM, Xen, Nitro or Hyper-V, or Bare metal for servers without a hypervisor. Empty when not known. */
  hypervisor?: Hypervisor | null;
  /** Allocation of CPU(s) to the server, e.g. shared, burstable or dedicated. */
  cpu_allocation?: CpuAllocation;
  /**
   * Cpu Cores
   * Default number of CPU cores of the server. Equals to vCPUs when HyperThreading is disabled.
   */
  cpu_cores?: number | null;
  /**
   * Cpu Speed
   * Vendor-reported maximum CPU clock speed (GHz).
   */
  cpu_speed?: number | null;
  /** CPU architecture (arm64, arm64_mac, i386, or x86_64). */
  cpu_architecture?: CpuArchitecture;
  /**
   * Cpu Manufacturer
   * The manufacturer of the primary processor, e.g. Intel or AMD.
   */
  cpu_manufacturer?: string | null;
  /**
   * Cpu Family
   * The product line/family of the primary processor, e.g. Xeon, Core i7, Ryzen 9.
   */
  cpu_family?: string | null;
  /**
   * Cpu Model
   * The model number of the primary processor, e.g. 9750H.
   */
  cpu_model?: string | null;
  /**
   * Cpu L1D Cache
   * L1 data cache size (KiB).
   */
  cpu_l1d_cache?: number | null;
  /**
   * Cpu L1D Cache Total
   * Total L1 data cache size (KiB) across all cores.
   */
  cpu_l1d_cache_total?: number | null;
  /**
   * Cpu L1I Cache
   * L1 instruction cache size (KiB).
   */
  cpu_l1i_cache?: number | null;
  /**
   * Cpu L1I Cache Total
   * Total L1 instruction cache size (KiB) across all cores.
   */
  cpu_l1i_cache_total?: number | null;
  /**
   * Cpu L2 Cache
   * L2 cache size (KiB).
   */
  cpu_l2_cache?: number | null;
  /**
   * Cpu L2 Cache Total
   * Total L2 cache size (KiB) across all cores.
   */
  cpu_l2_cache_total?: number | null;
  /**
   * Cpu L3 Cache
   * L3 cache size (KiB).
   */
  cpu_l3_cache?: number | null;
  /**
   * Cpu L3 Cache Total
   * Total L3 cache size (KiB) across all cores.
   */
  cpu_l3_cache_total?: number | null;
  /**
   * Cpu Flags
   * CPU features/flags.
   * @default []
   */
  cpu_flags?: string[];
  /**
   * Cpus
   * JSON array of known CPU details, e.g. the manufacturer, family, model; L1/L2/L3 cache size; microcode version; feature flags; bugs etc.
   * @default []
   */
  cpus?: Cpu[];
  /**
   * Ecpus
   * The effective "real-world" core count, calculated by dividing the maximum multi-core SCore by the single-core SCore.
   */
  ecpus?: number | null;
  /**
   * Scalability
   * Measures how efficiently the server scales from a single core performance to using multiple cores. A score of 100% means perfect linear scaling with zero performance loss.
   */
  scalability?: number | null;
  /**
   * Hw Virt
   * If hardware virtualization (e.g. KVM) is supported.
   */
  hw_virt?: boolean | null;
  /**
   * Memory Amount
   * RAM amount (MiB) reported by the vendor.
   */
  memory_amount?: number;
  /**
   * Memory Amount Actual
   * Actual RAM amount (MiB) measured on the instance via lstopo or other tool. This amount might not match the vendor-reported memory due to the BIOS or the hypervisor reserving a small percentage.
   */
  memory_amount_actual?: number | null;
  /** Generation of the DDR SDRAM, e.g. DDR4 or DDR5. */
  memory_generation?: DdrGeneration | null;
  /**
   * Memory Speed
   * DDR SDRAM clock rate (Mhz).
   */
  memory_speed?: number | null;
  /**
   * Memory Ecc
   * If the DDR SDRAM uses error correction code to detect and correct n-bit data corruption.
   */
  memory_ecc?: boolean | null;
  /**
   * Accelerator Count
   * Number of accelerator(s), e.g. GPUs or NPUs.
   * @default 0
   */
  accelerator_count?: number;
  /**
   * Accelerator Memory Min
   * Memory (MiB) allocated to the lowest-end accelerator.
   */
  accelerator_memory_min?: number | null;
  /**
   * Accelerator Memory Total
   * Overall memory (MiB) allocated to all the accelerator(s).
   */
  accelerator_memory_total?: number | null;
  /** The type of the primary accelerator, e.g. GPU or NPU. */
  accelerator_type?: AcceleratorType | null;
  /**
   * Accelerator Manufacturer
   * The manufacturer of the primary accelerator, e.g. Nvidia or AMD.
   */
  accelerator_manufacturer?: string | null;
  /**
   * Accelerator Family
   * The product family of the primary accelerator, e.g. Turing.
   */
  accelerator_family?: string | null;
  /**
   * Accelerator Model
   * The model number of the primary accelerator, e.g. Tesla T4.
   */
  accelerator_model?: string | null;
  /**
   * Accelerators
   * JSON array of accelerator details, including the manufacturer, name, and memory (MiB) of each accelerator.
   * @default []
   */
  accelerators?: Accelerator[];
  /**
   * Storage Size
   * Overall size (GB) of the disk(s).
   * @default 0
   */
  storage_size?: number;
  /** Primary disk type, e.g. HDD, SSD, or NVMe SSD. */
  storage_type?: StorageType | null;
  /**
   * Storages
   * JSON array of disks attached to the server, including the size (GB) and type of each disk.
   * @default []
   */
  storages?: Disk[];
  /**
   * Storage Read Iops Max
   * The vendor-published maximum read IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_read_iops_max?: number | null;
  /**
   * Storage Write Iops Max
   * The vendor-published maximum write IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_write_iops_max?: number | null;
  /**
   * Storage Read Throughput Max
   * The vendor-published maximum read throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_read_throughput_max?: number | null;
  /**
   * Storage Write Throughput Max
   * The vendor-published maximum write throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_write_throughput_max?: number | null;
  /**
   * Compatible Storage Ids
   * List of storage_ids that can be attached to the server as extra storage.
   */
  compatible_storage_ids?: string[] | null;
  /**
   * Bootable Storage Ids
   * List of storage_ids that can be used as the boot (OS) disk of the server. Empty list if none of them can, null if not known.
   */
  bootable_storage_ids?: string[] | null;
  /**
   * Network Speed Baseline
   * The baseline network performance (Gbps) of the server, aggregated over all network cards.
   */
  network_speed_baseline?: number | null;
  /**
   * Network Speed Max
   * The maximum network performance (Gbps) of the server, aggregated over all network cards.
   */
  network_speed_max?: number | null;
  /**
   * Network Storage Speed Baseline
   * The baseline bandwidth performance of network-attached storage (Gbps).
   */
  network_storage_speed_baseline?: number | null;
  /**
   * Network Storage Speed Max
   * The maximum bandwidth performance of network-attached storage (Gbps).
   */
  network_storage_speed_max?: number | null;
  /**
   * Inbound Traffic
   * Amount of complimentary inbound traffic (GB) per month.
   * @default 0
   */
  inbound_traffic?: number;
  /**
   * Outbound Traffic
   * Amount of complimentary outbound traffic (GB) per month.
   * @default 0
   */
  outbound_traffic?: number;
  /**
   * Ipv4
   * Number of complimentary IPv4 address(es).
   * @default 0
   */
  ipv4?: number;
  /**
   * Average Time To Start
   * Average time to start the server (seconds).
   */
  average_time_to_start?: number | null;
  /**
   * Retirement Date
   * Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
   */
  retirement_date?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** ServerBase */
export interface ServerBase {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Server Id
   * Unique identifier, as called at the Vendor.
   */
  server_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Api Reference Object
   * How this resource is referenced in the vendor API calls, including the parameter name(s).
   */
  api_reference_object?: Record<string, any> | null;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Description
   * Short description.
   */
  description: string;
  /**
   * Family
   * Broad workload class of the server in the vendor's own naming, e.g. General Purpose, Compute Optimized or Memory Optimized.
   */
  family?: string | null;
  /**
   * Series
   * Hardware line and generation of the server, e.g. m5 (AWS), n2 (GCP) or b3 (OVH).
   */
  series?: string | null;
  /**
   * Vcpus
   * Default number of virtual CPUs (vCPU) of the server.
   */
  vcpus?: number;
  /** Hypervisor of the server, e.g. KVM, Xen, Nitro or Hyper-V, or Bare metal for servers without a hypervisor. Empty when not known. */
  hypervisor?: Hypervisor | null;
  /** Allocation of CPU(s) to the server, e.g. shared, burstable or dedicated. */
  cpu_allocation?: CpuAllocation;
  /**
   * Cpu Cores
   * Default number of CPU cores of the server. Equals to vCPUs when HyperThreading is disabled.
   */
  cpu_cores?: number | null;
  /**
   * Cpu Speed
   * Vendor-reported maximum CPU clock speed (GHz).
   */
  cpu_speed?: number | null;
  /** CPU architecture (arm64, arm64_mac, i386, or x86_64). */
  cpu_architecture?: CpuArchitecture;
  /**
   * Cpu Manufacturer
   * The manufacturer of the primary processor, e.g. Intel or AMD.
   */
  cpu_manufacturer?: string | null;
  /**
   * Cpu Family
   * The product line/family of the primary processor, e.g. Xeon, Core i7, Ryzen 9.
   */
  cpu_family?: string | null;
  /**
   * Cpu Model
   * The model number of the primary processor, e.g. 9750H.
   */
  cpu_model?: string | null;
  /**
   * Cpu L1D Cache
   * L1 data cache size (KiB).
   */
  cpu_l1d_cache?: number | null;
  /**
   * Cpu L1D Cache Total
   * Total L1 data cache size (KiB) across all cores.
   */
  cpu_l1d_cache_total?: number | null;
  /**
   * Cpu L1I Cache
   * L1 instruction cache size (KiB).
   */
  cpu_l1i_cache?: number | null;
  /**
   * Cpu L1I Cache Total
   * Total L1 instruction cache size (KiB) across all cores.
   */
  cpu_l1i_cache_total?: number | null;
  /**
   * Cpu L2 Cache
   * L2 cache size (KiB).
   */
  cpu_l2_cache?: number | null;
  /**
   * Cpu L2 Cache Total
   * Total L2 cache size (KiB) across all cores.
   */
  cpu_l2_cache_total?: number | null;
  /**
   * Cpu L3 Cache
   * L3 cache size (KiB).
   */
  cpu_l3_cache?: number | null;
  /**
   * Cpu L3 Cache Total
   * Total L3 cache size (KiB) across all cores.
   */
  cpu_l3_cache_total?: number | null;
  /**
   * Cpu Flags
   * CPU features/flags.
   * @default []
   */
  cpu_flags?: string[];
  /**
   * Cpus
   * JSON array of known CPU details, e.g. the manufacturer, family, model; L1/L2/L3 cache size; microcode version; feature flags; bugs etc.
   * @default []
   */
  cpus?: Cpu[];
  /**
   * Ecpus
   * The effective "real-world" core count, calculated by dividing the maximum multi-core SCore by the single-core SCore.
   */
  ecpus?: number | null;
  /**
   * Scalability
   * Measures how efficiently the server scales from a single core performance to using multiple cores. A score of 100% means perfect linear scaling with zero performance loss.
   */
  scalability?: number | null;
  /**
   * Hw Virt
   * If hardware virtualization (e.g. KVM) is supported.
   */
  hw_virt?: boolean | null;
  /**
   * Memory Amount
   * RAM amount (MiB) reported by the vendor.
   */
  memory_amount?: number;
  /**
   * Memory Amount Actual
   * Actual RAM amount (MiB) measured on the instance via lstopo or other tool. This amount might not match the vendor-reported memory due to the BIOS or the hypervisor reserving a small percentage.
   */
  memory_amount_actual?: number | null;
  /** Generation of the DDR SDRAM, e.g. DDR4 or DDR5. */
  memory_generation?: DdrGeneration | null;
  /**
   * Memory Speed
   * DDR SDRAM clock rate (Mhz).
   */
  memory_speed?: number | null;
  /**
   * Memory Ecc
   * If the DDR SDRAM uses error correction code to detect and correct n-bit data corruption.
   */
  memory_ecc?: boolean | null;
  /**
   * Accelerator Count
   * Number of accelerator(s), e.g. GPUs or NPUs.
   * @default 0
   */
  accelerator_count?: number;
  /**
   * Accelerator Memory Min
   * Memory (MiB) allocated to the lowest-end accelerator.
   */
  accelerator_memory_min?: number | null;
  /**
   * Accelerator Memory Total
   * Overall memory (MiB) allocated to all the accelerator(s).
   */
  accelerator_memory_total?: number | null;
  /** The type of the primary accelerator, e.g. GPU or NPU. */
  accelerator_type?: AcceleratorType | null;
  /**
   * Accelerator Manufacturer
   * The manufacturer of the primary accelerator, e.g. Nvidia or AMD.
   */
  accelerator_manufacturer?: string | null;
  /**
   * Accelerator Family
   * The product family of the primary accelerator, e.g. Turing.
   */
  accelerator_family?: string | null;
  /**
   * Accelerator Model
   * The model number of the primary accelerator, e.g. Tesla T4.
   */
  accelerator_model?: string | null;
  /**
   * Accelerators
   * JSON array of accelerator details, including the manufacturer, name, and memory (MiB) of each accelerator.
   * @default []
   */
  accelerators?: Accelerator[];
  /**
   * Storage Size
   * Overall size (GB) of the disk(s).
   * @default 0
   */
  storage_size?: number;
  /** Primary disk type, e.g. HDD, SSD, or NVMe SSD. */
  storage_type?: StorageType | null;
  /**
   * Storages
   * JSON array of disks attached to the server, including the size (GB) and type of each disk.
   * @default []
   */
  storages?: Disk[];
  /**
   * Storage Read Iops Max
   * The vendor-published maximum read IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_read_iops_max?: number | null;
  /**
   * Storage Write Iops Max
   * The vendor-published maximum write IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_write_iops_max?: number | null;
  /**
   * Storage Read Throughput Max
   * The vendor-published maximum read throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_read_throughput_max?: number | null;
  /**
   * Storage Write Throughput Max
   * The vendor-published maximum write throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_write_throughput_max?: number | null;
  /**
   * Compatible Storage Ids
   * List of storage_ids that can be attached to the server as extra storage.
   */
  compatible_storage_ids?: string[] | null;
  /**
   * Bootable Storage Ids
   * List of storage_ids that can be used as the boot (OS) disk of the server. Empty list if none of them can, null if not known.
   */
  bootable_storage_ids?: string[] | null;
  /**
   * Network Speed Baseline
   * The baseline network performance (Gbps) of the server, aggregated over all network cards.
   */
  network_speed_baseline?: number | null;
  /**
   * Network Speed Max
   * The maximum network performance (Gbps) of the server, aggregated over all network cards.
   */
  network_speed_max?: number | null;
  /**
   * Network Storage Speed Baseline
   * The baseline bandwidth performance of network-attached storage (Gbps).
   */
  network_storage_speed_baseline?: number | null;
  /**
   * Network Storage Speed Max
   * The maximum bandwidth performance of network-attached storage (Gbps).
   */
  network_storage_speed_max?: number | null;
  /**
   * Inbound Traffic
   * Amount of complimentary inbound traffic (GB) per month.
   * @default 0
   */
  inbound_traffic?: number;
  /**
   * Outbound Traffic
   * Amount of complimentary outbound traffic (GB) per month.
   * @default 0
   */
  outbound_traffic?: number;
  /**
   * Ipv4
   * Number of complimentary IPv4 address(es).
   * @default 0
   */
  ipv4?: number;
  /**
   * Average Time To Start
   * Average time to start the server (seconds).
   */
  average_time_to_start?: number | null;
  /**
   * Retirement Date
   * Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
   */
  retirement_date?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/**
 * ServerDebugInfo
 * Debug information about a single server type and its benchmark coverage.
 */
export interface ServerDebugInfo {
  /**
   * Vendor Id
   * Vendor identifier
   */
  vendor_id: string;
  /**
   * Server Id
   * Server type identifier
   */
  server_id: string;
  /**
   * Api Reference
   * API reference name for the server
   */
  api_reference: string;
  /**
   * Status
   * Server status (e.g., 'ACTIVE', 'INACTIVE')
   */
  status: string;
  /**
   * Has Hw Info
   * Whether hardware information (e.g. CPU flags) is available
   */
  has_hw_info: boolean;
  /**
   * Has Price
   * Whether any pricing data is available
   */
  has_price: boolean;
  /**
   * Has Benchmarks
   * Whether any benchmark data is available
   */
  has_benchmarks: boolean;
  /**
   * Benchmarks
   * Map of benchmark family names to availability (true if at least one score exists)
   */
  benchmarks: Record<string, boolean>;
}

/**
 * ServerDescription
 * Variable length, plain English descriptions of Server hardware specs, performance, cost-efficiency, and workflow fit.
 *
 * Attributes:
 *     page (typing.List[str]): Detailed server description with up to 500 words total across multiple paragraphs on hardware specs, benchmark-relative performance, qualitative cost efficiency, tradeoffs, and workload fit.
 *     description (str): Dense and technical server description using around 150 words in a single paragraph.
 *     og_description (str): 200 character server description explicitly including vendor and server name.
 *     meta_description (str): 150 character server description explicitly including vendor and server name.
 *     tagline (str): 20-word tagline on server positioning and key differentiators without the vendor or server name.
 *     bullet_points (typing.List[str]): 4-6 concise bullet points highlighting key features and best-fit workloads.
 *     categories (typing.List[sc_crawler.table_fields.Category]): One or more workload categories best fitting the server.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 *     vendor_id (str): Reference to the Vendor.
 *     server_id (str): Unique identifier, as called at the Vendor.
 */
export interface ServerDescription {
  /**
   * Page
   * Detailed server description with up to 500 words total across multiple paragraphs on hardware specs, benchmark-relative performance, qualitative cost efficiency, tradeoffs, and workload fit.
   */
  page: string[];
  /**
   * Description
   * Dense and technical server description using around 150 words in a single paragraph.
   */
  description: string;
  /**
   * Og Description
   * 200 character server description explicitly including vendor and server name.
   */
  og_description: string;
  /**
   * Meta Description
   * 150 character server description explicitly including vendor and server name.
   */
  meta_description: string;
  /**
   * Tagline
   * 20-word tagline on server positioning and key differentiators without the vendor or server name.
   */
  tagline: string;
  /**
   * Bullet Points
   * 4-6 concise bullet points highlighting key features and best-fit workloads.
   */
  bullet_points: string[];
  /**
   * Categories
   * One or more workload categories best fitting the server.
   */
  categories: Category[];
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Server Id
   * Unique identifier, as called at the Vendor.
   */
  server_id: string;
}

/**
 * ServerDescriptionSnapshot
 * Columnar snapshot of the `server_description` table.
 */
export interface ServerDescriptionSnapshot {
  /**
   * Page
   * Detailed server description with up to 500 words total across multiple paragraphs on hardware specs, benchmark-relative performance, qualitative cost efficiency, tradeoffs, and workload fit.
   */
  page: string[][];
  /**
   * Description
   * Dense and technical server description using around 150 words in a single paragraph.
   */
  description: string[];
  /**
   * Og Description
   * 200 character server description explicitly including vendor and server name.
   */
  og_description: string[];
  /**
   * Meta Description
   * 150 character server description explicitly including vendor and server name.
   */
  meta_description: string[];
  /**
   * Tagline
   * 20-word tagline on server positioning and key differentiators without the vendor or server name.
   */
  tagline: string[];
  /**
   * Bullet Points
   * 4-6 concise bullet points highlighting key features and best-fit workloads.
   */
  bullet_points: string[][];
  /**
   * Categories
   * One or more workload categories best fitting the server.
   */
  categories: Category[][];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Server Id
   * Unique identifier, as called at the Vendor.
   */
  server_id: string[];
}

/**
 * ServerFaq
 * A frequently asked question about a server, with its answer.
 */
export interface ServerFaq {
  /**
   * Id
   * Stable key of the question, e.g. `specs` or `price`.
   */
  id: string;
  /**
   * Question
   * The question.
   */
  question: string;
  /**
   * Answer
   * The answer as plain text.
   */
  answer: string;
  /**
   * Answer Html
   * The answer as HTML, with links only (absolute URLs).
   */
  answer_html: string;
}

/** ServerPKs */
export interface ServerPKs {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Server Id
   * Unique identifier, as called at the Vendor.
   */
  server_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Api Reference Object
   * How this resource is referenced in the vendor API calls, including the parameter name(s).
   */
  api_reference_object?: Record<string, any> | null;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Description
   * Short description.
   */
  description: string;
  /**
   * Family
   * Broad workload class of the server in the vendor's own naming, e.g. General Purpose, Compute Optimized or Memory Optimized.
   */
  family?: string | null;
  /**
   * Series
   * Hardware line and generation of the server, e.g. m5 (AWS), n2 (GCP) or b3 (OVH).
   */
  series?: string | null;
  /**
   * Vcpus
   * Default number of virtual CPUs (vCPU) of the server.
   */
  vcpus?: number;
  /** Hypervisor of the server, e.g. KVM, Xen, Nitro or Hyper-V, or Bare metal for servers without a hypervisor. Empty when not known. */
  hypervisor?: Hypervisor | null;
  /** Allocation of CPU(s) to the server, e.g. shared, burstable or dedicated. */
  cpu_allocation?: CpuAllocation;
  /**
   * Cpu Cores
   * Default number of CPU cores of the server. Equals to vCPUs when HyperThreading is disabled.
   */
  cpu_cores?: number | null;
  /**
   * Cpu Speed
   * Vendor-reported maximum CPU clock speed (GHz).
   */
  cpu_speed?: number | null;
  /** CPU architecture (arm64, arm64_mac, i386, or x86_64). */
  cpu_architecture?: CpuArchitecture;
  /**
   * Cpu Manufacturer
   * The manufacturer of the primary processor, e.g. Intel or AMD.
   */
  cpu_manufacturer?: string | null;
  /**
   * Cpu Family
   * The product line/family of the primary processor, e.g. Xeon, Core i7, Ryzen 9.
   */
  cpu_family?: string | null;
  /**
   * Cpu Model
   * The model number of the primary processor, e.g. 9750H.
   */
  cpu_model?: string | null;
  /**
   * Cpu L1D Cache
   * L1 data cache size (KiB).
   */
  cpu_l1d_cache?: number | null;
  /**
   * Cpu L1D Cache Total
   * Total L1 data cache size (KiB) across all cores.
   */
  cpu_l1d_cache_total?: number | null;
  /**
   * Cpu L1I Cache
   * L1 instruction cache size (KiB).
   */
  cpu_l1i_cache?: number | null;
  /**
   * Cpu L1I Cache Total
   * Total L1 instruction cache size (KiB) across all cores.
   */
  cpu_l1i_cache_total?: number | null;
  /**
   * Cpu L2 Cache
   * L2 cache size (KiB).
   */
  cpu_l2_cache?: number | null;
  /**
   * Cpu L2 Cache Total
   * Total L2 cache size (KiB) across all cores.
   */
  cpu_l2_cache_total?: number | null;
  /**
   * Cpu L3 Cache
   * L3 cache size (KiB).
   */
  cpu_l3_cache?: number | null;
  /**
   * Cpu L3 Cache Total
   * Total L3 cache size (KiB) across all cores.
   */
  cpu_l3_cache_total?: number | null;
  /**
   * Cpu Flags
   * CPU features/flags.
   * @default []
   */
  cpu_flags?: string[];
  /**
   * Cpus
   * JSON array of known CPU details, e.g. the manufacturer, family, model; L1/L2/L3 cache size; microcode version; feature flags; bugs etc.
   * @default []
   */
  cpus?: Cpu[];
  /**
   * Ecpus
   * The effective "real-world" core count, calculated by dividing the maximum multi-core SCore by the single-core SCore.
   */
  ecpus?: number | null;
  /**
   * Scalability
   * Measures how efficiently the server scales from a single core performance to using multiple cores. A score of 100% means perfect linear scaling with zero performance loss.
   */
  scalability?: number | null;
  /**
   * Hw Virt
   * If hardware virtualization (e.g. KVM) is supported.
   */
  hw_virt?: boolean | null;
  /**
   * Memory Amount
   * RAM amount (MiB) reported by the vendor.
   */
  memory_amount?: number;
  /**
   * Memory Amount Actual
   * Actual RAM amount (MiB) measured on the instance via lstopo or other tool. This amount might not match the vendor-reported memory due to the BIOS or the hypervisor reserving a small percentage.
   */
  memory_amount_actual?: number | null;
  /** Generation of the DDR SDRAM, e.g. DDR4 or DDR5. */
  memory_generation?: DdrGeneration | null;
  /**
   * Memory Speed
   * DDR SDRAM clock rate (Mhz).
   */
  memory_speed?: number | null;
  /**
   * Memory Ecc
   * If the DDR SDRAM uses error correction code to detect and correct n-bit data corruption.
   */
  memory_ecc?: boolean | null;
  /**
   * Accelerator Count
   * Number of accelerator(s), e.g. GPUs or NPUs.
   * @default 0
   */
  accelerator_count?: number;
  /**
   * Accelerator Memory Min
   * Memory (MiB) allocated to the lowest-end accelerator.
   */
  accelerator_memory_min?: number | null;
  /**
   * Accelerator Memory Total
   * Overall memory (MiB) allocated to all the accelerator(s).
   */
  accelerator_memory_total?: number | null;
  /** The type of the primary accelerator, e.g. GPU or NPU. */
  accelerator_type?: AcceleratorType | null;
  /**
   * Accelerator Manufacturer
   * The manufacturer of the primary accelerator, e.g. Nvidia or AMD.
   */
  accelerator_manufacturer?: string | null;
  /**
   * Accelerator Family
   * The product family of the primary accelerator, e.g. Turing.
   */
  accelerator_family?: string | null;
  /**
   * Accelerator Model
   * The model number of the primary accelerator, e.g. Tesla T4.
   */
  accelerator_model?: string | null;
  /**
   * Accelerators
   * JSON array of accelerator details, including the manufacturer, name, and memory (MiB) of each accelerator.
   * @default []
   */
  accelerators?: Accelerator[];
  /**
   * Storage Size
   * Overall size (GB) of the disk(s).
   * @default 0
   */
  storage_size?: number;
  /** Primary disk type, e.g. HDD, SSD, or NVMe SSD. */
  storage_type?: StorageType | null;
  /**
   * Storages
   * JSON array of disks attached to the server, including the size (GB) and type of each disk.
   * @default []
   */
  storages?: Disk[];
  /**
   * Storage Read Iops Max
   * The vendor-published maximum read IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_read_iops_max?: number | null;
  /**
   * Storage Write Iops Max
   * The vendor-published maximum write IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_write_iops_max?: number | null;
  /**
   * Storage Read Throughput Max
   * The vendor-published maximum read throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_read_throughput_max?: number | null;
  /**
   * Storage Write Throughput Max
   * The vendor-published maximum write throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_write_throughput_max?: number | null;
  /**
   * Compatible Storage Ids
   * List of storage_ids that can be attached to the server as extra storage.
   */
  compatible_storage_ids?: string[] | null;
  /**
   * Bootable Storage Ids
   * List of storage_ids that can be used as the boot (OS) disk of the server. Empty list if none of them can, null if not known.
   */
  bootable_storage_ids?: string[] | null;
  /**
   * Network Speed Baseline
   * The baseline network performance (Gbps) of the server, aggregated over all network cards.
   */
  network_speed_baseline?: number | null;
  /**
   * Network Speed Max
   * The maximum network performance (Gbps) of the server, aggregated over all network cards.
   */
  network_speed_max?: number | null;
  /**
   * Network Storage Speed Baseline
   * The baseline bandwidth performance of network-attached storage (Gbps).
   */
  network_storage_speed_baseline?: number | null;
  /**
   * Network Storage Speed Max
   * The maximum bandwidth performance of network-attached storage (Gbps).
   */
  network_storage_speed_max?: number | null;
  /**
   * Inbound Traffic
   * Amount of complimentary inbound traffic (GB) per month.
   * @default 0
   */
  inbound_traffic?: number;
  /**
   * Outbound Traffic
   * Amount of complimentary outbound traffic (GB) per month.
   * @default 0
   */
  outbound_traffic?: number;
  /**
   * Ipv4
   * Number of complimentary IPv4 address(es).
   * @default 0
   */
  ipv4?: number;
  /**
   * Average Time To Start
   * Average time to start the server (seconds).
   */
  average_time_to_start?: number | null;
  /**
   * Retirement Date
   * Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
   */
  retirement_date?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  /** Score */
  score?: number | null;
  /** Price */
  price?: number | null;
  /** Min Price */
  min_price?: number | null;
  /** Min Price Spot */
  min_price_spot?: number | null;
  /** Min Price Ondemand */
  min_price_ondemand?: number | null;
  /** Min Price Ondemand Monthly */
  min_price_ondemand_monthly?: number | null;
  /** Score Per Price */
  score_per_price?: number | null;
  /** Selected Benchmark Score */
  selected_benchmark_score?: number | null;
  /** Selected Benchmark Score Per Price */
  selected_benchmark_score_per_price?: number | null;
  vendor: VendorBase;
  /** @default {} */
  price_breakdown?: PriceBreakdown;
}

/**
 * ServerPrice
 * Server type prices per Region and Allocation method.
 *
 * Attributes:
 *     vendor_id (str): Reference to the Vendor.
 *     region_id (str): Reference to the Region.
 *     zone_id (str): Reference to the Zone.
 *     server_id (str): Reference to the Server.
 *     operating_system (str): Operating System.
 *     allocation (Allocation): Allocation method, e.g. on-demand or spot.
 *     unit (PriceUnit): Billing unit of the pricing model.
 *     price (float): Actual price of a billing unit.
 *     price_upfront (float): Price to be paid when setting up the resource.
 *     price_tiered (typing.List[sc_crawler.table_fields.PriceTier]): List of pricing tiers with min/max thresholds and actual prices.
 *     currency (str): Currency of the prices.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface ServerPrice {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string;
  /**
   * Zone Id
   * Reference to the Zone.
   */
  zone_id: string;
  /**
   * Server Id
   * Reference to the Server.
   */
  server_id: string;
  /**
   * Operating System
   * Operating System.
   */
  operating_system: string;
  /**
   * Allocation method, e.g. on-demand or spot.
   * @default "ondemand"
   */
  allocation?: Allocation;
  /** Billing unit of the pricing model. */
  unit: PriceUnit;
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number;
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   * @default 0
   */
  price_upfront?: number;
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   * @default []
   */
  price_tiered?: PriceTier[];
  /**
   * Currency
   * Currency of the prices.
   * @default "USD"
   */
  currency?: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/**
 * ServerPriceSnapshot
 * Columnar snapshot of the `server_price` table.
 */
export interface ServerPriceSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string[];
  /**
   * Zone Id
   * Reference to the Zone.
   */
  zone_id: string[];
  /**
   * Server Id
   * Reference to the Server.
   */
  server_id: string[];
  /**
   * Operating System
   * Operating System.
   */
  operating_system: string[];
  /**
   * Allocation
   * Allocation method, e.g. on-demand or spot.
   */
  allocation: Allocation[];
  /**
   * Unit
   * Billing unit of the pricing model.
   */
  unit: PriceUnit[];
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number[];
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   */
  price_upfront: number[];
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   */
  price_tiered: PriceTier[][];
  /**
   * Currency
   * Currency of the prices.
   */
  currency: string[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
  /** Price Monthly */
  price_monthly: (number | null)[];
}

/**
 * ServerPriceWithMonthly
 * Server price extended with the monthly price of on-demand servers.
 */
export interface ServerPriceWithMonthly {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string;
  /**
   * Zone Id
   * Reference to the Zone.
   */
  zone_id: string;
  /**
   * Server Id
   * Reference to the Server.
   */
  server_id: string;
  /**
   * Operating System
   * Operating System.
   */
  operating_system: string;
  /**
   * Allocation method, e.g. on-demand or spot.
   * @default "ondemand"
   */
  allocation?: Allocation;
  /** Billing unit of the pricing model. */
  unit: PriceUnit;
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number;
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   * @default 0
   */
  price_upfront?: number;
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   * @default []
   */
  price_tiered?: PriceTier[];
  /**
   * Currency
   * Currency of the prices.
   * @default "USD"
   */
  currency?: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  /**
   * Price Monthly
   * Monthly price of on-demand servers for 730 hours, considering the price tiers (e.g. monthly caps). Empty for spot and inactive prices.
   */
  price_monthly?: number | null;
}

/** ServerPriceWithPKs */
export interface ServerPriceWithPKs {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string;
  /**
   * Zone Id
   * Reference to the Zone.
   */
  zone_id: string;
  /**
   * Server Id
   * Reference to the Server.
   */
  server_id: string;
  /**
   * Operating System
   * Operating System.
   */
  operating_system: string;
  /**
   * Allocation method, e.g. on-demand or spot.
   * @default "ondemand"
   */
  allocation?: Allocation;
  /** Billing unit of the pricing model. */
  unit: PriceUnit;
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number;
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   * @default 0
   */
  price_upfront?: number;
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   * @default []
   */
  price_tiered?: PriceTier[];
  /**
   * Currency
   * Currency of the prices.
   * @default "USD"
   */
  currency?: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  /** Price Monthly */
  price_monthly?: number | null;
  vendor: VendorBase;
  region: RegionBaseWithPKs;
  zone: ZoneBase;
  server: ServerWithScore;
}

/**
 * ServerSnapshot
 * Columnar snapshot of the `server` table.
 */
export interface ServerSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Server Id
   * Unique identifier, as called at the Vendor.
   */
  server_id: string[];
  /**
   * Name
   * Human-friendly name.
   */
  name: string[];
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string[];
  /**
   * Api Reference Object
   * How this resource is referenced in the vendor API calls, including the parameter name(s).
   */
  api_reference_object: (Record<string, any> | null)[];
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string[];
  /**
   * Description
   * Short description.
   */
  description: string[];
  /**
   * Family
   * Broad workload class of the server in the vendor's own naming, e.g. General Purpose, Compute Optimized or Memory Optimized.
   */
  family: (string | null)[];
  /**
   * Series
   * Hardware line and generation of the server, e.g. m5 (AWS), n2 (GCP) or b3 (OVH).
   */
  series: (string | null)[];
  /**
   * Vcpus
   * Default number of virtual CPUs (vCPU) of the server.
   */
  vcpus: number[];
  /**
   * Hypervisor
   * Hypervisor of the server, e.g. KVM, Xen, Nitro or Hyper-V, or Bare metal for servers without a hypervisor. Empty when not known.
   */
  hypervisor: (Hypervisor | null)[];
  /**
   * Cpu Allocation
   * Allocation of CPU(s) to the server, e.g. shared, burstable or dedicated.
   */
  cpu_allocation: CpuAllocation[];
  /**
   * Cpu Cores
   * Default number of CPU cores of the server. Equals to vCPUs when HyperThreading is disabled.
   */
  cpu_cores: (number | null)[];
  /**
   * Cpu Speed
   * Vendor-reported maximum CPU clock speed (GHz).
   */
  cpu_speed: (number | null)[];
  /**
   * Cpu Architecture
   * CPU architecture (arm64, arm64_mac, i386, or x86_64).
   */
  cpu_architecture: CpuArchitecture[];
  /**
   * Cpu Manufacturer
   * The manufacturer of the primary processor, e.g. Intel or AMD.
   */
  cpu_manufacturer: (string | null)[];
  /**
   * Cpu Family
   * The product line/family of the primary processor, e.g. Xeon, Core i7, Ryzen 9.
   */
  cpu_family: (string | null)[];
  /**
   * Cpu Model
   * The model number of the primary processor, e.g. 9750H.
   */
  cpu_model: (string | null)[];
  /**
   * Cpu L1D Cache
   * L1 data cache size (KiB).
   */
  cpu_l1d_cache: (number | null)[];
  /**
   * Cpu L1D Cache Total
   * Total L1 data cache size (KiB) across all cores.
   */
  cpu_l1d_cache_total: (number | null)[];
  /**
   * Cpu L1I Cache
   * L1 instruction cache size (KiB).
   */
  cpu_l1i_cache: (number | null)[];
  /**
   * Cpu L1I Cache Total
   * Total L1 instruction cache size (KiB) across all cores.
   */
  cpu_l1i_cache_total: (number | null)[];
  /**
   * Cpu L2 Cache
   * L2 cache size (KiB).
   */
  cpu_l2_cache: (number | null)[];
  /**
   * Cpu L2 Cache Total
   * Total L2 cache size (KiB) across all cores.
   */
  cpu_l2_cache_total: (number | null)[];
  /**
   * Cpu L3 Cache
   * L3 cache size (KiB).
   */
  cpu_l3_cache: (number | null)[];
  /**
   * Cpu L3 Cache Total
   * Total L3 cache size (KiB) across all cores.
   */
  cpu_l3_cache_total: (number | null)[];
  /**
   * Cpu Flags
   * CPU features/flags.
   */
  cpu_flags: string[][];
  /**
   * Cpus
   * JSON array of known CPU details, e.g. the manufacturer, family, model; L1/L2/L3 cache size; microcode version; feature flags; bugs etc.
   */
  cpus: Cpu[][];
  /**
   * Ecpus
   * The effective "real-world" core count, calculated by dividing the maximum multi-core SCore by the single-core SCore.
   */
  ecpus: (number | null)[];
  /**
   * Scalability
   * Measures how efficiently the server scales from a single core performance to using multiple cores. A score of 100% means perfect linear scaling with zero performance loss.
   */
  scalability: (number | null)[];
  /**
   * Hw Virt
   * If hardware virtualization (e.g. KVM) is supported.
   */
  hw_virt: (boolean | null)[];
  /**
   * Memory Amount
   * RAM amount (MiB) reported by the vendor.
   */
  memory_amount: number[];
  /**
   * Memory Amount Actual
   * Actual RAM amount (MiB) measured on the instance via lstopo or other tool. This amount might not match the vendor-reported memory due to the BIOS or the hypervisor reserving a small percentage.
   */
  memory_amount_actual: (number | null)[];
  /**
   * Memory Generation
   * Generation of the DDR SDRAM, e.g. DDR4 or DDR5.
   */
  memory_generation: (DdrGeneration | null)[];
  /**
   * Memory Speed
   * DDR SDRAM clock rate (Mhz).
   */
  memory_speed: (number | null)[];
  /**
   * Memory Ecc
   * If the DDR SDRAM uses error correction code to detect and correct n-bit data corruption.
   */
  memory_ecc: (boolean | null)[];
  /**
   * Accelerator Count
   * Number of accelerator(s), e.g. GPUs or NPUs.
   */
  accelerator_count: number[];
  /**
   * Accelerator Memory Min
   * Memory (MiB) allocated to the lowest-end accelerator.
   */
  accelerator_memory_min: (number | null)[];
  /**
   * Accelerator Memory Total
   * Overall memory (MiB) allocated to all the accelerator(s).
   */
  accelerator_memory_total: (number | null)[];
  /**
   * Accelerator Type
   * The type of the primary accelerator, e.g. GPU or NPU.
   */
  accelerator_type: (AcceleratorType | null)[];
  /**
   * Accelerator Manufacturer
   * The manufacturer of the primary accelerator, e.g. Nvidia or AMD.
   */
  accelerator_manufacturer: (string | null)[];
  /**
   * Accelerator Family
   * The product family of the primary accelerator, e.g. Turing.
   */
  accelerator_family: (string | null)[];
  /**
   * Accelerator Model
   * The model number of the primary accelerator, e.g. Tesla T4.
   */
  accelerator_model: (string | null)[];
  /**
   * Accelerators
   * JSON array of accelerator details, including the manufacturer, name, and memory (MiB) of each accelerator.
   */
  accelerators: Accelerator[][];
  /**
   * Storage Size
   * Overall size (GB) of the disk(s).
   */
  storage_size: number[];
  /**
   * Storage Type
   * Primary disk type, e.g. HDD, SSD, or NVMe SSD.
   */
  storage_type: (StorageType | null)[];
  /**
   * Storages
   * JSON array of disks attached to the server, including the size (GB) and type of each disk.
   */
  storages: Disk[][];
  /**
   * Storage Read Iops Max
   * The vendor-published maximum read IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_read_iops_max: (number | null)[];
  /**
   * Storage Write Iops Max
   * The vendor-published maximum write IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_write_iops_max: (number | null)[];
  /**
   * Storage Read Throughput Max
   * The vendor-published maximum read throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_read_throughput_max: (number | null)[];
  /**
   * Storage Write Throughput Max
   * The vendor-published maximum write throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_write_throughput_max: (number | null)[];
  /**
   * Compatible Storage Ids
   * List of storage_ids that can be attached to the server as extra storage.
   */
  compatible_storage_ids: (string[] | null)[];
  /**
   * Bootable Storage Ids
   * List of storage_ids that can be used as the boot (OS) disk of the server. Empty list if none of them can, null if not known.
   */
  bootable_storage_ids: (string[] | null)[];
  /**
   * Network Speed Baseline
   * The baseline network performance (Gbps) of the server, aggregated over all network cards.
   */
  network_speed_baseline: (number | null)[];
  /**
   * Network Speed Max
   * The maximum network performance (Gbps) of the server, aggregated over all network cards.
   */
  network_speed_max: (number | null)[];
  /**
   * Network Storage Speed Baseline
   * The baseline bandwidth performance of network-attached storage (Gbps).
   */
  network_storage_speed_baseline: (number | null)[];
  /**
   * Network Storage Speed Max
   * The maximum bandwidth performance of network-attached storage (Gbps).
   */
  network_storage_speed_max: (number | null)[];
  /**
   * Inbound Traffic
   * Amount of complimentary inbound traffic (GB) per month.
   */
  inbound_traffic: number[];
  /**
   * Outbound Traffic
   * Amount of complimentary outbound traffic (GB) per month.
   */
  outbound_traffic: number[];
  /**
   * Ipv4
   * Number of complimentary IPv4 address(es).
   */
  ipv4: number[];
  /**
   * Average Time To Start
   * Average time to start the server (seconds).
   */
  average_time_to_start: (number | null)[];
  /**
   * Retirement Date
   * Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
   */
  retirement_date: (string | null)[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/** ServerTableMetaData */
export interface ServerTableMetaData {
  table: NameAndDescription;
  /** Fields */
  fields: IdNameAndDescriptionAndCategory[];
}

/** ServerWithScore */
export interface ServerWithScore {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Server Id
   * Unique identifier, as called at the Vendor.
   */
  server_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Api Reference Object
   * How this resource is referenced in the vendor API calls, including the parameter name(s).
   */
  api_reference_object?: Record<string, any> | null;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Description
   * Short description.
   */
  description: string;
  /**
   * Family
   * Broad workload class of the server in the vendor's own naming, e.g. General Purpose, Compute Optimized or Memory Optimized.
   */
  family?: string | null;
  /**
   * Series
   * Hardware line and generation of the server, e.g. m5 (AWS), n2 (GCP) or b3 (OVH).
   */
  series?: string | null;
  /**
   * Vcpus
   * Default number of virtual CPUs (vCPU) of the server.
   */
  vcpus?: number;
  /** Hypervisor of the server, e.g. KVM, Xen, Nitro or Hyper-V, or Bare metal for servers without a hypervisor. Empty when not known. */
  hypervisor?: Hypervisor | null;
  /** Allocation of CPU(s) to the server, e.g. shared, burstable or dedicated. */
  cpu_allocation?: CpuAllocation;
  /**
   * Cpu Cores
   * Default number of CPU cores of the server. Equals to vCPUs when HyperThreading is disabled.
   */
  cpu_cores?: number | null;
  /**
   * Cpu Speed
   * Vendor-reported maximum CPU clock speed (GHz).
   */
  cpu_speed?: number | null;
  /** CPU architecture (arm64, arm64_mac, i386, or x86_64). */
  cpu_architecture?: CpuArchitecture;
  /**
   * Cpu Manufacturer
   * The manufacturer of the primary processor, e.g. Intel or AMD.
   */
  cpu_manufacturer?: string | null;
  /**
   * Cpu Family
   * The product line/family of the primary processor, e.g. Xeon, Core i7, Ryzen 9.
   */
  cpu_family?: string | null;
  /**
   * Cpu Model
   * The model number of the primary processor, e.g. 9750H.
   */
  cpu_model?: string | null;
  /**
   * Cpu L1D Cache
   * L1 data cache size (KiB).
   */
  cpu_l1d_cache?: number | null;
  /**
   * Cpu L1D Cache Total
   * Total L1 data cache size (KiB) across all cores.
   */
  cpu_l1d_cache_total?: number | null;
  /**
   * Cpu L1I Cache
   * L1 instruction cache size (KiB).
   */
  cpu_l1i_cache?: number | null;
  /**
   * Cpu L1I Cache Total
   * Total L1 instruction cache size (KiB) across all cores.
   */
  cpu_l1i_cache_total?: number | null;
  /**
   * Cpu L2 Cache
   * L2 cache size (KiB).
   */
  cpu_l2_cache?: number | null;
  /**
   * Cpu L2 Cache Total
   * Total L2 cache size (KiB) across all cores.
   */
  cpu_l2_cache_total?: number | null;
  /**
   * Cpu L3 Cache
   * L3 cache size (KiB).
   */
  cpu_l3_cache?: number | null;
  /**
   * Cpu L3 Cache Total
   * Total L3 cache size (KiB) across all cores.
   */
  cpu_l3_cache_total?: number | null;
  /**
   * Cpu Flags
   * CPU features/flags.
   * @default []
   */
  cpu_flags?: string[];
  /**
   * Cpus
   * JSON array of known CPU details, e.g. the manufacturer, family, model; L1/L2/L3 cache size; microcode version; feature flags; bugs etc.
   * @default []
   */
  cpus?: Cpu[];
  /**
   * Ecpus
   * The effective "real-world" core count, calculated by dividing the maximum multi-core SCore by the single-core SCore.
   */
  ecpus?: number | null;
  /**
   * Scalability
   * Measures how efficiently the server scales from a single core performance to using multiple cores. A score of 100% means perfect linear scaling with zero performance loss.
   */
  scalability?: number | null;
  /**
   * Hw Virt
   * If hardware virtualization (e.g. KVM) is supported.
   */
  hw_virt?: boolean | null;
  /**
   * Memory Amount
   * RAM amount (MiB) reported by the vendor.
   */
  memory_amount?: number;
  /**
   * Memory Amount Actual
   * Actual RAM amount (MiB) measured on the instance via lstopo or other tool. This amount might not match the vendor-reported memory due to the BIOS or the hypervisor reserving a small percentage.
   */
  memory_amount_actual?: number | null;
  /** Generation of the DDR SDRAM, e.g. DDR4 or DDR5. */
  memory_generation?: DdrGeneration | null;
  /**
   * Memory Speed
   * DDR SDRAM clock rate (Mhz).
   */
  memory_speed?: number | null;
  /**
   * Memory Ecc
   * If the DDR SDRAM uses error correction code to detect and correct n-bit data corruption.
   */
  memory_ecc?: boolean | null;
  /**
   * Accelerator Count
   * Number of accelerator(s), e.g. GPUs or NPUs.
   * @default 0
   */
  accelerator_count?: number;
  /**
   * Accelerator Memory Min
   * Memory (MiB) allocated to the lowest-end accelerator.
   */
  accelerator_memory_min?: number | null;
  /**
   * Accelerator Memory Total
   * Overall memory (MiB) allocated to all the accelerator(s).
   */
  accelerator_memory_total?: number | null;
  /** The type of the primary accelerator, e.g. GPU or NPU. */
  accelerator_type?: AcceleratorType | null;
  /**
   * Accelerator Manufacturer
   * The manufacturer of the primary accelerator, e.g. Nvidia or AMD.
   */
  accelerator_manufacturer?: string | null;
  /**
   * Accelerator Family
   * The product family of the primary accelerator, e.g. Turing.
   */
  accelerator_family?: string | null;
  /**
   * Accelerator Model
   * The model number of the primary accelerator, e.g. Tesla T4.
   */
  accelerator_model?: string | null;
  /**
   * Accelerators
   * JSON array of accelerator details, including the manufacturer, name, and memory (MiB) of each accelerator.
   * @default []
   */
  accelerators?: Accelerator[];
  /**
   * Storage Size
   * Overall size (GB) of the disk(s).
   * @default 0
   */
  storage_size?: number;
  /** Primary disk type, e.g. HDD, SSD, or NVMe SSD. */
  storage_type?: StorageType | null;
  /**
   * Storages
   * JSON array of disks attached to the server, including the size (GB) and type of each disk.
   * @default []
   */
  storages?: Disk[];
  /**
   * Storage Read Iops Max
   * The vendor-published maximum read IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_read_iops_max?: number | null;
  /**
   * Storage Write Iops Max
   * The vendor-published maximum write IOPS of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_write_iops_max?: number | null;
  /**
   * Storage Read Throughput Max
   * The vendor-published maximum read throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_read_throughput_max?: number | null;
  /**
   * Storage Write Throughput Max
   * The vendor-published maximum write throughput (MB/s) of the bundled disk(s), summed over all disks, also of different types (e.g. temp disk and NVMe), so a theoretical total. Per-disk values are in storages.
   */
  storage_write_throughput_max?: number | null;
  /**
   * Compatible Storage Ids
   * List of storage_ids that can be attached to the server as extra storage.
   */
  compatible_storage_ids?: string[] | null;
  /**
   * Bootable Storage Ids
   * List of storage_ids that can be used as the boot (OS) disk of the server. Empty list if none of them can, null if not known.
   */
  bootable_storage_ids?: string[] | null;
  /**
   * Network Speed Baseline
   * The baseline network performance (Gbps) of the server, aggregated over all network cards.
   */
  network_speed_baseline?: number | null;
  /**
   * Network Speed Max
   * The maximum network performance (Gbps) of the server, aggregated over all network cards.
   */
  network_speed_max?: number | null;
  /**
   * Network Storage Speed Baseline
   * The baseline bandwidth performance of network-attached storage (Gbps).
   */
  network_storage_speed_baseline?: number | null;
  /**
   * Network Storage Speed Max
   * The maximum bandwidth performance of network-attached storage (Gbps).
   */
  network_storage_speed_max?: number | null;
  /**
   * Inbound Traffic
   * Amount of complimentary inbound traffic (GB) per month.
   * @default 0
   */
  inbound_traffic?: number;
  /**
   * Outbound Traffic
   * Amount of complimentary outbound traffic (GB) per month.
   * @default 0
   */
  outbound_traffic?: number;
  /**
   * Ipv4
   * Number of complimentary IPv4 address(es).
   * @default 0
   */
  ipv4?: number;
  /**
   * Average Time To Start
   * Average time to start the server (seconds).
   */
  average_time_to_start?: number | null;
  /**
   * Retirement Date
   * Retirement date announced by the vendor for PLANNED_FOR_RETIREMENT and RETIRED records: the end of support (shutdown) if published, otherwise the end of sale. Empty when not announced or not known.
   */
  retirement_date?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  /** Score */
  score?: number | null;
  /** Price */
  price?: number | null;
  /** Min Price */
  min_price?: number | null;
  /** Min Price Spot */
  min_price_spot?: number | null;
  /** Min Price Ondemand */
  min_price_ondemand?: number | null;
  /** Min Price Ondemand Monthly */
  min_price_ondemand_monthly?: number | null;
  /** Score Per Price */
  score_per_price?: number | null;
  /** Selected Benchmark Score */
  selected_benchmark_score?: number | null;
  /** Selected Benchmark Score Per Price */
  selected_benchmark_score_per_price?: number | null;
}

/**
 * SnapshotList
 * Database hashes with snapshots, newest first.
 */
export interface SnapshotList {
  /**
   * Hash
   * Database hash, for `/snapshot/{hash}/...`.
   */
  hash: string[];
  /**
   * Created At
   * When the hash's snapshots became available, as RFC 3339 in UTC, to whole seconds.
   */
  created_at: string[];
}

/**
 * SnapshotManifest
 * Every file of a database hash's snapshots, sorted by path.
 *
 * Columnar, like the snapshots: one array per field, all of the same length, the
 * i-th element of each describing the i-th file.
 */
export interface SnapshotManifest {
  /**
   * Path
   * Route of each file below `/snapshot/{hash}/`, e.g. `server_price/aws`.
   */
  path: string[];
  /**
   * Rows
   * Number of rows in each file.
   */
  rows: number[];
  /**
   * Sha256
   * SHA-256 of each file's uncompressed JSON, in lowercase hex.
   */
  sha256: string[];
}

/**
 * Storage
 * Flexible storage options that can be attached to a Server.
 *
 * Attributes:
 *     vendor_id (str): Reference to the Vendor.
 *     storage_id (str): Unique identifier, as called at the Vendor.
 *     name (str): Human-friendly name.
 *     description (typing.Optional[str]): Short description.
 *     storage_type (StorageType): High-level category of the storage, e.g. HDD or SDD.
 *     max_iops (typing.Optional[int]): Maximum Input/Output Operations Per Second.
 *     max_throughput (typing.Optional[int]): Maximum Throughput (MB/s).
 *     min_size (typing.Optional[int]): Minimum required size (GB).
 *     max_size (typing.Optional[int]): Maximum possible size (GB).
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface Storage {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Storage Id
   * Unique identifier, as called at the Vendor.
   */
  storage_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Description
   * Short description.
   */
  description: string | null;
  /** High-level category of the storage, e.g. HDD or SDD. */
  storage_type: StorageType;
  /**
   * Max Iops
   * Maximum Input/Output Operations Per Second.
   */
  max_iops?: number | null;
  /**
   * Max Throughput
   * Maximum Throughput (MB/s).
   */
  max_throughput?: number | null;
  /**
   * Min Size
   * Minimum required size (GB).
   */
  min_size?: number | null;
  /**
   * Max Size
   * Maximum possible size (GB).
   */
  max_size?: number | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** StorageBase */
export interface StorageBase {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Storage Id
   * Unique identifier, as called at the Vendor.
   */
  storage_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Description
   * Short description.
   */
  description: string | null;
  /** High-level category of the storage, e.g. HDD or SDD. */
  storage_type: StorageType;
  /**
   * Max Iops
   * Maximum Input/Output Operations Per Second.
   */
  max_iops?: number | null;
  /**
   * Max Throughput
   * Maximum Throughput (MB/s).
   */
  max_throughput?: number | null;
  /**
   * Min Size
   * Minimum required size (GB).
   */
  min_size?: number | null;
  /**
   * Max Size
   * Maximum possible size (GB).
   */
  max_size?: number | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/**
 * StoragePriceSnapshot
 * Columnar snapshot of the `storage_price` table.
 */
export interface StoragePriceSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string[];
  /**
   * Storage Id
   * Reference to the Storage.
   */
  storage_id: string[];
  /**
   * Unit
   * Billing unit of the pricing model.
   */
  unit: PriceUnit[];
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number[];
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   */
  price_upfront: number[];
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   */
  price_tiered: PriceTier[][];
  /**
   * Currency
   * Currency of the prices.
   */
  currency: string[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/** StoragePriceWithPKs */
export interface StoragePriceWithPKs {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string;
  /**
   * Storage Id
   * Reference to the Storage.
   */
  storage_id: string;
  /** Billing unit of the pricing model. */
  unit: PriceUnit;
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number;
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   * @default 0
   */
  price_upfront?: number;
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   * @default []
   */
  price_tiered?: PriceTier[];
  /**
   * Currency
   * Currency of the prices.
   * @default "USD"
   */
  currency?: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  region: RegionBaseWithPKs;
  vendor: VendorBase;
  storage: StorageBase;
}

/**
 * StorageSnapshot
 * Columnar snapshot of the `storage` table.
 */
export interface StorageSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Storage Id
   * Unique identifier, as called at the Vendor.
   */
  storage_id: string[];
  /**
   * Name
   * Human-friendly name.
   */
  name: string[];
  /**
   * Description
   * Short description.
   */
  description: (string | null)[];
  /**
   * Storage Type
   * High-level category of the storage, e.g. HDD or SDD.
   */
  storage_type: StorageType[];
  /**
   * Max Iops
   * Maximum Input/Output Operations Per Second.
   */
  max_iops: (number | null)[];
  /**
   * Max Throughput
   * Maximum Throughput (MB/s).
   */
  max_throughput: (number | null)[];
  /**
   * Min Size
   * Minimum required size (GB).
   */
  min_size: (number | null)[];
  /**
   * Max Size
   * Maximum possible size (GB).
   */
  max_size: (number | null)[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * TrafficPriceSnapshot
 * Columnar snapshot of the `traffic_price` table.
 */
export interface TrafficPriceSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string[];
  /**
   * Direction
   * Direction of the traffic: inbound or outbound.
   */
  direction: TrafficDirection[];
  /**
   * Unit
   * Billing unit of the pricing model.
   */
  unit: PriceUnit[];
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number[];
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   */
  price_upfront: number[];
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   */
  price_tiered: PriceTier[][];
  /**
   * Currency
   * Currency of the prices.
   */
  currency: string[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/** TrafficPriceWithPKsWithMonthlyTraffic */
export interface TrafficPriceWithPKsWithMonthlyTraffic {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string;
  /** Direction of the traffic: inbound or outbound. */
  direction: TrafficDirection;
  /** Billing unit of the pricing model. */
  unit: PriceUnit;
  /**
   * Price
   * Actual price of a billing unit.
   */
  price: number;
  /**
   * Price Upfront
   * Price to be paid when setting up the resource.
   * @default 0
   */
  price_upfront?: number;
  /**
   * Price Tiered
   * List of pricing tiers with min/max thresholds and actual prices.
   * @default []
   */
  price_tiered?: PriceTier[];
  /**
   * Currency
   * Currency of the prices.
   * @default "USD"
   */
  currency?: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
  region: RegionBaseWithPKs;
  vendor: VendorBase;
  /** Price Monthly Traffic */
  price_monthly_traffic?: number | null;
}

/**
 * User
 * User object extracted from a verified Bearer token.
 */
export interface User {
  /** User Id */
  user_id: string;
  /** Api Credits Per Minute */
  api_credits_per_minute?: number | null;
  [key: string]: any;
}

/** ValidationError */
export interface ValidationError {
  /** Location */
  loc: (string | number)[];
  /** Message */
  msg: string;
  /** Error Type */
  type: string;
  /** Input */
  input?: any;
  /** Context */
  ctx?: object;
}

/**
 * Vendor
 * Compute resource vendors, such as cloud and server providers.
 *
 * Examples:
 *     >>> from sc_crawler.tables import Vendor
 *     >>> from sc_crawler.lookup import countries
 *     >>> aws = Vendor(vendor_id='aws', name='Amazon Web Services', homepage='https://aws.amazon.com', country=countries["US"], founding_year=2002)
 *     >>> aws
 *     Vendor(vendor_id='aws'...
 *     >>> from sc_crawler import vendors
 *     >>> vendors.aws
 *     Vendor(vendor_id='aws'...
 *
 *
 * Attributes:
 *     vendor_id (str): Unique identifier.
 *     name (str): Human-friendly name.
 *     logo (typing.Optional[str]): Publicly accessible URL to the image of the Vendor's logo.
 *     homepage (typing.Optional[str]): Public homepage of the Vendor.
 *     country_id (str): Reference to the Country, where the Vendor's main headquarter is located.
 *     state (typing.Optional[str]): Optional state/administrative area of the Vendor's location within the Country.
 *     city (typing.Optional[str]): Optional city name of the Vendor's main location.
 *     address_line (typing.Optional[str]): Optional address line of the Vendor's main location.
 *     zip_code (typing.Optional[str]): Optional ZIP code of the Vendor's main location.
 *     founding_year (int): 4-digit year when the public cloud service of the Vendor was launched.
 *     status_page (typing.Optional[str]): Public status page of the Vendor.
 *     stopped_server_charged (typing.Optional[bool]): If the Vendor charges for stopped servers. In case it depends on the instance type or different versions of stopped states, this field reports the worst case.
 *     billing_increment_seconds (typing.Optional[int]): The smallest increment of time for which the Vendor bills for.
 *     minimum_billing_seconds (typing.Optional[int]): The minimum amount of time for which the Vendor bills for. In case it depends on the instance type or other context, this field reports the worst case.
 *     billing_comment (typing.Optional[str]): Comment on the Vendor's billing.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface Vendor {
  /**
   * Vendor Id
   * Unique identifier.
   */
  vendor_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Logo
   * Publicly accessible URL to the image of the Vendor's logo.
   */
  logo?: string | null;
  /**
   * Homepage
   * Public homepage of the Vendor.
   */
  homepage?: string | null;
  /**
   * Country Id
   * Reference to the Country, where the Vendor's main headquarter is located.
   */
  country_id: string;
  /**
   * State
   * Optional state/administrative area of the Vendor's location within the Country.
   */
  state?: string | null;
  /**
   * City
   * Optional city name of the Vendor's main location.
   */
  city?: string | null;
  /**
   * Address Line
   * Optional address line of the Vendor's main location.
   */
  address_line?: string | null;
  /**
   * Zip Code
   * Optional ZIP code of the Vendor's main location.
   */
  zip_code?: string | null;
  /**
   * Founding Year
   * 4-digit year when the public cloud service of the Vendor was launched.
   */
  founding_year: number;
  /**
   * Status Page
   * Public status page of the Vendor.
   */
  status_page?: string | null;
  /**
   * Stopped Server Charged
   * If the Vendor charges for stopped servers. In case it depends on the instance type or different versions of stopped states, this field reports the worst case.
   */
  stopped_server_charged?: boolean | null;
  /**
   * Billing Increment Seconds
   * The smallest increment of time for which the Vendor bills for.
   */
  billing_increment_seconds?: number | null;
  /**
   * Minimum Billing Seconds
   * The minimum amount of time for which the Vendor bills for. In case it depends on the instance type or other context, this field reports the worst case.
   */
  minimum_billing_seconds?: number | null;
  /**
   * Billing Comment
   * Comment on the Vendor's billing.
   */
  billing_comment?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** VendorBase */
export interface VendorBase {
  /**
   * Vendor Id
   * Unique identifier.
   */
  vendor_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Logo
   * Publicly accessible URL to the image of the Vendor's logo.
   */
  logo?: string | null;
  /**
   * Homepage
   * Public homepage of the Vendor.
   */
  homepage?: string | null;
  /**
   * Country Id
   * Reference to the Country, where the Vendor's main headquarter is located.
   */
  country_id: string;
  /**
   * State
   * Optional state/administrative area of the Vendor's location within the Country.
   */
  state?: string | null;
  /**
   * City
   * Optional city name of the Vendor's main location.
   */
  city?: string | null;
  /**
   * Address Line
   * Optional address line of the Vendor's main location.
   */
  address_line?: string | null;
  /**
   * Zip Code
   * Optional ZIP code of the Vendor's main location.
   */
  zip_code?: string | null;
  /**
   * Founding Year
   * 4-digit year when the public cloud service of the Vendor was launched.
   */
  founding_year: number;
  /**
   * Status Page
   * Public status page of the Vendor.
   */
  status_page?: string | null;
  /**
   * Stopped Server Charged
   * If the Vendor charges for stopped servers. In case it depends on the instance type or different versions of stopped states, this field reports the worst case.
   */
  stopped_server_charged?: boolean | null;
  /**
   * Billing Increment Seconds
   * The smallest increment of time for which the Vendor bills for.
   */
  billing_increment_seconds?: number | null;
  /**
   * Minimum Billing Seconds
   * The minimum amount of time for which the Vendor bills for. In case it depends on the instance type or other context, this field reports the worst case.
   */
  minimum_billing_seconds?: number | null;
  /**
   * Billing Comment
   * Comment on the Vendor's billing.
   */
  billing_comment?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/**
 * VendorComplianceLink
 * List of known Compliance Frameworks paired with vendors.
 *
 * Attributes:
 *     vendor_id (str): Reference to the Vendor.
 *     compliance_framework_id (str): Reference to the Compliance Framework.
 *     comment (typing.Optional[str]): Optional references, such as dates, URLs, and additional information/evidence.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface VendorComplianceLink {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Compliance Framework Id
   * Reference to the Compliance Framework.
   */
  compliance_framework_id: string;
  /**
   * Comment
   * Optional references, such as dates, URLs, and additional information/evidence.
   */
  comment?: string | null;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/**
 * VendorComplianceLinkSnapshot
 * Columnar snapshot of the `vendor_compliance_link` table.
 */
export interface VendorComplianceLinkSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Compliance Framework Id
   * Reference to the Compliance Framework.
   */
  compliance_framework_id: string[];
  /**
   * Comment
   * Optional references, such as dates, URLs, and additional information/evidence.
   */
  comment: (string | null)[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * VendorDebugInfo
 * Per-vendor benchmark coverage statistics.
 *
 * Servers are bucketed into ``active`` (``evaluated`` or ``missing`` with
 * pricing data) and ``inactive`` (without pricing data or explicitly marked as
 * inactive by the vendor).
 */
export interface VendorDebugInfo {
  /**
   * Vendor Id
   * Vendor identifier (e.g., 'aws', 'gcp')
   */
  vendor_id: string;
  /**
   * All
   * Total number of server types for this vendor
   */
  all: number;
  /**
   * Active
   * Number of active server types with pricing data
   */
  active: number;
  /**
   * Evaluated
   * Number of active, priced servers with at least one benchmark score
   */
  evaluated: number;
  /**
   * Missing
   * Number of active servers with prices but no benchmark data
   */
  missing: number;
  /**
   * Inactive
   * Number of servers without prices or with inactive status
   */
  inactive: number;
}

/**
 * VendorSnapshot
 * Columnar snapshot of the `vendor` table.
 */
export interface VendorSnapshot {
  /**
   * Vendor Id
   * Unique identifier.
   */
  vendor_id: string[];
  /**
   * Name
   * Human-friendly name.
   */
  name: string[];
  /**
   * Logo
   * Publicly accessible URL to the image of the Vendor's logo.
   */
  logo: (string | null)[];
  /**
   * Homepage
   * Public homepage of the Vendor.
   */
  homepage: (string | null)[];
  /**
   * Country Id
   * Reference to the Country, where the Vendor's main headquarter is located.
   */
  country_id: string[];
  /**
   * State
   * Optional state/administrative area of the Vendor's location within the Country.
   */
  state: (string | null)[];
  /**
   * City
   * Optional city name of the Vendor's main location.
   */
  city: (string | null)[];
  /**
   * Address Line
   * Optional address line of the Vendor's main location.
   */
  address_line: (string | null)[];
  /**
   * Zip Code
   * Optional ZIP code of the Vendor's main location.
   */
  zip_code: (string | null)[];
  /**
   * Founding Year
   * 4-digit year when the public cloud service of the Vendor was launched.
   */
  founding_year: number[];
  /**
   * Status Page
   * Public status page of the Vendor.
   */
  status_page: (string | null)[];
  /**
   * Stopped Server Charged
   * If the Vendor charges for stopped servers. In case it depends on the instance type or different versions of stopped states, this field reports the worst case.
   */
  stopped_server_charged: (boolean | null)[];
  /**
   * Billing Increment Seconds
   * The smallest increment of time for which the Vendor bills for.
   */
  billing_increment_seconds: (number | null)[];
  /**
   * Minimum Billing Seconds
   * The minimum amount of time for which the Vendor bills for. In case it depends on the instance type or other context, this field reports the worst case.
   */
  minimum_billing_seconds: (number | null)[];
  /**
   * Billing Comment
   * Comment on the Vendor's billing.
   */
  billing_comment: (string | null)[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

/**
 * WorkloadScoreBreakdown
 * Per-server realized calculation of a composite workload profile score.
 */
export interface WorkloadScoreBreakdown {
  /** How component benchmark scores are combined into one composite score. */
  aggregation: BenchmarkComponentAggregationMethod;
  /** How each raw benchmark value is scaled to be comparable across benchmarks. */
  normalization: BenchmarkComponentNormalizationMethod;
  /** Coverage */
  coverage: number;
  /** Components */
  components: ScoreComponent[];
}

/**
 * Zone
 * Availability zones of Regions.
 *
 * Attributes:
 *     vendor_id (str): Reference to the Vendor.
 *     region_id (str): Reference to the Region.
 *     zone_id (str): Unique identifier, as called at the Vendor.
 *     name (str): Human-friendly name.
 *     api_reference (str): How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
 *     display_name (str): Human-friendly reference (usually the id or name) of the resource.
 *     status (Status): Status of the resource (active or inactive).
 *     observed_at (datetime): Timestamp of the last observation.
 */
export interface Zone {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string;
  /**
   * Zone Id
   * Unique identifier, as called at the Vendor.
   */
  zone_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/** ZoneBase */
export interface ZoneBase {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string;
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string;
  /**
   * Zone Id
   * Unique identifier, as called at the Vendor.
   */
  zone_id: string;
  /**
   * Name
   * Human-friendly name.
   */
  name: string;
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string;
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string;
  /**
   * Status of the resource (active or inactive).
   * @default "active"
   */
  status?: Status;
  /**
   * Observed At
   * Timestamp of the last observation.
   * @format date-time
   */
  observed_at?: string;
}

/**
 * ZoneSnapshot
 * Columnar snapshot of the `zone` table.
 */
export interface ZoneSnapshot {
  /**
   * Vendor Id
   * Reference to the Vendor.
   */
  vendor_id: string[];
  /**
   * Region Id
   * Reference to the Region.
   */
  region_id: string[];
  /**
   * Zone Id
   * Unique identifier, as called at the Vendor.
   */
  zone_id: string[];
  /**
   * Name
   * Human-friendly name.
   */
  name: string[];
  /**
   * Api Reference
   * How this resource is referenced in the vendor API calls. This is usually either the id or name of the resource, depending on the vendor and actual API endpoint.
   */
  api_reference: string[];
  /**
   * Display Name
   * Human-friendly reference (usually the id or name) of the resource.
   */
  display_name: string[];
  /**
   * Status
   * Status of the resource (active or inactive).
   */
  status: Status[];
}

export type PingPingGetData = PingResponse;

export type HealthcheckHealthcheckGetData = HealthcheckResponse;

export type MeMeGetData = User;

export interface GetStatsStatsGetParams {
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
}

/** Response Get Stats Stats Get */
export type GetStatsStatsGetData = Record<string, any>;

export type GetDebugInfoDebugGetData = DebugInfoResponse;

/** Response Get Benchmark Score Stats Benchmark Score Stats Get */
export type GetBenchmarkScoreStatsBenchmarkScoreStatsGetData =
  BenchmarkScoreStatsItem[];

/** Response Table Benchmark Table Benchmark Get */
export type TableBenchmarkTableBenchmarkGetData = Benchmark[];

/** Response Table Country Table Country Get */
export type TableCountryTableCountryGetData = Country[];

/** Response Table Compliance Frameworks Table Compliance Framework Get */
export type TableComplianceFrameworksTableComplianceFrameworkGetData =
  ComplianceFramework[];

/** Response Table Vendor Compliance Link Table Vendor Compliance Link Get */
export type TableVendorComplianceLinkTableVendorComplianceLinkGetData =
  VendorComplianceLink[];

/** Response Table Vendor Table Vendor Get */
export type TableVendorTableVendorGetData = Vendor[];

/** Response Table Region Table Region Get */
export type TableRegionTableRegionGetData = Region[];

/** Response Table Zone Table Zone Get */
export type TableZoneTableZoneGetData = Zone[];

/** Response Table Server Table Server Get */
export type TableServerTableServerGetData = Server[];

export interface TableServerSelectTableServerSelectGetParams {
  /**
   * Server columns
   * Selected server columns.
   */
  columns?:
    | "vendor_id"
    | "server_id"
    | "name"
    | "api_reference"
    | "api_reference_object"
    | "display_name"
    | "description"
    | "family"
    | "series"
    | "vcpus"
    | "hypervisor"
    | "cpu_allocation"
    | "cpu_cores"
    | "cpu_speed"
    | "cpu_architecture"
    | "cpu_manufacturer"
    | "cpu_family"
    | "cpu_model"
    | "cpu_l1d_cache"
    | "cpu_l1d_cache_total"
    | "cpu_l1i_cache"
    | "cpu_l1i_cache_total"
    | "cpu_l2_cache"
    | "cpu_l2_cache_total"
    | "cpu_l3_cache"
    | "cpu_l3_cache_total"
    | "cpu_flags"
    | "cpus"
    | "ecpus"
    | "scalability"
    | "hw_virt"
    | "memory_amount"
    | "memory_amount_actual"
    | "memory_generation"
    | "memory_speed"
    | "memory_ecc"
    | "accelerator_count"
    | "accelerator_memory_min"
    | "accelerator_memory_total"
    | "accelerator_type"
    | "accelerator_manufacturer"
    | "accelerator_family"
    | "accelerator_model"
    | "accelerators"
    | "storage_size"
    | "storage_type"
    | "storages"
    | "storage_read_iops_max"
    | "storage_write_iops_max"
    | "storage_read_throughput_max"
    | "storage_write_throughput_max"
    | "compatible_storage_ids"
    | "bootable_storage_ids"
    | "network_speed_baseline"
    | "network_speed_max"
    | "network_storage_speed_baseline"
    | "network_storage_speed_max"
    | "inbound_traffic"
    | "outbound_traffic"
    | "ipv4"
    | "average_time_to_start"
    | "retirement_date"
    | "status"
    | "observed_at";
}

/** Response Table Server Select Table Server Select Get */
export type TableServerSelectTableServerSelectGetData = Record<string, any>[];

export interface TableServerPricesTableServerPricesGetParams {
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
  region?:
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
   * Allocation
   * Server allocation method.
   */
  allocation?: "ondemand" | "reserved" | "spot";
  /**
   * Active only
   * Filter for active resources only.
   * @default true
   */
  only_active?: boolean | null;
  /**
   * Currency
   * Currency used for prices.
   */
  currency?: string | null;
}

/** Response Table Server Prices Table Server Prices Get */
export type TableServerPricesTableServerPricesGetData = ServerPrice[];

/** Response Table Storage Table Storage Get */
export type TableStorageTableStorageGetData = Storage[];

/** Response Table Database Table Database Get */
export type TableDatabaseTableDatabaseGetData = Database[];

export interface TableDatabasePriceTableDatabasePriceGetParams {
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
  region?:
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
   * Allocation
   * Server allocation method.
   */
  allocation?: "ondemand" | "reserved" | "spot";
  /**
   * Active only
   * Filter for active resources only.
   * @default true
   */
  only_active?: boolean | null;
  /**
   * Currency
   * Currency used for prices.
   */
  currency?: string | null;
}

/** Response Table Database Price Table Database Price Get */
export type TableDatabasePriceTableDatabasePriceGetData = DatabasePrice[];

/** Response Table Database Storage Table Database Storage Get */
export type TableDatabaseStorageTableDatabaseStorageGetData = DatabaseStorage[];

/** Response Table Currency Table Currency Get */
export type TableCurrencyTableCurrencyGetData = Currency[];

export type TableMetadataServerTableServerMetaGetData = ServerTableMetaData;

export type SnapshotListSnapshotsGetData = SnapshotList;

export interface SnapshotManifestSnapshotHashGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
}

export type SnapshotManifestSnapshotHashGetData = SnapshotManifest;

export interface SnapshotVendorSnapshotHashVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
}

export type SnapshotVendorSnapshotHashVendorGetData = VendorSnapshot;

export interface SnapshotCountrySnapshotHashCountryGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
}

export type SnapshotCountrySnapshotHashCountryGetData = CountrySnapshot;

export interface SnapshotComplianceFrameworkSnapshotHashComplianceFrameworkGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
}

export type SnapshotComplianceFrameworkSnapshotHashComplianceFrameworkGetData =
  ComplianceFrameworkSnapshot;

export interface SnapshotBenchmarkSnapshotHashBenchmarkGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
}

export type SnapshotBenchmarkSnapshotHashBenchmarkGetData = BenchmarkSnapshot;

export interface SnapshotCurrencySnapshotHashCurrencyGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
}

export type SnapshotCurrencySnapshotHashCurrencyGetData = CurrencySnapshot;

export interface SnapshotRegionSnapshotHashRegionVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotRegionSnapshotHashRegionVendorGetData = RegionSnapshot;

export interface SnapshotZoneSnapshotHashZoneVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotZoneSnapshotHashZoneVendorGetData = ZoneSnapshot;

export interface SnapshotServerSnapshotHashServerVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotServerSnapshotHashServerVendorGetData = ServerSnapshot;

export interface SnapshotServerDescriptionSnapshotHashServerDescriptionVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotServerDescriptionSnapshotHashServerDescriptionVendorGetData =
  ServerDescriptionSnapshot;

export interface SnapshotServerPriceSnapshotHashServerPriceVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotServerPriceSnapshotHashServerPriceVendorGetData =
  ServerPriceSnapshot;

export interface SnapshotStorageSnapshotHashStorageVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotStorageSnapshotHashStorageVendorGetData = StorageSnapshot;

export interface SnapshotStoragePriceSnapshotHashStoragePriceVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotStoragePriceSnapshotHashStoragePriceVendorGetData =
  StoragePriceSnapshot;

export interface SnapshotTrafficPriceSnapshotHashTrafficPriceVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotTrafficPriceSnapshotHashTrafficPriceVendorGetData =
  TrafficPriceSnapshot;

export interface SnapshotIpv4PriceSnapshotHashIpv4PriceVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotIpv4PriceSnapshotHashIpv4PriceVendorGetData =
  Ipv4PriceSnapshot;

export interface SnapshotDatabaseSnapshotHashDatabaseVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotDatabaseSnapshotHashDatabaseVendorGetData =
  DatabaseSnapshot;

export interface SnapshotDatabasePriceSnapshotHashDatabasePriceVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotDatabasePriceSnapshotHashDatabasePriceVendorGetData =
  DatabasePriceSnapshot;

export interface SnapshotDatabaseStorageSnapshotHashDatabaseStorageVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotDatabaseStorageSnapshotHashDatabaseStorageVendorGetData =
  DatabaseStorageSnapshot;

export interface SnapshotDatabaseStoragePriceSnapshotHashDatabaseStoragePriceVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotDatabaseStoragePriceSnapshotHashDatabaseStoragePriceVendorGetData =
  DatabaseStoragePriceSnapshot;

export interface SnapshotVendorComplianceLinkSnapshotHashVendorComplianceLinkVendorGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
}

export type SnapshotVendorComplianceLinkSnapshotHashVendorComplianceLinkVendorGetData =
  VendorComplianceLinkSnapshot;

export interface SnapshotBenchmarkScoreSnapshotHashBenchmarkScoreVendorBenchmarkIdGetParams {
  /**
   * Database hash
   * Database hash, e.g. `database_hash` of `/healthcheck`.
   */
  hash: string;
  /**
   * Vendor
   * Vendor id, e.g. `aws`.
   */
  vendor: string;
  /**
   * Benchmark
   * Benchmark id, e.g. `stress_ng:bestn`.
   */
  benchmarkId: string;
}

export type SnapshotBenchmarkScoreSnapshotHashBenchmarkScoreVendorBenchmarkIdGetData =
  BenchmarkScoreSnapshot;

export interface GetServerWithoutRelationsV2ServerVendorServerGetParams {
  /**
   * Vendor
   * A Vendor's ID.
   */
  vendor: string;
  /**
   * Server
   * A Server's ID or API reference.
   */
  server: string;
}

export type GetServerWithoutRelationsV2ServerVendorServerGetData = ServerBase;

export interface GetSimilarServersServerVendorServerSimilarServersByNumGetParams {
  /**
   * Server region
   * Region of the baseline server, used for score_per_price ordering to find servers with a similar score_per_price.
   */
  server_region?:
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
   * Benchmark Config
   * Optional benchmark config dict JSON to filter results of a benchmark_id.
   */
  benchmark_config?: string | null;
  /**
   * Currency
   * Currency used for prices.
   * @default "USD"
   */
  currency?: string | null;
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
  /**
   * By
   * Algorithm to look for similar servers.
   */
  by:
    | "family"
    | "specs"
    | "score"
    | "score_per_price"
    | "benchmark_score"
    | "benchmark_score_per_price";
  /**
   * Num
   * Number of servers to get.
   * @max 100
   */
  num: number;
}

/** Response Get Similar Servers Server  Vendor   Server  Similar Servers  By   Num  Get */
export type GetSimilarServersServerVendorServerSimilarServersByNumGetData =
  ServerPKs[];

export interface GetServerPricesServerVendorServerPricesGetParams {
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
   * Currency
   * Currency used for prices.
   * @default "USD"
   */
  currency?: string | null;
  /**
   * Active only
   * Filter for active resources only.
   * @default true
   */
  only_active?: boolean | null;
  /**
   * Vendor
   * A Vendor's ID.
   */
  vendor: string;
  /**
   * Server
   * A Server's ID or API reference.
   */
  server: string;
}

/** Response Get Server Prices Server  Vendor   Server  Prices Get */
export type GetServerPricesServerVendorServerPricesGetData =
  ServerPriceWithMonthly[];

export interface GetServerBenchmarksServerVendorServerBenchmarksGetParams {
  /**
   * Vendor
   * A Vendor's ID.
   */
  vendor: string;
  /**
   * Server
   * A Server's ID or API reference.
   */
  server: string;
}

/** Response Get Server Benchmarks Server  Vendor   Server  Benchmarks Get */
export type GetServerBenchmarksServerVendorServerBenchmarksGetData =
  BenchmarkScore[];

export interface GetServerDescriptionsServerVendorServerDescriptionsGetParams {
  /**
   * Vendor
   * A Vendor's ID.
   */
  vendor: string;
  /**
   * Server
   * A Server's ID or API reference.
   */
  server: string;
}

export type GetServerDescriptionsServerVendorServerDescriptionsGetData =
  ServerDescription;

export interface GetServerFaqServerVendorServerFaqGetParams {
  /**
   * Vendor
   * A Vendor's ID.
   */
  vendor: string;
  /**
   * Server
   * A Server's ID or API reference.
   */
  server: string;
}

/** Response Get Server Faq Server  Vendor   Server  Faq Get */
export type GetServerFaqServerVendorServerFaqGetData = ServerFaq[];

export interface GetDatabaseWithoutRelationsDatabaseVendorDatabaseGetParams {
  /**
   * Vendor
   * A Vendor's ID.
   */
  vendor: string;
  /**
   * Database
   * A Database's ID or API reference.
   */
  database: string;
}

export type GetDatabaseWithoutRelationsDatabaseVendorDatabaseGetData =
  DatabaseBase;

export interface GetDatabasePricesDatabaseVendorDatabasePricesGetParams {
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
   * Currency
   * Currency used for prices.
   * @default "USD"
   */
  currency?: string | null;
  /**
   * Active only
   * Filter for active resources only.
   * @default true
   */
  only_active?: boolean | null;
  /**
   * Vendor
   * A Vendor's ID.
   */
  vendor: string;
  /**
   * Database
   * A Database's ID or API reference.
   */
  database: string;
}

/** Response Get Database Prices Database  Vendor   Database  Prices Get */
export type GetDatabasePricesDatabaseVendorDatabasePricesGetData =
  DatabasePrice[];

export interface GetDatabaseBenchmarksDatabaseVendorDatabaseBenchmarksGetParams {
  /**
   * Vendor
   * A Vendor's ID.
   */
  vendor: string;
  /**
   * Database
   * A Database's ID or API reference.
   */
  database: string;
}

/** Response Get Database Benchmarks Database  Vendor   Database  Benchmarks Get */
export type GetDatabaseBenchmarksDatabaseVendorDatabaseBenchmarksGetData =
  BenchmarkScore[];

export interface AssistServerFiltersAiAssistServerFiltersGetParams {
  /** Text */
  text: string;
}

/** Response Assist Server Filters Ai Assist Server Filters Get */
export type AssistServerFiltersAiAssistServerFiltersGetData = Record<
  string,
  any
>;

export interface AssistDatabaseFiltersAiAssistDatabaseFiltersGetParams {
  /** Text */
  text: string;
}

/** Response Assist Database Filters Ai Assist Database Filters Get */
export type AssistDatabaseFiltersAiAssistDatabaseFiltersGetData = Record<
  string,
  any
>;

export interface AssistServerPriceFiltersAiAssistServerPriceFiltersGetParams {
  /** Text */
  text: string;
}

/** Response Assist Server Price Filters Ai Assist Server Price Filters Get */
export type AssistServerPriceFiltersAiAssistServerPriceFiltersGetData = Record<
  string,
  any
>;

export interface AssistStoragePriceFiltersAiAssistStoragePriceFiltersGetParams {
  /** Text */
  text: string;
}

/** Response Assist Storage Price Filters Ai Assist Storage Price Filters Get */
export type AssistStoragePriceFiltersAiAssistStoragePriceFiltersGetData =
  Record<string, any>;

export interface AssistTrafficPriceFiltersAiAssistTrafficPriceFiltersGetParams {
  /** Text */
  text: string;
}

/** Response Assist Traffic Price Filters Ai Assist Traffic Price Filters Get */
export type AssistTrafficPriceFiltersAiAssistTrafficPriceFiltersGetData =
  Record<string, any>;

export interface ServerTaskBlockReasonCodesInspectorServerVendorServerTaskBlockReasonCodesGetParams {
  /**
   * Tasks
   * Inspector task names to evaluate.
   */
  tasks: string[];
  /**
   * Vendor
   * A Vendor's ID.
   */
  vendor: string;
  /**
   * Server
   * A Server's ID or API reference.
   */
  server: string;
}

export type ServerTaskBlockReasonCodesInspectorServerVendorServerTaskBlockReasonCodesGetData =
  InspectorTaskBlockReasonCodesResponse;

export interface DatabaseTaskBlockReasonCodesInspectorDatabaseVendorDatabaseTaskBlockReasonCodesGetParams {
  /**
   * Tasks
   * Inspector task names to evaluate.
   */
  tasks: string[];
  /**
   * Vendor
   * A Vendor's ID.
   */
  vendor: string;
  /**
   * Database
   * A Database's ID or API reference.
   */
  database: string;
}

export type DatabaseTaskBlockReasonCodesInspectorDatabaseVendorDatabaseTaskBlockReasonCodesGetData =
  InspectorTaskBlockReasonCodesResponse;

export interface ServersTaskBlockReasonCodesInspectorServersTaskBlockReasonCodesGetParams {
  /**
   * Tasks
   * Inspector task names to evaluate.
   */
  tasks: string[];
}

/** Response Servers Task Block Reason Codes Inspector Servers Task Block Reason Codes Get */
export type ServersTaskBlockReasonCodesInspectorServersTaskBlockReasonCodesGetData =
  Record<string, Record<string, InspectorTaskBlockReasonCodesResponse>>;

export interface DatabasesTaskBlockReasonCodesInspectorDatabasesTaskBlockReasonCodesGetParams {
  /**
   * Tasks
   * Inspector task names to evaluate.
   */
  tasks: string[];
}

/** Response Databases Task Block Reason Codes Inspector Databases Task Block Reason Codes Get */
export type DatabasesTaskBlockReasonCodesInspectorDatabasesTaskBlockReasonCodesGetData =
  Record<string, Record<string, InspectorTaskBlockReasonCodesResponse>>;

export interface SearchRegionsRegionsGetParams {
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
}

/** Response Search Regions Regions Get */
export type SearchRegionsRegionsGetData = RegionPKs[];

export interface SearchServersServersGetParams {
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
   * Benchmark Id
   * Benchmark id to use as the main score for the server.
   */
  benchmark_id?: string;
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
   * Currency
   * Currency used for prices.
   * @default "USD"
   */
  currency?: string | null;
  /**
   * Best price allocation strategy
   * Controls how the server's "best price" is computed: use only spot prices, only on-demand prices, or the lowest available price from any allocation type.
   * @default "ANY"
   */
  best_price_allocation?: "ANY" | "SPOT_ONLY" | "ONDEMAND_ONLY" | "MONTHLY";
  /**
   * Limit
   * Maximum number of results. Set to -1 for unlimited.
   * @default 25
   */
  limit?: number;
  /**
   * Page
   * Page number.
   */
  page?: number | null;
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
}

/** Response Search Servers Servers Get */
export type SearchServersServersGetData = ServerPKs[];

export interface SearchDatabasesDatabasesGetParams {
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
   * Benchmark Id
   * Benchmark id to use as the main score for the server.
   */
  benchmark_id?: string;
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
   * Required storage size
   * Total storage needed in GBs, combining bundled (where applicable) and on-demand database storage. Bundled storage is subtracted; any remainder is billed as extra storage (at least the instance's storage_extra_min). Instances where bundled + storage_extra_max is below this value are excluded.
   * @default 0
   */
  extra_storage_size?: number | null;
  /**
   * Currency
   * Currency used for prices.
   * @default "USD"
   */
  currency?: string | null;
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
   * Page
   * Page number.
   */
  page?: number | null;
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
}

/** Response Search Databases Databases Get */
export type SearchDatabasesDatabasesGetData = DatabasePKs[];

export interface SearchServersMarkdownTextServersGetParams {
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
}

export type SearchServersMarkdownTextServersGetData = string;

export interface SearchDatabasesMarkdownTextDatabasesGetParams {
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
}

export type SearchDatabasesMarkdownTextDatabasesGetData = string;

export interface ServerMarkdownTextServerVendorServerGetParams {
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
}

export type ServerMarkdownTextServerVendorServerGetData = string;

export interface DatabaseMarkdownTextDatabaseVendorDatabaseGetParams {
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
}

export type DatabaseMarkdownTextDatabaseVendorDatabaseGetData = string;

export type RegionsMarkdownTextRegionsGetData = string;

export type VendorsMarkdownTextVendorsGetData = string;

export interface VendorMarkdownTextVendorVendorGetParams {
  /**
   * Vendor
   * Vendor ID.
   */
  vendor: string;
}

export type VendorMarkdownTextVendorVendorGetData = string;

export interface CompareServersMarkdownTextServersCompareGetParams {
  /**
   * Server
   * Servers as `vendor/server` (ID or API reference), at most 10, e.g. `aws/m7g.large`.
   */
  server: string[];
}

export type CompareServersMarkdownTextServersCompareGetData = string;

export interface CompareDatabasesMarkdownTextDatabasesCompareGetParams {
  /**
   * Database
   * Databases as `vendor/database` (ID or API reference), at most 10, e.g. `aws/db.m7g.large`.
   */
  database: string[];
}

export type CompareDatabasesMarkdownTextDatabasesCompareGetData = string;

export interface SearchServerPricesServerPricesGetParams {
  /**
   * Partial name or id
   * Freetext, case-insensitive search on the server_id, name, api_reference or display_name.
   */
  partial_name_or_id?: string | null;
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
   * Hardware virtualization
   * Filter for servers with hardware virtualization.
   */
  hw_virt?: boolean | null;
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
   * Required memory
   * Required amount of memory in GBs.
   */
  memory_min?: number | null;
  /**
   * Maximum price
   * Maximum price (USD/hr).
   */
  price_max?: number | null;
  /**
   * Active only
   * Filter for active resources only.
   * @default true
   */
  only_active?: boolean | null;
  /**
   * Green energy
   * Filter for regions that are 100% powered by renewable energy.
   */
  green_energy?: boolean | null;
  /**
   * Allocation
   * Server allocation method.
   */
  allocation?: "ondemand" | "reserved" | "spot";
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
   * Compliance framework
   * Compliance framework implemented at the vendor.
   */
  compliance_framework?: "hipaa" | "iso27001" | "soc2t2";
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
   * GPU count
   * Required number of GPUs.
   */
  gpu_min?: number | null;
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
   * Limit
   * Maximum number of results.
   * @max 250
   * @default 25
   */
  limit?: number;
  /**
   * Page
   * Page number.
   */
  page?: number | null;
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
   * Currency
   * Currency used for prices.
   * @default "USD"
   */
  currency?: string | null;
  /**
   * Add Total Count Header
   * Add the X-Total-Count header to the response with the overall number of items (without paging). Note that it might reduce response times.
   * @default false
   */
  add_total_count_header?: boolean;
}

/** Response Search Server Prices Server Prices Get */
export type SearchServerPricesServerPricesGetData = ServerPriceWithPKs[];

export interface SearchStoragePricesStoragePricesGetParams {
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
   * @default 10
   */
  limit?: number;
  /**
   * Page
   * Page number.
   */
  page?: number | null;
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
   * Currency
   * Currency used for prices.
   * @default "USD"
   */
  currency?: string | null;
  /**
   * Add Total Count Header
   * Add the X-Total-Count header to the response with the overall number of items (without paging). Note that it might reduce response times.
   * @default false
   */
  add_total_count_header?: boolean;
}

/** Response Search Storage Prices Storage Prices Get */
export type SearchStoragePricesStoragePricesGetData = StoragePriceWithPKs[];

export interface SearchDatabaseStoragePricesDatabaseStoragePricesGetParams {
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
   * @default 10
   */
  limit?: number;
  /**
   * Page
   * Page number.
   */
  page?: number | null;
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
   * Currency
   * Currency used for prices.
   * @default "USD"
   */
  currency?: string | null;
  /**
   * Add Total Count Header
   * Add the X-Total-Count header to the response with the overall number of items (without paging). Note that it might reduce response times.
   * @default false
   */
  add_total_count_header?: boolean;
}

/** Response Search Database Storage Prices Database Storage Prices Get */
export type SearchDatabaseStoragePricesDatabaseStoragePricesGetData =
  DatabaseStoragePriceWithPKs[];

export interface SearchTrafficPricesTrafficPricesGetParams {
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
   * Monthly overall traffic
   * Overall amount of monthly traffic (GBs).
   * @default 1
   */
  monthly_traffic?: number | null;
  /**
   * Limit
   * Maximum number of results. Set to -1 for unlimited.
   * @default 10
   */
  limit?: number;
  /**
   * Page
   * Page number.
   */
  page?: number | null;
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
   * Currency
   * Currency used for prices.
   * @default "USD"
   */
  currency?: string | null;
  /**
   * Add Total Count Header
   * Add the X-Total-Count header to the response with the overall number of items (without paging). Note that it might reduce response times.
   * @default false
   */
  add_total_count_header?: boolean;
}

/** Response Search Traffic Prices Traffic Prices Get */
export type SearchTrafficPricesTrafficPricesGetData =
  TrafficPriceWithPKsWithMonthlyTraffic[];

export interface SearchStoragesMarkdownTextStoragesGetParams {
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
}

export type SearchStoragesMarkdownTextStoragesGetData = string;

export interface SearchTrafficPricesMarkdownTextTrafficPricesGetParams {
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
}

export type SearchTrafficPricesMarkdownTextTrafficPricesGetData = string;

/** Response Search Benchmark Configs Benchmark Configs Get */
export type SearchBenchmarkConfigsBenchmarkConfigsGetData = BenchmarkConfig[];
