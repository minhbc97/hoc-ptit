import { Box } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { SLIDE } from "./bai";

/** Chương 3 theo slide "Chương 3 – Các thành phần chung MS Office" của ThS. Trương Thị Tú Oanh. */
const S = SLIDE("Chương 3");

export const th3: LectureChapter = {
  subject: "tin-hoc-co-so-1",
  slug: "chuong-3",
  number: 3,
  title: "Các thành phần chung MS Office",
  sections: [
    {
      id: "gioi-thieu",
      part: 1,
      kicker: "Mục 1–2 · Giới thiệu, mở và đóng ứng dụng",
      title: "Bộ Microsoft Office",
      navTitle: "1–2. Giới thiệu Office",
      body: (
        <>
          <Box kind="teacher">
            <T>{"Chương ngắn, là \"phần chung\" cho ba chương sau: Word, Excel, PowerPoint có **cùng** khung giao diện (nút File, Quick Access Toolbar, Ribbon, thanh trạng thái). Học kỹ ở đây thì sang các chương sau chỉ cần học phần riêng."}</T>
          </Box>
          <Box kind="def" title="MS Office" source={S}>
            <T>{"Bộ ứng dụng văn phòng của Microsoft, Bill Gates giới thiệu lần đầu ngày 1/8/1988 tại COMDEX (Las Vegas). Các phiên bản: Office 95, 97, 2000, XP, 2003, 2007, 2010, 2013, 2016, 2019, **Office 365** (nay là Microsoft 365)."}</T>
            <T>{"Ứng dụng: **Word** (văn bản), **Excel** (bảng tính), **PowerPoint** (trình chiếu), Access (cơ sở dữ liệu), Outlook (thư), OneNote, OneDrive, Visio..."}</T>
          </Box>
          <Box kind="formula" title="Mở và đóng đúng cách" source={S}>
            <UL
              items={[
                "**Mở**: Start → Microsoft Office → ứng dụng; gõ tên vào ô tìm kiếm; nhấp biểu tượng trên Taskbar hoặc nhấp đúp trên Desktop.",
                "**Đóng**: File → Close; nút × trên thanh tiêu đề; `Alt + F4`. Nếu có thay đổi chưa lưu, chương trình hỏi có lưu (Save) không.",
                "Thoát đúng cách để tránh xung đột tệp và giải phóng bộ nhớ.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "giao-dien",
      part: 1,
      kicker: "Mục 3 · Thành phần chung và riêng",
      title: "Giao diện chung của Word, Excel, PowerPoint",
      navTitle: "3. Giao diện chung",
      body: (
        <>
          <Box kind="def" title="Phần chung" source={S}>
            <UL
              items={[
                "**Nút File** (Office 2007 là nút Office): mở, lưu, in, Options.",
                "**Quick Access Toolbar**: thanh truy cập nhanh các lệnh hay dùng (Save, Undo...).",
                "**Title Bar**: thanh tiêu đề, hiện tên tệp.",
                "**Ribbon**: dải lệnh, gồm các **Tab** (Home, Insert...), mỗi tab chia **nhóm** (Group).",
                "**Status Bar**: thanh trạng thái; **View Buttons**: các chế độ xem; **Zoom Slider**: phóng to/thu nhỏ.",
              ]}
            />
          </Box>
          <Box kind="def" title="Phần riêng" source={S}>
            <UL
              items={[
                "**Excel**: Name Box (hộp tên ô), nút Insert Function `fx`, thanh công thức (Formula Bar), tên cột (A, B...), tên hàng (1, 2...), các tab sheet.",
                "**PowerPoint**: khung Slide/Outline bên trái, placeholder, vùng ghi chú (Notes).",
                "**Word**: thước kẻ (Ruler), điểm chèn văn bản.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Tùy chỉnh" source={S}>
            <UL
              items={[
                "`File → Options`: Save (cách lưu, tự lưu), Language (ngôn ngữ), Advanced (nâng cao, ví dụ đổi đơn vị đo sang cm).",
                "Thêm lệnh vào Quick Access Toolbar: nhấp mũi tên bên phải thanh → chọn lệnh hoặc More Commands; hoặc nhấp phải trên Ribbon → Customize Quick Access Toolbar.",
                "Trên Ribbon, rê chuột lên một tùy chọn (kiểu chữ, kiểu bảng...) để **xem trước** kết quả trước khi nhấp.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 3",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("th1-c3-q1", "Ứng dụng nào của MS Office dùng để **trình chiếu**?",
              ["Word", "Excel", "PowerPoint", "Access"],
              2, "Access là cơ sở dữ liệu."),
            q("th1-c3-q2", "Dải chứa các tab Home, Insert, Layout gọi là",
              ["Status Bar", "Ribbon", "Title Bar", "Formula Bar"],
              1, "Ribbon gồm tab, mỗi tab gồm nhóm lệnh."),
            q("th1-c3-q3", "Thanh công thức (Formula Bar) là thành phần riêng của",
              ["Word", "Excel", "PowerPoint", "Cả ba"],
              1, "Hiển thị công thức/giá trị của ô đang chọn."),
            q("th1-c3-q4", "Đổi đơn vị đo từ inch sang cm trong Word ở đâu?",
              ["`File → Options → Advanced`", "`Home → Font`", "`Insert → Table`", "`View → Zoom`"],
              0, "Mục Display trong Advanced."),
            q("th1-c3-q5", "Thanh chứa các lệnh hay dùng như Save, Undo, có thể tự thêm lệnh",
              ["Quick Access Toolbar", "Taskbar", "Status Bar", "Zoom Slider"],
              0, "Customize Quick Access Toolbar."),
          ]}
        />
      ),
    },
  ],
};
