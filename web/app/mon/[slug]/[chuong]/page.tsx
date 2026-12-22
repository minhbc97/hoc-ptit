import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LectureView } from "@/components/lecture/lecture-view";
import { rich } from "@/components/lecture/math";
import { findSubject } from "@/content/curriculum";
import { allChapters, findChapter } from "@/content/lectures";

export function generateStaticParams() {
  return allChapters().map((c) => ({ slug: c.subject, chuong: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/mon/[slug]/[chuong]">): Promise<Metadata> {
  const { slug, chuong } = await params;
  const c = findChapter(slug, chuong);
  return { title: c ? `Chương ${c.number}: ${c.title}` : "Bài giảng" };
}

export default function ChapterPage({ params }: PageProps<"/mon/[slug]/[chuong]">) {
  return (
    <Suspense fallback={<div className="page" aria-busy="true" />}>
      <ChapterPageContent params={params} />
    </Suspense>
  );
}

async function ChapterPageContent({ params }: Pick<PageProps<"/mon/[slug]/[chuong]">, "params">) {
  const { slug, chuong } = await params;
  const chapter = findChapter(slug, chuong);
  const subject = findSubject(slug);
  if (!chapter || !subject) notFound();

  return (
    <LectureView
      subjectHref={`/mon/${slug}`}
      subjectName={subject.name}
      chapterLabel={`Chương ${chapter.number}. ${chapter.title}`}
      sections={chapter.sections.map((s) => ({
        id: s.id,
        part: s.part,
        kicker: s.kicker,
        navTitle: s.navTitle,
        title: rich(s.title),
        body: s.body,
      }))}
    />
  );
}
