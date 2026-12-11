const fs = require("node:fs");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { transformFileSync } = require("@babel/core");
const posts = require("./posts.cjs");

const root = path.resolve(__dirname, "..");
const development = process.argv.includes("--development");
const output = development ? path.join(root, "node_modules/.cache/suha-blog") : path.join(root, "build");
const imageRoot = development ? path.join(root, "public") : output;
const origin = "https://www.suhadigitech.com";
const organization = { "@id": origin + "/#organization" };
const listUrl = origin + "/blog";
const listTitle = "Blog – IT Courses, Digital Skills & Career Guidance | Suha Digitech";
const listDescription = "Explore Suha Digitech's latest blogs on digital marketing, graphic design, IT courses, artificial intelligence, career guidance and practical digital skills.";
const subtitle = "Explore the latest insights, career guidance, industry trends and learning opportunities in IT, digital marketing, graphic design and emerging technologies.";
const courses = [
  ["digital-marketing", "Digital Marketing with Graphic Design"],
  ["python-full-stack", "Python Full Stack with React"],
  ["data-science", "Data Science with Analytics"],
  ["artificial-intelligence", "Artificial Intelligence"],
];
const escape = value => value.replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

const chromeCode = transformFileSync(path.join(root, "src/SiteChrome.js"), {
  babelrc: false,
  configFile: false,
  plugins: ["@babel/plugin-transform-react-jsx", "@babel/plugin-transform-modules-commonjs"],
}).code;
const chrome = {};
new Function("require", "exports", chromeCode)(require, chrome);
const header = renderToStaticMarkup(React.createElement(chrome.SiteHeader, { homePrefix: "/", blogActive: true }));
const footer = renderToStaticMarkup(React.createElement(chrome.SiteFooter));

function formatDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error("Expected an ISO calendar date: " + value);
  const date = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) throw new Error("Invalid calendar date: " + value);
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(date);
}

function parseArticle(source) {
  return source.trim().split(/\r?\n(?:[ \t]*\r?\n)+/).map(block => {
    const heading = block.match(/^(#{2,3}) (.+)$/);
    if (heading) {
      const [, hashes, text] = heading;
      return {
        type: "heading",
        level: hashes.length,
        text,
        id: text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      };
    }
    if (block.startsWith("- ")) {
      const lines = block.split(/\r?\n/);
      if (lines.some(line => !line.startsWith("- "))) throw new Error("Expected a simple unordered list");
      return { type: "list", items: lines.map(line => line.slice(2)) };
    }
    const link = block.match(/^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/);
    if (link) return { type: "link", text: link[1], href: link[2].startsWith(origin + "/") ? link[2].slice(origin.length) : link[2] };
    return { type: "paragraph", text: block.replace(/\r?\n/g, " ") };
  });
}

function renderBlock(block) {
  switch (block.type) {
    case "heading": return `<h${block.level} id="${block.id}">${escape(block.text)}</h${block.level}>`;
    case "list": return "<ul>" + block.items.map(item => "<li>" + escape(item) + "</li>").join("") + "</ul>";
    case "link": return `<p><a href="${escape(block.href)}">${escape(block.text)}</a></p>`;
    default: return "<p>" + escape(block.text) + "</p>";
  }
}

function preparePost(post) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) throw new Error("Invalid post slug: " + post.slug);
  const text = fs.readFileSync(path.join(__dirname, post.contentFile), "utf8");
  const blocks = parseArticle(text);
  const headings = blocks.filter(block => block.type === "heading");
  if (new Set(headings.map(block => block.id)).size !== headings.length) throw new Error("Duplicate article heading IDs: " + post.slug);
  const words = [post.title, ...blocks.flatMap(block => block.items || block.text)]
    .join(" ").match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu).length;
  const dateLabel = post.publishedDate && formatDate(post.publishedDate);
  if (post.modifiedDate) {
    formatDate(post.modifiedDate);
    if (!post.publishedDate || post.modifiedDate < post.publishedDate) throw new Error("Invalid modification date: " + post.slug);
  }
  const image = post.featuredImage;
  if (image && (!/^\/images\/[a-z0-9.-]+$/i.test(image.src) || !Number.isInteger(image.width) || image.width < 1 ||
    !Number.isInteger(image.height) || image.height < 1 || !fs.existsSync(path.join(imageRoot, image.src.slice(1))))) {
    throw new Error("Invalid or missing featured image: " + post.slug);
  }
  return {
    ...post, blocks, dateLabel, readingTime: Math.ceil(words / 200),
    url: listUrl + "/" + post.slug, ready: Boolean(dateLabel && image),
  };
}

