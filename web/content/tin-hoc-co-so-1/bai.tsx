import { Example, Step } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";

/** Bài tập có lời giải từng bước. Chữ hỗ trợ `$...$`, `**...**` và `` `code` ``. */
export function Bai({ title, source, problem, opts, steps, answer }: { title: string; source: string; problem: string; opts?: string[]; steps: [string, string][]; answer: string }) {
  return (
    <Example
      title={title}
      source={source}
      problem={<><T>{problem}</T>{opts && <UL items={opts.map((o, i) => `${"ABCD"[i]}. ${o}`)} />}</>}
      steps={steps.map(([t, body], i) => (<Step key={i} title={t}><T>{body}</T></Step>))}
      answer={answer}
    />
  );
}

export const SLIDE = (ch: string) => `Slide ThS. Trương Thị Tú Oanh · ${ch}`;
export const TH = "Tài liệu thực hành Tin học cơ sở 1 (2023)";
