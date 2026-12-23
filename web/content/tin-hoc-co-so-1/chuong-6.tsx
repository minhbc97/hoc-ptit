import { Box } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, SLIDE, TH } from "./bai";

/** Chương 6 theo slide "Chương 6 – Trình chiếu PowerPoint" của ThS. Trương Thị Tú Oanh. */
const S = SLIDE("Chương 6");

export const th6: LectureChapter = {
  subject: "tin-hoc-co-so-1",
  slug: "chuong-6",
  number: 6,
  title: "Trình chiếu MS PowerPoint",
  sections: [
    {
      id: "khoi-dau",
      part: 1,
      kicker: "Mục 1 · Khởi đầu",
      title: "Bài thuyết trình và các loại slide",
      navTitle: "1. Khởi đầu",
      body: (
        <>
          <Box kind="teacher">
            <T>{"Chương ngắn nhất. Ý quan trọng duy nhất về mặt khái niệm là **Slide Master**: thứ gì lặp lại trên mọi slide (logo, tên, phông, màu) thì sửa ở Master một lần, không sửa từng slide."}</T>
          </Box>
          <Box kind="def" title="Cấu trúc một bài thuyết trình" source={S}>
            <UL
              ordered
              items={[
                "**Slide tiêu đề**: chủ đề, người trình bày.",
                "**Slide chương trình**: danh sách các phần sẽ trình bày.",
                "**Slide nội dung**: tiêu đề và các ý chính; slide hỗ trợ (bảng, biểu đồ, hình).",
                "**Slide tóm tắt**: kết luận, xem lại.",
              ]}
            />
            <T>{"Mỗi slide có các **placeholder** (khung giữ chỗ cho tiêu đề, nội dung, hình). Tạo bài mới: `File → New → Blank Presentation` hoặc `Ctrl + N`; hoặc dùng mẫu (template), chủ đề (theme) có sẵn."}</T>
          </Box>
          <Box kind="tip" title="Nguyên tắc thiết kế" source={S}>
            <UL
              items={[
                "Ít chữ, ít ý mỗi slide; dùng gạch đầu dòng hoặc đánh số cho các bước.",
                "Ít màu, đủ tương phản để nhấn mạnh; định dạng và bố cục nhất quán.",
                "Biểu đồ giữ thông tin tối thiểu, nhiều thì chia thành nhiều slide; chỉ thêm hình, bảng khi liên quan.",
                "Hiệu ứng đặc biệt dùng nhất quán, không lạm dụng. Nhờ người khác xem lại nội dung và thời lượng.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "thiet-lap",
      part: 1,
      kicker: "Mục 2–3 · Thiết lập, quản lý slide",
      title: "Slide Master, Notes, Handouts",
      navTitle: "2–3. Master, quản lý slide",
      body: (
        <>
          <Box kind="def" title="Các thành phần liên quan tới slide" source={S}>
            <UL
              items={[
                "**Slide Master**: khuôn chung, lặp lại trên mọi slide. Sửa: `View → Slide Master`. Thêm master mới: Insert Slide Master. Đổi bố cục một slide: `Home → Layout`.",
                "**Notes**: ghi chú cho người thuyết trình (khán giả không thấy).",
                "**Handouts**: in nhiều slide trên một trang giấy để phát cho người nghe.",
                "**Outline**: dàn ý chữ của cả bài.",
                "**Header & Footer**: `Insert → Header & Footer`. Slide chỉ có Footer; Notes và Handouts có thêm Header.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Thao tác trên slide" source={S}>
            <T>{"Tạo slide mới (`Ctrl + M`), nhân đôi (Duplicate), xóa, sao chép/cắt/dán, thêm **Section** để nhóm slide, đổi Layout, đổi nền (Format Background)."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "hinh-ve",
      part: 1,
      kicker: "Mục 4–5 · Hình vẽ, hiệu ứng",
      title: "Đối tượng và hiệu ứng",
      navTitle: "4–5. Hình vẽ, hiệu ứng",
      body: (
        <>
          <Box kind="formula" title="Nguồn hình vẽ" source={S}>
            <T>{"Tự vẽ bằng `Insert → Shapes`; dán biểu đồ từ Excel; dán hình từ công cụ vẽ khác. Đối tượng trên slide gồm placeholder, hình vẽ, text box."}</T>
          </Box>
          <Box kind="def" title="Hai loại hiệu ứng" source={S}>
            <UL
              items={[
                "**Animation** (hiệu ứng đối tượng): chọn đối tượng → tab `Animations` → chọn hiệu ứng. Chỉnh thứ tự và thời điểm (On Click, With Previous, After Previous) trong **Animation Pane**.",
                "**Transition** (hiệu ứng chuyển slide): tab `Transitions`, áp cho cả slide.",
              ]}
            />
            <T>{"Trình chiếu: `F5` từ slide đầu, `Shift + F5` từ slide hiện tại, `Esc` để thoát."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Bài tập thực hành III.3",
      title: "Làm một bài trình chiếu",
      navTitle: "Bài tập thực hành",
      body: (
        <Bai
          title="Quy trình làm bài trình chiếu giới thiệu"
          source={TH}
          problem="Làm bài trình chiếu khoảng 6–8 slide giới thiệu một chủ đề (ví dụ: giới thiệu Học viện), có slide tiêu đề, chương trình, nội dung, tóm tắt; có logo trên mọi slide và hiệu ứng."
          steps={[
            ["Khung trước, nội dung sau", "Chọn Theme → `View → Slide Master`: đặt logo, phông, màu, footer một lần cho mọi slide → Close Master View."],
            ["Dàn ý", "Gõ tiêu đề các slide trong chế độ Outline để có bố cục: tiêu đề → chương trình → 3–5 slide nội dung → tóm tắt."],
            ["Nội dung", "Mỗi slide tối đa khoảng 5–6 dòng; thêm hình, bảng, biểu đồ (dán từ Excel) đúng chỗ cần minh họa."],
            ["Hiệu ứng", "Một kiểu Transition chung cho mọi slide; Animation chỉ cho các ý cần xuất hiện lần lượt, sắp thứ tự trong Animation Pane."],
            ["Kiểm tra", "`F5` chạy thử toàn bộ, viết ghi chú vào Notes cho phần nói."],
          ]}
          answer="Master → Outline → nội dung → hiệu ứng → chạy thử"
        />
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 6",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("th1-c6-q1", "Muốn logo xuất hiện ở mọi slide, sửa ở",
              ["Notes", "Slide Master", "Handouts", "Animation Pane"],
              1, "Master là khuôn chung của mọi slide."),
            q("th1-c6-q2", "Trình chiếu từ slide **hiện tại** bằng",
              ["`F5`", "`Shift + F5`", "`Ctrl + F5`", "`Alt + F5`"],
              1, "`F5` chạy từ slide đầu."),
            q("th1-c6-q3", "In nhiều slide trên một trang để phát cho người nghe dùng",
              ["Notes", "Outline", "Handouts", "Master"],
              2, "Handouts."),
            q("th1-c6-q4", "Hiệu ứng khi chuyển từ slide này sang slide kia là",
              ["Animation", "Transition", "Layout", "Theme"],
              1, "Animation áp cho đối tượng trong slide."),
            q("th1-c6-q5", "Header (đầu trang) có ở",
              ["Slide", "Notes và Handouts", "Chỉ Slide Master", "Không ở đâu"],
              1, "Slide chỉ có Footer."),
          ]}
        />
      ),
    },
  ],
};
