import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { ExamQ } from "./exam";

/**
 * Chương 4 theo slide `daiso4.pptx` (38 slide). Công thức trên slide là ảnh nên phần
 * ví dụ tính toán là "Ví dụ minh họa" tự soạn, đã kiểm lại bằng máy.
 */
const SRC = "daiso4.pptx";

export const ds4: LectureChapter = {
  subject: "dai-so",
  slug: "chuong-4",
  number: 4,
  title: "Hệ phương trình tuyến tính",
  sections: [
    {
      id: "ton-tai",
      part: 1,
      kicker: `Mục 4.1–4.2 · ${SRC} slide 3–11`,
      title: "Ba cách viết hệ và định lý Kronecker–Capelli",
      navTitle: "4.1–4.2 Tồn tại nghiệm",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương này gom mọi thứ của chương 2 và 3 lại để trả lời hai câu hỏi: hệ có nghiệm không, và giải thế nào (slide 9). Đề 101 có 6 câu (4, 5, 7, 8, 24, 30). Gần như tất cả quy về **so sánh hạng**, nên chỉ cần thuộc bảng ở cuối mục này.`}</T>
          </Box>
          <Box kind="def" title="Hệ $m$ phương trình, $n$ ẩn" source={`${SRC} · slide 4–8`}>
            <MD>{String.raw`\begin{cases} a_{11}x_1 + \dots + a_{1n}x_n = b_1 \\ \quad\vdots \\ a_{m1}x_1 + \dots + a_{mn}x_n = b_m \end{cases} \iff AX = B \iff x_1 v_1 + \dots + x_n v_n = b`}</MD>
            <UL
              items={[
                String.raw`$A$ là ma trận hệ số ($m \times n$), $\tilde{A} = (A \mid B)$ là ma trận **bổ sung** (thêm cột vế phải).`,
                String.raw`Dạng véc tơ: $v_j$ là cột thứ $j$ của $A$. Hệ có nghiệm $\iff b \in \operatorname{span}\{v_1, \dots, v_n\}$.`,
                String.raw`Hệ **thuần nhất** khi mọi $b_i = 0$.`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Định lý 4.1 · Kronecker–Capelli" source={`${SRC} · slide 10`}>
            <MD>{String.raw`\text{Hệ có nghiệm} \iff r(A) = r(\tilde{A})`}</MD>
          </Box>
          <Box kind="formula" title="Bảng biện luận số nghiệm ($n$ là số ẩn)">
            <MD>{String.raw`\begin{array}{l|l}
r(A) < r(\tilde{A}) & \text{vô nghiệm} \\
r(A) = r(\tilde{A}) = n & \text{nghiệm duy nhất} \\
r(A) = r(\tilde{A}) = r < n & \text{vô số nghiệm, phụ thuộc } n - r \text{ tham số}
\end{array}`}</MD>
            <T>{String.raw`Số tham số là $n - r$: lấy **số ẩn** trừ hạng, không phải số phương trình trừ hạng.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "cramer",
      part: 1,
      kicker: `Mục 4.3–4.4 · ${SRC} slide 12–18`,
      title: "Hệ Cramer: công thức định thức và ma trận nghịch đảo",
      navTitle: "4.3–4.4 Cramer",
      body: (
        <>
          <Box kind="theorem" title="Định lý 4.2 · quy tắc Cramer" source={`${SRC} · slide 12–13`}>
            <T>{String.raw`Hệ $n$ phương trình, $n$ ẩn với $\det A \neq 0$ gọi là **hệ Cramer**; nó có nghiệm duy nhất`}</T>
            <MD>{String.raw`x_i = \frac{D_i}{D}, \qquad D = \det A`}</MD>
            <T>{String.raw`$D_i$ là định thức của $A$ khi thay **cột thứ $i$** bằng cột vế phải. Lý do: $\det A \neq 0$ nên các cột $v_1, \dots, v_n$ là một cơ sở, và $b$ biểu diễn duy nhất theo cơ sở đó.`}</T>
          </Box>
          <Box kind="theorem" title="Định lý 4.3 · dạng ma trận" source={`${SRC} · slide 16`}>
            <MD>{String.raw`AX = B,\ \det A \neq 0 \Rightarrow X = A^{-1}B`}</MD>
          </Box>
          <Example
            title="Ví dụ minh họa · Cramer"
            source="tự soạn"
            problem={<T>{String.raw`Giải $\begin{cases} 2x + y = 5 \\ x - 3y = -1 \end{cases}$`}</T>}
            steps={[
              <Step key="1" title="Ba định thức">
                <MD>{String.raw`D = \begin{vmatrix}2&1\\1&-3\end{vmatrix} = -7,\quad D_x = \begin{vmatrix}5&1\\-1&-3\end{vmatrix} = -14,\quad D_y = \begin{vmatrix}2&5\\1&-1\end{vmatrix} = -7`}</MD>
              </Step>,
            ]}
            answer="$x = 2$, $y = 1$"
          />
          <Box kind="trap" title="Khi $\det A = 0$">
            <T>{String.raw`Quy tắc Cramer **không** áp dụng được, và $\det A = 0$ chưa cho biết hệ vô nghiệm hay vô số nghiệm. Phải thay giá trị tham số vào rồi so sánh $r(A)$ với $r(\tilde{A})$ (slide 15, Ví dụ 4.4 làm đúng như vậy cho từng giá trị làm định thức bằng $0$).`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "gauss",
      part: 1,
      kicker: `Mục 4.5 · ${SRC} slide 19–24`,
      title: "Phương pháp khử Gauss",
      navTitle: "4.5 Khử Gauss",
      body: (
        <>
          <Box kind="formula" title="Thuật toán" source={`${SRC} · slide 19–22`}>
            <UL
              ordered
              items={[
                String.raw`Viết ma trận bổ sung $\tilde{A}$. Chỉ dùng **biến đổi theo hàng**: đổi chỗ hai hàng, nhân hàng với số khác 0, cộng vào một hàng bội của hàng khác. Hệ mới tương đương hệ cũ.`,
                "Đưa về bậc thang. Nếu có hàng $(0 \\ \\dots \\ 0 \\mid c)$ với $c \\neq 0$: vô nghiệm.",
                "Còn lại: ẩn ứng với cột có phần tử đầu hàng là ẩn chính, các ẩn khác là tham số tự do; giải ngược từ dưới lên.",
              ]}
            />
          </Box>
          <Box kind="trap" title="Không biến đổi theo cột">
            <T>{String.raw`Biến đổi cột làm đổi tên ẩn, còn cột vế phải mà dính vào thì sai hẳn. Tìm hạng thì được dùng cả hàng lẫn cột; giải hệ thì chỉ dùng hàng.`}</T>
          </Box>
          <Example
            title="Ví dụ minh họa · biện luận bằng Gauss"
            source="tự soạn, dạng như Ví dụ 4.8"
            problem={<T>{String.raw`Biện luận theo $m$: $\begin{cases} x + 2y - z = 1 \\ 2x + 5y + z = 3 \\ x + 3y + 2z = m \end{cases}$`}</T>}
            steps={[
              <Step key="1" title="$H_2 - 2H_1$, $H_3 - H_1$, rồi $H_3 - H_2$">
                <MD>{String.raw`\left(\begin{array}{ccc|c}1&2&-1&1\\0&1&3&1\\0&1&3&m-1\end{array}\right) \to \left(\begin{array}{ccc|c}1&2&-1&1\\0&1&3&1\\0&0&0&m-2\end{array}\right)`}</MD>
              </Step>,
              <Step key="2" title="So sánh hạng">
                <T>{String.raw`$r(A) = 2$. Nếu $m \neq 2$ thì $r(\tilde{A}) = 3$: vô nghiệm. Nếu $m = 2$: vô số nghiệm, $3 - 2 = 1$ tham số. Đặt $z = t$: $y = 1 - 3t$, $x = 1 - 2y + z = -1 + 7t$.`}</T>
              </Step>,
            ]}
            answer="$m \neq 2$: vô nghiệm; $m = 2$: $(x, y, z) = (-1 + 7t,\ 1 - 3t,\ t)$"
          />
        </>
      ),
    },
    {
      id: "thuan-nhat",
      part: 1,
      kicker: `Mục 4.6 · ${SRC} slide 25–37`,
      title: "Hệ thuần nhất và cấu trúc tập nghiệm",
      navTitle: "4.6 Hệ thuần nhất",
      body: (
        <>
          <Box kind="theorem" title="Định lý 4.5" source={`${SRC} · slide 25–27`}>
            <T>{String.raw`Hệ thuần nhất $AX = 0$ ($n$ ẩn) luôn có nghiệm tầm thường $X = 0$.`}</T>
            <UL
              items={[
                String.raw`Chỉ có nghiệm tầm thường $\iff r(A) = n$. Với $A$ vuông: $\iff \det A \neq 0$.`,
                String.raw`Nếu $r(A) = p < n$ thì tập nghiệm là **không gian con $n - p$ chiều** của $\mathbb{R}^n$.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Hai hệ quả dùng ngay trong đề">
            <UL
              items={[
                String.raw`Hệ vuông thuần nhất có nghiệm **không tầm thường** $\iff \det A = 0$.`,
                String.raw`Số phương trình ít hơn số ẩn ($m < n$) thì $r(A) \le m < n$: luôn có vô số nghiệm.`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Định lý 4.6 · nghiệm riêng cộng nghiệm thuần nhất" source={`${SRC} · slide 35`}>
            <T>{String.raw`Nếu $X_0$ là một nghiệm của $AX = B$ thì mọi nghiệm có dạng $X = X_0 + Y$, với $Y$ chạy qua nghiệm của hệ thuần nhất $AY = 0$. Ở ví dụ mục 4.5: $X_0 = (-1, 1, 0)$ và $Y = t(7, -3, 1)$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "de-bien-luan",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 4 và 8: biện luận có tham số",
      navTitle: "Đề 101: câu 4, 8",
      body: (
        <>
          <ExamQ
            n={4}
            topic="số nghiệm theo $m$"
            from="áp dụng 4.2, 4.3"
            stem={String.raw`Cho hệ $\begin{cases} x + y - z = 1 \\ 2x + 3y + mz = 3 \\ x + my + 3z = 2 \end{cases}$. Khẳng định nào đúng?`}
            opts={[
              String.raw`Nếu $m \neq 2$ và $m \neq 3$ thì hệ có nghiệm duy nhất.`,
              "Nếu $m = 2$ thì hệ vô nghiệm.",
              "Nếu $m = 3$ thì hệ có vô số nghiệm.",
              String.raw`Nếu $m \neq 2$ và $m \neq -3$ thì hệ có nghiệm duy nhất.`,
            ]}
            steps={[
              ["Định thức", String.raw`$\det A = 1(9 - m^2) - 1(6 - m) - (2m - 3) = 6 - m - m^2 = -(m - 2)(m + 3)$. Khác $0$ khi $m \neq 2, -3$: hệ Cramer, nghiệm duy nhất. Vậy D đúng, C sai.`],
              ["$m = 2$", String.raw`$H_2 - 2H_1$ và $H_3 - H_1$ đều cho $(0, 1, 4 \mid 1)$: $r(A) = r(\tilde{A}) = 2 < 3$, vô số nghiệm. B sai.`],
              ["$m = -3$", String.raw`$H_2 - 2H_1 = (0, 1, -1 \mid 1)$, $H_3 - H_1 = (0, -4, 4 \mid 1)$, cộng 4 lần hàng trên được $(0, 0, 0 \mid 5)$: vô nghiệm. Nên A sai (A cho cả $m = -3$ là có nghiệm).`],
            ]}
            answer="Chọn D"
          />
          <ExamQ
            n={8}
            topic="điều kiện có nghiệm theo vế phải"
            from="áp dụng Định lý 4.1"
            stem={String.raw`Cho hệ $\begin{cases} x + y - 5z = a \\ -2x + 2y + 2z = b \\ -x + 3y - 3z = c \end{cases}$. Điều kiện cần và đủ để hệ có nghiệm là`}
            opts={[String.raw`$3a - b + c = 0$`, String.raw`$a + b - c = 0$`, String.raw`$a + b - c \neq 0$`, String.raw`$3a - b + c \neq 0$`]}
            steps={[
              ["Khử trên ma trận bổ sung", String.raw`$H_2 + 2H_1$: $(0, 4, -8 \mid b + 2a)$; $H_3 + H_1$: $(0, 4, -8 \mid c + a)$; lấy hàng 3 trừ hàng 2: $(0, 0, 0 \mid c - a - b)$.`],
              ["So sánh hạng", String.raw`$r(A) = 2$, nên cần $r(\tilde{A}) = 2$, tức $c - a - b = 0$.`],
            ]}
            answer="$a + b - c = 0$, chọn B"
          />
        </>
      ),
    },
    {
      id: "de-so-nghiem",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 5, 7, 24 và 30: đếm nghiệm",
      navTitle: "Đề 101: câu 5, 7, 24, 30",
      body: (
        <>
          <ExamQ
            n={5}
            topic="nghiệm không tầm thường"
            from="áp dụng Định lý 4.5"
            stem={String.raw`Với giá trị nào của $a$ thì hệ $\begin{cases} x + y - z = 0 \\ 2x + 4y + az = 0 \\ 3x + 11y + z = 0 \end{cases}$ có nghiệm không tầm thường?`}
            opts={[String.raw`$a \neq -1$`, "$a = 1$", "$a = -1$", String.raw`$a \neq 1$`]}
            steps={[
              ["Hệ vuông thuần nhất: cần $\\det A = 0$", String.raw`$\det A = 1(4 - 11a) - 1(2 - 3a) - (22 - 12) = -8 - 8a$.`],
            ]}
            answer="$-8(a + 1) = 0 \iff a = -1$, chọn C"
          />
          <ExamQ
            n={7}
            topic="số tham số"
            from="áp dụng 4.2"
            stem={String.raw`Hệ có ma trận hệ số $A$ cỡ $5 \times 7$ và $r(A) = r(\tilde{A}) = 4$. Khẳng định nào đúng?`}
            opts={["Vô số nghiệm phụ thuộc 4 tham số.", "Nghiệm duy nhất.", "Vô số nghiệm phụ thuộc 3 tham số.", "Vô số nghiệm phụ thuộc 1 tham số."]}
            steps={[["Số ẩn là số cột", String.raw`$A$ cỡ $5 \times 7$ nên có $n = 7$ ẩn. Hạng bằng nhau nên có nghiệm, số tham số $7 - 4 = 3$. (Lấy $5 - 4 = 1$ là nhầm số phương trình với số ẩn.)`]]}
            answer="Chọn C"
          />
          <ExamQ
            n={24}
            topic="thuần nhất, ít phương trình"
            from="áp dụng Định lý 4.5"
            stem="Hệ thuần nhất gồm 3 phương trình, 6 ẩn. Khẳng định nào đúng?"
            opts={["Hệ có vô số nghiệm.", "Không đủ thông tin để kết luận.", "Hệ có nghiệm duy nhất.", "Hệ vô nghiệm."]}
            steps={[["", String.raw`Hệ thuần nhất luôn có nghiệm. $r(A) \le 3 < 6$, nên nghiệm phụ thuộc ít nhất $3$ tham số.`]]}
            answer="Chọn A"
          />
          <ExamQ
            n={30}
            topic="hệ 3 phương trình, 4 ẩn"
            from="áp dụng 4.5"
            stem={String.raw`Cho hệ $\begin{cases} x + y - z + t = 1 \\ 2x + y + 2z - 3t = -1 \\ z + 3t = 2 \end{cases}$. Khẳng định nào đúng?`}
            opts={["Vô số nghiệm phụ thuộc 1 tham số.", "Vô số nghiệm phụ thuộc 2 tham số.", "Nghiệm duy nhất.", "Vô nghiệm."]}
            steps={[
              ["Đưa về bậc thang", String.raw`$H_2 - 2H_1 = (0, -1, 4, -5 \mid -3)$. Hàng 3 là $(0, 0, 1, 3 \mid 2)$. Ba hàng đã bậc thang, không có hàng $(0 \dots 0 \mid c \neq 0)$.`],
              ["Đếm", String.raw`$r(A) = r(\tilde{A}) = 3$, có $4$ ẩn, nên $4 - 3 = 1$ tham số ($t$ tự do).`],
            ]}
            answer="Chọn A"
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
            q("ds-c4-q1", String.raw`Hệ $AX = B$ có $r(A) = 2$, $r(\tilde{A}) = 3$. Hệ`,
              ["Vô nghiệm", "Có nghiệm duy nhất", "Vô số nghiệm", "Chưa kết luận được"],
              0, "Kronecker–Capelli: hạng khác nhau thì vô nghiệm."),
            q("ds-c4-q2", String.raw`Hệ 4 phương trình, 4 ẩn có $\det A = 5$. Hệ`,
              ["Vô nghiệm", "Có nghiệm duy nhất", "Vô số nghiệm", "Tùy vế phải"],
              1, "Hệ Cramer luôn có nghiệm duy nhất, với mọi vế phải."),
            q("ds-c4-q3", String.raw`Với hệ Cramer, $x_2 = \frac{D_2}{D}$ trong đó $D_2$ là định thức khi`,
              ["Bỏ cột 2", "Thay hàng 2 bằng vế phải", "Thay cột 2 bằng vế phải", "Bỏ hàng 2"],
              2, "Thay cột của ẩn cần tìm bằng cột vế phải."),
            q("ds-c4-q4", String.raw`Hệ thuần nhất $AX = 0$ với $A$ cỡ $4 \times 6$, $r(A) = 4$. Số chiều không gian nghiệm là`,
              ["0", "2", "4", "6"],
              1, String.raw`$n - r = 6 - 4 = 2$.`),
            q("ds-c4-q5", String.raw`Tìm $m$ để $\begin{cases} x + my = 0 \\ mx + y = 0 \end{cases}$ có nghiệm không tầm thường.`,
              ["$m = 0$", String.raw`$m = \pm 1$`, String.raw`$m \neq \pm 1$`, "Mọi $m$"],
              1, String.raw`$\det = 1 - m^2 = 0$.`),
            q("ds-c4-q6", String.raw`$X_0$ là một nghiệm của $AX = B$. Mọi nghiệm của hệ có dạng`,
              [String.raw`$X_0 + Y$, $Y$ là nghiệm của $AY = 0$`, String.raw`$X_0 \cdot Y$`, String.raw`$tX_0$, $t \in \mathbb{R}$`, String.raw`$X_0 + B$`],
              0, "Định lý 4.6."),
          ]}
        />
      ),
    },
  ],
};
