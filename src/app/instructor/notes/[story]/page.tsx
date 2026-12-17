import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import drafts from "@/data/instructor-notes.json";
import { base, name, photo } from "@/lib/instructors";
import { StructuredData } from "../../GuideSections";
import s from "./note.module.css";

type Props = { params: Promise<{ story: string }> };
type Section = {
  heading: string;
  paragraphs: string[];
  link?: { href: string; label: string };
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  after?: string[];
};
type Note = Omit<(typeof drafts)[number], "sections"> & { sections: Section[] };
const notes: Note[] = drafts;

export const dynamicParams = false;
export function generateStaticParams() {
  return notes.map(({ slug }) => ({ story: slug }));
}

async function getNote(params: Props["params"]) {
  const { story } = await params;
  return notes.find(n => n.slug === story) ?? notFound();
}

const urlOf = (note: Note) => base + "/instructor/notes/" + note.slug;
const imageOf = (note: Note) => note.sections.find(section => section.image)?.image;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = await getNote(params);
  const { title, description } = note;
  const url = urlOf(note);
  const image = imageOf(note);
  const src = base + (image?.src ?? photo);
  return {
    title: title + "｜黄老师的导师手记", description, authors: [{ name }],
    alternates: { canonical: url },
    openGraph: {
      type: "article", locale: "zh_CN", siteName: "都会急救", title, description, url,
      images: [{ url: src, alt: image?.alt ?? "都会急救课堂实拍" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [src] },
  };
}

function noteGraph(note: Note) {
  const url = urlOf(note);
  return [
    {
      "@type": "Article", "@id": url + "#article", url, mainEntityOfPage: url,
      headline: note.title, description: note.description, inLanguage: "zh-CN",
      author: { "@type": "Person", name }, publisher: { "@id": base + "/#organization" },
      image: base + (imageOf(note)?.src ?? photo), articleSection: "导师手记",
    },
    {
      "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "首页", item: base + "/" },
        { "@type": "ListItem", position: 2, name: "导师培训", item: base + "/instructor" },
        { "@type": "ListItem", position: 3, name: note.title, item: url },
      ],
    },
  ];
}

function headingParts(text: string) {
  return text.split(/(?<=，)/).map(part => <span key={part}>{part}</span>);
}

export default async function InstructorNote({ params }: Props) {
  const note = await getNote(params);
  const number = String(notes.indexOf(note) + 1).padStart(2, "0");
  return (
    <div className={s.page}>
      <StructuredData graph={noteGraph(note)} />
      <article>
        <header className={s.header}>
          <div className={s.column}>
            <nav aria-label="面包屑">
              <Link href="/">首页</Link><span aria-hidden>›</span>
              <Link href="/instructor">导师培训</Link><span aria-hidden>›</span>
              <Link href="/instructor#reading">导师手记</Link>
            </nav>
            <p className={s.series}>导师手记 <span>{number}</span></p>
            <h1>{headingParts(note.title)}</h1>
            <p className={s.author}><b>{name}</b> · 都会急救主任导师</p>
          </div>
        </header>
        <div className={s.column}>
          <p className={s.lead}>{note.lead}</p>
          {note.paragraphs.map(p => <p key={p}>{p}</p>)}
          {note.sections.map(({ heading, paragraphs, image, after, link }) => (
            <section key={heading}>
              <h2>{headingParts(heading)}</h2>
              {paragraphs.map(p => <p key={p}>{p}</p>)}
              {image && (
                <figure>
                  <Image src={image.src} width={image.width} height={image.height}
                    sizes="(max-width: 760px) 90vw, 680px" alt={image.alt} />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              )}
              {after?.map(p => <p key={p}>{p}</p>)}
              {link && (link.href.startsWith("/") ?
                <Link className={s.source} href={link.href}>{link.label} →</Link> :
                <a className={s.source} href={link.href}>{link.label} ↗</a>
              )}
            </section>
          ))}
          <footer className={s.closing}>
            <p>{note.closing}</p>
            <p className={s.signature}>—— {name}</p>
          </footer>
        </div>
      </article>
      <div className={s.column}>
        <nav aria-label="阅读其他导师手记" className={s.more}>
          <h2>接着读</h2>
          {notes.filter(n => n !== note).map(n => (
            <Link key={n.slug} href={`/instructor/notes/${n.slug}`}>{n.title}<span aria-hidden>→</span></Link>
          ))}
        </nav>
        <Link className={s.action} href={`/instructor${note.slug === "instructor-training-cases" ? "#entry" : "#requirements"}`}>{note.cta} →</Link>
      </div>
    </div>
  );
}
