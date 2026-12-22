const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const { SitemapStream, streamToPromise } = require("sitemap");
const { Readable } = require("stream");
const serverCompares = require("./src/app/pages/server-compare/server-compares");
const databaseCompares = require("./src/app/pages/database-compare/database-compares");
const specialServerLists = require("./src/app/pages/server-listing/special-lists");

////////////////////////////////////////////////////////////////////////////////
// init the static list of pages to prerender
////////////////////////////////////////////////////////////////////////////////

fs.copyFileSync("prerender_routes_static.txt", "prerender_routes.txt");

////////////////////////////////////////////////////////////////////////////////
// compile list of team members from the bios next to the profile pictures
////////////////////////////////////////////////////////////////////////////////

let dirPath = path.join(__dirname, "./src/assets/images/team");
let files = fs.readdirSync(dirPath);

const teamPictures = files
  .filter((file) => file.endsWith(".webp"))
  .map((file) => path.parse(file).name);
const teamBios = files
  .filter((file) => file.endsWith(".md"))
  .map((file) => path.parse(file).name);
const missingBios = teamPictures.filter((name) => !teamBios.includes(name));
const missingPictures = teamBios.filter((name) => !teamPictures.includes(name));
if (missingBios.length || missingPictures.length) {
  throw new Error(
    `Team members need both a .webp picture and a .md bio in ${dirPath}. ` +
      `Missing bio: [${missingBios.join(", ")}]. ` +
      `Missing picture: [${missingPictures.join(", ")}].`,
  );
}

const team = teamBios
  .map((name) => {
    const content = fs.readFileSync(path.join(dirPath, name + ".md"), "utf-8");
    const { data, content: bio } = matter(content);
    if (!data.role || !bio.trim()) {
      throw new Error(`Team member "${name}" needs a role and a bio.`);
    }
    return {
      ...data,
      name: name,
      bio: bio.trim().replace(/\s+/g, " "),
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));
fs.writeFileSync("./src/assets/images/team/team.json", JSON.stringify(team));

const authorsOf = (item) =>
  (Array.isArray(item.author) ? item.author : [item.author]).filter(Boolean);
const assertTeamAuthors = (items, kind) => {
  items.forEach((item) => {
    authorsOf(item).forEach((author) => {
      if (!teamBios.includes(author)) {
        throw new Error(
          `Unknown author "${author}" in ${kind} "${item.filename}": ` +
            `add a picture and bio to ${dirPath}.`,
        );
      }
    });
  });
};

////////////////////////////////////////////////////////////////////////////////
// compile list of articles and append to prerender list
////////////////////////////////////////////////////////////////////////////////

dirPath = path.join(__dirname, "./src/assets/articles");
files = fs.readdirSync(dirPath);
files = files.filter((file) => file.endsWith(".md"));

let allArticles = files.map((file) => {
  const filename = path.parse(file).name;
  // append to list of pages to prerender
  fs.appendFileSync("prerender_routes.txt", "/article/" + filename + "\n");
  // extract metadata
  const content = fs.readFileSync(path.join(dirPath, file), "utf-8");
  const { data } = matter(content);
  return {
    ...data,
    filename: filename,
  };
});
assertTeamAuthors(allArticles, "article");
allArticles = allArticles.sort((a, b) => new Date(b.date) - new Date(a.date));
fs.writeFileSync("./src/assets/articles/all.json", JSON.stringify(allArticles));

////////////////////////////////////////////////////////////////////////////////
// compile list of talks
////////////////////////////////////////////////////////////////////////////////

dirPath = path.join(__dirname, "./src/assets/slides");
files = fs.readdirSync(dirPath);

// extract metadata from the '*.Rmd' files and sort by date
data = files
  .filter((file) => file.endsWith(".Rmd"))
  .map((file) => {
    const content = fs.readFileSync(path.join(dirPath, file), "utf-8");
    const { data } = matter(content);
    return {
      ...data,
      // default to show the slides in the main index if not explicitly set
      featured: data.featured ?? true,
      filename: path.parse(file).name,
    };
  });

assertTeamAuthors(data, "talk");
data = data.sort((a, b) => new Date(b.date) - new Date(a.date));

fs.writeFileSync("./src/assets/slides/slides.json", JSON.stringify(data));

////////////////////////////////////////////////////////////////////////////////
// compile list of legal documents
////////////////////////////////////////////////////////////////////////////////

dirPath = path.join(__dirname, "./src/assets/legal");
files = fs.readdirSync(dirPath);

data = files
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const content = fs.readFileSync(path.join(dirPath, file), "utf-8");
    const { data } = matter(content);
    return {
      ...data,
      filename: path.parse(file).name,
    };
  });
data = data.sort((a, b) => new Date(a.priority) - new Date(b.priority));
fs.writeFileSync(
  "./src/assets/legal/legal-documents.json",
  JSON.stringify(data),
);

////////////////////////////////////////////////////////////////////////////////
// generate sitemap
////////////////////////////////////////////////////////////////////////////////

const sitemapStream = new SitemapStream({
  hostname: "https://sparecores.com/",
});

