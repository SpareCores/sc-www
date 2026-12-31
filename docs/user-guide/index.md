# Web UI user guide

The Spare Cores Web UI, at [sparecores.com](https://sparecores.com/), lists
cloud servers from many vendors with their prices and benchmark results. Use
the [Servers listing](./listings.md) to browse, filter, and compare servers
yourself. Use the [Advisor](./advisor.md) when you run a
server today and want a cheaper or faster server for the same workload.

You do not need an account to start. As a guest, you can browse and filter
servers, use Search Prompt and the Advisor, compare up to four servers at a
time, and share links. Register for free to save bookmarks and to remove the
compare and location-filter limits; see
[Guest limits](./accounts-and-bookmarks.md#guest-limits).

## Choose a task

- [Find servers and databases](./listings.md) to search, filter, and
  inspect servers and managed databases.
- [Compare servers and databases](./compare.md) to review servers or managed
  databases side by side.
- [Get recommendations in the Advisor](./advisor.md) to compare a baseline
  server with other servers for a selected workload.
- [Understand prices](./prices.md) to learn what the price and currency
  controls change.
- [Create an account and manage bookmarks](./accounts-and-bookmarks.md) to
  save servers and searches.

## Where the results come from

The site's data comes from
[Spare Cores Navigator](https://docs.sparecores.com/overview/), the platform
that collects cloud resource information and prices, inspects servers, and
runs benchmark workloads; its Overview describes the data flow. The
[Benchmarks](https://docs.sparecores.com/benchmarks/) reference describes
benchmark workloads. For other ways to access the data, such as the API or an
SQLite download, see [Data](https://docs.sparecores.com/data/). The **Docs**
menu in the site header links to these pages.

## Use the site with an AI assistant

Most pages have a Markdown version that AI assistants can read more easily.
Add `.md` to the path of the page, before any `?`, for example:

- `https://sparecores.com/server/aws/m7g.2xlarge.md` for a server,
- `https://sparecores.com/servers.md?vendor=aws&vcpus_min=8` for a search with
  its filters,
- `https://sparecores.com/servers/compare.md?instances=...` for a comparison
  you built.

Each of these pages also links to its Markdown version in its HTML code, where
assistants can find it. [llms.txt](https://sparecores.com/llms.txt), behind the notebook icon in
the site footer, lists the main pages, and
[llms-full.txt](https://sparecores.com/llms-full.txt) has the text of the about
pages and all articles in one file. The Advisor has no Markdown version.

## Help

For help or feedback, [contact Spare Cores](https://sparecores.com/contact).
