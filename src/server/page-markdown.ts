import { markdownPath } from "../app/tools/markdown-path";

export const SITE_URL = "https://sparecores.com";

const MEETING_URL = "https://meet.sparecores.com/intro";

const ELEMENT_NODE = 1;
const TEXT_NODE = 3;

const SKIPPED_SELECTOR = [
  "canvas",
  "form",
  "input",
  "nav",
  "noscript",
  "script",
  "select",
  "style",
  "svg",
  "template",
  "video",
  ".giscus",
  ".sc-header-anchor",
  "sc-author-avatars",
  "sc-article-card > div > :first-child",
  "sc-feature-card > div:first-child",
  "sc-slot-machine",
].join(",");

const BLOCK_SELECTOR = [
  "address",
  "article",
  "aside",
  "blockquote",
  "dd",
  "details",
  "div",
  "dl",
  "dt",
  "figcaption",
  "figure",
  "footer",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "header",
  "hr",
  "iframe",
  "li",
  "main",
  "ol",
  "p",
  "pre",
  "section",
  "summary",
  "table",
  "ul",
  "[role='list']",
].join(",");

const MOVED_PATHS: [RegExp, string][] = [
  [/^\/compare(?=[/?]|$)/, "/servers/compare"],
  [/^\/embed\/compare\/[^/?]+/, "/servers/compare"],
  [/^\/embed\/database-compare\/[^/?]+/, "/databases/compare"],
  [/^\/embed\/(server|database)\/([^/]+\/[^/]+)\/[^/?]+/, "/$1/$2"],
];

const LOGO = / (?:logo|wordmark)$/;

const HIDDEN_ON_DESKTOP = /^(?:sm|md|lg|xl|2xl):hidden$/;
const SHOWN_FROM_BREAKPOINT =
  /^(?:sm|md|lg|xl|2xl):(?:block|flex|grid|inline|contents|table)/;

function isHiddenOnDesktop(element: Element): boolean {
  const classes = (element.getAttribute("class") ?? "").split(/\s+/);
  return (
    classes.some((name) => HIDDEN_ON_DESKTOP.test(name)) ||
    (classes.includes("hidden") &&
      !classes.some((name) => SHOWN_FROM_BREAKPOINT.test(name)))
  );
}

function contentNodes(parent: Node): Node[] {
  return Array.from(parent.childNodes).filter(
    (node) =>
      node.nodeType === TEXT_NODE ||
      (node.nodeType === ELEMENT_NODE &&
        !(node as Element).matches(SKIPPED_SELECTOR) &&
        !isHiddenOnDesktop(node as Element)),
  );
}

function isBlock(node: Node): node is Element {
  return (
    node.nodeType === ELEMENT_NODE &&
    ((node as Element).matches(BLOCK_SELECTOR) ||
      !!(node as Element).querySelector(BLOCK_SELECTOR))
  );
}

function tidy(text: string): string {
  return text
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .trim();
}

function absoluteUrl(url: string): string {
  const { origin, pathname, search, hash, href } = new URL(url, SITE_URL);
  if (origin !== SITE_URL) {
    return href;
  }
  const path = MOVED_PATHS.reduce(
    (result, [from, to]) => result.replace(from, to),
    pathname + search,
  );
  const markdown = path.startsWith("/?") ? null : markdownPath(path);
  return SITE_URL + (markdown ?? path) + hash;
}

function label(element: Element, attribute: string): string | undefined {
  return element.getAttribute(attribute)?.replace(/\s+/g, " ").trim();
}

function link(content: string, element: Element): string {
  const text =
    content || label(element, "aria-label") || label(element, "title") || "";
  const href = element.getAttribute("href");
  return text && href && !href.startsWith("#")
    ? `[${text}](${absoluteUrl(href)})`
    : text;
}

function image(element: Element): string {
  const alt = label(element, "alt") ?? label(element, "title");
  const src = element.getAttribute("src");
  if (!alt || !src) {
    return "";
  }
  return LOGO.test(alt) || element.closest("table")
    ? alt.replace(LOGO, "")
    : `![${alt}](${new URL(src, SITE_URL).href})`;
}

function embeddedPage(element: Element): string {
  const src = element.getAttribute("src");
  if (!src) {
    return "";
  }
  const chart =
    /^(?:https:\/\/sparecores\.com)?\/embed\/.*?([^/?]+)(?:\?|$)/.exec(
      src,
    )?.[1];
  const text =
    label(element, "title") ||
    (chart ? `Data of the embedded ${chart} chart` : "Embedded content");
  return `[${text}](${absoluteUrl(src)})`;
}

function button(content: string, element: Element): string {
  const videoId = element.getAttribute(
    "data-ph-capture-attribute-youtube-video-id",
  );
  return videoId
    ? `[${label(element, "aria-label")}](https://www.youtube.com/watch?v=${videoId})`
    : content;
}

function meetingLink(content: string, element: Element): string {
  const icon = element.querySelector("[aria-label]");
  const text = content || (icon && label(icon, "aria-label"));
  return text ? `[${text}](${MEETING_URL})` : "";
}

function wrap(text: string, mark: string): string {
  return text.trim() ? `${mark}${text.trim()}${mark}` : text;
}

