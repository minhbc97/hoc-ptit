import { rich } from "./math";
import type { QuizItem } from "./quiz";

/** Viết một câu trắc nghiệm bằng chuỗi có công thức `$...$`. `answer`: 0 = A, 1 = B, ... */
export function q(id: string, question: string, options: string[], answer: number, explain: string): QuizItem {
  return {
    id,
    question: <div>{rich(question)}</div>,
    options: options.map((o, i) => <span key={i}>{rich(o)}</span>),
    answer,
    explain: <div>{rich(explain)}</div>,
  };
}
