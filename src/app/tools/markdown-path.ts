const PAGES_WITH_MARKDOWN = new RegExp(
  `^/(?:${[
    "about/(?:partners|products|spare-cores)",
    "(?:article|vendor)/[^/]+",
    "legal/(?!tos$)[^/]+",
    "(?:server|database)/[^/]+/[^/]+",
    "(?:servers|databases)(?:/compare(?:/[^/]+)?)?",
    "servers/[^/]+",
    "articles|legal|regions|storages|talks|traffic-prices|vendors",
  ].join("|")})$`,
);

export function markdownPath(pagePath: string): string | null {
  const [fullPath, query] = pagePath.split("#")[0].split(/\?(.*)/s);
  const path = fullPath.replace(/\/$/, "");

  if (!path) {
    return "/index.md";
  }
  if (!PAGES_WITH_MARKDOWN.test(path)) {
    return null;
  }

  return `${path}.md${query ? `?${query}` : ""}`;
}
