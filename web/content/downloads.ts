/**
 * Link tải tài liệu cho từng môn, theo slug môn (xem curriculum.ts).
 *
 * Cách thêm: tải thư mục môn lên Google Drive (bỏ thư mục bài nộp có MSSV),
 * bấm Chia sẻ → "Bất kỳ ai có đường liên kết" → Người xem, rồi dán link vào đây.
 * Môn chưa có link thì web vẫn hiện nhãn "Chỉ trên máy".
 */
export const DRIVE: Record<string, { official?: string; reference?: string }> = {
  // "giai-tich-1": { official: "https://drive.google.com/drive/folders/…", reference: "https://drive.google.com/drive/folders/…" },
};

/** Thư mục gốc trên Drive chứa tài liệu mọi môn. Môn chưa có link riêng ở DRIVE thì nút tải trỏ về đây. */
export const DRIVE_ROOT = "https://drive.google.com/drive/folders/1843sup01u-EWLx8kLg5S5_SwMagwQbTp";

/** Kho DocsPTIT là repo công khai: trỏ về bản gốc, không cần tải lại lên Drive. */
export const DOCSPTIT_URL = "https://github.com/khoivux/DocsPTIT";
export const DOCSPTIT_DIR = "01_Github_DocsPTIT";
