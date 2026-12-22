"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

/**
 * Các ví dụ đang hiện trên màn, theo thứ tự gắn vào trang. Phím Space mở bước
 * tiếp theo của ví dụ đầu tiên còn bước chưa mở.
 */
const registry: { id: string; advance: () => boolean }[] = [];

export function advanceFirstExample(): boolean {
  for (const r of registry) if (r.advance()) return true;
  return false;
}

export function StepList({ steps, answer }: { steps: ReactNode[]; answer?: ReactNode }) {
  const id = useId();
  const [shown, setShown] = useState(0);
  const shownRef = useRef(0);
  const total = steps.length;
  const listRef = useRef<HTMLOListElement>(null);

  const set = (n: number) => {
    shownRef.current = n;
    setShown(n);
  };

  useEffect(() => {
    const entry = {
      id,
      advance: () => {
        if (shownRef.current >= total) return false;
        set(shownRef.current + 1);
        return true;
      },
    };
    registry.push(entry);
    return () => {
      const i = registry.indexOf(entry);
      if (i >= 0) registry.splice(i, 1);
    };
  }, [id, total]);

  // Cuộn bước vừa mở vào tầm nhìn
  useEffect(() => {
    if (shown === 0) return;
    const el = listRef.current?.children[shown - 1] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [shown]);

  return (
    <>
      <ol className="steps" ref={listRef}>
        {steps.map((s, i) => (
          <li
            key={i}
            data-state={i < shown ? (i === shown - 1 ? "current" : "done") : "hidden"}
            data-final={i === total - 1 || undefined}
            aria-hidden={i >= shown}
          >
            {s}
            {i === total - 1 && answer && i < shown && <div className="final-ans">{answer}</div>}
          </li>
        ))}
      </ol>
      <div className="step-ctrl">
        <button type="button" className="btn btn-primary btn-sm" onClick={() => set(Math.min(total, shown + 1))} disabled={shown >= total}>
          Bước tiếp <span className="kbd">Space</span>
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => set(total)} disabled={shown >= total}>
          Hiện hết
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => set(0)} disabled={shown === 0}>
          Ẩn lại
        </button>
        <span className="mono muted step-count" aria-live="polite">
          {shown}/{total}
        </span>
      </div>
    </>
  );
}
