/**
 * Chương trình học 4 năm.
 *
 * Nguồn:
 * - Năm 1 Kỳ 1: README.md của kho và các thư mục trong 01_Chuong_Trinh_Chinh_Thuc/Nam_1/Ky_1.
 * - Năm 1 Kỳ 2: phiếu đăng ký học phần Kỳ 2.
 * - Năm 2 đến Năm 4: tên thư mục trong 02_Kho_Tai_Lieu_Tham_Khao/01_Github_DocsPTIT. Đây là lộ
 *   trình của khoá trước nên chỉ là dự kiến (`planned: true`). Bỏ các môn đã có ở Năm 1 Kỳ 2.
 *
 * Đường dẫn `official` tính từ 01_Chuong_Trinh_Chinh_Thuc, `refs` tính từ 02_Kho_Tai_Lieu_Tham_Khao.
 */

export type Status = "da-xong" | "dang-hoc" | "sap-hoc";

export type Chapter = {
  slug: string;
  number: number;
  title: string;
};

export type Subject = {
  slug: string;
  name: string;
  status: Status;
  official?: string;
  refs?: string[];
  chapters?: Chapter[];
};

export type Semester = {
  year: 1 | 2 | 3 | 4;
  term: 1 | 2;
  planned?: boolean;
  subjects: Subject[];
};

export const STATUS_LABEL: Record<Status, string> = {
  "da-xong": "Đã xong",
  "dang-hoc": "Đang học",
  "sap-hoc": "Sắp học",
};

/** Tên thư mục trong kho tham khảo đôi khi viết tắt hoặc sai chính tả, hiển thị tên đầy đủ. */
const DISPLAY_NAME: Record<string, string> = {
  DSA: "Cấu trúc dữ liệu và giải thuật",
  IOT: "IoT và ứng dụng",
  PPLNCKH: "Phương pháp luận nghiên cứu khoa học",
  "Xử lí ảnh": "Xử lý ảnh",
  "Phát triển ứng dụng cho thiết bi di động": "Phát triển ứng dụng cho thiết bị di động",
  "Lập trình hướng đối tượng - JAVA": "Lập trình hướng đối tượng (Java)",
  "An toàn và bảo mật HTTT": "An toàn và bảo mật hệ thống thông tin",
  "CSDL Phân tán": "Cơ sở dữ liệu phân tán",
  "Nhập môn CNPM": "Nhập môn công nghệ phần mềm",
  "Nhập môn AI": "Nhập môn trí tuệ nhân tạo",
  "Phân tích thiết kế Hệ thống": "Phân tích thiết kế hệ thống",
  "Phát triển Hệ thống thông minh": "Phát triển hệ thống thông minh",
  "Chuyên đề CNPM": "Chuyên đề công nghệ phần mềm",
};

const N1K1 = "Nam_1/Ky_1";
const SV = "02_Suu_Tam_Nhom_SV/Nam_1_Ky_1";
const GH = "01_Github_DocsPTIT";