const links = [
  { url: "", changefreq: "monthly", priority: 1.0 },
  { url: "about/spare-cores", changefreq: "monthly", priority: 1.0 },
  { url: "about/products", changefreq: "monthly", priority: 1.0 },
  { url: "servers", changefreq: "hourly", priority: 0.75 },
  { url: "servers/views", changefreq: "monthly", priority: 0.6 },
  { url: "databases", changefreq: "hourly", priority: 0.75 },
  { url: "vendors", changefreq: "monthly", priority: 0.5 },
  { url: "regions", changefreq: "weekly", priority: 0.5 },
  { url: "legal", changefreq: "monthly", priority: 0.1 },
  { url: "legal/privacy-policy", changefreq: "monthly", priority: 0.1 },
  { url: "legal/terms-of-service", changefreq: "monthly", priority: 0.1 },
  { url: "articles", changefreq: "weekly", priority: 0.75 },
  { url: "talks", changefreq: "monthly", priority: 0.75 },
  { url: "servers/compare", changefreq: "weekly", priority: 0.75 },
  { url: "databases/compare", changefreq: "weekly", priority: 0.75 },
];

allArticles.forEach((article) => {
  links.push({
    url: `article/${article.filename}`,
    changefreq: "yearly",
    priority: 0.6,
  });
});

if (serverCompares?.length) {
  serverCompares.forEach((serverCompare) => {
    links.push({
      url: `servers/compare/${serverCompare.id}`,
      changefreq: "daily",
      priority: 0.9,
    });
  });
}

if (databaseCompares?.length) {
  databaseCompares.forEach((databaseCompare) => {
    if (databaseCompare.type === "card") {
      links.push({
        url: `databases/compare/${databaseCompare.id}`,
        changefreq: "daily",
        priority: 0.9,
      });
    }
  });
}

if (specialServerLists?.length) {
  specialServerLists.forEach((specialList) => {
    links.push({
      url: `servers/${specialList.id}`,
      changefreq: "hourly",
      priority: 0.75,
    });
  });
}

////////////////////////////////////////////////////////////////////////////////
// get server, database and vendor tables from the Keeper API
////////////////////////////////////////////////////////////////////////////////

const https = require("https");

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          if (res.statusCode < 200 || res.statusCode > 299) {
            reject(new Error(`HTTP ${res.statusCode} for ${url}`));
            return;
          }
          try {
            resolve(JSON.parse(data));
          } catch (err) {
            reject(err);
          }
        });
      })
      .on("error", reject);
  });
}

const heroFactsFallback = [
  "64 GB of memory is available from $0.18 an hour.",
  "The cheapest GPU server costs $0.39 an hour.",
  "The largest server has 48 TB of memory.",
  "We track 255 regions in 38 countries.",
  "We record about 10,000 price updates every hour.",
];

const toHeroFactItems = (data) => {
  if (Array.isArray(data?.items) && data.items.length) {
    return data.items;
  }
  const facts =
    Array.isArray(data?.facts) && data.facts.length
      ? data.facts
      : heroFactsFallback;
  return facts.map((text) => ({ text }));
};

fetchJson("https://docs.sparecores.com/hero-facts.json")
  .then(toHeroFactItems)
  .catch((err) => {
    console.log("Error: " + err.message);
    return toHeroFactItems(null);
  })
  .then((items) => {
    fs.writeFileSync("./src/assets/hero-facts.json", JSON.stringify({ items }));
  });

function writeSitemap() {
  streamToPromise(Readable.from(links).pipe(sitemapStream))
    .then((data) => {
      data.toString();
      const xmlFormatter = require("xml-formatter");
      fs.writeFileSync(
        "./src/sitemap.xml",
        xmlFormatter(data.toString(), {
          indentation: "  ",
          collapseContent: true,
        }),
      );
    })
    .catch((err) => console.error(err));
}

Promise.allSettled([
  fetchJson("https://keeper.sparecores.net/table/server"),
  fetchJson("https://keeper.sparecores.net/table/database"),
  fetchJson("https://keeper.sparecores.net/table/vendor"),
]).then(([serversResult, databasesResult, vendorsResult]) => {
  if (serversResult.status === "fulfilled" && serversResult.value?.length) {
    serversResult.value.forEach((server) => {
      links.push({
        url: `server/${server.vendor_id}/${server.api_reference}`,
        changefreq: "daily",
        priority: 0.9,
      });
    });
  } else if (serversResult.status === "rejected") {
    console.log("Error: " + serversResult.reason?.message);
  }

  if (databasesResult.status === "fulfilled" && databasesResult.value?.length) {
    databasesResult.value.forEach((database) => {
      links.push({
        url: `database/${database.vendor_id}/${database.api_reference}`,
        changefreq: "daily",
        priority: 0.9,
      });
    });
  } else if (databasesResult.status === "rejected") {
    console.log("Error: " + databasesResult.reason?.message);
  }

  if (vendorsResult.status === "fulfilled" && vendorsResult.value?.length) {
    vendorsResult.value.forEach((vendor) => {
      links.push({
        url: `vendor/${vendor.vendor_id}`,
        changefreq: "daily",
        priority: 0.75,
      });
    });
  } else if (vendorsResult.status === "rejected") {
    console.log("Error: " + vendorsResult.reason?.message);
  }

  writeSitemap();
});
