"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import InquiryForm from "@/components/InquiryForm";
import { trackAnalyticsEvent } from "@/lib/analytics";
import { CONTACT_PHONE, WECHAT_ID } from "@/lib/contact";
import { INQUIRY_EMAIL, TRAINING_TYPES } from "@/lib/inquiry";
import s from "./contact.module.css";

type Props = { defaultCity: string; defaultTraining: string; defaultDate: string };

function CopyButton({ text, wechat = false }: { text: string; wechat?: boolean }) {
  const [feedback, setFeedback] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const field = document.createElement("textarea");
        field.value = text;
        field.readOnly = true;
        field.style.cssText = "position:fixed;left:0;top:0;opacity:0";
        document.body.appendChild(field);
        try {
          field.select();
          field.setSelectionRange(0, text.length);
          if (!document.execCommand("copy")) throw new Error("Clipboard unavailable");
        } finally { field.remove(); }
      }
      if (wechat) trackAnalyticsEvent("wechat_copy", { placement: "content" });
      setFeedback(wechat ? "微信号已复制" : "已复制这段话");
    } catch {
      setFeedback(wechat ? "请长按微信号复制" : "请选中文字复制");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeedback(""), 3200);
  }

  return (
    <button type="button" onClick={copy} className={wechat ? s.copyId : s.copyMessage} aria-live="polite">
      {!wechat && <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M15 5V3H3v12h2" /></svg>}
      {feedback || (wechat ? "复制微信号" : "复制这段话")}
    </button>
  );
}

function example(city: string, team: boolean, date: string) {
  const place = city ? `在${city}` : "";
  if (team) return `黄老师好，我们想${place}安排企业急救培训，可以上门吗？想了解课程方案和报价。`;
  if (!date) return `黄老师好，我想${place}参加 AHA 急救培训，请问近期有哪些班次，费用是多少？`;
  const [year, month, day] = date.split("-").map(Number);
  return `黄老师好，我想咨询${city}${year}年${month}月${day}日的 AHA 急救培训。请问还能报名吗？费用是多少？`;
}

export default function ContactOptions({ defaultCity, defaultTraining, defaultDate }: Props) {
  const [training, setTraining] = useState(defaultTraining);
  const team = training === TRAINING_TYPES[1];
  const message = example(defaultCity, team, defaultDate);
  const email = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function openEmailLink() {
      if (location.hash === "#email-inquiry" && email.current) email.current.open = true;
    }
    openEmailLink();
    window.addEventListener("hashchange", openEmailLink);
    return () => window.removeEventListener("hashchange", openEmailLink);
  }, []);

  return (
    <div className={s.contact}>
      <h1 id="contact-title">个人报名与企业培训咨询</h1>
      <p className={s.intro}>选一种方式联系黄老师就好。已发邮件或提交表单，无需再加微信。</p>
      <div className={s.options}>
        <div role="group" aria-label="咨询类型">
          <button type="button" aria-pressed={!team} onClick={() => setTraining(TRAINING_TYPES[0])}>个人报名</button>
          <button type="button" aria-pressed={team} onClick={() => setTraining(TRAINING_TYPES[1])}>企业团体</button>
        </div>
        <a href="#email-inquiry" onClick={() => { if (email.current) email.current.open = true; }}>用邮件咨询 ↓</a>
      </div>

      <div className={s.cards}>
        <section className={s.wechat}>
          <div>
            <p className={s.label}>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 11a9 8 0 0 1-9 8 11 11 0 0 1-4-.7L3 20l1.3-4.3A8 8 0 0 1 3 11a9 8 0 0 1 18 0Z" /><path d="M8 11h.1m4 0h.1m4 0h.1" strokeWidth="2.5" /></svg>
              微信咨询
            </p>
            <h2>加黄老师微信</h2>
            <p className={s.tip}>{team ? "想安排团体培训？" : "想问哪天有课、怎么报名？"}<br />{team ? "发来城市、人数和大致时间。" : "发来城市和意向日期就好。"}</p>
            <p className={s.handle}>微信号 <span>{WECHAT_ID}</span></p>
            <CopyButton text={WECHAT_ID} wechat />
          </div>
          <Image priority src="/images/wechat.png" width={224} height={306} sizes="(max-width: 860px) 114px, 152px" alt="扫码添加都会急救黄老师微信" />
        </section>
        <section className={s.phone}>
          <p className={s.label}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 2A19 19 0 0 1 2 6q0-3 2-3Z" /></svg>
            电话咨询
          </p>
          <h2><a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a></h2>
          <p>想直接聊聊课程安排，可以致电黄老师。</p>
          <a className={s.call} href={`tel:${CONTACT_PHONE}`}>拨打电话 ↗</a>
        </section>
      </div>

      <section className={s.sample}>
        <div>
          <h2>加微信后，可以这样问</h2>
          <p aria-live="polite">{message}</p>
        </div>
        <CopyButton key={message} text={message} />
      </section>

      <details className={s.email} ref={email} id="email-inquiry">
        <summary>
          <span><strong>希望收到邮件回复？</strong><small>个人和企业均可留言，适合询问培训方案或报价。</small></span>
          <span className={s.arrow}><span>展开</span><span>收起</span><span className={s.word}>表单</span></span>
        </summary>
        <p className={s.hint}>已经通过微信或电话联系，无需重复填写。也可直接发邮件至 <a href={`mailto:${INQUIRY_EMAIL}`}>{INQUIRY_EMAIL}</a>。</p>
        <InquiryForm sectionId="email-form" defaultCity={defaultCity} defaultTraining={training}
          defaultDate={team ? "" : defaultDate} />
      </details>
      <div className={s.more}>
        <Link href="/enterprise-training">了解企业培训内容 →</Link>
        <Link href="/en" lang="en">Individual &amp; corporate enquiries · English →</Link>
      </div>
    </div>
  );
}
