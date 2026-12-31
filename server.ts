import os from "os";
import { APP_BASE_HREF } from "@angular/common";
import { CommonEngine } from "@angular/ssr/node";
import express from "express";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { once } from "node:events";
import bootstrap from "./src/main.server";
import {
  RENDERED_DOCUMENT_HANDLER,
  REQUEST,
  RESPONSE,
} from "./src/express.tokens";
import { markdownPath } from "./src/app/tools/markdown-path";
import {
  fetchKeeperText,
  isUnknownComparison,
  KeeperText,
  keeperText,
} from "./src/server/keeper-text";
import { llmsFullTxt, llmsTxt } from "./src/server/llms-txt";
import {
  frontMatter,
  fullTextEntry,
  pageMarkdown,
  SITE_URL,
} from "./src/server/page-markdown";
import type { ArticleMeta } from "./src/app/services/articles-api";
import crypto from "crypto";
import nodemailer from "nodemailer";
import handlebars from "handlebars";
import rateLimit from "express-rate-limit";
import https from "node:https";
import { readFileSync } from "node:fs";

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, "./static");
const indexHtml = join(serverDistFolder, "index.server.html");

const SMTP_HOST = process.env["SMTP_HOST"] || "";
const SMTP_PORT = parseInt(process.env["SMTP_PORT"] || "587", 10);
const SMTP_USER = process.env["SMTP_USER"] || "";
const SMTP_PASS = process.env["SMTP_PASS"] || "";
const CONTACT_FORM_FROM =
  process.env["CONTACT_FORM_FROM"] || process.env["SMTP_USER"] || "";
const CONTACT_FORM_TO = process.env["CONTACT_FORM_TO"] || "";
const POW_SECRET_KEY = process.env["POW_SECRET_KEY"] || "";
const S3_BUCKET_URL = process.env["S3_BUCKET_URL"] || "";
const RENDER_LIMIT = Number(process.env["MAX_CONCURRENT_RENDERS"]);
const MAX_CONCURRENT_RENDERS =
  Number.isInteger(RENDER_LIMIT) && RENDER_LIMIT > 0 ? RENDER_LIMIT : 2;
const LLMS_FULL_TIMEOUT_MS = 60000;

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT === 465,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

// max 50 PoW challenge requests from the same IP per 5 minutes
const powLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 50,
  message: { error: "Too many PoW challenge requests, please try again later" },
  standardHeaders: true,
  legacyHeaders: false,
});

class EmailTemplateManager {
  private templates: Map<string, handlebars.TemplateDelegate> = new Map();
  private templateDir: string = resolve(browserDistFolder, "email-templates");

  async getTemplate(name: string): Promise<handlebars.TemplateDelegate> {
    const cached = this.templates.get(name);
    if (cached) return cached;
    try {
      const fs = await import("fs/promises");
      const templatePath = join(this.templateDir, `${name}.hbs`);
      const source = await fs.readFile(templatePath, "utf-8");
      const compiled = handlebars.compile(source);
      this.templates.set(name, compiled);
      return compiled;
    } catch (error) {
      console.error(`Failed to load email template '${name}':`, error);
      throw new Error(`Email template '${name}' not found`);
    }
  }

  clearCache() {
    this.templates.clear();
  }
}
const emailTemplates = new EmailTemplateManager();