function inlineElement(element: Element): string {
  const text = inlineContent(element);
  if (element.id.startsWith("meeting-")) {
    return meetingLink(tidy(text), element);
  }
  switch (element.tagName.toLowerCase()) {
    case "a":
      return link(tidy(text), element);
    case "b":
    case "strong":
      return wrap(text, "**");
    case "em":
    case "i":
      return wrap(text, "*");
    case "br":
      return "\n";
    case "button":
      return button(text, element);
    case "code":
      return wrap(element.textContent ?? "", "`");
    case "img":
      return image(element);
    default:
      return text;
  }
}

function inlineContent(parent: Node): string {
  return inlineText(contentNodes(parent));
}

function inlineText(nodes: Node[]): string {
  let content = "";
  let previous: Node | null = null;
  for (const node of nodes) {
    const isElement = node.nodeType === ELEMENT_NODE;
    const text = isElement
      ? inlineElement(node as Element)
      : (node.textContent ?? "").replace(/\s+/g, " ");
    if (
      isElement &&
      previous?.nodeType === ELEMENT_NODE &&
      /\S$/.test(content) &&
      /^[^\s,.;:!?)]/.test(text)
    ) {
      content += " ";
    }
    content += text;
    previous = node;
  }
  return content;
}

function singleLine(element: Element): string {
  return inlineContent(element).replace(/\s+/g, " ").trim();
}

function indent(text: string, prefix: string): string {
  return text.replace(/\n(?!\n|$)/g, `\n${prefix}`);
}

function list(element: Element): string {
  const ordered = element.tagName.toLowerCase() === "ol";
  return contentNodes(element)
    .filter((node) => node.nodeType === ELEMENT_NODE)
    .map((item, index) => {
      const marker = ordered ? `${index + 1}. ` : "- ";
      const text = blocks(item).join("\n\n");
      return text && marker + indent(text, " ".repeat(marker.length));
    })
    .filter(Boolean)
    .join("\n");
}

function tableCell(cell: Node): string {
  return childBlocks(cell)
    .join("<br>")
    .replace(/\s+/g, " ")
    .replace(/\|/g, "\\|");
}

function table(element: Element): string {
  const rows = Array.from(element.querySelectorAll("tr"))
    .map((row) =>
      contentNodes(row)
        .filter((cell) => cell.nodeType === ELEMENT_NODE)
        .map(tableCell),
    )
    .filter((cells) => cells.some(Boolean));
  if (!rows.length) {
    return "";
  }
  const [header, ...body] = rows;
  return [header, header.map(() => "---"), ...body]
    .map((cells) => `| ${cells.join(" | ")} |`)
    .join("\n");
}

function codeBlock(element: Element): string {
  const className = element.querySelector("code")?.getAttribute("class") ?? "";
  const language = /language-(\S+)/.exec(className)?.[1] ?? "";
  const code = (element.textContent ?? "").replace(/^\n|\s+$/g, "");
  return `\`\`\`${language}\n${code}\n\`\`\``;
}

function linkedBlocks(element: Element): string[] {
  const [title = "", ...rest] = childBlocks(element);
  const [, marker, text] = /^(#+ )?([\s\S]*)$/.exec(title)!;
  return [(marker ?? "") + link(text, element), ...rest].filter(Boolean);
}

function blocks(node: Node): string[] {
  const element = node as Element;
  const tag = element.tagName.toLowerCase();
  switch (tag) {
    case "h1":
    case "h2":
    case "h3":
    case "h4":
    case "h5":
    case "h6": {
      const text = label(element, "aria-label") || singleLine(element);
      return text ? [`${"#".repeat(Number(tag[1]))} ${text}`] : [];
    }
    case "a":
      return linkedBlocks(element);
    case "blockquote":
      return [`> ${childBlocks(element).join("\n\n").replace(/\n/g, "\n> ")}`];
    case "hr":
      return ["---"];
    case "iframe":
      return [embeddedPage(element)].filter(Boolean);
    case "ol":
    case "ul":
      return [list(element)].filter(Boolean);
    case "pre":
      return [codeBlock(element)];
    case "table":
      return [table(element)].filter(Boolean);
    default:
      return element.getAttribute("role") === "list"
        ? [list(element)].filter(Boolean)
        : childBlocks(element);
  }
}

function childBlocks(parent: Node): string[] {
  const result: string[] = [];
  let inline: Node[] = [];
  const flush = () => {
    const text = tidy(inlineText(inline));
    if (text) {
      result.push(text);
    }
    inline = [];
  };
  for (const node of contentNodes(parent)) {
    if (isBlock(node)) {
      flush();
      result.push(...blocks(node));
    } else {
      inline.push(node);
    }
  }
  flush();
  return result;
}

export function frontMatter(
  fields: Record<string, string | undefined>,
): string {
  return [
    "---",
    ...Object.entries(fields)
      .filter(([, value]) => value)
      .map(([name, value]) => `${name}: ${JSON.stringify(value)}`),
    "---",
  ].join("\n");
}

function pageBlocks(document: Document): string[] {
  const main = document.querySelector("main");
  return main && !document.querySelector("sc-not-found-message")
    ? childBlocks(main)
    : [];
}

export function pageMarkdown(document: Document, url: string): string {
  const content = pageBlocks(document);
  if (!content.length) {
    return "";
  }
  const header = frontMatter({
    title: document.title,
    description:
      document
        .querySelector("meta[name='description']")
        ?.getAttribute("content") ?? undefined,
    url,
  });
  return [header, ...content].join("\n\n") + "\n";
}

export function fullTextEntry(document: Document, url: string): string {
  document.querySelector("#authors + section")?.remove();
  const [title, ...content] = pageBlocks(document);
  return title ? [title, `Source: ${url}`, ...content].join("\n\n") : "";
}
