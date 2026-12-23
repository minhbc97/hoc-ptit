import type { LectureChapter } from "./types";
import { chuong1 } from "./giai-tich-1/chuong-1";
import { chuong2 } from "./giai-tich-1/chuong-2";
import { chuong3 } from "./giai-tich-1/chuong-3";
import { chuong4 } from "./giai-tich-1/chuong-4";
import { chuong5 } from "./giai-tich-1/chuong-5";
import { ds1 } from "./dai-so/chuong-1";
import { ds2 } from "./dai-so/chuong-2";
import { ds3 } from "./dai-so/chuong-3";
import { ds4 } from "./dai-so/chuong-4";
import { ds5 } from "./dai-so/chuong-5";
import { ds6 } from "./dai-so/chuong-6";
import { vl1 } from "./vat-ly-1/chuong-1";
import { vl2 } from "./vat-ly-1/chuong-2";
import { vl3 } from "./vat-ly-1/chuong-3";
import { vl4 } from "./vat-ly-1/chuong-4";
import { vl5 } from "./vat-ly-1/chuong-5";
import { vl6 } from "./vat-ly-1/chuong-6";
import { vl7 } from "./vat-ly-1/chuong-7";
import { vl8 } from "./vat-ly-1/chuong-8";
import { vl9 } from "./vat-ly-1/chuong-9";
import { vl10 } from "./vat-ly-1/chuong-10";
import { vl11 } from "./vat-ly-1/chuong-11";
import { vl12 } from "./vat-ly-1/chuong-12";
import { vl13 } from "./vat-ly-1/chuong-13";
import { th1 } from "./tin-hoc-co-so-1/chuong-1";
import { th2 } from "./tin-hoc-co-so-1/chuong-2";
import { th3 } from "./tin-hoc-co-so-1/chuong-3";
import { th4 } from "./tin-hoc-co-so-1/chuong-4";
import { th5 } from "./tin-hoc-co-so-1/chuong-5";
import { th6 } from "./tin-hoc-co-so-1/chuong-6";
import { kt1 } from "./ky-nang-thuyet-trinh/chuong-1";
import { kt2 } from "./ky-nang-thuyet-trinh/chuong-2";
import { kt3 } from "./ky-nang-thuyet-trinh/chuong-3";

/** Các chương đã có bài giảng trên web. Thêm chương mới vào đây khi soạn xong. */
const CHAPTERS: LectureChapter[] = [chuong1, chuong2, chuong3, chuong4, chuong5, ds1, ds2, ds3, ds4, ds5, ds6, vl1, vl2, vl3, vl4, vl5, vl6, vl7, vl8, vl9, vl10, vl11, vl12, vl13, th1, th2, th3, th4, th5, th6, kt1, kt2, kt3];

export const LECTURES: Record<string, string[]> = CHAPTERS.reduce<Record<string, string[]>>((acc, c) => {
  (acc[c.subject] ??= []).push(c.slug);
  return acc;
}, {});

export function lectureCount(subject: string): number {
  return LECTURES[subject]?.length ?? 0;
}

export function findChapter(subject: string, slug: string) {
  return CHAPTERS.find((c) => c.subject === subject && c.slug === slug);
}

export function allChapters() {
  return CHAPTERS;
}
