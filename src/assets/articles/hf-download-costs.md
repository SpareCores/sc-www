---
# ~50 chars
title: "The Hidden Costs of Downloading LLMs"
date: 2026-12-12
# ~100 character
teaser: "Why AWS charged us for 21 TB of inbound Hugging Face traffic, labeled as block storage."
# 320x220
image: /assets/images/blog/thumbnails/hf-download-costs.webp
image_alt: "Daily model download volume of our AWS benchmark nodes, split into paid and free traffic, with the $0.01/GB price and Secret Huggy, the Hugging Face mascot, in the corner."
author: Attila Nagy
tags: [benchmark, aws, llm, data, kubernetes]
---

**TL;DR**: AWS charged us \$211 for downloading LLM models from Hugging Face,
and filed it under EBS. The charge comes from Hugging Face serving its files
from EC2 in four AWS regions (`us-east-1`, `us-west-2`, `eu-west-3` and
`ap-southeast-1`) and AWS billing \$0.01 per GB for traffic between public IPs in
the same region. Our nodes in those regions paid for the downloads, while the
same files were free everywhere else. If you are not interested in the details,
feel free to skip to the [Summary](/article/hf-download-costs#summary), or read
about the potential fixes in
[What We Can Do About It](/article/hf-download-costs#what-we-can-do-about-it).

---

Spare Cores starts every cloud server type we can, inspects its hardware and
runs a long list of benchmarks on it. Since November, this runs on a single
Kubernetes cluster that spans nine cloud vendors:
<a href="https://github.com/SpareCores/k8s-inspector" target="_blank" rel="noopener">k8s-inspector</a>
asks
<a href="https://github.com/SpareCores/scarpenter" target="_blank" rel="noopener">SCarpenter</a>,
our multi-cloud Karpenter provider, for a fresh node of the exact instance type
for each benchmark run, and the node goes away when the run is over. The whole
story, including the big benchmark waves we ran before, is in our earlier
article,
[From Cron to Multi-Cloud Kubernetes Cluster](/article/inspector-journey). For
an overview of how the Navigator collects its data, see
<a href="https://docs.sparecores.com/under-the-hood/" target="_blank" rel="noopener">Under the hood in the Spare Cores docs</a>.

## The AWS Wave

This wave was unusually concentrated: k8s-inspector made it easy to run many
AWS servers in parallel, and we decided to work off our AWS backlog in one go.
On November 26, we raised the number of parallel AWS runs, and k8s-inspector
started working through the AWS catalog. Between November 26 and December 9,
it launched 1,683 AWS nodes (1,535 spot and 148 on-demand) for 1,444 runs,
covering 1,241 instance types in 27 regions. The nodes were up for about 2,960
hours in total, and the runs produced 16,876 task results (16,476 of them
successful).

Among the benchmarks are two LLM inference speed tests (see our
[LLM inference speed benchmarks](/article/llm-inference-speed)):

- **llm** runs `llama.cpp` with six GGUF models, from a 135M-parameter SmolLM to
  Llama 3.3 70B. It finished on 251 nodes in this wave.
- **vllm** runs vLLM with six models from the same size range, on GPUs and,
  using CPU builds of vLLM, on CPU-only servers too. It finished on 1,043 nodes.

Both need their models on the node, and each node is fresh, so each node
downloads its models from Hugging Face.

## The "EBS" Bill

During the wave, AWS Cost Anomaly Detection flagged that our
Amazon Elastic Block Store costs were up, with a maximum daily impact of
\$73 and \$263 in total between November 26 and December 9. That was odd. Our
nodes have small root volumes that live for a few hours, and when we looked, we
had no EBS volumes and no snapshots at all in the regions it named.

The \$263 covered everything AWS counts as EBS here, but the anomaly's root
cause pointed at two usage types, `USW2-DataTransfer-Regional-Bytes` in
`us-west-2` (\$129.27 of the impact) and `DataTransfer-Regional-Bytes` in
`us-east-1` (\$42.52). Grouping these by API operation in Cost Explorer gave
the answer: all of it was `PublicIP-In`, data received on a public IPv4
address. So this was not storage at all, but downloads.

Why EBS, then? In Cost Explorer, these charges belong to the EC2-Other
service, a catch-all bucket that, according to the
<a href="https://aws.amazon.com/blogs/aws-cloud-financial-management/tips-and-tricks-for-exploring-your-data-in-aws-cost-explorer-part-2/" target="_blank" rel="noopener">AWS Cloud Financial Management blog</a>,
covers "Amazon EBS volumes and snapshots, elastic IP addresses, NAT gateways,
data transfer, and more". Cost Anomaly Detection names this bucket "Amazon
Elastic Block Store", and the Cost Explorer API treats the two names as the
same service: filtering on either returns exactly the same costs. For our
account between November 1 and December 11, that was \$333.94, of which
\$214.01 was same-region data transfer and only \$115.84 was actual EBS
storage. We did not find this naming documented, and we are not the only ones
it confused: another AWS customer raised the same question in an
<a href="https://repost.aws/questions/QUZt3CCKmPQM2sVTcDpZiJ2A/anomaly-details-2024-06-17" target="_blank" rel="noopener">AWS re:Post thread</a>
about an "Amazon Elastic Block Store" anomaly caused by
`USE2-DataTransfer-Regional-Bytes`.

Our earlier benchmark waves barely show up on this line of the bill: received
same-region traffic cost us less than \$1.50 a month until August 2026, even
in months when our old pipeline started thousands of servers. The charge first
grew in August (\$9.93) and September (\$4.63), small enough that nobody
looked. In this wave, more than a third of the nodes ran in the four regions
where, as it turned out, Hugging Face serves its files from EC2.

## Where the Traffic Came From

From November 26 to December 10, our AWS nodes received 53.9 TB over their
public IPv4 addresses. AWS charged \$0.01 per GB for 21.1 TB of it, and nothing
for the other 32.7 TB:

| Received | Volume | Cost |
| --- | ---: | ---: |
| From a server in the same AWS region | 21,121 GB | \$211.21 |
| From a server in another AWS region | 32,741 GB | \$0.00 |
| Total | 53,862 GB | \$211.21 |

<div class="text-center m-2.5 mt-8 mb-6">
  <img class="zoomin w-full"
    title="Daily model downloads of our AWS benchmark nodes, paid and free (data collected and visualized by Spare Cores)"
    alt="Stacked bar chart of the daily model downloads of our AWS benchmark nodes from November 26 to December 10, 2026, split into paid same-region traffic and free traffic from another region, with up to 8.5 TB a day and the most paid traffic on December 5 (6.7 TB, $67)."
    src="/assets/images/blog/hf-download-costs-daily.webp"/>
  <p>Daily downloads of our AWS benchmark nodes, paid and free<br />(data collected and visualized by Spare Cores)</p>
</div>

The traffic follows the number of nodes per day. On December 5, k8s-inspector
ran more than a hundred instance types in `us-west-2`, and the paid part
jumped to 6.7 TB (\$67) in a single day.

### How We Download Models

k8s-inspector runs a small fetcher service on every benchmark node. It
downloads the model files of the next benchmark into a shared folder on the
node while the current one is still running, and deletes them when they are no
longer needed. The planner only queues models that fit the node's memory, so a
small server downloads the small models only. The `llm` task downloads single
GGUF files by URL, the `vllm` task downloads whole Hugging Face repositories:

| Model | llama.cpp (GGUF, Q4_K_M) | vLLM (safetensors) |
| --- | ---: | ---: |
| SmolLM 135M | 0.1 GB | 0.3 GB |
| Qwen 0.5B | 0.4 GB | 1.0 GB |
| Gemma 2B | 1.5 GB | 5.2 GB |
| LLaMA 7B / Llama 3.1 8B | 4.1 GB | 16.1 GB |
| Phi-4 14B | 9.1 GB | 29.3 GB |
| Llama 3.3 70B | 42.5 GB | 141.1 GB (39.8 GB as AWQ) |
| All six | 57.7 GB | 193.0 GB |

During this wave, vLLM still used the full 16-bit Llama 3.3 70B, 141 GB on its
own; since December 9, it uses a 4-bit AWQ build of the same model. A node that
runs both tasks with every model can download more than 250 GB. A spot
interruption also means a new node, and the new node downloads everything
again.

### Downloads per Region

Cost Explorer reports `PublicIP-In` traffic per receiving region and, for
traffic between regions, per sending region too. Combined with the run records
of k8s-inspector, this shows where each node got its models from:

| Region | Nodes | GB | Source | Cost |
| --- | ---: | ---: | --- | ---: |
| `us-west-2` (Oregon) | 335 | 15,225 | `us-west-2` | \$152.25 |
| `eu-south-2` (Spain) | 140 | 6,870 | `eu-west-3` | free |
| `ap-south-2` (Hyderabad) | 294 | 6,143 | `ap-southeast-1` | free |
| `eu-north-1` (Stockholm) | 187 | 5,456 | `eu-west-3` | free |
| `us-east-1` (N. Virginia) | 182 | 4,450 | `us-east-1` | \$44.50 |
| `ap-northeast-1` (Tokyo) | 60 | 3,373 | `ap-southeast-1` | free |
| `us-east-2` (Ohio) | 109 | 2,337 | `us-east-1` | free |
| `ap-southeast-5` (Malaysia) | 45 | 1,807 | `ap-southeast-1` | free |
| `ap-southeast-3` (Jakarta) | 85 | 1,592 | `ap-southeast-1` | free |
| `eu-west-3` (Paris) | 76 | 1,402 | `eu-west-3` | \$14.01 |
| `ap-southeast-1` (Singapore) | 1 | 43 | `ap-southeast-1` | \$0.43 |
| 16 other regions | 169 | 5,164 | the four above | free |

Regional volumes are rounded to the nearest GB and costs to the nearest cent,
so their sums may differ slightly from the totals above.

<div class="text-center m-2.5 mt-8 mb-6">
  <img class="zoomin w-full"
    title="Model downloads of our AWS benchmark nodes per region, with the region they came from and their cost (data collected and visualized by Spare Cores)"
    alt="Horizontal bar chart of model downloads per AWS region and the region Hugging Face served them from: us-west-2 (15.2 TB, $152), us-east-1 ($44) and eu-west-3 ($14) paid for same-region traffic, while all other regions, led by eu-south-2, ap-south-2 and eu-north-1, downloaded for free from another region."
    src="/assets/images/blog/hf-download-costs-regions.webp"/>
  <p>Model downloads per region, where they came from and what they cost<br />(data collected and visualized by Spare Cores)</p>
</div>

All of it came from four regions: `us-east-1`, `us-west-2`, `eu-west-3` and
`ap-southeast-1`. Nodes in those four regions paid, everybody else got the
models for free. A node downloaded 32 GB on average, from about 5 GB to 67 GB
per region, depending on the instance types benchmarked there.

## Why We Paid for Downloads

### Hugging Face Serves from EC2

A model download URL like
`https://huggingface.co/<repo>/resolve/<revision>/<file>` answers with a
redirect. The Hub now stores its files on
<a href="https://huggingface.co/blog/xet-on-the-hub" target="_blank" rel="noopener">Xet</a>,
the storage backend Hugging Face built after its
<a href="https://huggingface.co/blog/xethub-joins-hf" target="_blank" rel="noopener">acquisition of XetHub</a>.
Xet splits files into ~64 KB chunks with content-defined chunking, groups them
into ~64 MB blocks and keeps those in Amazon S3. Clients that speak the Xet
protocol (`hf_xet`, installed with `huggingface_hub` 0.32.0 and newer) fetch
the chunks themselves. Plain HTTP clients get a redirect to the "LFS Bridge",
which reassembles the file and serves it from a single URL.

For our GGUF files, the redirect points to a signed URL like
`https://us.aws.cdn.hf.co/xet-bridge-us/...`. Hugging Face's
<a href="https://huggingface.co/docs/hub/models-downloading" target="_blank" rel="noopener">download docs list this host</a>
as a "CDN edge (US)", but it is not a CDN in the CloudFront sense. Looked up
from different AWS regions, `us.aws.cdn.hf.co` resolves to plain EC2 addresses
(according to
<a href="https://ip-ranges.amazonaws.com/ip-ranges.json" target="_blank" rel="noopener">AWS's IP address ranges</a>)
in the nearest of four regions:

| Looked up from | `us.aws.cdn.hf.co` resolves to |
| --- | --- |
| `us-west-2` | EC2 in `us-west-2` |
| `us-east-1`, `us-east-2`, `sa-east-1` | EC2 in `us-east-1` |
| `eu-west-3`, `eu-north-1`, `eu-south-2` | EC2 in `eu-west-3` |
| `ap-southeast-1`, `ap-south-2`, `ap-northeast-1` | EC2 in `ap-southeast-1` |

These are exactly the four regions our bill shows as the sources. To confirm
it, we started a single `m7a.large` in `us-west-2`, downloaded the 42.5 GB Llama
3.3 70B GGUF twice (about 285 seconds and 150 MB/s each), and terminated it.
All four servers it got the file from were EC2 addresses in `us-west-2`, and the
bill for that day showed 102 GB of `USW2-DataTransfer-Regional-Bytes`, our 85
GB included, for \$1.02.

### Does `hf_xet` Avoid It?

Clients that speak Xet skip the LFS Bridge, so we checked whether they also
skip the charge. They do not. Asked for the 70B GGUF, the Xet CAS server
(`cas-server.xethub.hf.co`) answers with a list of signed chunk URLs, and all
of them point to `https://us.aws.cdn.hf.co/xorbs/...`: the same host as the
bridge, only a different path.

To be sure, we started another `m7a.large` in `us-west-2` and downloaded the same
file with `huggingface_hub` 1.8.0 and `hf_xet` 1.8.2, recording the node's TCP
connections every 5 seconds. The 42.5 GB took 1,074 seconds, about 40 MB/s,
slower than the bridge. Every connection that carried file data went to one of
the 11 addresses `us.aws.cdn.hf.co` resolves to, all of them EC2 in `us-west-2`,
and the same servers our `curl` test downloaded from. The sampled connections
carried 14.7 GB, all from those 11 addresses; the only other peers were the
Hub's API (CloudFront) and the Xet CAS server (EC2 in `us-east-1`), with less
than 10 MB between them.

So switching our fetcher to `hf_xet` would change how the file is put
together, not where it comes from, and the \$0.01 per GB stays. Its
chunk-level deduplication only saves traffic when a node already has some of
the chunks, which a fresh benchmark node never does.

### What AWS Charges for Data Coming In

It depends on where the data comes from. Three cases matter here:

1. **From the internet, it is free.** "There is no charge for inbound data
   transfer across all services in all Regions", as the
   <a href="https://aws.amazon.com/blogs/architecture/overview-of-data-transfer-costs-for-common-architectures/" target="_blank" rel="noopener">AWS Architecture Blog</a>
   puts it.
2. **Between EC2 instances in a region, over public IPs, both sides pay.** The
   <a href="https://aws.amazon.com/ec2/pricing/on-demand/" target="_blank" rel="noopener">EC2 pricing page</a>
   says data "in" to and "out" from a public or Elastic IPv4 address "is
   charged at \$0.01/GB in each direction". The
   <a href="https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html" target="_blank" rel="noopener">Cost and Usage Report documentation</a>
   explains that both resources are metered, so the sender and the receiver
   pay separately. S3 is the exception: a download from a bucket in the same
   region is free, even through its public endpoint.
3. **Between regions, only the sender pays.** The receiving region's inbound
   line (`<region>-<region>-AWS-In-Bytes`) is \$0.00.

The same-region charge applies even when the two instances belong to different
customers, and even when they are in the same Availability Zone.
<a href="https://doit.com/aws-data-transfer-in-is-not-always-free" target="_blank" rel="noopener">DoiT's same-AZ test found</a>
the same charge for a download between two instances in one AZ, over public
IPs.

The inter-region case is why most of our downloads were free. The sending
region pays the inter-region rate: for example, \$0.02 per GB from `us-west-2` to
`ap-south-2`, and \$0.086 per GB the other way around (AWS Price List, December
2026). So when our Hyderabad node downloaded a model from Hugging Face's
Singapore servers, Hugging Face paid for it, and we did not. It works against
us, too: downloading from a bucket of ours in another region would cost us
\$0.02 per GB or more.

Here is how the same download would be billed, depending on where it comes
from and how it reaches the node. The prices are for `us-west-2`, from the
<a href="https://aws.amazon.com/ec2/pricing/on-demand/" target="_blank" rel="noopener">EC2</a>,
<a href="https://aws.amazon.com/vpc/pricing/" target="_blank" rel="noopener">VPC</a>,
<a href="https://aws.amazon.com/s3/pricing/" target="_blank" rel="noopener">S3</a>,
<a href="https://aws.amazon.com/cloudfront/pricing/pay-as-you-go" target="_blank" rel="noopener">CloudFront</a> and
<a href="https://aws.amazon.com/privatelink/pricing/" target="_blank" rel="noopener">PrivateLink</a>
pricing pages and the AWS Price List API:

| Download source | Who pays for the transfer | We pay per GB |
| --- | --- | ---: |
| Outside AWS (Cloudflare, GitHub, OVHcloud, ...) | the sender, if its provider charges egress | free |
| Same-region EC2, public IPs (our case) | the sender and us | \$0.01 |
| EC2 in another region | the sender | free |
| EC2 in the same AZ, private IPs | nobody | free |
| EC2 in another AZ, private IPs | the sender and us | \$0.01 |
| S3 in the same region | nobody | free |
| CloudFront | the distribution owner | free |
| Anything through a NAT Gateway | us, for processing | +\$0.045 |
| S3 through a VPC gateway endpoint | nobody | free |
| S3 through a VPC interface endpoint | us, for processing | +\$0.01 |

A few rows need more context:

- **CloudFront** edge addresses are listed as `CLOUDFRONT`, not `EC2`, in AWS's
  IP ranges, so we do not expect the same-region EC2 charge to apply to them.
  Hugging Face's main site, `huggingface.co`, is behind CloudFront, but the
  file contents come from the EC2 hosts above.
- **NAT Gateway**: our benchmark nodes have public IPv4 addresses, so none of
  this went through one. If it had, the
  <a href="https://aws.amazon.com/vpc/pricing/" target="_blank" rel="noopener">\$0.045 per GB processing charge</a>
  (plus \$0.045 per hour per gateway) would have added about \$2,400 for the
  53.9 TB, on top of the \$211.
- **S3 endpoints**: gateway endpoints have "no data processing or hourly
  charges", so S3 in the same region stays free even from instances without
  public IPs. Interface endpoints (PrivateLink) cost \$0.01 per hour per AZ,
  plus \$0.01 per GB.
- **Public IPv4 addresses** are not free either: AWS charges \$0.005 per hour
  for each one. Our account used 12,454 address-hours between November 1 and
  December 11, for \$62.27.
- **IPv6** does not avoid the charge: per the EC2 pricing page, traffic to an
  IPv6 address in a different VPC is also \$0.01 per GB in each direction.

The rest of our AWS network bill was small in comparison: between November 1
and December 11, our account paid \$34.86 for 800 GB sent to other AWS regions
and \$9.84 for 1.4 TB sent to the internet.

## What We Can Do About It

\$211 is about 4% of the \$5,157 compute cost of the 1,683 nodes, as tracked by
k8s-inspector, and this time our AWS credits covered it. Still, it grows with every node we
start in one of the four regions, and it would grow faster with bigger models.
We see five options.

- **Do nothing:** Nodes outside the four Hugging Face regions download for
  free, and the paid traffic is a few percent of the compute cost. This depends
  on where Hugging Face puts its servers, though: if they add servers in
  Hyderabad tomorrow, our Hyderabad downloads start costing \$0.01 per GB.
- **Download less:** Use the 4-bit 70B model for vLLM (done since December 9:
  141 GB down to 40 GB per node), and skip models that cannot run on a node
  before downloading them (already done). A node that replaces an interrupted
  spot node still downloads everything again.
- **Mirror the models to S3 in the four regions:** Nodes in `us-east-1`,
  `us-west-2`, `eu-west-3` and `ap-southeast-1` would download from an S3 bucket in
  their own region, for free, and everybody else would keep using Hugging Face.
  The cost is storage (about 150 GB per region, roughly \$3.50 a month each) and
  keeping the list of regions in sync with Hugging Face. A single central bucket
  would be worse: every other region would then pay inter-region rates of \$0.02
  per GB or more.
- **Mirror the models outside AWS:** Inbound traffic from the internet is free
  on AWS, and some object stores do not charge for egress at all:
  <a href="https://developers.cloudflare.com/r2/pricing/" target="_blank" rel="noopener">Cloudflare R2 pricing</a>
  says "There are no charges for egress for any storage class", and
  <a href="https://www.ovhcloud.com/en/public-cloud/object-storage/" target="_blank" rel="noopener">OVHcloud Object Storage</a>
  charges for neither "API calls, incoming and outgoing data". One bucket
  would serve all nine of our vendors, not just AWS, and would also protect us
  from rate limits and from models being removed from the Hub. The open question
  is speed: Hugging Face served the 70B model at 150 MB/s, and a single bucket
  far from Tokyo or Hyderabad may be much slower.
- **Watch it:** A Cost Explorer filter on the `PublicIP-In` operation (or on
  `*-DataTransfer-Regional-Bytes`) shows this traffic per region and per day,
  and an anomaly alert catches a new region the day it starts costing money.

## Summary

Between November 26 and December 10, the 1,683 AWS nodes running our
`llama.cpp` and vLLM benchmarks in 27 regions downloaded 53.9 TB of models
from Hugging Face. Most of it was free: 32.7 TB came from Hugging Face
servers in another region, and for traffic between regions, only the sender
pays. The remaining 21.1 TB came from the same region and cost us
\$211.21 at \$0.01 per GB, almost all of it in `us-west-2` (\$152.25) and
`us-east-1` (\$44.50), with `eu-west-3` (\$14.01) and `ap-southeast-1` (\$0.43)
adding the rest.

Switching to `hf_xet` would not change this, because it downloads from the
same servers. What helps is downloading less, and we already started by moving
vLLM to a 4-bit build of the 70B model. Beyond that, we can keep our own copy
of the models: in S3 in the four regions where Hugging Face runs its servers,
where downloads are free, or in an object store with free egress, such as
Cloudflare R2 or OVHcloud, which would also serve our eight other cloud
vendors.
Whichever we pick, a Cost Explorer filter on the `PublicIP-In` operation shows
the moment a new region starts costing money.

## Feedback

Have you been surprised by data transfer costs on AWS? Please share your
feedback or suggestions in the comment box below!
