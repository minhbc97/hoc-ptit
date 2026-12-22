/**
 * Các chương đã có bài giảng trên web, theo môn. Thêm slug chương vào đây khi
 * soạn xong bài giảng tương ứng trong content/<môn>/<chương>/.
 */
export const LECTURES: Record<string, string[]> = {};

export function lectureCount(subject: string): number {
  return LECTURES[subject]?.length ?? 0;
}
