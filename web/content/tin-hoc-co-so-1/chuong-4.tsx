import { Box } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, SLIDE, TH } from "./bai";

/** Chương 4 theo slide "Chương 4 – Soạn thảo văn bản MS Word" của ThS. Trương Thị Tú Oanh. */
const S = SLIDE("Chương 4");
const DD = "Ghi chú \"Định dạng văn bản\" và \"Lưu ý định dạng Word–Excel\" của giảng viên";

export const th4: LectureChapter = {
  subject: "tin-hoc-co-so-1",
  slug: "chuong-4",
  number: 4,
  title: "Soạn thảo văn bản MS Word",
  sections: [
    {
      id: "van-ban",
      part: 1,
      kicker: "Mục 1 · Văn bản là gì",
      title: "Ba lớp định dạng của một văn bản",
      navTitle: "1. Cấu trúc văn bản",
      body: (
        <>
          <Box kind="teacher">
            <T>{"Bài thực hành và bài nộp đều chấm theo **đúng thông số định dạng**. Hãy nghĩ văn bản có ba lớp, chỉnh từ ngoài vào trong: **trang giấy** (khổ, lề) → **đoạn văn** (căn lề, thụt đầu dòng, giãn dòng, khoảng cách đoạn) → **ký tự** (phông, cỡ chữ). Mỗi lớp có một hộp thoại riêng."}</T>
          </Box>
          <Box kind="formula" title="Ba lớp và nơi chỉnh" source={S}>
            <UL
              items={[
                "**Trang giấy**: khổ giấy (Paper), lề trên/dưới/trái/phải (Margins) → `Layout → Page Setup`. Con trỏ chỉ cần nằm trong trang hoặc section đó.",
                "**Đoạn văn** (Paragraph): căn lề (Alignment), thụt dòng đầu (Special: First line/Hanging), giãn dòng (Line spacing), cách đoạn (Spacing Before/After) → `Home → Paragraph`. Con trỏ chỉ cần nằm trong đoạn.",
                "**Ký tự** (Font): phông, cỡ, đậm/nghiêng/gạch → `Home → Font`. Phải **bôi đen** đoạn chữ trước.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Thông số giảng viên dặn dùng" source={DD}>
            <UL
              items={[
                "Giấy **A4**, đứng (Portrait). Lề: **trái 3 cm**, phải 2 cm, trên 2 cm, dưới 2 cm.",
                "Đoạn text: căn **đều hai bên** (Justify), dòng đầu thụt **1 cm**, giãn dòng **1,3** (Multiple), cách đoạn trước/sau **6 pt**. Tiêu đề căn giữa.",
                "Phông **Times New Roman**, cỡ 12–14.",
                "Lần đầu dùng: đổi đơn vị inch sang cm ở `File → Options → Advanced → Display`.",
              ]}
            />
          </Box>
          <Box kind="trap" title="Ba thói quen bị trừ điểm" source={S}>
            <UL
              items={[
                "Dùng `Enter` hoặc phím cách để căn chỉnh, xuống dòng giữa câu. Word tự xuống dòng; muốn lùi đầu dòng thì dùng First line.",
                "Gõ **hai dấu cách liền nhau**.",
                "Để dấu chấm, phẩy, hai chấm tách khỏi chữ trước nó. Dấu câu dính liền chữ trước, cách chữ sau.",
              ]}
            />
            <T>{"`Shift + Enter` chỉ xuống dòng **trong cùng một đoạn**; muốn sang đoạn mới phải dùng `Enter`."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "co-ban",
      part: 1,
      kicker: "Mục 2 · Thao tác cơ bản",
      title: "Gõ, chọn, di chuyển, bảng, in",
      navTitle: "2. Thao tác cơ bản",
      body: (
        <>
          <Box kind="formula" title="Gõ và di chuyển con trỏ" source={S}>
            <UL
              items={[
                "Gõ tiếng Việt: kiểu **Telex** + bảng mã **Unicode**.",
                "`Home`/`End`: đầu/cuối dòng. `Ctrl + Home`/`Ctrl + End`: đầu/cuối văn bản. `PageUp`/`PageDown`: lên/xuống nhiều dòng.",
                "Chọn (bôi đen): `Shift` + phím mũi tên; `Ctrl + Shift + End` (đến cuối văn bản); `Ctrl + A` (toàn bộ).",
              ]}
            />
          </Box>
          <Box kind="formula" title="Tab, ngắt trang, header/footer" source={S}>
            <UL
              items={[
                "**Tab**: Left, Center, Right Tab. Đặt bằng cách chọn kiểu tab ở góc trái thước rồi nhấp lên thước, hoặc `Home → Paragraph → Tabs`.",
                "**Ngắt trang**: `Ctrl + Enter` hoặc `Layout → Breaks → Page`. **Ngắt section** (để trang sau có lề, hướng giấy, header khác): `Layout → Breaks → Next Page`.",
                "**Header/Footer/Số trang**: `Insert → Header/Footer/Page Number`, hoặc nhấp đúp vào đầu/cuối trang để sửa.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Bảng, danh sách, ảnh, in" source={S}>
            <UL
              items={[
                "**Bảng**: `Insert → Table` chọn số hàng, cột. Mỗi ô định dạng như văn bản thường; vị trí chữ trong ô có **9** kiểu (3 ngang × 3 dọc: Paragraph Alignment + Cell Vertical Alignment). Kẻ viền: `Borders and Shading`.",
                "**Bullets/Numbering**: `Home → Paragraph`; thường định dạng kèm Hanging.",
                "**Ảnh**: `Insert → Pictures`; chọn cách ảnh nằm với chữ bằng **Wrap Text**.",
                "**In**: `Ctrl + P` hoặc `File → Print`: chọn máy in, số bản, trang in, xem trước.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "nang-cao",
      part: 1,
      kicker: "Mục 3 · Thao tác nâng cao",
      title: "Heading, mục lục, caption, Track Changes, Mail Merge",
      navTitle: "3. Thao tác nâng cao",
      body: (
        <>
          <Box kind="def" title="Heading và mục lục tự động" source={S}>
            <T>{"Với văn bản dài (tiểu luận, đồ án, khóa luận): thiết kế trước định dạng cho từng loại tiêu đề (**Heading 1, 2, 3**: Paragraph, Font, Numbering...), soạn tới đâu gán Heading tới đó. Sau cùng chỉ cần sửa định dạng của Heading là cả văn bản đổi theo. Mục lục: `References → Table of Contents`."}</T>
          </Box>
          <Box kind="formula" title="Caption, tham chiếu, footnote" source={S}>
            <UL
              items={[
                "Đặt tên hình/bảng: `References → Insert Caption`. Danh mục hình/bảng: `References → Insert Table of Figures`.",
                "Tham chiếu chéo tới mục, hình, bảng: `References → Cross-reference`.",
                "**Footnote**: ghi chú ở chân trang giải thích một từ trong trang: `References → Insert Footnote`.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Chèn và vẽ" source={S}>
            <UL
              items={[
                "Ký hiệu đặc biệt: `Insert → Symbol → More Symbols`. Công thức: `Insert → Equation` (Word đời cũ có thể không đọc được Equation đời mới; slide khuyên dùng Equation 3.0).",
                "Vùng vẽ: `Insert → Shapes → New Drawing Canvas`; Word Art, Drop Cap, chia cột (`Layout → Columns`), Watermark, Page Color, Page Border.",
                "Sao chép định dạng: **Format Painter** (cây chổi trong nhóm Clipboard).",
              ]}
            />
          </Box>
          <Box kind="def" title="Track Changes và Mail Merge" source={S}>
            <UL
              items={[
                "**Track Changes**: đánh dấu mọi chỗ sửa so với bản gốc: `Review → Track Changes`; xem bằng All Markup; chấp nhận `Accept`, từ chối `Reject`.",
                "**Mail Merge** (trộn thư): tạo hàng loạt văn bản cùng khung mẫu (giấy mời, phiếu điểm) từ một tệp dữ liệu (bảng Word, Excel, Access): `Mailings → Select Recipients → Use an Existing List`, chèn các trường, rồi Finish & Merge.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Bài tập thực hành II.3",
      title: "Định dạng văn bản theo yêu cầu",
      navTitle: "Bài tập thực hành",
      body: (
        <>
          <Bai
            title="Bài II.3a · định dạng đoạn văn"
            source={TH}
            problem="Soạn ba đoạn văn về chương trình đại học từ xa. Yêu cầu: phông Times New Roman cỡ 13; giãn dòng 1,3; cách đoạn trên 6 pt, dưới 3 pt; dòng đầu mỗi đoạn lùi 1,5 cm; căn đều hai bên. Lưu `Vanban-a.doc` trong `Data_2013`."
            steps={[
              ["Gõ trước, định dạng sau", "Văn bản ngắn: gõ hết nội dung (mỗi đoạn kết thúc bằng một `Enter`), không căn chỉnh bằng dấu cách."],
              ["Lớp ký tự", "`Ctrl + A` → Home → Font: Times New Roman, cỡ 13."],
              ["Lớp đoạn văn", "Vẫn chọn toàn bộ → mở hộp thoại Paragraph: Alignment = **Justified**; Special = **First line**, By = **1,5 cm**; Spacing Before = **6 pt**, After = **3 pt**; Line spacing = **Multiple**, At = **1,3**."],
              ["Lưu đúng tên, đúng chỗ", "`F12` (Save As) → chọn thư mục `Data_2013` → tên `Vanban-a` → kiểu Word 97–2003 (`.doc`) nếu đề ghi `.doc`."],
            ]}
            answer="Kiểm tra lại bằng cách đặt con trỏ trong từng đoạn và mở hộp thoại Paragraph"
          />
          <Bai
            title="Bài II.3c · bảng kế hoạch học tập"
            source={TH}
            problem="Soạn bảng 5 cột (STT, Môn học, Thời lượng (giờ), Số tín chỉ, Ghi chú) gồm 9 môn và một dòng Tổng cộng. Lưu `Vanban-c.doc`."
            steps={[
              ["Tạo bảng", "`Insert → Table`: 5 cột, 11 hàng (1 tiêu đề + 9 môn + 1 tổng)."],
              ["Dòng tổng", "Chọn ba ô đầu của dòng cuối → nhấp phải → **Merge Cells** → gõ \"Tổng cộng\"."],
              ["Số thứ tự tự động", "Chọn cột STT → Numbering kiểu `1.` để không phải gõ tay."],
              ["Căn chỉnh", "Cột số căn giữa; Cell Alignment giữa theo chiều dọc. Tổng: 495 giờ, 16 tín chỉ. Kiểm tra lại bằng cách cộng tay hoặc `Layout → Formula` với `=SUM(ABOVE)`."],
            ]}
            answer="Tổng 495 giờ, 16 tín chỉ"
          />
          <Bai
            title="Bài II.3k · mẫu báo cáo tiểu luận"
            source={TH}
            problem="Lập mẫu báo cáo: khổ A4 đứng; lề trên, dưới 2 cm; header, footer 1 cm; định dạng các Heading; tạo mục lục tự động."
            steps={[
              ["Trang", "`Layout → Page Setup`: Paper A4, Portrait; Margins theo đề; tab Layout: Header/Footer From edge = 1 cm."],
              ["Heading", "Home → Styles → nhấp phải Heading 1 → Modify: đặt phông, cỡ, Paragraph, Numbering (Chương 1, 1.1...). Làm tương tự Heading 2, 3."],
              ["Mục lục", "Đặt con trỏ ở trang đầu → `References → Table of Contents`. Khi sửa nội dung, nhấp phải mục lục → **Update Field**."],
            ]}
            answer="Đề ghi lề phải 3 cm, trái 2 cm; ghi chú định dạng của giảng viên lại ghi trái 3 cm, phải 2 cm. Hãy làm đúng theo đề, nếu không chắc thì hỏi giảng viên"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 4",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("th1-c4-q1", "Ngắt trang trong Word bằng tổ hợp",
              ["`Shift + Enter`", "`Ctrl + Enter`", "`Alt + Enter`", "`Enter`"],
              1, "`Shift + Enter` chỉ xuống dòng trong cùng đoạn."),
            q("th1-c4-q2", "Thụt dòng đầu tiên của đoạn 1 cm chỉnh ở",
              ["Font → Spacing", "Paragraph → Special → First line", "Page Setup → Margins", "Tabs"],
              1, "Hanging là ngược lại: các dòng sau thụt so với dòng đầu."),
            q("th1-c4-q3", "Muốn trang sau có hướng giấy ngang trong khi trang trước dọc, cần",
              ["Ngắt trang", "Ngắt section (Next Page)", "Chia cột", "Tạo bảng"],
              1, "Mỗi section có Page Setup riêng."),
            q("th1-c4-q4", "Tạo mục lục tự động yêu cầu các tiêu đề được gán",
              ["Bullets", "Heading", "Caption", "Footnote"],
              1, "References → Table of Contents đọc từ Heading."),
            q("th1-c4-q5", "Tạo hàng loạt giấy mời từ danh sách trong Excel dùng",
              ["Track Changes", "Mail Merge", "Cross-reference", "Drop Cap"],
              1, "Mailings → Select Recipients."),
            q("th1-c4-q6", "Vị trí chữ trong một ô bảng có bao nhiêu kiểu?",
              ["3", "4", "6", "9"],
              3, "3 ngang × 3 dọc."),
          ]}
        />
      ),
    },
  ],
};
