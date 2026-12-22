import type { ReactNode } from "react";
import { rich } from "./math";
import { StepList } from "./step-list";

type BoxKind = "def" | "theorem" | "formula" | "teacher" | "trap" | "tip";

const BOX_LABEL: Record<BoxKind, string> = {
  def: "Định nghĩa",
  theorem: "Định lý",
  formula: "Công thức cần nhớ",
  teacher: "Lời thầy",
  trap: "Bẫy thi",
  tip: "Mẹo làm bài",
};

/** Khung nội dung. `source` ghi đúng file slide và trang, ví dụ "Chuong 2.pdf · tr. 55". */
export function Box({ kind, title, source, children }: { kind: BoxKind; title?: string; source?: string; children: ReactNode }) {
  return (
    <aside className="box" data-kind={kind}>
      <div className="box-head">
        <span className="box-label">{title ? rich(title) : BOX_LABEL[kind]}</span>
        {source && <span className="box-src mono">{source}</span>}
      </div>
      <div className="box-body">{children}</div>
    </aside>
  );
}

export function Step({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <>
      {title && <div className="step-title">{rich(title)}</div>}
      {children}
    </>
  );
}

/** Một ví dụ có lời giải từng bước. Mỗi ví dụ là một thành phần riêng. */
export function Example({
  title,
  source,
  problem,
  steps,
  answer,
}: {
  title: string;
  source: string;
  problem: ReactNode;
  steps: ReactNode[];
  answer?: string;
}) {
  return (
    <section className="example">
      <header className="example-head">
        <b>{rich(title)}</b>
        <span className="mono muted">{source}</span>
      </header>
      <div className="example-problem">{problem}</div>
      <StepList steps={steps} answer={answer ? rich(answer) : undefined} />
    </section>
  );
}
