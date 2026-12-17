import Link from "next/link";
import { guides, overviewGraph, overviewTitle, pageMetadata } from "@/lib/instructors";
import Directory from "./Directory";
import { CommonQuestions, Conditions, Declaration, Hero, InstructorReading, StructuredData } from "./GuideSections";
import s from "./instructor.module.css";

export const metadata = pageMetadata();

export default function InstructorPage() {
  const rows = guides.map(({ slug, city, alias, province, region, title }) => ({
    slug, city, alias, province, region, title,
  }));
  return (
    <div className={s.page}>
      <StructuredData graph={overviewGraph()} />
      <Hero title={overviewTitle} />
      <div className="site-container">
        <InstructorReading />
        <Directory rows={rows} />
        <Conditions directory />
        <CommonQuestions />
        <nav aria-label="其他培训选择" className={s.links}>
          <Link href="/cities">查找学员课排期 →</Link>
          <Link href="/enterprise-training">企业团体培训 →</Link>
        </nav>
        <Declaration />
      </div>
    </div>
  );
}