export const curriculum: Semester[] = [
  {
    year: 1,
    term: 1,
    subjects: [
      { slug: "nhap-mon-elearning", name: "Nhập môn E-learning", status: "da-xong", official: `${N1K1}/01_Nhap_Mon_ELearning` },
      {
        slug: "tin-hoc-co-so-1",
        name: "Tin học cơ sở 1",
        status: "da-xong",
        official: `${N1K1}/02_Tin_Hoc_Co_So_1`,
        // Tên chương theo 6 bộ slide của ThS. Trương Thị Tú Oanh (Trung tâm Thí nghiệm Thực hành)
        chapters: [
          { slug: "chuong-1", number: 1, title: "Tổng quan về máy tính và các khái niệm" },
          { slug: "chuong-2", number: 2, title: "Hệ điều hành Windows" },
          { slug: "chuong-3", number: 3, title: "Các thành phần chung MS Office" },
          { slug: "chuong-4", number: 4, title: "Soạn thảo văn bản MS Word" },
          { slug: "chuong-5", number: 5, title: "Bảng tính MS Excel" },
          { slug: "chuong-6", number: 6, title: "Trình chiếu MS PowerPoint" },
        ],
      },
      {
        slug: "vat-ly-1",
        name: "Vật lý 1",
        status: "da-xong",
        official: `${N1K1}/03_Vat_Ly_1`,
        refs: [`${GH}/Năm 1/Vật lý 1`],
        // Tên chương theo đề cương BAS1224 và giáo trình Vật lý 1 và TN (2023)
        chapters: [
          { slug: "chuong-1", number: 1, title: "Động lực học chất điểm" },
          { slug: "chuong-2", number: 2, title: "Động lực học hệ chất điểm – vật rắn" },
          { slug: "chuong-3", number: 3, title: "Năng lượng" },
          { slug: "chuong-4", number: 4, title: "Trường hấp dẫn" },
          { slug: "chuong-5", number: 5, title: "Nguyên lý I của nhiệt động học" },
          { slug: "chuong-6", number: 6, title: "Nguyên lý II của nhiệt động học" },
          { slug: "chuong-7", number: 7, title: "Trường tĩnh điện" },
          { slug: "chuong-8", number: 8, title: "Vật dẫn" },
          { slug: "chuong-9", number: 9, title: "Điện môi" },
          { slug: "chuong-10", number: 10, title: "Từ trường của dòng điện không đổi" },
          { slug: "chuong-11", number: 11, title: "Hiện tượng cảm ứng điện từ" },
          { slug: "chuong-12", number: 12, title: "Vật liệu từ" },
          { slug: "chuong-13", number: 13, title: "Trường điện từ" },
        ],
      },
      {
        slug: "dai-so",
        name: "Đại số",
        status: "dang-hoc",
        official: `${N1K1}/04_Dai_So`,
        refs: [`${SV}/Đại số`, `${GH}/Năm 1/Đại số`],
        // Tên chương theo slide giảng viên (02_Slide_Bai_Giang/daiso1–6, Dai_so_Chuong_*.pdf)
        chapters: [
          { slug: "chuong-1", number: 1, title: "Lôgích mệnh đề, tập hợp, ánh xạ và đại số Boole" },
          { slug: "chuong-2", number: 2, title: "Không gian véc tơ" },
          { slug: "chuong-3", number: 3, title: "Ma trận và định thức" },
          { slug: "chuong-4", number: 4, title: "Hệ phương trình tuyến tính" },
          { slug: "chuong-5", number: 5, title: "Ánh xạ tuyến tính và chéo hóa" },
          { slug: "chuong-6", number: 6, title: "Dạng toàn phương và không gian Euclide" },
        ],
      },
      {
        slug: "giai-tich-1",
        name: "Giải tích 1",
        status: "dang-hoc",
        official: `${N1K1}/05_Giai_Tich_1`,
        refs: [`${SV}/Giải tích 1`, `${GH}/Năm 1/Giải tích 1`],
        // Tên chương theo slide giảng viên (02_Slide_Bai_Giang/Chuong 1–5.pdf)
        chapters: [
          { slug: "chuong-1", number: 1, title: "Các tập số, dãy số, hàm số" },
          { slug: "chuong-2", number: 2, title: "Giới hạn của hàm số một biến số" },
          { slug: "chuong-3", number: 3, title: "Phép tính vi phân của hàm số một biến số" },
          { slug: "chuong-4", number: 4, title: "Phép tính tích phân" },
          { slug: "chuong-5", number: 5, title: "Lý thuyết chuỗi" },
        ],
      },
      {
        slug: "ky-nang-thuyet-trinh",
        name: "Kỹ năng thuyết trình",
        status: "da-xong",
        official: `${N1K1}/06_Ki_Nang_Thuyet_Trinh`,
        // Tên chương theo giáo trình SKD1101 của ThS. Trần Thanh Mai (hiệu chỉnh 12/2024)
        chapters: [
          { slug: "chuong-1", number: 1, title: "Tổng quan về thuyết trình" },
          { slug: "chuong-2", number: 2, title: "Chuẩn bị bài thuyết trình" },
          { slug: "chuong-3", number: 3, title: "Thực hiện bài thuyết trình" },
        ],
      },
      {
        slug: "triet-hoc-mac-lenin",
        name: "Triết học Mác–Lênin",
        status: "dang-hoc",
        official: `${N1K1}/07_Triet_hoc_Mac_Lenin`,
        refs: [`${SV}/Triết học Mác Lênin`, `${GH}/Năm 1/Bài giảng Triết.pdf`],
      },
    ],
  },
  {
    year: 1,
    term: 2,
    subjects: [
      { slug: "kinh-te-chinh-tri", name: "Kinh tế chính trị Mác–Lênin", status: "sap-hoc", refs: [`${GH}/Năm 1/Kinh tế chính trị`] },
      { slug: "tieng-anh-1", name: "Tiếng Anh (Course 1)", status: "sap-hoc" },
      { slug: "giai-tich-2", name: "Giải tích 2", status: "sap-hoc" },
      { slug: "vat-ly-3", name: "Vật lý 3 và thí nghiệm", status: "sap-hoc", refs: [`${GH}/Năm 2 kì 1/Vật lý 3`] },
      { slug: "ky-thuat-so", name: "Kỹ thuật số", status: "sap-hoc", refs: [`${GH}/Năm 1/Kĩ thuật số - Cô Đào.pdf`] },
      { slug: "tin-hoc-co-so-2", name: "Tin học cơ sở 2", status: "sap-hoc" },
      { slug: "lap-trinh-cpp", name: "Ngôn ngữ lập trình C++", status: "sap-hoc" },
      { slug: "toan-roi-rac-1", name: "Toán rời rạc 1", status: "sap-hoc", refs: [`${GH}/Năm 2 kì 1/Toán rời rạc 1`] },
    ],
  },
  planned(2, 1, "Năm 2 kì 1", ["Chủ nghĩa xã hội khoa học", "Xử lý tín hiệu số"]),
  planned(2, 2, "Năm 2 kì 2", ["DSA", "Kiến trúc máy tính", "Lý thuyết thông tin", "Pháp luật đại cương", "Toán rời rạc 2", "Tư tưởng Hồ Chí Minh"]),
  planned(3, 1, "Năm 3 kì 1", ["Cơ sở dữ liệu", "Hệ điều hành", "Lập trình hướng đối tượng - JAVA", "Lịch sử Đảng", "Mạng máy tính", "Python"]),
  planned(3, 2, "Năm 3 kì 2", ["An toàn và bảo mật HTTT", "CSDL Phân tán", "Lập trình Web", "Nhập môn AI", "Nhập môn CNPM"]),
  planned(4, 1, "Năm 4 kì 1", ["IOT", "Lập trình mạng", "PPLNCKH", "Phát triển Hệ thống thông minh", "Phân tích thiết kế Hệ thống", "Quản lý dự án", "Xử lí ảnh"]),
  planned(4, 2, "Năm 4 kì 2", ["Chuyên đề CNPM", "Kiến trúc và thiết kế phần mềm", "Phát triển ứng dụng cho thiết bi di động", "Xây dựng hệ thống nhúng", "Đảm bảo chất lượng phần mềm"]),
];

function planned(year: 2 | 3 | 4, term: 1 | 2, folder: string, names: string[]): Semester {
  return {
    year,
    term,
    planned: true,
    subjects: names.map((name) => ({
      slug: slugify(name),
      name: DISPLAY_NAME[name] ?? name,
      status: "sap-hoc",
      refs: [`${GH}/${folder}/${name}`],
    })),
  };
}


export function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function allSubjects(): (Subject & { year: number; term: number; planned: boolean })[] {
  return curriculum.flatMap((s) => s.subjects.map((sub) => ({ ...sub, year: s.year, term: s.term, planned: !!s.planned })));
}

export function findSubject(slug: string) {
  return allSubjects().find((s) => s.slug === slug);
}
