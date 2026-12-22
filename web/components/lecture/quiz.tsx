"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CheckIcon, ResetIcon } from "@radix-ui/react-icons";

export type QuizItem = {
  /** Mã duy nhất toàn site, ví dụ "gt1-c1-q3", dùng cho sổ câu sai */
  id: string;
  question: ReactNode;
  options: ReactNode[];
  answer: number;
  explain: ReactNode;
};

const WRONG_KEY = "hp-wrong";
const LETTERS = ["A", "B", "C", "D", "E"];

function saveWrong(id: string, wrong: boolean) {
  try {
    const set = new Set<string>(JSON.parse(localStorage.getItem(WRONG_KEY) ?? "[]"));
    if (wrong) set.add(id);
    else set.delete(id);
    localStorage.setItem(WRONG_KEY, JSON.stringify([...set]));
  } catch {}
}

/** Quiz tự chấm: chọn là chấm ngay, hiện lời giải; câu sai lưu vào sổ câu sai trên máy. */
export function Quiz({ items }: { items: QuizItem[] }) {
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- đọc sổ câu sai từ localStorage sau khi hydrate
      setSaved(new Set(JSON.parse(localStorage.getItem(WRONG_KEY) ?? "[]")));
    } catch {}
  }, []);

  const done = Object.keys(picked).length;
  const right = items.filter((q) => picked[q.id] === q.answer).length;

  const pick = (q: QuizItem, i: number) => {
    if (picked[q.id] !== undefined) return;
    setPicked((p) => ({ ...p, [q.id]: i }));
    saveWrong(q.id, i !== q.answer);
    setSaved((s) => {
      const n = new Set(s);
      if (i !== q.answer) n.add(q.id);
      else n.delete(q.id);
      return n;
    });
  };

  return (
    <div className="quiz">
      <div className="quiz-score">
        <span>
          Đúng <b className="mono">{right}</b>/<span className="mono">{items.length}</span>
          {done < items.length && <span className="muted"> · còn {items.length - done} câu</span>}
        </span>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPicked({})} disabled={done === 0}>
          <ResetIcon /> Làm lại
        </button>
      </div>
      <ol className="quiz-list">
        {items.map((q, n) => {
          const p = picked[q.id];
          const answered = p !== undefined;
          return (
            <li key={q.id} className="quiz-item">
              <div className="quiz-q">
                <span className="quiz-no mono">Câu {n + 1}</span>
                {q.question}
                {saved.has(q.id) && !answered && <span className="tag">Từng làm sai</span>}
              </div>
              <div className="options" role="group" aria-label={`Đáp án câu ${n + 1}`}>
                {q.options.map((o, i) => {
                  const state = !answered ? undefined : i === q.answer ? "correct" : i === p ? "wrong" : "idle";
                  return (
                    <button key={i} type="button" className="option" data-state={state} onClick={() => pick(q, i)} disabled={answered}
                      aria-pressed={p === i}>
                      <span className="bubble" data-state={state}>
                        {state === "correct" ? <CheckIcon aria-hidden /> : LETTERS[i]}
                      </span>
                      <span className="option-text">{o}</span>
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div className="solution" data-ok={p === q.answer || undefined}>
                  <b>{p === q.answer ? "Đúng." : `Chưa đúng. Đáp án ${LETTERS[q.answer]}.`}</b>
                  {p !== q.answer && <span className="muted"> Đã lưu vào sổ câu sai.</span>}
                  <div className="solution-body">{q.explain}</div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
