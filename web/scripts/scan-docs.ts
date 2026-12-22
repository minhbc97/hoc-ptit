/**
 * Quét kho tài liệu trên máy, phân loại theo môn và ghi ra content/_generated/docs.json.
 *
 * Chạy: npm run scan        (tự tìm thư mục gốc chứa 01_Chuong_Trinh_Chinh_Thuc)
 *       DOCS_ROOT="C:/..." npm run scan
 *
 * Chỉ đọc, không di chuyển hay sửa file nào trong kho.
 * Bỏ qua: thư mục bài nộp (*Bai_Nop), file có MSSV, .git, file ẩn.
 * File JSON nằm trong .gitignore vì có tên file trên máy.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { allSubjects } from "../content/curriculum";
import type { DocFile, DocKind, DocsIndex } from "../lib/docs-types";

const OFFICIAL = "01_Chuong_Trinh_Chinh_Thuc";
const REFERENCE = "02_Kho_Tai_Lieu_Tham_Khao";
const OUT = resolve(import.meta.dirname, "../content/_generated/docs.json");

const PRIVATE_PATH = /(^|[\\/])[^\\/]*bai_nop([\\/]|$)/i;
const STUDENT_ID = /\bB\d{2}[A-Z]{4}\d{3}\b/i;
const KNOWN_EXT = new Set([".pdf", ".ppt", ".pptx", ".doc", ".docx", ".xls", ".xlsx", ".png", ".jpg", ".jpeg", ".mp4", ".wmv", ".mkv", ".rar", ".zip", ".html", ".md", ".txt"]);

function findRoot(): string {
  if (process.env.DOCS_ROOT) return resolve(process.env.DOCS_ROOT);
  let dir = process.cwd();
  for (;;) {
    if (existsSync(join(dir, OFFICIAL))) return dir;
    const up = dirname(dir);
    if (up === dir) throw new Error(`Không tìm thấy thư mục ${OFFICIAL}. Đặt DOCS_ROOT trỏ tới kho tài liệu.`);
    dir = up;
  }
}

function classify(rel: string, ext: string): DocKind {
  if ([".mp4", ".wmv", ".mkv"].includes(ext)) return "video";
  const p = rel.normalize("NFC").toLowerCase();
  if (/ma trận|ngân hàng|đề|de_thi|bai_tap|bài tập|chữa|lời giải|giải -|kiểm tra|ôn tập|trac_nghiem|\bgk\b|đáp án/.test(p)) return "de-thi";
  if (/slide|bai_giang|bài giảng/.test(p)) return "slide";
  if (/giao_trinh|giáo trình|de_cuong|đề cương/.test(p)) return "giao-trinh";
  if (/bai_hoc_cung_thay|thuc_hanh/.test(p)) return "ghi-chu";
  return "khac";
}

function walk(base: string, target: string, out: DocFile[], root = target) {
  const abs = join(base, target);
  if (!existsSync(abs)) return;
  const st = statSync(abs);
  if (st.isFile()) {
    pushFile(base, target, st.size, out, root);
    return;
  }
  for (const name of readdirSync(abs)) {
    if (name.startsWith(".") || name === "node_modules") continue;
    const rel = join(target, name);
    if (PRIVATE_PATH.test(rel)) continue;
    const s = statSync(join(base, rel));
    if (s.isDirectory()) walk(base, rel, out, root);
    else pushFile(base, rel, s.size, out, root);
  }
}

function pushFile(_base: string, rel: string, size: number, out: DocFile[], root: string) {
  const name = rel.split(sep).pop()!;
  const ext = extname(name).toLowerCase();
  if (!KNOWN_EXT.has(ext) || STUDENT_ID.test(name) || PRIVATE_PATH.test(rel)) return;
  out.push({ name: name.normalize("NFC"), path: rel.split(sep).join("/").normalize("NFC"), size, ext: ext.slice(1), kind: classify(relative(root, rel) || name, ext) });
}

function main() {
  const root = findRoot();
  const index: DocsIndex = { generatedAt: new Date().toISOString(), subjects: {} };

  for (const s of allSubjects()) {
    const official: DocFile[] = [];
    const reference: DocFile[] = [];
    if (s.official) walk(join(root, OFFICIAL), s.official, official);
    for (const r of s.refs ?? []) walk(join(root, REFERENCE), r, reference);
    if (official.length || reference.length) index.subjects[s.slug] = { official, reference };
  }

  const prev: DocsIndex | null = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : null;
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(index, null, 2) + "\n");

  const keys = (i: DocsIndex | null) =>
    new Set(Object.entries(i?.subjects ?? {}).flatMap(([slug, d]) => [...d.official, ...d.reference].map((f) => `${slug} · ${f.path}`)));
  const before = keys(prev);
  const after = keys(index);
  const added = [...after].filter((k) => !before.has(k));
  const removed = [...before].filter((k) => !after.has(k));

  console.log(`Kho: ${root}`);
  for (const [slug, d] of Object.entries(index.subjects)) {
    console.log(`  ${slug.padEnd(24)} chính thức ${String(d.official.length).padStart(3)}  tham khảo ${String(d.reference.length).padStart(3)}`);
  }
  console.log(`Tổng ${after.size} file. ${prev ? `Mới ${added.length}, mất ${removed.length} so với lần quét trước.` : "Lần quét đầu."}`);
  for (const k of added.slice(0, 50)) console.log(`  + ${k}`);
  for (const k of removed.slice(0, 50)) console.log(`  - ${k}`);
  console.log(`Đã ghi ${relative(process.cwd(), OUT)}`);
}

main();
