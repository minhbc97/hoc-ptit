import { Example, Step } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";

/**
 * Một bài tập có lời giải từng bước. `opts` (nếu có) là bốn phương án trắc nghiệm theo thứ tự A–D;
 * `steps` là [tiêu đề, nội dung], đều viết được `$...$`.
 */
export function Bai({
  title,
  source,
  problem,
  opts,
  steps,
  answer,
}: {
  title: string;
  source: string;
  problem: string;
  opts?: string[];
  steps: [string, string][];
  answer: string;
}) {
  return (
    <Example
      title={title}
      source={source}
      problem={
        <>
          <T>{problem}</T>
          {opts && <UL items={opts.map((o, i) => `${"ABCD"[i]}. ${o}`)} />}
        </>
      }
      steps={steps.map(([t, body], i) => (
        <Step key={i} title={t}>
          <T>{body}</T>
        </Step>
      ))}
      answer={answer}
    />
  );
}

/** Nguồn dùng chung cho cả môn. */
export const SLIDE = (ch: string) => `Slide cô Tô Thị Thảo · ${ch}`;
export const NH = "Ngân hàng trắc nghiệm VL1 (03_Bai_Tap_Trac_Nghiem)";
