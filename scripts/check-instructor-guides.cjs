// Read-only regression check against an already running build.
const fs = require("node:fs");
const { parse } = require("next/dist/compiled/node-html-parser");
const { CITIES, getCityShortName } = require("./operations-loader.cjs").load("src/data/cities.ts");
const stories = require("../src/data/instructor-cities.json");
const notes = require("../src/data/instructor-notes.json");
const notePaths = notes.map(n => "/instructor/notes/" + n.slug);
function readingLinks(root) {
  const rows = root.querySelectorAll("#reading details");
  return rows.length === notes.length && rows.every((row, i) =>
    text(row.querySelector("summary")).includes(notes[i].title) &&
    text(row.querySelector("p")) === notes[i].teaser && hrefs(row)[0] === notePaths[i]);
}
const site = "https://www.yidaolife.com";
const base = process.argv[2];
if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(base || "") && base !== site) {
  throw Error("Supply http://127.0.0.1:PORT or the production origin as the first argument");
}

const report = { base, checkedAt: new Date().toISOString(), checks: 0, issues: [], results: [] };
function check(label, ok) {
  report.checks++;
  if (!ok) report.issues.push(label);
}
const read = async url => {
  const res = await fetch(base + url, { redirect: "manual", signal: AbortSignal.timeout(20000) });
  check(url + " HTTP 200", res.status === 200);
  check(url + " header", !/noindex/i.test(res.headers.get("x-robots-tag") || ""));
  return res.text();
};
const hrefs = root => root.querySelectorAll("a[href]").map(a => a.getAttribute("href"));
const text = el => el?.text.replace(/\s+/g," ").trim() || "";
const titles = new Set(), descriptions = new Set(), links = new Set();

const preparationTitle = "课前需要做什么准备？";
const hasPreparation = value => value.includes("报名后可领取《导师手册》等课程材料") &&
  value.includes("建议提前一个月开始预习");
const onlineCourse = /线上学习|在线学习|在线上完成|同时在线|上网不太方便|网络好的地方|线上课程|网课/;

