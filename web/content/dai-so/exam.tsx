import { Example, Step } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";

/** Đề minh họa thi hết học phần, mã 101 (03_Bai_Tap_De_Thi, có bảng đáp án). */
export const DE = "Đề 101";

/**
 * Một câu của đề 101. `opts` là bốn phương án theo thứ tự A–D (không ghi chữ cái),
 * `steps` là các bước giải dạng [tiêu đề, nội dung], đều viết được `$...$`.
 */
export function ExamQ({
  n,
  topic,
  from,
  stem,
  opts,
  steps,
  answer,
}: {
  n: number;
  topic: string;
  from: string;
  stem: string;
  opts: string[];
  steps: [string, string][];
  answer: string;
}) {
  return (
    <Example
      title={`Câu ${n} · ${topic}`}
      source={`${DE} · ${from}`}
      problem={
        <>
          <T>{stem}</T>
          <UL items={opts.map((o, i) => `${"ABCD"[i]}. ${o}`)} />
        </>
      }
      steps={steps.map(([title, body], i) => (
        <Step key={i} title={title}>
          <T>{body}</T>
        </Step>
      ))}
      answer={answer}
    />
  );
}
