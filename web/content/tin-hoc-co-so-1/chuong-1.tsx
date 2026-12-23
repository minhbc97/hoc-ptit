import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, SLIDE } from "./bai";

/** Chương 1 theo slide "Chương 1 – Máy tính" của ThS. Trương Thị Tú Oanh. */
const S = SLIDE("Chương 1");

export const th1: LectureChapter = {
  subject: "tin-hoc-co-so-1",
  slug: "chuong-1",
  number: 1,
  title: "Tổng quan về máy tính và các khái niệm",
  sections: [
    {
      id: "thong-tin",
      part: 1,
      kicker: "Mục 1 · Thông tin và xử lý thông tin",
      title: "Dữ liệu, thông tin và lịch sử máy tính",
      navTitle: "1. Thông tin, lịch sử",
      body: (
        <>
          <Box kind="teacher">
            <T>{"Chương 1 là chương duy nhất có phần **tính toán**: đổi hệ đếm và đơn vị đo thông tin. Phần còn lại là khái niệm, chỉ cần nắm định nghĩa và phân loại. Các chương 2–6 là thao tác trên Windows và Office: đọc để biết tên lệnh, nhưng học thật bằng cách mở máy làm theo."}</T>
          </Box>
          <Box kind="def" title="Dữ liệu, thông tin, hệ thống thông tin" source={S}>
            <UL
              items={[
                "**Dữ liệu** (data): sự kiện thô, rời rạc, được đưa vào máy tính qua tác vụ nhập.",
                "**Thông tin** (information): dữ liệu **đã được xử lý**, ở dạng có ý nghĩa, giúp con người hiểu biết thêm.",
                "**Hệ thống thông tin**: ghi nhận dữ liệu, xử lý để tạo ra thông tin hoặc dữ liệu mới.",
                "Quy trình xử lý: **Nhập → Xử lý → Xuất**, đầy đủ thì thêm lưu trữ tạm thời (RAM) và lâu dài (ổ đĩa).",
              ]}
            />
          </Box>
          <Box kind="formula" title="Năm thế hệ máy tính" source={S}>
            <UL
              items={[
                "**Thế hệ 1** (1943–1956): đèn điện tử chân không. ENIAC dùng hệ thập phân; kiến trúc **von Neumann** ra đời, là nền của máy tính ngày nay.",
                "**Thế hệ 2** (1956–1963): transistor (bóng bán dẫn, Bell Labs 1947).",
                "**Thế hệ 3** (1964–1971): mạch tích hợp IC (IBM System/360).",
                "**Thế hệ 4** (1971–nay): mạch tích hợp mật độ siêu cao VLSI; bộ vi xử lý Intel 4004 (1971), IBM PC 5150 (1981): ra đời máy tính cá nhân.",
                "**Thế hệ 5**: máy tính thông minh, xử lý song song, trí tuệ nhân tạo; đang nghiên cứu máy tính lượng tử.",
              ]}
            />
          </Box>
          <Box kind="trap" title="Lỗi nhỏ trên slide">
            <T>{"Slide ghi \"Bộ xử lý 4040 của Intel năm 1971\": bộ vi xử lý đầu tiên năm 1971 là **Intel 4004** (4040 là bản kế tiếp năm 1974). \"Định luật more\" trên slide là **định luật Moore**: số transistor trên chip tăng gấp đôi khoảng mỗi hai năm."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "cau-truc",
      part: 1,
      kicker: "Mục 2 · Cấu trúc máy tính",
      title: "Phần cứng, phần mềm và bộ nhớ",
      navTitle: "2. Cấu trúc máy tính",
      body: (
        <>
          <Box kind="def" title="Ba khái niệm dễ lẫn" source={S}>
            <UL
              items={[
                "**Kiến trúc máy tính**: các thành phần phần cứng và **kết nối** giữa chúng (gồm tổ chức máy tính, kiến trúc tập lệnh, thiết kế hệ thống).",
                "**Tổ chức máy tính**: các thành phần phần cứng và **chức năng** của chúng (khối xử lý trung tâm, bộ nhớ chính, tổ chức vào ra).",
                "**Cấu trúc máy tính**: tạo ra các thiết bị cụ thể (bàn phím, chuột, CPU, mainboard, RAM...).",
              ]}
            />
          </Box>
          <Box kind="def" title="Ba thành phần của tổ chức máy tính" source={S}>
            <UL
              ordered
              items={[
                "**Khối điều khiển trung tâm (CPU)**: đọc lệnh từ bộ nhớ chính, giải mã, thi hành, điều khiển toàn hệ thống.",
                "**Bộ nhớ chính**: lưu lệnh và dữ liệu của chương trình đang chạy.",
                "**Tổ chức vào ra**: giao diện ghép nối thiết bị ngoại vi.",
              ]}
            />
            <T>{"Phần cứng chia theo chức năng: thiết bị **nhập** (bàn phím, chuột, máy quét, micro), **xử lý** (CPU, mainboard), **lưu trữ**, **xuất** (màn hình, máy in, loa, máy chiếu). Phần mềm gồm **phần mềm hệ thống** (hệ điều hành, tiện ích) và **phần mềm ứng dụng** (văn phòng, đồ họa...)."}</T>
          </Box>
          <Box kind="formula" title="RAM, ROM và bộ nhớ ngoài" source={S}>
            <MD>{String.raw`\begin{array}{l|l|l}
& \text{Đặc điểm} & \text{Mất điện} \\ \hline
\text{RAM} & \text{đọc/ghi, truy cập ngẫu nhiên, lưu dữ liệu đang dùng} & \text{mất} \\
\text{ROM (BIOS)} & \text{chỉ đọc, nạp sẵn từ nhà sản xuất} & \text{không mất} \\
\text{Bộ nhớ ngoài} & \text{HDD, SSD, USB: dung lượng lớn, chậm} & \text{không mất}
\end{array}`}</MD>
            <T>{"\"Truy cập ngẫu nhiên\" nghĩa là thời gian đọc/ghi mọi ô nhớ như nhau, không phải đi tuần tự. Bộ nhớ ngoài nối với hệ thống như một thiết bị vào ra."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "he-dem",
      part: 1,
      kicker: "Mục 3 · Biểu diễn thông tin trong máy tính",
      title: "Hệ đếm và đơn vị đo thông tin",
      navTitle: "3. Hệ đếm",
      body: (
        <>
          <Box kind="def" title="Hệ đếm cơ số b" source={S}>
            <MD>{String.raw`X_b = a_na_{n-1}\dots a_1a_0 = a_n b^n + a_{n-1}b^{n-1} + \dots + a_1b + a_0`}</MD>
            <T>{"Hệ 10: chữ số 0–9. Hệ 2: 0, 1 (mỗi chữ số là một **bit**). Hệ 16: 0–9 và A=10, B=11, C=12, D=13, E=14, F=15. Máy tính dùng hệ 2 vì transistor có hai trạng thái bật (1) và tắt (0)."}</T>
          </Box>
          <Box kind="formula" title="Ba quy tắc đổi" source={S}>
            <UL
              ordered
              items={[
                "**Hệ b → hệ 10**: khai triển theo công thức trên rồi cộng.",
                "**Hệ 10 → hệ b, phần nguyên**: chia liên tiếp cho b đến khi thương bằng 0; đọc các số dư **từ dưới lên**.",
                "**Hệ 10 → hệ b, phần lẻ**: nhân liên tiếp phần lẻ với b; lấy phần nguyên của từng kết quả, đọc **từ trên xuống**.",
              ]}
            />
            <T>{"Hệ 16 ↔ hệ 2 đổi thẳng, không qua hệ 10: vì $16 = 2^4$, mỗi chữ số hex ứng với đúng **4 bit**. Đổi giữa hai hệ bất kỳ khác: đi qua hệ 10."}</T>
          </Box>
          <Box kind="formula" title="Mã ký tự và đơn vị đo" source={S}>
            <T>{"Ký tự được mã hóa bằng bảng mã **ASCII** (7 bit, lưu trong 8 bit). Đơn vị: 1 byte = 8 bit; từ KB trở lên mỗi bậc gấp $2^{10} = 1024$ lần:"}</T>
            <MD>{String.raw`1\,\text{KB} = 1024\,\text{B},\quad 1\,\text{MB} = 1024\,\text{KB},\quad 1\,\text{GB} = 1024\,\text{MB},\quad 1\,\text{TB} = 1024\,\text{GB},\quad 1\,\text{PB} = 1024\,\text{TB}`}</MD>
          </Box>
          <Box kind="trap" title="Lỗi trên slide">
            <T>{"Slide ghi $\\text{A01}_{16} = 2567_{10}$. Tính lại: $10 \\cdot 16^2 + 0 \\cdot 16 + 1 = 2561$. Kết quả đúng là **2561**."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "thuat-toan",
      part: 1,
      kicker: "Mục 4 · Thuật toán",
      title: "Thuật toán và ba cách biểu diễn",
      navTitle: "4. Thuật toán",
      body: (
        <>
          <Box kind="def" title="Thuật toán (giải thuật)" source={S}>
            <T>{"Tập **hữu hạn** các hướng dẫn **rõ ràng** để giải một lớp bài toán hoặc thực hiện một phép tính. Ba cách biểu diễn: **ngôn ngữ tự nhiên** (dễ viết, dài dòng, dễ hiểu nhầm), **mã giả** (mượn cú pháp ngôn ngữ lập trình: xử lý, rẽ nhánh, lặp), **lưu đồ** (sơ đồ khối)."}</T>
          </Box>
          <Box kind="formula" title="Các khối trong lưu đồ" source={S}>
            <UL
              items={[
                "Hình **ô-van**: BEGIN / END.",
                "Hình **bình hành**: nhập / xuất (INPUT / OUTPUT).",
                "Hình **chữ nhật**: lệnh tuần tự (gán, tính toán).",
                "Hình **thoi**: điều kiện, có hai nhánh YES / NO.",
                "**Mũi tên**: hướng đi của thuật toán.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Ví dụ trên slide: giải phương trình bậc hai" source={S}>
            <UL
              ordered
              items={[
                "Nếu $a = 0$: phương trình $bx + c = 0$. Nếu $b = 0$: $c = 0$ thì vô số nghiệm, $c \\ne 0$ thì vô nghiệm. Nếu $b \\ne 0$: $x = -c/b$.",
                "Nếu $a \\ne 0$: tính $\\Delta = b^2 - 4ac$. $\\Delta > 0$: hai nghiệm $x_{1,2} = \\frac{-b \\mp \\sqrt{\\Delta}}{2a}$. $\\Delta = 0$: nghiệm kép $x = \\frac{-b}{2a}$. $\\Delta < 0$: vô nghiệm.",
              ]}
            />
          </Box>
          <Box kind="trap" title="Hai lỗi trong ví dụ của slide">
            <T>{"Slide ghi nghiệm phương trình bậc nhất là $x = -b/c$; đúng phải là $x = -c/b$. Slide ghi nghiệm kép `x = -b/2*a`: viết như vậy trong máy tính sẽ hiểu thành $\\frac{-b}{2} \\cdot a$; phải có ngoặc `-b/(2*a)`."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "mang",
      part: 1,
      kicker: "Mục 5–6 · Mạng máy tính, Internet",
      title: "Mạng máy tính và Internet",
      navTitle: "5–6. Mạng, Internet",
      body: (
        <>
          <Box kind="def" title="Mạng máy tính" source={S}>
            <T>{"Các máy tính kết nối với nhau qua thiết bị mạng và phương tiện truyền thông (giao thức, môi trường truyền dẫn) theo một cấu trúc để trao đổi thông tin. Mô hình tham chiếu: **OSI** (7 tầng) và **TCP/IP**."}</T>
          </Box>
          <Box kind="formula" title="Phân loại theo phạm vi" source={S}>
            <UL
              items={[
                "**LAN** (mạng nội bộ): phòng, nhà, trường; cáp LAN hoặc Wi-Fi; cần card mạng (NIC), switch, địa chỉ IP (IPv4/IPv6).",
                "**MAN** (mạng đô thị): khoảng 5–50 km, một thành phố.",
                "**WAN** (mạng diện rộng): doanh nghiệp nhiều chi nhánh, nối nhiều LAN/MAN qua đường truyền viễn thông.",
                "**Intranet**: mạng riêng của một tổ chức, dùng công nghệ Internet. **Internet**: mạng máy tính toàn cầu, truy cập công cộng.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Mô hình (topology) và thiết bị" source={S}>
            <T>{"Topology: **hình sao** (star), **tuyến** (bus), **vòng** (ring), **lưới/kết hợp** (mesh), kết nối đầy đủ. Thiết bị theo tầng OSI: Repeater, Hub (tầng 1); Switch, Bridge (tầng 2); Router (tầng 3); Gateway (nối các mạng khác giao thức)."}</T>
          </Box>
          <Box kind="def" title="Dịch vụ Internet" source={S}>
            <T>{"WWW (duyệt web), tìm kiếm thông tin, thư điện tử, truyền tệp, trò chuyện trực tuyến, học tập từ xa..."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Ví dụ trên slide, giải chi tiết",
      title: "Đổi hệ đếm",
      navTitle: "Bài tập hệ đếm",
      body: (
        <>
          <Bai
            title="Bài 1 · nhị phân sang thập phân"
            source={S}
            problem="Đổi $10110_2$ và $1000001_2$ sang hệ 10."
            steps={[
              ["Khai triển theo lũy thừa của 2", "$10110_2 = 1 \\cdot 2^4 + 0 \\cdot 2^3 + 1 \\cdot 2^2 + 1 \\cdot 2 + 0 = 16 + 4 + 2 = 22$."],
              ["Số thứ hai", "$1000001_2 = 2^6 + 2^0 = 64 + 1 = 65$ (đây là mã ASCII của chữ A)."],
            ]}
            answer="$22_{10}$ và $65_{10}$"
          />
          <Bai
            title="Bài 2 · thập phân sang nhị phân và thập lục phân"
            source="Bài luyện tập tự soạn theo quy tắc trên slide"
            problem="Đổi $156_{10}$ sang hệ 2 và hệ 16."
            steps={[
              ["Chia liên tiếp cho 2", "$156 \\to 78$ dư 0; $78 \\to 39$ dư 0; $39 \\to 19$ dư 1; $19 \\to 9$ dư 1; $9 \\to 4$ dư 1; $4 \\to 2$ dư 0; $2 \\to 1$ dư 0; $1 \\to 0$ dư 1."],
              ["Đọc số dư từ dưới lên", "$156_{10} = 10011100_2$."],
              ["Sang hệ 16: nhóm 4 bit từ phải", "$1001\\ 1100 = 9\\ \\text{C}$, nên $156_{10} = 9\\text{C}_{16}$. Kiểm tra: $9 \\cdot 16 + 12 = 156$."],
            ]}
            answer={"$10011100_2 = 9\\text{C}_{16}$"}
          />
          <Bai
            title="Bài 3 · phần lẻ"
            source={S}
            problem="Đổi $0{,}625_{10}$ sang hệ 2."
            steps={[
              ["Nhân liên tiếp với 2", "$0{,}625 \\cdot 2 = 1{,}25$ lấy 1; $0{,}25 \\cdot 2 = 0{,}5$ lấy 0; $0{,}5 \\cdot 2 = 1{,}0$ lấy 1, phần lẻ bằng 0 thì dừng."],
              ["Đọc từ trên xuống", "$0{,}625_{10} = 0{,}101_2$. Kiểm tra: $\\frac12 + \\frac18 = 0{,}625$."],
            ]}
            answer="$0{,}101_2$"
          />
          <Bai
            title="Bài 4 · hệ 16 và hệ 2"
            source={S}
            problem={"Đổi $15\\text{A}_{16}$ sang hệ 2 và $0010\\,1001\\,0001\\,0111_2$ sang hệ 16."}
            steps={[
              ["Mỗi chữ số hex thành 4 bit", "$1 \\to 0001$, $5 \\to 0101$, $\\text{A} \\to 1010$: $15\\text{A}_{16} = 0001\\,0101\\,1010_2$."],
              ["Mỗi nhóm 4 bit thành 1 chữ số hex", "$0010 \\to 2$, $1001 \\to 9$, $0001 \\to 1$, $0111 \\to 7$: kết quả $2917_{16}$."],
            ]}
            answer="$000101011010_2$ và $2917_{16}$"
          />
          <Bai
            title="Bài 5 · số hex dài trên slide"
            source={S}
            problem={"Slide để trống kết quả $\\text{A4B516}_{16} = ?_{10}$."}
            steps={[["Khai triển", "$10 \\cdot 16^5 + 4 \\cdot 16^4 + 11 \\cdot 16^3 + 5 \\cdot 16^2 + 1 \\cdot 16 + 6 = 10\\,485\\,760 + 262\\,144 + 45\\,056 + 1280 + 16 + 6$."]]}
            answer={"$10\\,794\\,262_{10}$"}
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 1",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("th1-c1-q1", "Bộ nhớ nào mất dữ liệu khi mất điện?",
              ["ROM", "RAM", "Ổ cứng SSD", "USB"],
              1, "RAM lưu tạm dữ liệu đang dùng; ROM và bộ nhớ ngoài không mất."),
            q("th1-c1-q2", "$1011_2$ bằng",
              ["9", "11", "13", "10"],
              1, "$8 + 2 + 1 = 11$."),
            q("th1-c1-q3", "$\\text{2F}_{16}$ bằng",
              ["47", "45", "32", "215"],
              0, "$2 \\cdot 16 + 15 = 47$."),
            q("th1-c1-q4", "2 GB bằng bao nhiêu MB?",
              ["2000", "2048", "1024", "20 480"],
              1, "$1\\,\\text{GB} = 1024\\,\\text{MB}$."),
            q("th1-c1-q5", "Trong lưu đồ, khối hình thoi biểu diễn",
              ["Nhập/xuất", "Bắt đầu/kết thúc", "Điều kiện rẽ nhánh", "Lệnh tuần tự"],
              2, "Hình thoi có hai nhánh YES/NO."),
            q("th1-c1-q6", "Thiết bị mạng hoạt động ở tầng 3 (tầng mạng) của OSI là",
              ["Hub", "Switch", "Router", "Repeater"],
              2, "Router định tuyến gói tin theo địa chỉ IP."),
            q("th1-c1-q7", "Máy tính thế hệ thứ hai dùng công nghệ",
              ["Đèn điện tử", "Transistor", "Mạch tích hợp IC", "VLSI"],
              1, "Thế hệ 1 đèn điện tử, 2 transistor, 3 IC, 4 VLSI."),
          ]}
        />
      ),
    },
  ],
};