function metaTag(attribute, name, content) {
  return `<meta ${attribute}="${name}" content="${escape(content)}">`;
}

function page({ title, description, url, image, imageAlt, type = "website", indexable, schema, listing = false }, content) {
  const robots = indexable ? "" : '<meta name="robots" content="noindex">';
  const social = { title, description, url, type, site_name: "Suha Digitech", ...(image && { image, "image:alt": imageAlt }) };
  const twitter = { card: image ? "summary_large_image" : "summary", title, description, ...(image && { image, "image:alt": imageAlt }) };
  const metadata = [
    ...Object.entries(social).map(([name, value]) => metaTag("property", "og:" + name, value)),
    ...Object.entries(twitter).map(([name, value]) => metaTag("name", "twitter:" + name, value)),
  ].join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
${metaTag("name", "description", description)}
<link rel="canonical" href="${escape(url)}">
${robots}
${metadata}
<link rel="icon" href="/images/logoicon.png">
<link rel="stylesheet" href="/blog-assets/site.css">
<link rel="stylesheet" href="/blog-assets/blog.css">
${schema ? '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, "\\u003c") + "</script>" : ""}
<script defer src="/blog-assets/navigation.js"></script>
${listing ? '<script defer src="/blog-assets/filter.js"></script>\n' : ""}</head>
<body>
${header}
<main class="blog-page">${content}</main>
${footer}
</body>
</html>
`;
}

function displayMeta(post, showAuthor = false) {
  const date = post.dateLabel ? `<time datetime="${post.publishedDate}">${escape(post.dateLabel)}</time>` : "Draft";
  return `<p class="blog-meta">${showAuthor ? escape(post.author) + " · " : ""}${date} · ${post.readingTime} min read</p>`;
}

function cover(post, eager = false, detail = false) {
  if (!post.featuredImage) return "";
  const { src, width, height } = post.featuredImage;
  const loading = detail ? 'fetchpriority="high"' : eager ? "" : 'loading="lazy" decoding="async"';
  return `<img class="blog-cover${detail ? " blog-post-cover" : ""}" src="${escape(src)}" alt="${escape(post.imageAlt)}" width="${width}" height="${height}" ${loading}>`;
}

function renderIndex(postsToShow) {
  const filters = [["all", "All Blogs"], ...courses].map(([key, label]) =>
    `<button type="button" data-blog-filter="${key}" aria-pressed="${key === "all"}">${escape(label)}</button>`).join("\n");
  const courseLabels = new Map(courses);
  const cards = postsToShow.map((post, index) => `<article class="blog-card" data-blog-course="${escape(post.courseCategory || "")}">
${cover(post, index < 3)}
<div class="blog-card-body">
  <p class="blog-category">${escape(courseLabels.get(post.courseCategory) || post.category)}</p>
  <h2><a href="/blog/${post.slug}">${escape(post.title)}</a></h2>
  <p>${escape(post.excerpt)}</p>
  ${displayMeta(post)}
  <a class="blog-button" href="/blog/${post.slug}" aria-label="Read more: ${escape(post.title)}">Read More</a>
</div>
</article>`).join("\n");
  return `<section class="blog-intro blog-list-intro"><div class="blog-wrap blog-section"><h1>Our Blog</h1><p>${escape(subtitle)}</p></div></section>
<div class="blog-wrap blog-list">
  <div class="blog-filters" role="group" aria-label="Filter blogs by course" hidden>${filters}</div>
  <div class="blog-grid">${cards}</div>
  <p class="blog-empty" role="status" ${cards ? "hidden" : ""}>No blogs published yet</p>
</div>`;
}

function renderPost(post) {
  const toc = post.blocks.filter(block => block.type === "heading" && block.level === 2)
    .map(block => `<li><a href="#${block.id}">${escape(block.text)}</a></li>`).join("");
  const cta = post.callToAction;
  const campus = fs.readFileSync(path.join(root, "public/locations", cta.campus, "index.html"), "utf8");
  const enquiry = campus.match(/<a class="cta" href="(https:\/\/wa\.me\/[^"]+)">WhatsApp [^<]+<\/a>/);
  if (!enquiry) throw new Error("The existing campus enquiry link could not be found: " + cta.campus);
  return `<article>
<div class="blog-intro"><div class="blog-wrap blog-reading blog-section">
  <nav class="blog-breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/blog">Blog</a></li><li aria-current="page">${escape(post.breadcrumbTitle)}</li></ol></nav>
  <p class="blog-category">${escape(post.category)}</p>
  <h1>${escape(post.title)}</h1>
  ${displayMeta(post, true)}
  ${cover(post, true, true)}
</div></div>
<div class="blog-wrap blog-reading blog-section">
  <nav class="blog-toc" aria-labelledby="blog-toc-heading"><h2 id="blog-toc-heading">Table of Contents</h2><ol>${toc}</ol></nav>
  ${post.blocks.map(renderBlock).join("\n  ")}
  <section class="blog-cta">
    <h2>${escape(cta.heading)}</h2>
    <p>${escape(cta.description)}</p>
    <div class="blog-actions">
      <a class="blog-button" href="${escape(cta.coursePath)}">Explore Course</a>
      <a class="blog-button blog-button-secondary" href="${escape(enquiry[1])}">Enquire Now</a>
    </div>
  </section>
  <a class="blog-button" href="/blog">Back to Blog</a>
</div>
</article>`;
}

function postSchema(post, image) {
  const trail = ["Home", "Blog", post.breadcrumbTitle].map((name, index) => ({
    "@type": "ListItem", position: index + 1, name, item: [origin + "/", listUrl, post.url][index],
  }));
  const graph = [{ "@type": "BreadcrumbList", itemListElement: trail }];
  if (post.ready) graph.unshift({
    "@type": "BlogPosting", "@id": post.url + "#article",
    headline: post.title, description: post.description, image: [image],
    author: { ...organization, "@type": "EducationalOrganization", name: "SUHA DIGITECH LLP" },
    publisher: organization,
    datePublished: post.publishedDate, dateModified: post.modifiedDate || post.publishedDate,
    mainEntityOfPage: { "@type": "WebPage", "@id": post.url },
    articleSection: post.category, inLanguage: "en",
  });
  return { "@context": "https://schema.org", "@graph": graph };
}

const prepared = posts.map(preparePost);
if (new Set(prepared.map(post => post.slug)).size !== prepared.length ||
    new Set(prepared.map(post => post.id)).size !== prepared.length) throw new Error("Blog IDs and slugs must be unique");
const published = prepared.filter(post => post.ready).sort((first, second) => second.publishedDate.localeCompare(first.publishedDate));
const assets = path.join(output, "blog-assets");
fs.mkdirSync(assets, { recursive: true });
const sharedStyles = ["src/index.css", "src/css/navbar.css", "src/css/footer.css"];
fs.writeFileSync(path.join(assets, "site.css"), sharedStyles.map(file => fs.readFileSync(path.join(root, file), "utf8")).join("\n"));
for (const file of ["blog.css", "navigation.js", "filter.js"]) fs.copyFileSync(path.join(__dirname, file), path.join(assets, file));

const listCover = published[0];
fs.mkdirSync(path.join(output, "blog"), { recursive: true });
fs.writeFileSync(path.join(output, "blog/index.html"), page({
  title: listTitle, description: listDescription, url: listUrl, indexable: Boolean(published.length), listing: true,
  image: listCover && origin + listCover.featuredImage.src, imageAlt: listCover?.imageAlt,
}, renderIndex(published.length ? published : prepared)));

for (const post of prepared) {
  const image = post.featuredImage && origin + post.featuredImage.src;
  const folder = path.join(output, "blog", post.slug);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, "index.html"), page({
    title: post.seoTitle, description: post.description, url: post.url, type: "article",
    indexable: post.ready, image, imageAlt: post.imageAlt, schema: postSchema(post, image),
  }, renderPost(post)));
}

if (published.length && !development) {
  const file = path.join(output, "sitemap.xml");
  const xml = fs.readFileSync(file, "utf8");
  const entries = [`  <url><loc>${listUrl}</loc></url>`, ...published.map(post =>
    `  <url><loc>${post.url}</loc><lastmod>${post.modifiedDate || post.publishedDate}</lastmod></url>`)];
  fs.writeFileSync(file, xml.replace("</urlset>", entries.join("\n") + "\n</urlset>"));
}
console.log(`Built blog listing and ${prepared.length} article(s) · ${published.length} ready for indexing.`);