// The Express app is exported so that it can be used by serverless Functions.
export function app(): express.Express {
  const server = express();

  // access log
  server.use((req, res, next) => {
    (req as any).requestStartTime = new Date();
    (req as any).requestResourceUsage = process.resourceUsage();
    (req as any).requestMemoryUsage = process.memoryUsage();
    const { originalUrl, ip, headers } = req;
    const log = {
      timestamp: new Date().toISOString(),
      event: "request",
      method: req.method,
      path: originalUrl,
      userAgent: headers["user-agent"],
      ip: headers["x-forwarded-for"]
        ? (headers["x-forwarded-for"] as string).split(",")[0]
        : ip,
      country: headers["cloudfront-viewer-country"],
    };
    console.log(JSON.stringify(log));
    next();
  });

  const commonEngine = new CommonEngine({
    enablePerformanceProfiler:
      process.env["ENABLE_PERFORMANCE_PROFILER"] === "true",
    // Angular SSR rejects Host headers missing from this allowlist to prevent SSRF since v20.3.17.
    // Set comma-separated NG_ALLOWED_HOSTS to override.
    allowedHosts: ["localhost", "127.0.0.1"],
  });

  server.set("view engine", "html");
  server.set("views", browserDistFolder);

  // return early with stats
  server.get("/healthcheck", (req, res) => {
    const currentResourceUsage = process.resourceUsage();
    const stats = {
      status: "healthy",
      host: os.hostname(),
      memory: {
        maxRss: currentResourceUsage.maxRSS, // kB
      },
      cpu: {
        user: currentResourceUsage.userCPUTime,
        sys: currentResourceUsage.systemCPUTime,
      },
      uptime: process.uptime().toFixed(2),
    };
    return res.status(200).json(stats);
  });

  // generate PoW challenge for the contact form
  server.get("/api/generate-pow-challenge", powLimiter, (req, res) => {
    const timestamp = Date.now();
    const challenge = crypto.randomBytes(16).toString("hex");
    const hmac = crypto.createHmac("sha256", POW_SECRET_KEY);
    hmac.update(`${challenge}:${timestamp}`);
    const signature = hmac.digest("hex");
    console.log(
      JSON.stringify({
        event: "generate-pow-challenge",
        challenge: challenge,
        timestamp: timestamp,
        signature: signature,
      }),
    );
    return res.status(200).json({ challenge, timestamp, signature });
  });

  // handle contact form submission
  server.post("/api/contact", express.json(), async (req, res) => {
    console.log(JSON.stringify({ event: "contact", body: req.body }));

    const {
      powChallenge,
      powTimestamp,
      powSignature,
      powSolution,
      name,
      affiliation,
      email,
      phone,
      message,
    } = req.body;

    // verify that the PoW challenge was not tampered with
    const hmac = crypto.createHmac("sha256", POW_SECRET_KEY);
    hmac.update(`${powChallenge}:${powTimestamp}`);
    const expectedSignature = hmac.digest("hex");
    if (expectedSignature !== powSignature) {
      return res.status(400).json({ error: "Invalid PoW signature" });
    }

    // verify that the PoW challenge is not too old
    const currentTime = Date.now();
    const fiveMinutesInMillis = 5 * 60 * 1000;
    if (currentTime - powTimestamp > fiveMinutesInMillis) {
      return res.status(400).json({ error: "PoW timestamp is too old" });
    }

    // verify the PoW solution
    const hash = crypto.createHash("sha256");
    hash.update(powChallenge + powSolution);
    const powHash = hash.digest("hex");
    const difficulty = "0000";
    if (!powHash.startsWith(difficulty)) {
      return res.status(400).json({ error: "Invalid PoW solution" });
    }

    // send email using the contact template
    try {
      const template = await emailTemplates.getTemplate("contact");
      const htmlContent = template({
        name,
        affiliation,
        email,
        phone,
        message,
      });
      console.log(htmlContent);
      await transporter.sendMail({
        from: CONTACT_FORM_FROM,
        to: CONTACT_FORM_TO,
        subject: `New Contact Form Message from ${name}`,
        html: htmlContent,
        replyTo: email,
      });
      return res.status(200).json({ status: "Message sent" });
    } catch (error) {
      console.error("Failed to send email:", error);
      return res.status(500).json({ error: "Failed to send message" });
    }
  });

  // handle survey data submission
  server.post("/api/survey-data", express.json(), async (req, res) => {
    try {
      const { filename, payload } = req.body;
      const enrichedPayload = {
        ...payload,
        clientInfo: {
          ip: req.headers["x-forwarded-for"]
            ? (req.headers["x-forwarded-for"] as string).split(",")[0]
            : req.ip,
          userAgent: req.headers["user-agent"],
          country: req.headers["cloudfront-viewer-country"],
          timestamp: new Date().toISOString(),
        },
      };
      console.log(
        JSON.stringify({
          event: "survey-data-submission",
          filename: filename,
          payload: enrichedPayload,
          ip: enrichedPayload.clientInfo.ip,
          timestamp: enrichedPayload.clientInfo.timestamp,
        }),
      );

      const result = await new Promise<{
        success: boolean;
        statusCode?: number;
      }>((resolve, reject) => {
        const url = new URL(filename, S3_BUCKET_URL);
        const data = JSON.stringify(enrichedPayload);
        const options = {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Content-Length": Buffer.byteLength(data),
            Referer: req.headers["referer"],
          },
        };
        const request = https.request(url, options, (response: any) => {
          if (response.statusCode !== 200) {
            resolve({ success: false, statusCode: response.statusCode });
          } else {
            resolve({ success: true });
          }
        });
        request.on("error", (error: Error) => {
          reject(error);
        });
        request.write(data);
        request.end();
      });
      if (!result.success) {
        console.error(
          `Failed to save survey data to S3: Status ${result.statusCode}`,
        );
        return res.status(500).json({ error: "Failed to save survey data" });
      }
      return res.status(200).json({ status: "Survey data saved" });
    } catch (error) {
      console.error("Failed to save survey data to S3:", error);
      return res.status(500).json({ error: "Failed to save survey data" });
    }
  });

  // redirect from www
  server.use((req, res, next) => {
    const host = req.hostname;
    if (host.startsWith("www.")) {
      const newHost = host.substring(4);
      return res.redirect(
        301,
        `${req.protocol}://${newHost}${req.originalUrl}`,
      );
    }
    next();
  });

  // cache headers for the static files
  server.use((req, res, next) => {
    const generatedJsPattern = /-[A-Z0-9]+\.(js|css|woff2)$/;
    if (req.path === "/assets/giscus.css") {
      // CORS for hosted file referencing external resources
      res.setHeader("Access-Control-Allow-Origin", "https://giscus.app");
      res.setHeader("Access-Control-Allow-Methods", "OPTIONS,GET");
      res.setHeader("Cache-Control", "public, max-age=86400");
    } else if (generatedJsPattern.test(req.path)) {
      // Generated files with hashed filenames can be cached forever
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    } else {
      // Default cache for 1 hour
      res.setHeader("Cache-Control", "public, max-age=3600");
    }
    next();
  });

  server.get("/poll/:id", (req, res) => {
    return res.sendFile(join(browserDistFolder, "assets", "poll.html"));
  });

  server.get(/^[/\\]{2,}/, (req, res) => {
    const query = req.originalUrl.indexOf("?");
    return res.redirect(
      301,
      req.path.replace(/^[/\\]+/, "/") +
        (query >= 0 ? req.originalUrl.slice(query) : ""),
    );
  });

  // Legacy comparison URL redirects
  server.get("/compare", (req, res) => {
    return res.redirect(
      301,
      req.originalUrl.replace(/^\/compare/, "/servers/compare"),
    );
  });

  server.get("/compare/:id", (req, res) => {
    return res.redirect(
      301,
      req.originalUrl.replace(/^\/compare/, "/servers/compare"),
    );
  });

  server.get("/vendors/:vendorId", (req, res) => {
    const query = req.originalUrl.indexOf("?");
    return res.redirect(
      301,
      "/vendor/" +
        encodeURIComponent(req.params["vendorId"]) +
        (query >= 0 ? req.originalUrl.slice(query) : ""),
    );
  });

  server.get("/navigator/benchmark-workloads", (req, res) => {
    return res.redirect(301, "https://docs.sparecores.com/benchmarks");
  });

  server.get(["/about/navigator", "/navigator"], (req, res) => {
    return res.redirect(301, "https://docs.sparecores.com/overview");
  });

  server.get("/server_prices", (req, res) => {
    return res.redirect(301, "/servers?from=server_prices");
  });

  server.get(/^\/servers\/(?:k80|m60|hl-205|v520)(\.md)?\/?$/i, (req, res) => {
    const query = req.originalUrl.indexOf("?");
    return res.redirect(
      301,
      "/servers/gpu" +
        (req.params[0] ?? "") +
        (query >= 0 ? req.originalUrl.slice(query) : ""),
    );
  });

  // Serve static files
  server.get("*.*", express.static(browserDistFolder));

  server.get(["/assets/*", /\.(?:js|mjs|css|map|woff2?)$/], (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.status(404).type("text/plain").send("Not found");
  });

  // Cache dynamic content for 10 mins, serve stale for a day on origin errors
  server.use((req, res, next) => {
    res.setHeader(
      "Cache-Control",
      "public, max-age=600, stale-while-revalidate=60, stale-if-error=86400",
    );
    next();
  });

  // log time it takes to generate dynamic content
  server.use((req, res, next) => {
    // prevent duplicate logging on close event
    let loggedResponse = false;
    const logResponse = () => {
      if (loggedResponse) return;
      loggedResponse = true;

      const requestStartTime = (req as any).requestStartTime;
      const requestResourceUsage = (req as any).requestResourceUsage;
      const requestMemoryUsage = (req as any).requestMemoryUsage;

      if (requestStartTime && requestResourceUsage && requestMemoryUsage) {
        const currentResourceUsage = process.resourceUsage();
        const currentTime = new Date();
        const elapsedTime =
          (currentTime.getTime() - requestStartTime.getTime()) / 1e3;
        const userTime =
          (currentResourceUsage.userCPUTime -
            requestResourceUsage.userCPUTime) /
          1e6;
        const sysTime =
          (currentResourceUsage.systemCPUTime -
            requestResourceUsage.systemCPUTime) /
          1e6;

        const currentMemoryUsage = process.memoryUsage();
        const memoryDiff = {
          rss: currentMemoryUsage.rss - requestMemoryUsage.rss,
          heapTotal:
            currentMemoryUsage.heapTotal - requestMemoryUsage.heapTotal,
          heapUsed: currentMemoryUsage.heapUsed - requestMemoryUsage.heapUsed,
          external: currentMemoryUsage.external - requestMemoryUsage.external,
          arrayBuffers:
            currentMemoryUsage.arrayBuffers - requestMemoryUsage.arrayBuffers,
        };

        const log = {
          timestamp: new Date().toISOString(),
          event: "response",
          path: req.originalUrl,
          real: elapsedTime.toFixed(2),
          user: userTime.toFixed(2),
          sys: sysTime.toFixed(2),
          wait: (elapsedTime - userTime - sysTime).toFixed(2),
          memory: currentMemoryUsage,
          memory_diff: memoryDiff,
        };
        console.log(JSON.stringify(log));
      } else {
        const currentTime = new Date();
        const elapsedTime =
          (currentTime.getTime() -
            (requestStartTime || currentTime).getTime()) /
          1e3;
        const log = {
          event: "response",
          path: req.originalUrl,
          real: elapsedTime.toFixed(2),
          memory_at_end: process.memoryUsage(),
        };
        console.log(JSON.stringify(log));
      }
    };

    res.once("finish", logResponse);
    // fallback on connection closed with with cleanup
    const closeHandler = () => {
      logResponse();
      res.removeListener("finish", logResponse);
    };
    res.once("close", closeHandler);

    next();
  });

  // Let bots render the paginated listings on the client-side
  let csrIndexHtml: string | undefined;
  const canonicalTag = /(<link href="[^"]*)(" rel="canonical">)/;

  server.get(["/servers", "/advisor"], (req, res, next) => {
    if (req.query["page"] === undefined) {
      return next();
    }
    if (csrIndexHtml === undefined) {
      csrIndexHtml = readFileSync(
        join(browserDistFolder, "index.csr.html"),
        "utf-8",
      );
      if (!canonicalTag.test(csrIndexHtml)) {
        console.error("Canonical tag not found in index.csr.html");
      }
    }
    // point canonical and og:url to the listing instead of the homepage
    const path = req.path.toLowerCase().replace(/\/$/, "");
    const markdown = markdownPath(req.originalUrl);
    const html = csrIndexHtml
      .replace(canonicalTag, `$1${path}$2`)
      .replace(/(<meta property="og:url" content="[^"]*)(">)/, `$1${path}$2`)
      .replace("</head>", (head) =>
        markdown
          ? `<link rel="alternate" type="text/markdown" href="${handlebars.escapeExpression(markdown)}">${head}`
          : head,
      );
    res.type("html").send(html);
  });

  let activeRenders = 0;

  const renderInSlot = (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
    render: () => Promise<string>,
    send: (content: string) => void,
  ) => {
    const { originalUrl } = req;

    if (activeRenders >= MAX_CONCURRENT_RENDERS) {
      console.error(
        `SSR overloaded (${activeRenders} renders), rejecting ${originalUrl}`,
      );
      res.setHeader("Cache-Control", "private, no-store");
      res.setHeader("Retry-After", "30");
      res.status(503).send("Server busy, please try again later");
      return;
    }
    activeRenders++;

    // prevent hanging requests
    const renderTimeout = setTimeout(() => {
      if (!res.headersSent) {
        console.error(`SSR timeout for ${originalUrl}`);
        res.setHeader("Cache-Control", "private, no-store");
        res.status(500).send("Server rendering timeout");
      }
    }, 30000);

    render()
      .then((content) => {
        clearTimeout(renderTimeout);
        if (!res.headersSent) {
          send(content);
        }
      })
      .catch((err) => {
        clearTimeout(renderTimeout);
        console.error("SSR Error:", err);
        if (!res.headersSent) {
          res.setHeader("Cache-Control", "private, no-store");
          next(err);
        }
      })
      .finally(() => {
        activeRenders--;
      });
  };

  const renderOptions = (
    req: express.Request,
    res: express.Response | null,
    url: string,
  ) => ({
    bootstrap,
    documentFilePath: indexHtml,
    url: `${req.protocol}://${req.headers.host}${url}`,
    providers: [
      { provide: APP_BASE_HREF, useValue: req.baseUrl },
      { provide: RESPONSE, useValue: res },
      { provide: REQUEST, useValue: req },
    ],
  });

  const renderMarkdown = async (
    req: express.Request,
    res: express.Response | null,
    url: string,
    convert = pageMarkdown,
  ) => {
    let markdown = "";
    const options = renderOptions(req, res, url);
    await commonEngine.render({
      ...options,
      inlineCriticalCss: false,
      providers: [
        ...options.providers,
        {
          provide: RENDERED_DOCUMENT_HANDLER,
          useValue: (document: Document) => {
            markdown = convert(document, SITE_URL + url);
          },
        },
      ],
    });
    if (!markdown && res?.statusCode !== 404) {
      throw new Error(`No content rendered for ${url}`);
    }
    return markdown;
  };

  const sendMarkdown = (
    res: express.Response,
    markdown: string,
    canonicalLink: string,
  ) => {
    res.setHeader("Link", `${canonicalLink}, </llms.txt>; rel="describedby"`);
    res.type("text/markdown").send(markdown);
  };

  const canonicalLink = (path: string) =>
    `<${SITE_URL}${path}>; rel="canonical"`;

  const sendKeeperText = async (
    req: express.Request,
    res: express.Response,
    url: string,
    text: KeeperText,
  ) => {
    const response = await fetchKeeperText(text, req);
    const body = await response.text();

    if (!response.ok) {
      if (response.status === 429 || response.status >= 500) {
        res.setHeader("Cache-Control", "private, no-store");
        res.setHeader(
          "Retry-After",
          response.headers.get("Retry-After") ?? "30",
        );
      }
      res.status(response.status).type("text/plain").send(body);
      return;
    }

    const { heading } = text;
    sendMarkdown(
      res,
      heading
        ? [
            frontMatter({ ...heading, url: SITE_URL + url }),
            `# ${heading.title}`,
            heading.description,
            body,
          ].join("\n\n")
        : body,
      response.headers.get("Link") ?? canonicalLink(url.split("?")[0]),
    );
  };

  server.get(/\.md$/, (req, res, next) => {
    const page = req.path.replace(/(?:^\/index)?\.md$/, "") || "/";
    const query = new URLSearchParams(req.originalUrl.split(/\?(.*)/s)[1]);
    const url = page + (query.size ? `?${query}` : "");

    if (
      markdownPath(page) !== req.path ||
      new URL(page, SITE_URL).pathname !== page ||
      isUnknownComparison(page, query)
    ) {
      res.status(404).type("text/plain").send("Not found");
      return;
    }

    const text = keeperText(page, query);
    if (text) {
      sendKeeperText(req, res, url, text).catch((err) => {
        console.error(`Keeper text error for ${req.originalUrl}:`, err);
        res.setHeader("Cache-Control", "private, no-store");
        res.status(502).type("text/plain").send("Data API error");
      });
      return;
    }

    renderInSlot(
      req,
      res,
      next,
      () => renderMarkdown(req, res, url),
      (markdown) => {
        if (res.statusCode === 404) {
          res.type("text/plain").send("Not found");
          return;
        }
        sendMarkdown(res, markdown, canonicalLink(page));
      },
    );
  });

  const readArticles = (): ArticleMeta[] =>
    JSON.parse(
      readFileSync(
        join(browserDistFolder, "assets/articles/all.json"),
        "utf-8",
      ),
    );

  server.get("/llms.txt", (req, res) => {
    res.type("text/plain").send(llmsTxt(readArticles()));
  });

  const buildLlmsFull = (req: express.Request): Promise<string> => {
    const deadline = AbortSignal.timeout(LLMS_FULL_TIMEOUT_MS);
    return Promise.race([
      llmsFullTxt(readArticles(), async (url) => {
        deadline.throwIfAborted();
        return renderMarkdown(req, null, url, fullTextEntry);
      }),
      once(deadline, "abort").then(() => {
        throw deadline.reason;
      }),
    ]);
  };

  let llmsFull: Promise<string> | null = null;

  server.get("/llms-full.txt", (req, res, next) => {
    llmsFull ??= buildLlmsFull(req).catch((err) => {
      llmsFull = null;
      throw err;
    });
    llmsFull
      .then((content) => res.type("text/plain").send(content))
      .catch((err) => {
        res.setHeader("Cache-Control", "private, no-store");
        next(err);
      });
  });

  // All regular routes use the Angular engine
  server.get("*", (req, res, next) => {
    renderInSlot(
      req,
      res,
      next,
      () =>
        commonEngine.render({
          ...renderOptions(req, res, req.originalUrl),
          publicPath: browserDistFolder,
        }),
      (html) => res.send(html),
    );
  });

  return server;
}

function run(): void {
  const port = process.env["PORT"] || 3000;

  // Start up the Node server
  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

run();
