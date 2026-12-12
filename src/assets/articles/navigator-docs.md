---
# ~50 chars
title: All Spare Cores Docs, Now in One Place
date: 2026-12-11
# ~100 character
teaser: We gathered the scattered docs of our components on one site, linked them up, and filled the gaps.
# 320x220
image: /assets/images/blog/thumbnails/navigator-docs.webp
image_alt: A green dinosaur reading a book among stacks of servers, under the title Spare Cores Navigator Docs.
author: [Adam Toth, Gergely Daroczi]
tags: [data, open-source]
---

We always had docs, but they were scattered across the repositories of our
components, and not always up to date or detailed enough. We have now
gathered them in one place, at
<a href="https://docs.sparecores.com" target="_blank" rel="noopener">docs.sparecores.com</a>,
linked the components' pages to each other, and expanded them to answer more
of your questions. It has been exciting (and a bit tedious) to summarize what
we worked on in the past three years! 📚

But why does the Navigator exist at all? When we measured the 2-vCPU servers
of AWS alone, the fastest ([`m8azn.large`](/server/aws/m8azn.large)) was over
seven times as fast on a single core as the slowest
([`a1.large`](/server/aws/a1.large)), by PassMark's
<a href="https://docs.sparecores.com/benchmarks/passmark#passmark-cpu_single_threaded_test" target="_blank" rel="noopener">CPU Single Threaded Test</a>.
This is what we like to call the conceptual uncertainty of a vCPU 😊
The Navigator closes that visibility gap: our data holds the specs, prices,
and benchmark scores of 5,000+ server types across nine vendors. We measure
the benchmark scores the same way, and the data is open to use.

The docs show how to put that data to work. The
<a href="https://docs.sparecores.com/getting-started" target="_blank" rel="noopener">Getting started</a>
page gets you a first result in a few minutes, with or without writing code.

## Web UI

If you don't want to write code, you can use the full Web UI at
sparecores.com. The
<a href="https://docs.sparecores.com/web-ui" target="_blank" rel="noopener">Web UI user guide</a>
covers the following:

- <a href="https://docs.sparecores.com/web-ui/listings" target="_blank" rel="noopener">finding servers and databases</a>
- <a href="https://docs.sparecores.com/web-ui/compare" target="_blank" rel="noopener">comparing them</a>
- the <a href="https://docs.sparecores.com/web-ui/advisor" target="_blank" rel="noopener">Advisor</a>,
  which recommends servers for a workload compared to a server you use today
- <a href="https://docs.sparecores.com/web-ui/prices" target="_blank" rel="noopener">reading the prices</a>

## API

To build this data into your own tools, use our API. For example, the command
below lists the three cheapest server types with at least 8 vCPUs and 32 GB
of memory, by their on-demand price:

```shell
curl -G https://keeper.sparecores.net/servers \
  -d vcpus_min=8 \
  -d memory_min=32 \
  -d best_price_allocation=ONDEMAND_ONLY \
  -d limit=3
```

You don't need an API key for this command or for most other endpoints. The
<a href="https://docs.sparecores.com/api/examples" target="_blank" rel="noopener">API examples</a>
include more, such as
<a href="https://docs.sparecores.com/api/examples#rank-servers-by-a-benchmark" target="_blank" rel="noopener">ranking servers by a benchmark</a>
(for example, by single-core performance) and
<a href="https://docs.sparecores.com/api/examples#rank-servers-by-cost-efficiency" target="_blank" rel="noopener">by cost-efficiency</a>.
The
<a href="https://docs.sparecores.com/api" target="_blank" rel="noopener">API reference</a>
covers every endpoint and parameter. Its built-in client lets you try them in
the browser. The
<a href="https://docs.sparecores.com/api/news" target="_blank" rel="noopener">News</a>
page lists what changed in the API.

## SQLite Database

If you'd rather analyze the data yourself, you can download the whole
database as a single SQLite file. The
<a href="https://docs.sparecores.com/sqlite" target="_blank" rel="noopener">SQLite database</a>
page shows how to download it and query it with SQL, Python, or R, with
example queries for the following:

- the cheapest servers for given specs
- the fastest single core
- prices by continent
- the cost of LLM inference per token

Some of the results surprised even us. The clock speed of a CPU tells little
about how fast a core is: among the server types listed at 2.2 GHz, the
fastest single core was over 14 times as fast as the slowest one, when we ran the query in November 2026.

The
<a href="https://docs.sparecores.com/schemas" target="_blank" rel="noopener">Schemas</a>
describe every table and column.

## Methodology

We run many benchmark workloads, including `stress-ng`, PassMark, LLM
inference speed, and `pgbench`. The
<a href="https://docs.sparecores.com/benchmarks" target="_blank" rel="noopener">Benchmarks</a>
section describes each workload.

The
<a href="https://docs.sparecores.com/under-the-hood" target="_blank" rel="noopener">Under the hood</a>
section explains how we collect the data. It covers how the
<a href="https://docs.sparecores.com/crawler" target="_blank" rel="noopener">Crawler</a>
pulls product and price data from vendors. It also explains how we start
servers to inspect their hardware and run benchmarks in the
<a href="https://docs.sparecores.com/images" target="_blank" rel="noopener">container images</a>.
The image docs include methodology details. Many also have a Limitations
section, which explains what a benchmark does not measure and where its
results need care. All of this is public, so you don't need to take our word
for a number.

## AI Assistants

AI assistants and coding agents can (and should) read it all too. The docs
follow the <a href="https://llmstxt.org/" target="_blank" rel="noopener">`llms.txt`</a>
convention and are available as plain Markdown:

- <a href="https://docs.sparecores.com/llms.txt" target="_blank" rel="noopener">`llms.txt`</a>:
  an index of all pages, plus machine-readable resources, such as the
  OpenAPI specification of the API and the database schema in SQL
- <a href="https://docs.sparecores.com/llms-full.txt" target="_blank" rel="noopener">`llms-full.txt`</a>:
  the full content in a single file
- any page as Markdown, by adding `.md` to its URL

For example, ask your assistant:

> Read https://docs.sparecores.com/llms.txt, then use the Spare Cores Navigator
> API to find the cheapest server types with at least 8 vCPUs and 32 GB of
> memory in Europe, and compare their benchmark scores.

If a term is new to you, such as SCore or spot instance, the
<a href="https://docs.sparecores.com/glossary" target="_blank" rel="noopener">Glossary</a>
explains it.

## Feedback

Feedback is very welcome! 🙇 Please share your thoughts in the comment box
below. You can also open an issue in the GitHub repository for the part you
have a question about. See the
<a href="https://docs.sparecores.com/getting-started#getting-help" target="_blank" rel="noopener">Getting started</a>
page for the list of repositories.
