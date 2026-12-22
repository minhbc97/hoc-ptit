import { Library } from "@/components/library";
import { curriculum } from "@/content/curriculum";

/** Trang chủ mở thẳng kỳ đang học: kỳ đầu tiên còn môn "đang học". */
export default function Home() {
  const current = curriculum.find((s) => s.subjects.some((x) => x.status === "dang-hoc")) ?? curriculum[0];
  return <Library semester={current} />;
}
