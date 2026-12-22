import type { ReactNode } from "react";

export type LectureSection = {
  id: string;
  /** 1: lý thuyết theo slide, 2: áp dụng đề thi */
  part: 1 | 2;
  /** Dòng nhỏ phía trên tiêu đề: mục và trang slide, ví dụ "Mục 1.3 · Chuong 1.pdf tr. 36–38" */
  kicker: string;
  /** Tiêu đề, được phép có công thức `$...$` */
  title: string;
  /** Tên ngắn trong mục lục */
  navTitle: string;
  body: ReactNode;
};

export type LectureChapter = {
  subject: string;
  slug: string;
  number: number;
  title: string;
  sections: LectureSection[];
};
