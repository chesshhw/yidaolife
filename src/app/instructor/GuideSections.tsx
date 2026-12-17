import Link from "next/link";
import Image from "next/image";
import notes from "@/data/instructor-notes.json";
import {
  center, disclaimer, groupSize, instructorFee, money, name, official, phone, photo,
  providerFee, questions, requirements,
} from "@/lib/instructors";
import s from "./instructor.module.css";

export function StructuredData({ graph }: { graph: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Hero({ title, city }: { title: string; city?: string }) {
  return (
    <header className={s.feature}>
      <div className={`site-container ${s.hero}`}>
        <div>
          <nav aria-label="面包屑" className={s.crumb}>
            <Link href="/">首页</Link><span aria-hidden>›</span>
            {city ? <><Link href="/instructor">导师培训</Link><span aria-hidden>›</span><span aria-current="page">{city}</span></> : <span aria-current="page">导师培训</span>}
          </nav>
          <p className={s.label} lang="en">AHA Heartsaver</p>
          <h1>{title}</h1>
          <p className={s.key}><strong>满 {groupSize} 人可开课</strong>，可安排上门培训。</p>
          <p className={s.dates}>日期可预约，具体培训地点待定。</p>
          <div className={s.byline}>
            {city ? <span>主任导师 <b>{name}</b></span> : <a href="#entry">选择城市 ↓</a>}
            <a href="#fees">查看费用 ↓</a>
            <a href="#apply">预约咨询 ↓</a>
            <a href="#reading">导师手记 ↓</a>
          </div>
        </div>
        <figure className={s.photo}>
          <Image src={photo} alt="导师在模拟人旁指导学员练习" priority fill sizes="(max-width: 760px) 100vw, (max-width: 1240px) 48vw, 540px" />
          <figcaption>都会急救课堂实拍</figcaption>
        </figure>
      </div>
    </header>
  );
}

export function Conditions({ directory = false }: { directory?: boolean }) {
  return (
    <div className={s.conditions}>
      <div className={s.steps} id="requirements">
        {requirements.map(({ question, answer }) => (
          <section key={question}><h2>{question}</h2><p>{answer}</p></section>
        ))}
      </div>
      <section id="fees" className={s.fees}>
        <h2>培训费用<small>按人收费</small></h2>
        <dl>
          <div><dt>学员认证</dt><dd>{money(providerFee)}</dd></div>
          <div><dt>导师认证<small>含首次督导</small></dt><dd>{money(instructorFee)}</dd></div>
        </dl>
        <p>两项合报共 {money(providerFee + instructorFee)} / 人。费用由本中心制定并收取，已含主任导师的差旅和住宿。</p>
        <div id="apply" className={s.apply}>
          <a href={`tel:${phone}`} className={s.call} aria-label={`致电主任导师${name} ${phone} 预约培训`}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><path d="M6 3H4a2 2 0 0 0-2 2 18 18 0 0 0 17 17 2 2 0 0 0 2-2v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z" /></svg>
            <span>预约{name}</span><strong>{phone}</strong>
          </a>
          <p>不确定学员证能否使用？告诉黄老师证书上的课程名称和到期时间就好。</p>
          <a className="text-link" href="/contact#contact-main">微信或邮件咨询 →</a>
          {directory && <details><summary>查看微信二维码</summary>
            <Image src="/images/wechat.png" alt="导师培训咨询微信二维码" width={224} height={306} />
          </details>}
        </div>
      </section>
    </div>
  );
}

export function CommonQuestions({ city, example }: { city?: string; example?: string }) {
  return (
    <section className={s.faq} aria-labelledby="faq-heading">
      <h2 id="faq-heading">导师培训常见问题</h2>
      {questions(city).map(({ question, answer }, index) => (
        <details key={question}>
          <summary>{question}</summary><p>{answer}</p>
          {index === 0 && example && (
            <p className={s.example}><b>预约时可以这样问</b>{example}</p>
          )}
        </details>
      ))}
    </section>
  );
}

export function InstructorReading() {
  return (
    <section id="reading" className={`${s.faq} ${s.reading}`} aria-labelledby="reading-heading">
      <h2 id="reading-heading">黄老师的导师手记</h2>
      {notes.map(({ slug, title, teaser }, index) => (
        <details key={slug}>
          <summary><span><small aria-hidden>{String(index + 1).padStart(2, "0")}</small>{title}</span></summary>
          <div>
            <p>{teaser}</p>
            <Link prefetch={false} href={`/instructor/notes/${slug}`} aria-label={`阅读全文，${title}`}>阅读全文 →</Link>
          </div>
        </details>
      ))}
    </section>
  );
}

export function Declaration() {
  return (
    <footer className={s.notes}>
      <h2>课程声明</h2>
      <p>{disclaimer}</p><p>以上内容由{center}负责解释。</p>
      <div className={s.links}>
        <a href={official.application}>AHA 导师申请流程 ↗</a>
        <a href={official.manual}>AHA 国际项目管理手册 ↗</a>
      </div>
    </footer>
  );
}
