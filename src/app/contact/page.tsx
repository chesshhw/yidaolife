import type { Metadata } from "next";
import Link from "next/link";
import { getCityInquiryDefaults } from "@/lib/city-inquiry";
import { TRAINING_TYPES } from "@/lib/inquiry";
import ContactOptions from "./ContactOptions";

const PAGE_TITLE = "急救培训报名咨询｜个人课程与企业团体培训";
const PAGE_DESCRIPTION = "联系都会急救黄老师，咨询个人急救课程、城市排期与企业团体培训。可选择微信、电话或邮件沟通，课程、日期、费用及授课语言在报名或预约前确认。";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://www.yidaolife.com/contact",
    type: "website",
    locale: "zh_CN",
  },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const defaults = getCityInquiryDefaults(params);
  const training = params.training === "enterprise" ? TRAINING_TYPES[1] : defaults.defaultTraining;
  return (
    <div>
      {/* Previous city, article and directory links still arrive at the channel choices. */}
      <div id="contact-main">
        <section id="inquiry" lang="zh-CN" aria-labelledby="contact-title">
          <ContactOptions key={`${defaults.defaultCity}/${training}/${defaults.defaultDate}`}
            defaultCity={defaults.defaultCity} defaultTraining={training} defaultDate={defaults.defaultDate} />
        </section>
      </div>
      <section className="mx-auto max-w-[1064px] px-5 pb-16">
        <h2 className="section-title">也可以先了解</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">{[{href:"/programs",title:"课程体系",desc:"查看课程内容、学习方式及适合人群。"},{href:"/cities",title:"城市与排期",desc:"查看当地培训地址与课程日期。"},{href:"/enterprise-training",title:"企业团体培训",desc:"了解机构培训、上门授课与方案安排。"}].map(item=><Link key={item.href} href={item.href} className="surface-card p-6 transition-colors hover:border-[var(--brand)]"><h3 className="flex items-center justify-between text-lg font-semibold">{item.title}<span aria-hidden>↗</span></h3><p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.desc}</p></Link>)}</div>
        <p className="mt-10 text-xs text-[var(--muted)]">都会急救 · 运营机构：天津一道技术服务有限公司</p>
      </section>
    </div>
  );
}
