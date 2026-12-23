import { Box } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, SLIDE, TH } from "./bai";

/** Chương 5 theo slide "Chương 5 – Bảng tính Excel" của ThS. Trương Thị Tú Oanh. */
const S = SLIDE("Chương 5");

export const th5: LectureChapter = {
  subject: "tin-hoc-co-so-1",
  slug: "chuong-5",
  number: 5,
  title: "Bảng tính MS Excel",
  sections: [
    {
      id: "bang-tinh",
      part: 1,
      kicker: "Mục 1–3 · Bảng tính, dữ liệu, định dạng",
      title: "Workbook, sheet, cell và kiểu dữ liệu",
      navTitle: "1–3. Bảng tính, dữ liệu",
      body: (
        <>
          <Box kind="teacher">
            <T>{"Excel là chương nặng điểm nhất của phần thực hành. Hai thứ quyết định: **địa chỉ tương đối/tuyệt đối** (dấu `$`) và **bốn nhóm hàm** (IF, COUNTIF/SUMIF, VLOOKUP, LEFT/MID/RIGHT). Mọi bài tập lương, điểm, xếp loại đều là tổ hợp của chúng."}</T>
          </Box>
          <Box kind="def" title="Cấu trúc" source={S}>
            <UL
              items={[
                "**Workbook** (tệp Excel) gồm nhiều **Sheet** (trang); mỗi sheet là lưới **Cell** (ô), phần tử cơ bản nhất.",
                "Ô xác định bằng **cột** (A–Z, AA...) và **hàng** (1, 2...): ví dụ `B3`. Vùng ô viết `B3:D8`.",
                "Thao tác sheet: chèn `Shift + F11`; đổi tên, xóa, ẩn/hiện, sao chép (Move or Copy, tích Create a copy) bằng nhấp phải vào tab sheet.",
              ]}
            />
          </Box>
          <Box kind="def" title="Dữ liệu tĩnh và động" source={S}>
            <UL
              items={[
                "**Kiểu dữ liệu**: số (Number), chữ (Text), ngày (Date), giờ (Time), tiền tệ, phần trăm...",
                "**Tĩnh**: gõ trực tiếp. Sửa ô: `F2` hoặc nhấp đúp. Chữ dài: `Wrap Text` để xuống dòng trong ô.",
                "**Động**: tính bằng công thức từ ô khác, ví dụ `=B2+C2` hoặc `=SUM(B2,C2)`. **Không** tính tay rồi gõ kết quả: khi dữ liệu đổi, kết quả sẽ sai.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Định dạng ô" source={S}>
            <T>{"Nhấp phải → `Format Cells`: tab **Number** (số chữ số thập phân, phân cách hàng nghìn, kiểu ngày), **Alignment** (9 vị trí, Wrap Text, Merge Cells, hướng chữ), **Font**, **Border** (kẻ viền), **Fill** (tô màu). Lưu ý: bớt chữ số thập phân hiển thị **không** làm tròn giá trị thật trong ô; muốn làm tròn thật phải dùng `ROUND`."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "cong-thuc",
      part: 1,
      kicker: "Mục 4 · Công thức, địa chỉ, lỗi",
      title: "Công thức và địa chỉ tương đối, tuyệt đối",
      navTitle: "4a. Công thức, địa chỉ",
      body: (
        <>
          <Box kind="formula" title="Viết công thức" source={S}>
            <UL
              items={[
                "Luôn bắt đầu bằng `=`, kết thúc bằng Enter. Phép toán: `+ - * / ^`; so sánh: `> < >= <= = <>`; dùng ngoặc `()` để đổi thứ tự ưu tiên.",
                "Hàm: `TÊNHÀM(đối số 1, đối số 2, ...)`, tối đa 255 đối số; đối số có thể là số, chuỗi, ô, vùng. Gõ trực tiếp hoặc bấm nút `fx` (Insert Function).",
              ]}
            />
          </Box>
          <Box kind="theorem" title="Sao chép công thức và dấu $" source={S}>
            <T>{"Dán công thức sang ô lệch **m hàng, n cột** thì mọi chỉ số hàng trong công thức tăng m, chỉ số cột tăng n (địa chỉ **tương đối**). Đặt `$` trước chỉ số nào thì chỉ số đó **giữ nguyên**:"}</T>
            <UL
              items={[
                "`A1`: tương đối cả hai. `$A$1`: tuyệt đối cả hai (bảng tra, hằng số). `$A1`: khóa cột. `A$1`: khóa hàng.",
                "Ví dụ trên slide: `D3` chứa `=B3+$C3`, sao chép sang `F7` (lệch 4 hàng, 2 cột) được `=D7+$C7`: cột B thành D, cột C bị khóa, hàng 3 thành 7.",
                "Phím `F4` khi con trỏ đang ở một địa chỉ: xoay vòng `A1 → $A$1 → A$1 → $A1`.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Các lỗi thường gặp" source={S}>
            <UL
              items={[
                "`####`: cột hẹp, không đủ chỗ hiển thị.",
                "`#VALUE!`: sai kiểu dữ liệu (lấy chữ cộng số...).",
                "`#DIV/0!`: chia cho 0 (hoặc ô trống).",
                "`#NAME?`: Excel không nhận ra tên hàm hoặc tên vùng (gõ sai tên hàm, quên ngoặc kép quanh chuỗi).",
                "`#N/A`: không tìm thấy giá trị (hay gặp ở VLOOKUP).",
                "`#NUM!`: giá trị số không hợp lệ (như `=SQRT(-1)`).",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "ham",
      part: 1,
      kicker: "Mục 4 · Các nhóm hàm",
      title: "Sáu nhóm hàm trên slide",
      navTitle: "4b. Các nhóm hàm",
      body: (
        <>
          <Box kind="formula" title="Toán học" source={S}>
            <UL
              items={[
                "`SUM(...)`: tổng. `=SUM(6,7,8,9)` cho 30.",
                "`SUMIF(vùng_điều_kiện, điều_kiện, vùng_tính_tổng)`: tổng các ô thỏa điều kiện, ví dụ `=SUMIF(C2:C20,\"TP\",F2:F20)`.",
                "`ROUND(số, n)`: làm tròn. `ABS`: trị tuyệt đối. `INT(8.9)` = 8: phần nguyên. `MOD(8,3)` = 2: số dư. `SQRT(4)` = 2.",
              ]}
            />
          </Box>
          <Box kind="trap" title="Slide ghi ngược hai trường hợp của ROUND">
            <T>{"Đúng là: n **> 0** làm tròn đến n chữ số **sau** dấu thập phân; n **< 0** làm tròn sang **trái** dấu thập phân (hàng chục, trăm, nghìn). Ví dụ trên slide vẫn đúng: với 347643.146, `=ROUND(A1,2)` cho 347643.15 và `=ROUND(A1,-3)` cho 348000. Slide cũng ghi `=SUM(6,7,8,9)=37`: tổng đúng là **30**."}</T>
          </Box>
          <Box kind="formula" title="Thống kê" source={S}>
            <UL
              items={[
                "`AVERAGE`: trung bình. `MAX`, `MIN`: lớn nhất, nhỏ nhất.",
                "`COUNT`: đếm ô chứa **số**. `COUNTA`: đếm ô **khác rỗng**. `COUNTIF(vùng, điều_kiện)`: đếm ô thỏa điều kiện, như `=COUNTIF(D2:D30,\"<5\")`.",
                "`RANK(số, vùng, thứ_tự)`: thứ hạng; thứ tự 0 hoặc bỏ trống là xếp **giảm dần** (cao nhất hạng 1). Vùng phải **tuyệt đối**: `=RANK(G2,$G$2:$G$30)`.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Ngày, chuỗi" source={S}>
            <UL
              items={[
                "`DAY`, `MONTH`, `YEAR`: tách ngày, tháng, năm; `DATE(năm, tháng, ngày)`: ghép thành ngày. Đối số phải là ô chứa ngày, ví dụ `=YEAR(B2)`.",
                "`LEFT(chuỗi, k)`, `RIGHT(chuỗi, k)`: k ký tự bên trái/phải. `MID(chuỗi, vị_trí, k)`: k ký tự từ vị trí. Ví dụ `=MID(\"Xin chào\",5,4)` cho \"chào\" (dấu cách là ký tự thứ 4).",
                "`LEN`: độ dài (tính cả dấu cách). `VALUE(\"28\")` = 28: chuỗi thành số. `CONCATENATE` (hay `CONCAT`, hoặc toán tử `&`): nối chuỗi.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Logic" source={S}>
            <UL
              items={[
                "`IF(điều_kiện, giá_trị_nếu_đúng, giá_trị_nếu_sai)`; có thể lồng nhau.",
                "`AND(...)`: đúng khi **mọi** điều kiện đúng. `OR(...)`: sai khi **mọi** điều kiện sai.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Tìm kiếm" source={S}>
            <T>{"`VLOOKUP(giá_trị_tìm, bảng_tra, cột_thứ_k, kiểu_tìm)`: tìm giá trị ở **cột đầu tiên** của bảng tra, trả về giá trị cùng hàng ở cột thứ k. `HLOOKUP` tương tự nhưng tìm ở **hàng đầu tiên**, trả về hàng thứ k."}</T>
            <UL
              items={[
                "Kiểu tìm **0** (FALSE): tìm chính xác; không thấy thì trả `#N/A`.",
                "Kiểu tìm **1** (TRUE): tìm gần đúng; cột đầu bảng tra phải **sắp xếp tăng dần**; trả về dòng có giá trị lớn nhất mà vẫn **≤** giá trị tìm. Dùng cho bảng tra khoảng (điểm → xếp loại).",
                "Bảng tra phải để địa chỉ **tuyệt đối**: `=VLOOKUP(B2,$K$2:$M$6,3,0)`.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "du-lieu",
      part: 1,
      kicker: "Mục 5–8 · Sao chép, lọc, biểu đồ, in",
      title: "Paste Special, lọc, sắp xếp, biểu đồ, in",
      navTitle: "5–8. Lọc, biểu đồ, in",
      body: (
        <>
          <Box kind="formula" title="Sao chép" source={S}>
            <T>{"`Ctrl + C`/`Ctrl + X`/`Ctrl + V` dán đủ nội dung, định dạng, công thức. **Paste Special** cho phép chỉ dán giá trị (Values), chỉ công thức, hoặc chỉ định dạng. Sao chép nhanh công thức xuống cả cột: kéo nút vuông nhỏ ở góc dưới phải ô (fill handle) hoặc nhấp đúp vào nó."}</T>
          </Box>
          <Box kind="formula" title="Lọc và sắp xếp" source={S}>
            <UL
              items={[
                "**Lọc** (ẩn dòng không quan tâm): chọn hàng tiêu đề → `Data → Filter` → bấm mũi tên ở cột để chọn điều kiện.",
                "**Sắp xếp**: chọn vùng dữ liệu (kể cả các cột liên quan, để không làm lệch hàng) → `Data → Sort` → chọn cột, chiều tăng/giảm.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Biểu đồ" source={S}>
            <UL
              items={[
                "Chọn vùng dữ liệu **kèm nhãn** → `Insert → Charts` → chọn loại (cột, đường, tròn...).",
                "Đổi bố cục: Chart Layout. Đảo hàng/cột: `Switch Row/Column`. Đổi loại: `Change Chart Type`.",
                "Thêm tiêu đề biểu đồ, tiêu đề trục, chú thích (Legend), nhãn dữ liệu (Data Labels), đường lưới (Gridlines).",
              ]}
            />
          </Box>
          <Box kind="formula" title="In bảng tính" source={S}>
            <UL
              items={[
                "`Page Layout → Page Setup`: khổ giấy, lề, tab Header/Footer.",
                "Lặp lại hàng tiêu đề trên mọi trang: Page Setup → tab **Sheet** → Rows to repeat at top.",
                "Ngắt trang: chọn hàng → `Page Layout → Breaks → Insert Page Break`. Xem trước: `Ctrl + P`.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Bài tập thực hành IV.3",
      title: "Điểm, xếp loại, bảng lương",
      navTitle: "Bài tập thực hành",
      body: (
        <>
          <Bai
            title={"Bài IV.3b · cột \"Đạt\""}
            source={TH}
            problem={"Bảng điểm có các cột điểm ở `C2:F2`. Cột cuối ghi \"Đạt\" khi **không có** cột điểm nào dưới 5."}
            steps={[
              ["Đếm số điểm dưới 5", "`=COUNTIF(C2:F2,\"<5\")` cho số môn dưới 5."],
              ["Đặt vào IF", "`=IF(COUNTIF(C2:F2,\"<5\")=0,\"Đạt\",\"Không đạt\")`. Cách khác: `=IF(MIN(C2:F2)>=5,\"Đạt\",\"Không đạt\")`."],
              ["Sao chép xuống", "Kéo fill handle xuống hết danh sách. Vùng `C2:F2` là tương đối nên tự đổi thành `C3:F3`..."],
            ]}
            answer={"=IF(MIN(C2:F2)>=5,\"Đạt\",\"Không đạt\")"}
          />
          <Bai
            title="Bài IV.3d · xếp loại bằng IF lồng"
            source={TH}
            problem="Điểm trung bình ở `G2`. Xếp loại: từ 8 trở lên Giỏi; từ 7 đến dưới 8 Khá; từ 6 đến dưới 7 Trung bình khá; từ 5 đến dưới 6 Trung bình; dưới 5 Yếu. Sau đó đếm số sinh viên mỗi loại."
            steps={[
              ["Xét từ mốc cao xuống", "`=IF(G2>=8,\"Giỏi\",IF(G2>=7,\"Khá\",IF(G2>=6,\"TB khá\",IF(G2>=5,\"Trung bình\",\"Yếu\"))))`. Vì đã loại G2 ≥ 8 ở IF ngoài, IF thứ hai chỉ cần kiểm `G2>=7`."],
              ["Điểm trung bình", "`=ROUND(AVERAGE(C2:F2),1)` (nếu đề yêu cầu một chữ số thập phân)."],
              ["Đếm theo loại", "`=COUNTIF($H$2:$H$30,\"Giỏi\")`, tương tự cho các loại khác; vùng để tuyệt đối để sao chép công thức."],
              ["Sắp xếp tăng dần theo điểm TB", "Chọn cả bảng → `Data → Sort` → cột G, Smallest to Largest."],
            ]}
            answer="4 IF lồng cho 5 loại: số IF = số loại − 1"
          />
          <Bai
            title="Bài IV.3e · bảng lương có phụ cấp chức vụ"
            source={TH}
            problem="Lương = 2 050 000 đ × Hệ số lương (cho 22 ngày công/tháng). Phụ cấp chức vụ: GD thêm 40% lương, PGD 30%, TP 20%, còn lại 0%. Hệ số lương ở `D2`, chức vụ ở `C2`."
            steps={[
              ["Lương", "`=2050000*D2`. Nếu bảng có cột ngày công `E2` và tính theo ngày công thực tế: `=2050000*D2/22*E2`."],
              ["Phụ cấp bằng IF lồng", "`=IF(C2=\"GD\",40%,IF(C2=\"PGD\",30%,IF(C2=\"TP\",20%,0)))*F2`, với `F2` là ô lương."],
              ["Kiểm tra một dòng", "Giám đốc hệ số 4,5: lương 2 050 000 × 4,5 = 9 225 000 đ; phụ cấp 40% = 3 690 000 đ."],
            ]}
            answer="Lương 9 225 000 đ, phụ cấp 3 690 000 đ (với GD, hệ số 4,5)"
          />
          <Bai
            title="Bài IV.3f · công nhân theo số sản phẩm"
            source={TH}
            problem="Loại A: từ 58 sản phẩm, 45 000 đ/sp, thưởng 10%. Loại B: 52–57 sp, 40 000 đ/sp, thưởng 8%. Loại C: từ 51 sp trở xuống, 38 000 đ/sp, thưởng 5%. Số sản phẩm ở `C2`. Tính loại, tiền công, thưởng, cộng lĩnh; tổng hợp theo từng đội."
            steps={[
              ["Loại", "`=IF(C2>=58,\"A\",IF(C2>=52,\"B\",\"C\"))`."],
              ["Tiền công", "`=C2*IF(D2=\"A\",45000,IF(D2=\"B\",40000,38000))`. Cách gọn hơn: lập bảng phụ loại–đơn giá–thưởng ở `K2:M4`, dùng `=C2*VLOOKUP(D2,$K$2:$M$4,2,0)`."],
              ["Thưởng và cộng lĩnh", "Thưởng `=E2*VLOOKUP(D2,$K$2:$M$4,3,0)`; cộng lĩnh `=E2+F2`. Ví dụ 55 sp: loại B, tiền công 2 200 000 đ, thưởng 176 000 đ, cộng 2 376 000 đ."],
              ["Theo đội", "Tổng sản phẩm đội 1: `=SUMIF($B$2:$B$30,\"Đội 1\",C$2:C$30)`; kéo sang phải cho các cột tiền. Trích danh sách loại A: `Data → Filter` cột Loại."],
            ]}
            answer="55 sp → loại B, cộng lĩnh 2 376 000 đ"
          />
          <Bai
            title="Bài IV.3g · biểu đồ tuyển sinh"
            source={TH}
            problem="Bảng số liệu tuyển sinh 5 ngành (CNTT, ĐT-TT, Đ-ĐT, QTKD, KT) qua các năm 2008–2013. Lập biểu đồ so sánh."
            steps={[
              ["Chọn dữ liệu", "Bôi đen cả hàng tiêu đề năm và cột tên ngành."],
              ["Chọn loại", "So sánh nhiều ngành qua nhiều năm: **biểu đồ cột nhóm** (Clustered Column) hoặc **biểu đồ đường** để thấy xu hướng. Biểu đồ tròn chỉ hợp với cơ cấu một năm."],
              ["Hoàn thiện", "Thêm tiêu đề, tên trục (Năm, Số sinh viên), chú thích; nếu trục ngang lại là ngành thì bấm `Switch Row/Column`."],
            ]}
            answer="Biểu đồ cột nhóm, trục ngang là năm, mỗi ngành một màu"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 5",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("th1-c5-q1", "`D3` chứa `=B3*$C$1`. Sao chép sang `D7`, công thức thành",
              ["`=B7*$C$1`", "`=B7*$C$5`", "`=B3*$C$1`", "`=D7*$C$1`"],
              0, "B3 tương đối nên tăng 4 hàng; $C$1 tuyệt đối giữ nguyên."),
            q("th1-c5-q2", "`=ROUND(1234.567,-2)` cho kết quả",
              ["1234.57", "1200", "1234.6", "1300"],
              1, "n âm: làm tròn sang trái dấu thập phân, đến hàng trăm."),
            q("th1-c5-q3", "`=MID(\"PTIT2026\",5,2)` cho",
              ["\"20\"", "\"T2\"", "\"26\"", "\"IT\""],
              0, "Bắt đầu từ ký tự thứ 5 (\"2\"), lấy 2 ký tự."),
            q("th1-c5-q4", "Hàm đếm số ô **khác rỗng** trong vùng",
              ["`COUNT`", "`COUNTA`", "`COUNTIF`", "`SUM`"],
              1, "`COUNT` chỉ đếm ô chứa số."),
            q("th1-c5-q5", "VLOOKUP với kiểu tìm 0 không tìm thấy giá trị thì trả về",
              ["`#VALUE!`", "`#NAME?`", "`#N/A`", "`0`"],
              2, "#N/A: không có giá trị."),
            q("th1-c5-q6", "`=IF(AND(5>3,2>4),\"X\",\"Y\")` cho",
              ["X", "Y", "TRUE", "FALSE"],
              1, "2>4 sai nên AND sai."),
            q("th1-c5-q7", "Lặp lại hàng tiêu đề trên mọi trang in đặt ở",
              ["Page Setup → Sheet → Rows to repeat at top", "Insert → Header", "Data → Filter", "View → Freeze Panes"],
              0, "Freeze Panes chỉ cố định khi xem trên màn hình, không ảnh hưởng bản in."),
          ]}
        />
      ),
    },
  ],
};
