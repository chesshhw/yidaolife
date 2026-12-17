"use client";

import { useState } from "react";
import s from "./instructor.module.css";

type Row = { slug: string; city: string; alias: string; province: string; region: string; title: string };
const tidy = (text: string) => text.trim().toLowerCase().replace(/[\s'’·-]/g, "").replace(/(市|省)$/, "");

export default function Directory({ rows }: { rows: Row[] }) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const regions = [...new Set(rows.map(row => row.region))];
  const keyword = tidy(query);
  const matches = rows.filter(row => (!region || region === row.region) &&
    [row.city, row.alias, row.province, row.region, row.slug, row.title].some(label => tidy(label).includes(keyword)));
  const groups = new Map<string, Row[]>();
  for (const row of matches) {
    const key = row.city === row.province ? "直辖市" : row.province;
    const group = groups.get(key) ?? [];
    group.push(row);
    groups.set(key, group);
  }
  return (
    <section id="entry" className={s.directory}>
      <div className={s.searchBar}>
        <h2><label htmlFor="instructor-search">查找导师培训城市</label></h2>
        <div className={s.searchField}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" /></svg>
          <input type="search" id="instructor-search" placeholder="城市、省份或拼音" value={query} onChange={e => { setRegion(""); setQuery(e.target.value); }} />
        </div>
      </div>
      <div className={s.filters} role="group" aria-label="按地区查找">
        {["", ...regions].map(r => (
          <button type="button" key={r} data-region={r} aria-pressed={region === r}
            onClick={() => { setQuery(""); setRegion(r); }}>{r || "全部"}</button>
        ))}
      </div>
      <p role="status" className={s.counter}>{matches.length ? `${matches.length} 个城市和地区` : "暂未找到匹配的城市，可更换关键词或联系黄老师。"}{!matches.length && <a href="#apply">预约咨询 →</a>}</p>
      <div className={s.groups}>
        {Array.from(groups).map(([province, cities]) => (
          <section key={province} data-province={province} className={s.group}>
            <h3>{province}</h3>
            <div>{cities.map(row => (
              <a key={row.slug} href={`/instructor/${row.slug}`} title={row.title}
                data-query={[row.alias, row.slug, row.region, row.province, row.title].join(" ")} data-area={row.region}>
                {row.city}<span className="sr-only"> AHA 导师认证培训</span>
              </a>
            ))}</div>
          </section>
        ))}
      </div>
    </section>
  );
}
