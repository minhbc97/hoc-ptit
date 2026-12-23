import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { DocsIndex, SubjectDocs } from "./docs-types";

const FILE = join(process.cwd(), "content/_generated/docs.json");
const EMPTY: SubjectDocs = { official: [], reference: [] };

let cache: DocsIndex | null | undefined;

/**
 * Chỉ mục tài liệu do `npm run scan` tạo ra, được commit lên git để web công khai cũng có danh sách.
 * Không có file thì trả về null và giao diện ghi rõ là chưa quét.
 */
export function getDocsIndex(): DocsIndex | null {
  if (cache !== undefined) return cache;
  cache = existsSync(FILE) ? (JSON.parse(readFileSync(FILE, "utf8")) as DocsIndex) : null;
  return cache;
}

export function getSubjectDocs(slug: string): SubjectDocs {
  return getDocsIndex()?.subjects[slug] ?? EMPTY;
}

export function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} MB`;
}
