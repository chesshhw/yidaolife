import { INQUIRY_EMAIL } from "@/lib/inquiry";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "咨询提交结果 | Enquiry confirmation", robots: { index: false, follow: false, googleBot: { index: false, follow: false } }, alternates: { canonical: "/thank-you" } };

// No analytics conversion here: direct visits or reloads must not create leads.
export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const english = (await searchParams).lang === "en";
  return <section lang={english ? "en" : "zh-CN"} className="site-container max-w-3xl py-16 sm:py-24">
    <p className="text-sm font-semibold tracking-widest text-[var(--brand)]">都会急救 · YIDAOLIFE</p>
    <h1 className="mt-5 text-4xl font-semibold leading-tight">{english ? "Thank you for your enquiry." : "感谢你的咨询。"}</h1>
    <p className="mt-6 text-lg leading-8 text-[var(--muted)]">{english ? "If you arrived here after submitting the form, your enquiry has been saved. We will review your request and contact you as soon as possible using the details you provided." : "如果你刚刚提交了表单，咨询已保存。黄老师会通过你填写的邮箱回复，请留意收件箱，无需再加微信或重复提交。"}</p>
    <p className="mt-4 text-base leading-7 text-[var(--muted)]">{english ? "An enquiry does not reserve a course place. Dates, fees and teaching language will be confirmed separately." : "提交咨询不代表已预订课程，时间、费用和授课语言需另行确认。"}</p>
    {english && <a href={`mailto:${INQUIRY_EMAIL}`} className="mt-6 block break-all text-lg text-[var(--brand)] underline underline-offset-4">{INQUIRY_EMAIL}</a>}
    <Link href={english ? "/en" : "/cities"} className="button-primary mt-8">{english ? "Back to training information" : "查看各城市课程排期"}</Link>
  </section>;
}
