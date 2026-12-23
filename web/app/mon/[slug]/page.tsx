import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeftIcon, DownloadIcon, ExternalLinkIcon, FileTextIcon, VideoIcon } from "@radix-ui/react-icons";
import { STATUS_LABEL, allSubjects, findSubject } from "@/content/curriculum";
import { DOCSPTIT_DIR, DOCSPTIT_URL, DRIVE } from "@/content/downloads";
import { LECTURES } from "@/content/lectures";
import { semesterHref } from "@/components/library";
import { formatSize, getDocsIndex, getSubjectDocs } from "@/lib/docs";
import { KIND_LABEL, KIND_ORDER, type DocFile } from "@/lib/docs-types";

export function generateStaticParams() {
  return allSubjects().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/mon/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: findSubject(slug)?.name ?? "Môn học" };
}

export default function SubjectPage({ params }: PageProps<"/mon/[slug]">) {
  return (
    <Suspense fallback={<div className="page" aria-busy="true" />}>
      <SubjectPageContent params={params} />
    </Suspense>
  );
}

async function SubjectPageContent({ params }: Pick<PageProps<"/mon/[slug]">, "params">) {
  const { slug } = await params;
  const subject = findSubject(slug);
  if (!subject) notFound();

  const docs = getSubjectDocs(slug);
  const scanned = getDocsIndex() !== null;
  const ready = new Set(LECTURES[slug] ?? []);

  return (
    <div className="page">
      <Link href={semesterHref(subject.year, subject.term)} className="btn btn-ghost btn-sm back">
        <ChevronLeftIcon /> Năm {subject.year} · Kỳ {subject.term}
      </Link>

      <header className="page-head">
        <p className="label status-line">
          <span className="dot" data-status={subject.status} /> {STATUS_LABEL[subject.status]}
          {subject.planned && " · dự kiến"}
        </p>
        <h1>{subject.name}</h1>
      </header>

      <section className="card section-card" aria-labelledby="bai-giang">
        <h2 id="bai-giang">Bài giảng trên web</h2>
        {subject.chapters?.length ? (
          <ol className="chapters">
            {subject.chapters.map((c) => {
              const has = ready.has(c.slug);
              return (
                <li key={c.slug} data-ready={has || undefined}>
                  <span className="chap-no mono">{c.number}</span>
                  {has ? <Link href={`/mon/${slug}/${c.slug}`}>{c.title}</Link> : <span>{c.title}</span>}
                  <span className="muted chap-state">{has ? "Đã có" : "Chưa soạn"}</span>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="soft">Chưa có danh sách chương. Danh sách sẽ lấy theo slide giảng viên khi bắt đầu soạn môn này.</p>
        )}
      </section>

      <section className="docs-grid" aria-label="Tài liệu">
        <DocColumn title="Tài liệu chính thức" files={docs.official} scanned={scanned} drive={DRIVE[slug]?.official} />
        <DocColumn title="Tài liệu tham khảo" files={docs.reference} scanned={scanned} drive={DRIVE[slug]?.reference} />
      </section>
    </div>
  );
}

function DocColumn({ title, files, scanned, drive }: { title: string; files: DocFile[]; scanned: boolean; drive?: string }) {
  const fromDocsPtit = files.some((f) => f.path.includes(DOCSPTIT_DIR));
  const groups = KIND_ORDER.map((k) => ({ kind: k, items: files.filter((f) => f.kind === k) })).filter((g) => g.items.length);
  return (
    <div className="card section-card">
      <div className="docs-head">
        <h2>{title}</h2>
        {drive ? (
          <a className="btn btn-primary btn-sm" href={drive} target="_blank" rel="noreferrer">
            <DownloadIcon /> Tải trên Drive
          </a>
        ) : (
          <span className="tag tag-local">Chỉ trên máy</span>
        )}
      </div>
      {fromDocsPtit && (
        <p className="soft docs-src">
          Một phần lấy từ kho công khai{" "}
          <a href={DOCSPTIT_URL} target="_blank" rel="noreferrer">
            DocsPTIT <ExternalLinkIcon aria-hidden />
          </a>
        </p>
      )}
      {!scanned ? (
        <p className="soft">Chưa quét kho. Chạy <code className="mono">npm run scan</code> trên máy có kho tài liệu.</p>
      ) : groups.length === 0 ? (
        <p className="soft">Chưa có tài liệu.</p>
      ) : (
        groups.map((g) => (
          <div key={g.kind} className="doc-group">
            <h3 className="label">
              {KIND_LABEL[g.kind]} <span className="mono">{g.items.length}</span>
            </h3>
            <ul>
              {g.items.map((f) => (
                <li key={f.path} title={f.path}>
                  {g.kind === "video" ? <VideoIcon aria-hidden /> : <FileTextIcon aria-hidden />}
                  <span className="fname">{f.name}</span>
                  <span className="mono muted">{formatSize(f.size)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}
