"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "@radix-ui/react-icons";
import { advanceFirstExample } from "./step-list";

export type ViewSection = { id: string; part: 1 | 2; kicker: string; title: ReactNode; navTitle: string; body: ReactNode };

/**
 * Bài giảng chia màn. ←/→ đổi màn, Space mở bước giải tiếp theo.
 * Màn hiện tại ghi trên URL (#id) để tải lại trang vẫn ở đúng chỗ.
 */
export function LectureView({
  sections,
  subjectHref,
  subjectName,
  chapterLabel,
}: {
  sections: ViewSection[];
  subjectHref: string;
  subjectName: string;
  chapterLabel: string;
}) {
  const [idx, setIdx] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- chỗ gắn trên header chỉ có sau khi hydrate
    setSlot(document.getElementById("topbar-slot"));
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const i = sections.findIndex((s) => `#${s.id}` === location.hash);
      if (i >= 0) setIdx(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [sections]);

  const go = useCallback(
    (i: number) => {
      const n = Math.max(0, Math.min(sections.length - 1, i));
      setIdx(n);
      setTocOpen(false);
      history.replaceState(null, "", `#${sections[n].id}`);
      window.scrollTo({ top: 0 });
    },
    [sections],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target instanceof Element ? e.target : document.body;
      if (t.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "ArrowRight") go(idx + 1);
      else if (e.key === "ArrowLeft") go(idx - 1);
      else if (e.key === " " && !t.closest("button, a")) {
        if (advanceFirstExample()) e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, idx]);

  const cur = sections[idx];
  const parts = [
    { part: 1 as const, label: "Phần I · Lý thuyết theo slide" },
    { part: 2 as const, label: "Phần II · Áp dụng đề thi" },
  ];

  return (
    <div className="lecture">
      <nav className="lec-side" data-open={tocOpen || undefined} aria-label="Mục lục chương">
        <Link href={subjectHref} className="btn btn-ghost btn-sm lec-back">
          <ChevronLeftIcon /> {subjectName}
        </Link>
        <p className="lec-chapter">{chapterLabel}</p>
        {parts.map((p) => (
          <div key={p.part} className="toc-part">
            <p className="label">{p.label}</p>
            <ol>
              {sections.map((s, i) =>
                s.part !== p.part ? null : (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={i === idx ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        go(i);
                      }}
                    >
                      <span className="mono toc-no">{i + 1}</span>
                      {s.navTitle}
                    </a>
                  </li>
                ),
              )}
            </ol>
          </div>
        ))}
        <p className="keys muted">
          <span className="kbd">←</span> <span className="kbd">→</span> đổi màn · <span className="kbd">Space</span> mở bước giải
        </p>
      </nav>

      <article className="lec-main">
        <div className="lec-top">
          <button type="button" className="btn btn-sm lec-toc-btn" onClick={() => setTocOpen((o) => !o)} aria-expanded={tocOpen}>
            Mục lục
          </button>
        </div>

        {/* Tiêu đề thật cho trình đọc màn hình; bản hiển thị nằm trên header. */}
        <header className="sr-only">
          <p>{cur.kicker}</p>
          <h1>{cur.title}</h1>
        </header>
        {slot &&
          createPortal(
            <div className="top-lec" aria-hidden="true">
              <div className="top-lec-text">
                <span className="top-lec-kicker">{cur.kicker}</span>
                <span className="top-lec-title">{cur.title}</span>
              </div>
              <div className="bar top-lec-bar">
                <i style={{ width: `${((idx + 1) / sections.length) * 100}%` }} />
              </div>
              <span className="mono muted top-lec-count">
                {idx + 1}/{sections.length}
              </span>
            </div>,
            slot,
          )}
        <div className="lec-body" key={cur.id}>
          {cur.body}
        </div>

        <footer className="lec-nav">
          <button type="button" className="btn" onClick={() => go(idx - 1)} disabled={idx === 0}>
            <ChevronLeftIcon /> Màn trước
          </button>
          <button type="button" className="btn btn-primary" onClick={() => go(idx + 1)} disabled={idx === sections.length - 1}>
            {idx < sections.length - 1 ? sections[idx + 1].navTitle : "Hết chương"} <ChevronRightIcon />
          </button>
        </footer>
      </article>
    </div>
  );
}
