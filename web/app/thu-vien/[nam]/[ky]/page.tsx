import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Library } from "@/components/library";
import { curriculum } from "@/content/curriculum";

export function generateStaticParams() {
  return curriculum.map((s) => ({ nam: `nam-${s.year}`, ky: `ky-${s.term}` }));
}

function find(nam: string, ky: string) {
  return curriculum.find((s) => `nam-${s.year}` === nam && `ky-${s.term}` === ky);
}

export async function generateMetadata({ params }: PageProps<"/thu-vien/[nam]/[ky]">): Promise<Metadata> {
  const { nam, ky } = await params;
  const s = find(nam, ky);
  return { title: s ? `Năm ${s.year} · Kỳ ${s.term}` : "Thư viện" };
}

export default function SemesterPage({ params }: PageProps<"/thu-vien/[nam]/[ky]">) {
  return (
    <Suspense fallback={<div className="page" aria-busy="true" />}>
      <SemesterPageContent params={params} />
    </Suspense>
  );
}

async function SemesterPageContent({ params }: Pick<PageProps<"/thu-vien/[nam]/[ky]">, "params">) {
  const { nam, ky } = await params;
  const semester = find(nam, ky);
  if (!semester) notFound();
  return <Library semester={semester} />;
}
