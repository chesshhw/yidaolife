import type { Metadata } from "next";
import { CITIES, getCityShortName } from "@/data/cities";
import stories from "@/data/instructor-cities.json";

export const base = "https://www.yidaolife.com";
export const photo = "/images/g6.jpg";
export const center = "天津一道技术急救培训中心";
export const phone = "13512456138";
export const name = "黄老师";
export const providerFee = 1000;
export const instructorFee = 4000;
export const groupSize = 3;
export const disclaimer = "美国心脏协会在所有AHA课程中大力推广知识和技能，并为此开发了教学材料。在教学过程中使用这些材料并不代表受到AHA的课程赞助。除了AHA课程材料所需的部分费用外，此类课程所收取的任何费用均不代表AHA的收入。";
export const official = {
  application: "https://cpr.heart.org/en/resources/aha-instructors/become-an-instructor",
  manual: "https://www.heart.org/-/media/04191BA05B574F49941485ADAF2AF631.pdf#page=40",
};

export const money = (amount: number) => amount.toLocaleString("zh-CN") + " 元";
export type Question = { question: string; answer: string };
export const requirements: Question[] = [
  {
    question: "报名需要什么条件？",
    answer: "年满 18 周岁，熟练掌握相应急救技能。按培训中心提供的 AHA 报名要求，Heartsaver 学员证剩余有效期须超过 6 个月。还没有学员证，可以一起预约，先完成学员认证。",
  },
  {
    question: "课前需要做什么准备？",
    answer: "报名后可领取《导师手册》等课程材料。建议提前一个月开始预习。读教案时，可以选一项熟悉的技能，想一想怎样判断学员是否真的学会了。",
  },
  {
    question: "怎样完成导师认证？",
    answer: "导师面授 1 天。通过导师课后，须在 6 个月内正式授课并通过主任导师的督导评估，再由培训中心审核确认。",
  },
  {
    question: "导师如何续期？",
    answer: "2 年内至少授满 4 次课，才可预约续期督导。请保留每次授课记录，提前与培训中心核对。续期还须通过相应审核。",
  },
];

export function questions(city?: string): Question[] {
  return [
    {
      question: city ? `${city}哪里可以参加 AHA 导师认证培训？` : "如何预约本地导师培训？",
      answer: `${city || "各地"}导师培训满 ${groupSize} 人可开课，可安排上门培训。日期可预约，具体培训地点待定。请把意向区域、人数和方便的日期告诉黄老师。学员班的时间和地址另行安排。`,
    },
    {
      question: "没有医学背景可以成为 AHA 导师吗？",
      answer: "可以申请 Heartsaver 导师培训。申请人仍须满足年龄、学员证和技能要求，并通过导师课程及授课督导。其他学科的申请条件可能不同。",
    },
    {
      question: "AHA 学员证和导师证有什么区别？",
      answer: "学员证说明你完成了相应的急救课程并通过考核。导师证表明你取得了相应学科的教学资格，须按培训中心的流程开展教学。",
    },
    {
      question: "取得导师资格后可以独立发证吗？",
      answer: "导师资格本身不授予独立发证权。课程完成卡由负责该课程的培训中心管理，授课前请确认课程登记和发卡流程。",
    },
    {
      question: "企业、学校如何培养自己的急救导师？",
      answer: "先确定需要长期授课的人员，逐一核对学员证和可参与的日期。再与培训中心商量面授和后续授课督导，给每位候选人留出独立带课的机会。",
    },
    {
      question: "AHA 导师证书有效期是多久？",
      answer: "Heartsaver 导师证书有效期为 2 年。请查看证书上的到期时间，提前安排续期督导和审核。",
    },
  ];
}

// The editorial list is explicit. A new student city never creates an empty instructor article.
type Story = { title: string; intro: string; province: string; region: string; reading: string; example: string };
const editorial: Record<string, Story> = stories;
const cities = new Map(CITIES.map(city => [city.slug, city]));
export const guides = Object.entries(editorial).flatMap(([slug, story]) => {
  const city = cities.get(slug);
  return city ? [{
    slug: city.slug, city: getCityShortName(city), alias: city.name, ...story,
  }] : [];
});
export type Guide = (typeof guides)[number];
export const route = (slug: string) => "/instructor/" + slug;
export const overviewTitle = "全国 AHA 导师认证培训";
export const overviewDescription = `在 ${guides.length} 个城市和地区查找 AHA Heartsaver 导师认证培训，了解报名条件、费用、面授和授课督导。满 ${groupSize} 人可开课，可预约上门培训，具体地点待定。`;
export const headline = (guide: Guide) => guide.city + " AHA 导师认证培训";
export const description = (guide: Guide) =>
  `${headline(guide)}（Heartsaver）｜${guide.title}满 ${groupSize} 人可开课，可预约上门培训，具体地点待定。导师面授 1 天，每人 ${money(instructorFee)}，含首次督导。`;

export function pageMetadata(guide?: Guide): Metadata {
  const title = guide ? headline(guide) + "｜Heartsaver 报名条件、费用与督导" : overviewTitle + "｜Heartsaver 报名条件与城市查询";
  const summary = guide ? description(guide) : overviewDescription;
  const url = base + (guide ? route(guide.slug) : "/instructor");
  return {
    title, description: summary, alternates: { canonical: url },
    openGraph: {
      title, description: summary, url, type: guide ? "article" : "website",
      locale: "zh_CN", siteName: "都会急救",
      images: [{ url: base + photo, alt: "都会急救课堂实拍" }],
    },
    twitter: { card: "summary_large_image", title, description: summary, images: [base + photo] },
  };
}

function faqSchema(items: Question[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question", name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

const hub = base + "/instructor";
const publisher = { "@id": base + "/#organization" };
export function overviewGraph() {
  return [
    {
      "@type": "CollectionPage", "@id": hub, name: overviewTitle, url: hub, inLanguage: "zh-CN",
      description: overviewDescription, publisher,
      mainEntity: {
        "@type": "ItemList", numberOfItems: guides.length, itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: guides.map((g, i) => ({
          "@type": "ListItem", position: i + 1, name: headline(g), url: base + route(g.slug),
        })),
      },
    },
    faqSchema([...requirements, ...questions()]),
  ];
}

export function cityGraph(guide: Guide) {
  const url = base + route(guide.slug);
  const title = headline(guide);
  const summary = description(guide);
  const subject = { "@id": url + "#course" };
  return [
    {
      "@type": "Article", "@id": url + "#article", mainEntityOfPage: url, url,
      headline: title, description: summary, image: base + photo, inLanguage: "zh-CN",
      author: { "@type": "Person", name, jobTitle: "主任导师" }, publisher, about: subject,
      isPartOf: { "@id": hub }, spatialCoverage: { "@type": "Place", name: guide.city },
    },
    {
      "@type": "Course", ...subject, name: guide.city + " AHA Heartsaver 导师认证培训",
      url, description: summary, coursePrerequisites: requirements[0].answer,
      provider: { "@type": "Organization", name: center, telephone: phone, url: hub },
      offers: {
        "@type": "Offer", name: "导师认证费（每人，含首次督导）", price: instructorFee,
        priceCurrency: "CNY", areaServed: { "@type": "Place", name: guide.city }, url: url + "#fees",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [[base + "/", "首页"], [hub, "导师培训"], [url, guide.city]].map(([item, label], i) => ({
        "@type": "ListItem", position: i + 1, item, name: label,
      })),
    },
    // Shared answers are marked up once on the directory. Only local answers belong here.
    faqSchema([{ question: guide.title, answer: guide.intro }, questions(guide.city)[0]]),
  ];
}
