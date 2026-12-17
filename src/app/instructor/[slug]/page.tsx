import Link from "next/link";
import { notFound } from "next/navigation";
import { cityGraph, guides, headline, pageMetadata } from "@/lib/instructors";
import { CommonQuestions, Conditions, Declaration, Hero, InstructorReading, StructuredData } from "../GuideSections";
import s from "../instructor.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function getGuide(params: Props["params"]) {
  const { slug } = await params;
  return guides.find(g => g.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  return pageMetadata(await getGuide(params));
}

export default async function InstructorGuide({ params }: Props) {
  const guide = await getGuide(params);
  const { city, slug, intro, title, reading } = guide;
  return (
    <article className={s.page}>
      <StructuredData graph={cityGraph(guide)} />
      <Hero title={headline(guide)} city={city} />
      <div className="site-container">
        <section className={s.local} id="local">
          <div><p className={s.label}>{city} · 预约建议</p><h2>{title}</h2></div>
          <div><p>{intro}</p>
            <Link href={`/blog/${reading}`}>{readingTitles[reading]} →</Link>
          </div>
        </section>
        <Conditions />
        <CommonQuestions city={city} example={guide.example} />
        <InstructorReading />
        <nav aria-label="其他培训选择" className={s.links}>
          <Link href={`/city/${slug}`}>查看{city}学员课排期 →</Link>
          <Link href="/instructor#entry">选择其他导师培训城市 →</Link>
          <Link href="/enterprise-training">企业团体培训 →</Link>
        </nav>
        <Declaration />
      </div>
    </article>
  );
}

const readingTitles: Record<string, string> = {
  "school-first-aid-training-staff-students-drills": "学校怎样安排分层培训与演练",
  "experienced-aha-instructor-teaching-quality": "黄老师谈导师如何把课教好",
  "outdoor-first-aid-preparation-before-hiking": "户外团队的急救准备",
  "fenyang-hospital-first-aid-training-base": "汾阳医院的导师培养经历",
  "community-aed-needs-cpr-hands-on-training": "社区如何组织实操练习",
  "why-first-aid-hands-on-practice-matters": "为什么要留足实操时间",
  "why-companies-need-first-aid-training": "企业培训如何结合岗位需求",
  "first-aid-training-for-new-employment-groups": "外卖员和网约车司机的培训需求",
};
