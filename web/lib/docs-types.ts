export type DocKind = "giao-trinh" | "slide" | "video" | "de-thi" | "ghi-chu" | "khac";

export type DocFile = {
  name: string;
  /** Đường dẫn tính từ thư mục nguồn (01_… hoặc 02_…), dùng "/" */
  path: string;
  size: number;
  ext: string;
  kind: DocKind;
};

export type SubjectDocs = { official: DocFile[]; reference: DocFile[] };

export type DocsIndex = { generatedAt: string; subjects: Record<string, SubjectDocs> };

export const KIND_LABEL: Record<DocKind, string> = {
  "giao-trinh": "Giáo trình, đề cương",
  slide: "Slide bài giảng",
  video: "Video bài giảng",
  "de-thi": "Bài tập, đề thi",
  "ghi-chu": "Ghi chú, thực hành",
  khac: "Khác",
};

export const KIND_ORDER: DocKind[] = ["slide", "giao-trinh", "de-thi", "video", "ghi-chu", "khac"];