async function main() {
  const sitemap = await read("/sitemap.xml");
  check("robots", /Allow:\s*\/\s/.test(await read("/robots.txt")));
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  check("All instructor stories have current city slugs", Object.keys(stories).length === CITIES.length);
  check("Unique city questions", new Set(Object.values(stories).map(s => s.title)).size === CITIES.length);
  check("Unique introductions", new Set(Object.values(stories).map(s => s.intro)).size === CITIES.length);
  check("Distinct sample questions", new Set(Object.values(stories).map(s => s.example)).size === CITIES.length);
  const instructorUrls = listed.filter(l => l.startsWith(site + "/instructor/"));
  check("Exact instructor sitemap count", instructorUrls.length === CITIES.length + notes.length);
  check("Three distinct notes", notes.length === 3 && new Set(notePaths).size === 3);
  const hub = parse(await read("/instructor"));
  check("Directory canonical", hub.querySelector("link[rel=canonical]")?.getAttribute("href") === site + "/instructor");
  check("Directory legacy application", hub.querySelector("#apply") && hrefs(hub).includes("/contact#contact-main"));
  const entries = hrefs(hub.querySelector("#entry")).filter(a => a.startsWith("/instructor/"));
  check("Initial HTML directory links", entries.length === CITIES.length);
  const graph = JSON.parse(hub.querySelector('main script[type="application/ld+json"]').text)["@graph"];
  const index = graph.find(item => item["@type"] === "CollectionPage").mainEntity;
  const preparation = graph.find(item => item["@type"] === "FAQPage").mainEntity
    .find(item => item.name === preparationTitle)?.acceptedAnswer.text || "";
  check("Directory preparation FAQ", hasPreparation(preparation));
  check("Directory retired course instructions", !onlineCourse.test(hub.text));
  hub.querySelectorAll("script").forEach(el => el.remove());
  check("Directory visible preparation matches schema", text(hub.querySelector("main")).includes(preparation));
  check("Directory list schema", index.itemListElement.length === CITIES.length);
  check("Directory reading links", readingLinks(hub));
  for (const [i, note] of notes.entries()) {
    const path = notePaths[i], url = site + path, dom = parse(await read(path));
    check(path + " sitemap", listed.filter(l => l === url).length === 1);
    check(path + " canonical", dom.querySelector("link[rel=canonical]")?.getAttribute("href") === url);
    check(path + " title", text(dom.querySelector("title")).includes(note.title));
    check(path + " description", dom.querySelector("meta[name=description]")?.getAttribute("content") === note.description);
    check(path + " robots", !/noindex|nofollow/i.test(dom.querySelector("meta[name=robots]")?.getAttribute("content") || ""));
    check(path + " share", dom.querySelector('meta[property="og:url"]')?.getAttribute("content") === url);
    const schema = JSON.parse(dom.querySelector('main script[type="application/ld+json"]').text)["@graph"];
    const article = schema.find(item => item["@type"] === "Article");
    check(path + " schema", article?.author.name === "黄老师" && article?.headline === note.title &&
      article?.url === url && schema.some(item => item["@type"] === "BreadcrumbList"));
    dom.querySelectorAll("script").forEach(el => el.remove());
    const main = dom.querySelector("main"), body = text(main.querySelector("article"));
    check(path + " SSR", text(main.querySelector("h1")) === note.title && body.includes(note.lead) &&
      body.includes(note.closing) && !onlineCourse.test(body) &&
      note.sections.every(s => [s.heading,...s.paragraphs,...(s.after || [])].every(p => body.includes(p))));
    const targets = hrefs(main);
    check(path + " other notes", notePaths.every(p => path === p || targets.includes(p)));
    check(path + " guide section", targets.includes("/instructor#reading") &&
      targets.includes("/instructor#" + (note.slug === "instructor-training-cases" ? "entry" : "requirements")) &&
      targets.filter(t => t.startsWith("/instructor#")).every(t => hub.querySelector("#" + t.split("#")[1])));
    targets.filter(t => t.startsWith("/blog/")).forEach(t => links.add(t));
  }
  const queue = CITIES.slice();
  async function worker() {
    while (queue.length) {
      const city = queue.shift();
      const {slug} = city, short = getCityShortName(city), route = "/instructor/" + slug;
      const story = stories[slug];
      const issues = [], verify = (label, ok) => { if (!ok) issues.push(label); check(route + " " + label, ok); };
      try {
        const root = parse(await read(route));
        const title = text(root.querySelector("title"));
        const desc = root.querySelector("meta[name=description]")?.getAttribute("content");
        verify("title", title.includes(short) && title.includes("Heartsaver") && !titles.has(title));
        verify("description", desc?.includes(story.title) && !descriptions.has(desc));
        titles.add(title); descriptions.add(desc);
        verify("h1", root.querySelectorAll("h1").length === 1 && text(root.querySelector("h1")) === short + " AHA 导师认证培训");
        verify("canonical", root.querySelector("link[rel=canonical]")?.getAttribute("href") === site + route);
        verify("robots", !/noindex|nofollow/i.test(root.querySelector("meta[name=robots]")?.getAttribute("content") || ""));
        verify("share", root.querySelector('meta[property="og:url"]')?.getAttribute("content") === site + route);
        verify("sitemap", listed.filter(l => l === site + route).length === 1);
        verify("directory", entries.includes(route) && index.itemListElement.some(l => l.url === site + route));
        const schemas = root.querySelectorAll('script[type="application/ld+json"]').flatMap(el => {
          const obj = JSON.parse(el.text); return obj["@graph"] || [obj];
        });
        const node = type => schemas.find(obj => obj["@type"] === type);
        verify("schema", ["Organization", "Article", "Course", "FAQPage", "BreadcrumbList"].every(node));
        verify("no student class", !/CourseInstance|startDate|LocalBusiness|streetAddress/.test(JSON.stringify(schemas)));
        verify("course", node("Course").offers.price === 4000 && node("Course").offers.priceCurrency === "CNY" && node("Course").offers.areaServed.name === short);
        verify("author", node("Article").author.name === "黄老师");
        verify("no retired instructions in markup or text", !onlineCourse.test(root.text));
        root.querySelectorAll("script").forEach(el => el.remove());
        const article = root.querySelector("article");
        const body = text(article);
        verify("visible preparation matches directory", body.includes(preparationTitle) && body.includes(preparation));
        verify("local note", text(article.querySelector("#local")).includes(story.intro) && body.includes(story.title));
        verify("FAQ match", node("FAQPage").mainEntity.every(q => body.includes(q.name) && body.includes(q.acceptedAnswer.text)));
        verify("native FAQs", article.querySelectorAll("section[aria-labelledby=faq-heading] details > summary").length === 6);
        verify("reading links", readingLinks(article));
        verify("local example", !!story.example && text(article.querySelector("section[aria-labelledby=faq-heading] details")).includes(story.example));
        verify("visible rules", ["满 3 人可开课","具体培训地点待定","导师面授","18 周岁","AHA 报名要求","剩余有效期须超过 6 个月","6 个月内正式授课","2 年内至少授满 4 次课","1,000 元","4,000 元","含首次督导","主任导师的差旅和住宿","天津一道技术急救培训中心","不代表AHA的收入"].every(f => body.includes(f)));
        verify("phone", hrefs(article).includes("tel:13512456138"));
        verify("course links", hrefs(article).includes("/city/"+slug) && hrefs(article).includes("/blog/"+story.reading));
        verify("anchors", hrefs(article).filter(h => h.startsWith("#")).every(h => article.querySelector(h)));
        hrefs(article).filter(h => /^\/(blog\/|enterprise|contact)/.test(h)).forEach(h => links.add(h));
        const student = parse(await read("/city/" + slug));
        verify("reciprocal student link", hrefs(student.querySelector("main")).includes(route));
        verify("student canonical", student.querySelector("link[rel=canonical]")?.getAttribute("href") === site + "/city/" + slug);
      } catch (err) { verify(err.message, false); }
      report.results.push({ slug, city: short, issues });
    }
  }
  await Promise.all(Array.from({ length: 5 }, () => worker()));
  for (const link of links) {
    const [path, fragment] = link.split("#");
    const dom = parse(await read(path));
    check("related " + link, dom.querySelector("h1") && (!fragment || dom.querySelector("#" + fragment)));
  }
  const missing = await fetch(base + "/instructor/not-a-real-city", { redirect:"manual" });
  check("undefined route is a 404", missing.status === 404);
  await missing.body?.cancel();
  report.cities = report.results.length;
  report.passed = report.issues.length === 0;
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(report, null, 2) + "\n");
  console.log({ passed: report.passed, checks: report.checks, cities: report.cities, issues: report.issues.slice(0,12) });
  if (!report.passed) process.exitCode = 1;
}
main().catch(error => {console.error(error); process.exitCode = 1;});
