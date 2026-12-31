# Find servers and databases

Find servers and managed databases in the site's listings with filters,
search by name or ID, and Search Prompt, which turns a description of what you
need into filters. Start from the
[Servers listing](https://sparecores.com/servers).

## More ways to navigate

Select **More ways to navigate** in the page header of a listing, or the
lightbulb icon on phones, for:

- a [video introduction](https://www.youtube.com/watch?v=hO0KQoxk1SM) to the
  listing and a link to this guide,
- under **Filtered Views**, featured views such as GPU Servers or Retiring
  Servers, and all views on the
  [Featured Views](https://sparecores.com/servers/views) page: preset filters
  on the same listing that you can refine further,
- featured and all curated comparison sets,
- your bookmarked searches and comparisons, when you are logged in,
- links to the Database or Server Navigator and the Advisor.

Hover or select the info icon next to a view, comparison set or bookmark to
see its description, or the note you added to the bookmark.

The panel stays open until you select **More ways to navigate** again. After
that it stays hidden until you open it again: for the rest of the browser
session, or on every visit when you are logged in.

## Search for servers

Use any of the following ways to narrow the listing:

- To find a known server, open **Basics** and enter part of its name or ID
  under **Partial name or id**. Press Enter or click away to apply the
  filter.
- To describe a requirement in your own words, select **Search Prompt** at
  the top of the sidebar, describe what you need, and select **Submit**.
  Review the **Suggested filter parameters**, then select **Confirm** to
  apply them. Confirm replaces your current filters with the suggestions, so
  use Search Prompt before you set filters by hand. It may not apply every
  part of a request, so check the resulting filters.
- Open the filter groups in the sidebar to narrow results further. The
  groups are **Basics**, **Performance**, **Processor**, **CPU Cache**,
  **Memory**, **Accelerator**, **GPU**, **ASIC**, **Storage**, **Network**,
  **Vendor**, and **Region**; only **Processor** is open by default.

The following screenshot shows the Search Prompt dialog with suggested filter
parameters, before you select **Confirm**:

![The Search Prompt dialog with a request for 4 vCPU and 16 GB RAM, the suggested filter parameters below it, and the Confirm button.](navigator-search-prompt.webp)

The **Basics** group also includes **Family** and **Series**, which take the
full name of a server family or series, such as `General Purpose` or `m7g`,
and **Active only** and **Orderable only**; Orderable only is selected by
default. The **Performance** group includes the
following filters:

- **Required SCore**
- **Required $Core**
- **Required benchmark score**
- **Maximum benchmark score**
- **Required benchmark score/price**
- **Required benchmark score/vCPU**

For a walkthrough of these filters, read
[Search and Order Servers for Any Workload](https://sparecores.com/article/search-benchmarks).

Select **Show filter description** beside a field if you are unsure what it
filters. Two scores appear throughout the site:

- **SCore** (Spare Cores score) is a server's multi-core CPU speed, measured
  with the CPU stressor of `stress-ng`. See the
  [glossary](https://docs.sparecores.com/glossary/#score). For how
  `stress-ng` CPU methods scale, see
  [Burning CPU Cycles in a Wide Variety of Ways](https://sparecores.com/article/stress-ng-cpu-methods).
- **$Core** is the SCore per USD per hour, using the server's best on-demand
  or spot price across all zones.

Guests can select one country in the Region filter. For other guest limits,
see [Accounts and bookmarks](./accounts-and-bookmarks.md).

## Choose a benchmark and view results

Select **Select Benchmark** above the results to choose a benchmark and,
where available, a configuration. Your choice sets what the **BENCHMARK** and
**$ EFFICIENCY** columns show and what the benchmark filters in the
**Performance** group compare against.

![The row above the results table with the benchmark selector, the price selector set to Any price, the currency selector set to USD, and the Columns button.](navigator-benchmark-row.webp)

Benchmark categories include LLM inference speed. Its configurations
distinguish prompt processing from text generation and include model and
token settings; see
[LLM Inference Speed Benchmarks](https://sparecores.com/article/llm-inference-speed)
for how they were measured. For workload definitions, see the
[Benchmarks reference](https://docs.sparecores.com/benchmarks/).

Use **Columns** to change which server properties appear in the listing. For
example, you can add the **CPU CACHE** column. Select a column heading to
sort by it; each further selection cycles through descending, ascending, and
no sorting. Two of the default columns need a definition:

- **$ EFFICIENCY** shows how much performance you get for your money: the
  selected benchmark's score divided by the server's best price, in USD per
  hour.
- **BEST PRICE** is the server's lowest price across everything your search
  allows, such as regions and price types.

Select a server name to open its detail page. The detail page shows server
specifications and benchmark information, and includes a **Compare** control.

To share a search, select **Share** in the page header of the listing. It
copies a link that keeps your filters, benchmark, and columns. You do not
need an account to share. Sections and charts on a detail page can also be
[linked](https://sparecores.com/article/section-links) and
[embedded](https://sparecores.com/article/embed-charts) on other websites.

## Find managed databases

Managed database services, or DBaaS (Database as a Service), are in the
[Databases listing](https://sparecores.com/databases). Open it from
**Databases** in the Navigator menu of the site's header. It works like the
Servers listing: filter in the sidebar, use Search Prompt, and select the
checkboxes of two or more databases to compare them. Guests can compare up to four
databases at a time. Its price selector offers **Any price**,
**Hourly prices**, and **Monthly prices**. For the database benchmark, see
[Measuring PostgreSQL Performance at Scale](https://sparecores.com/article/benchmark-pgbench-postgres).

For price categories and currencies, see [Understand prices](./prices.md).
For database schemas and programmatic access, see
[Schemas](https://docs.sparecores.com/schemas/) and
[API](https://docs.sparecores.com/api/).
