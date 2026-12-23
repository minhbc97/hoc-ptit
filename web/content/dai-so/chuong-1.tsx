import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { ExamQ } from "./exam";

/**
 * Chương 1 theo slide `daiso1.pptx` (50 slide). Công thức trên slide là ảnh nên
 * nội dung đối chiếu thêm giáo trình Lê Bá Long, Chương 1 (tr. 5–42), cùng số ví dụ.
 * Ví dụ ghi số là ví dụ của slide; "Ví dụ minh họa" là ví dụ tự soạn thêm.
 */
const SRC = "daiso1.pptx";

export const ds1: LectureChapter = {
  subject: "dai-so",
  slug: "chuong-1",
  number: 1,
  title: "Lôgích mệnh đề, tập hợp, ánh xạ và đại số Boole",
  sections: [
    {
      id: "logic",
      part: 1,
      kicker: `Mục 1.1 · ${SRC} slide 1–5`,
      title: "Lôgích mệnh đề",
      navTitle: "1.1 Lôgích mệnh đề",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương 1 là chương "ngôn ngữ": mệnh đề, tập hợp, ánh xạ. Đề thi luôn có 5–6 câu ở đây (đề 101: câu 1, 19, 23, 26, 35, 38), toàn câu hỏi nhanh nếu nắm chắc định nghĩa. Các chương sau dùng lại liên tục khái niệm đơn ánh, toàn ánh, song ánh.`}</T>
          </Box>
          <T>{String.raw`Mệnh đề là một phán đoán có giá trị **đúng (1)** hoặc **sai (0)**, không có trường hợp thứ ba. Các chữ $p, q, r$ dùng làm biến mệnh đề.`}</T>
          <Box kind="def" title="Năm phép liên kết" source={`${SRC} · slide 2–3`}>
            <MD>{String.raw`\begin{array}{cc|ccccc}
p & q & \overline{p} & p \land q & p \lor q & p \Rightarrow q & p \Leftrightarrow q \\ \hline
1 & 1 & 0 & 1 & 1 & 1 & 1 \\
1 & 0 & 0 & 0 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 & 1 & 1 & 0 \\
0 & 0 & 1 & 0 & 0 & 1 & 1
\end{array}`}</MD>
            <UL
              items={[
                String.raw`Phủ định $\overline{p}$ đổi giá trị; hội $p \land q$ ("và") đúng khi cả hai đúng; tuyển $p \lor q$ ("hoặc") sai khi cả hai sai.`,
                String.raw`Kéo theo $p \Rightarrow q$ **chỉ sai** ở một dòng: $p$ đúng mà $q$ sai. Giả thiết sai thì mệnh đề kéo theo luôn đúng.`,
                String.raw`Tương đương $p \Leftrightarrow q$ đúng khi $p, q$ cùng giá trị.`,
              ]}
            />
          </Box>
          <Box kind="def" title="Hằng đúng và tương đương lôgích" source={`${SRC} · slide 4`}>
            <T>{String.raw`Công thức **hằng đúng** nếu nhận giá trị $1$ với mọi thể hiện của các biến. Khi $A \Leftrightarrow B$ hằng đúng ta viết $A \equiv B$ và nói hai công thức tương đương lôgích. Kiểm tra bằng bảng chân trị: hai cột phải giống hệt nhau.`}</T>
          </Box>
          <Box kind="formula" title="Các tương đương hay gặp trong đề" source={`${SRC} · slide 5`}>
            <MD>{String.raw`\begin{aligned}
&\overline{p \land q} \equiv \overline{p} \lor \overline{q}, \qquad \overline{p \lor q} \equiv \overline{p} \land \overline{q} &&\text{(De Morgan)}\\
&p \Rightarrow q \equiv \overline{p} \lor q \equiv \overline{q} \Rightarrow \overline{p}, \qquad \overline{p \Rightarrow q} \equiv p \land \overline{q}\\
&(p \Rightarrow r) \land (q \Rightarrow r) \equiv (p \lor q) \Rightarrow r\\
&(p \Rightarrow q) \land (p \Rightarrow r) \equiv p \Rightarrow (q \land r)
\end{aligned}`}</MD>
          </Box>
          <Box kind="trap" title="Hai dòng cuối hay bị đánh tráo">
            <T>{String.raw`"$p$ hoặc $q$ đều dẫn tới $r$" là $(p \lor q) \Rightarrow r$, không phải $(p \land q) \Rightarrow r$. "$p$ dẫn tới cả $q$ lẫn $r$" là $p \Rightarrow (q \land r)$, không phải $q \lor r$. Không chắc thì thử một bộ giá trị: chỉ cần một dòng hai vế khác nhau là hai công thức không tương đương.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "tap-hop",
      part: 1,
      kicker: `Mục 1.2–1.3 · ${SRC} slide 6–18`,
      title: "Tập hợp, lượng từ và tích Descartes",
      navTitle: "1.2–1.3 Tập hợp",
      body: (
        <>
          <T>{String.raw`Tập hợp là khái niệm cơ bản, không định nghĩa. Một phần tử bất kỳ hoặc thuộc, hoặc không thuộc tập hợp. Có hai cách cho tập hợp: liệt kê $\{1, 2, 3\}$, hoặc nêu tính chất đặc trưng $\{x \in D \mid S(x)\}$ (miền đúng của hàm mệnh đề $S(x)$).`}</T>
          <Box kind="def" title="Tập con, tập rỗng, tập các tập con" source={`${SRC} · slide 9–10`}>
            <UL
              items={[
                String.raw`$A \subset B$ nếu mọi phần tử của $A$ đều thuộc $B$. $A = B \iff A \subset B$ và $B \subset A$.`,
                String.raw`Tập rỗng $\varnothing$ không có phần tử nào và là tập con của mọi tập.`,
                String.raw`$\mathcal{P}(X)$ là tập **tất cả các tập con** của $X$: $A \in \mathcal{P}(X) \iff A \subset X$. Nếu $X$ có $n$ phần tử thì $\mathcal{P}(X)$ có $2^n$ phần tử.`,
              ]}
            />
          </Box>
          <Box kind="trap" title="Dấu $\in$ và dấu $\subset$">
            <T>{String.raw`$\in$ nối **một phần tử** với một tập; $\subset$ nối **hai tập**. Với $X = \{\varnothing, \{\varnothing\}\}$: cả $\varnothing \in X$ và $\varnothing \subset X$ đều đúng, vì $\varnothing$ vừa là một phần tử của $X$, vừa là tập con của mọi tập. Nhưng $\varnothing \in \{x\}$ thì sai (trừ khi $x = \varnothing$): tập $\{x\}$ chỉ có đúng phần tử $x$.`}</T>
          </Box>
          <Box kind="def" title="Các phép toán" source={`${SRC} · slide 11–13`}>
            <UL
              items={[
                String.raw`Hợp $A \cup B$: thuộc ít nhất một trong hai tập. Giao $A \cap B$: thuộc cả hai.`,
                String.raw`Hiệu $A \setminus B$: thuộc $A$ nhưng không thuộc $B$. Phần bù trong tập phổ dụng $U$: $\overline{B} = U \setminus B$.`,
                String.raw`Tính chất: giao hoán, kết hợp, phân phối $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$, De Morgan $\overline{A \cup B} = \overline{A} \cap \overline{B}$, $\overline{A \cap B} = \overline{A} \cup \overline{B}$.`,
              ]}
            />
          </Box>
          <Box kind="trap" title="Không giản ước được phép hợp">
            <T>{String.raw`$A \cup C = B \cup C$ **không** suy ra $A = B$. Phản ví dụ: $A = \{1\}$, $B = \varnothing$, $C = \{1\}$, khi đó $A \cup C = B \cup C = \{1\}$ nhưng $A \neq B$. Phép giao cũng vậy.`}</T>
          </Box>
          <Box kind="def" title="Lượng từ và phủ định lượng từ" source={`${SRC} · slide 14–15`}>
            <T>{String.raw`$\forall$ đọc là "với mọi", $\exists$ là "tồn tại", $\exists!$ là "tồn tại duy nhất". Khi phủ định, đổi $\forall \leftrightarrow \exists$ và phủ định phần sau:`}</T>
            <MD>{String.raw`\overline{\forall x \in D,\ S(x)} \equiv \exists x \in D,\ \overline{S(x)}, \qquad \overline{\exists x \in D,\ S(x)} \equiv \forall x \in D,\ \overline{S(x)}`}</MD>
            <T>{String.raw`Slide 15 áp dụng cho định nghĩa giới hạn: $\lim x_n = a$ nghĩa là $\forall \varepsilon > 0\ \exists N\ \forall n > N: |x_n - a| < \varepsilon$; phủ định là $\exists \varepsilon > 0\ \forall N\ \exists n > N: |x_n - a| \ge \varepsilon$.`}</T>
          </Box>
          <Box kind="def" title="Tích Descartes" source={`${SRC} · slide 17–18`}>
            <T>{String.raw`$X \times Y = \{(x, y) \mid x \in X, y \in Y\}$. Cặp có thứ tự nên $X \times Y \neq Y \times X$ nói chung (không giao hoán). Viết $X^n$ thay cho $X \times \dots \times X$, ví dụ $\mathbb{R}^3$. Nếu $X, Y$ hữu hạn thì $|X \times Y| = |X| \cdot |Y|$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "anh-xa",
      part: 1,
      kicker: `Mục 1.4 · ${SRC} slide 19–30`,
      title: "Ánh xạ: đơn ánh, toàn ánh, song ánh",
      navTitle: "1.4 Ánh xạ",
      body: (
        <>
          <Box kind="def" title="Ánh xạ" source={`${SRC} · slide 19–20`}>
            <T>{String.raw`Ánh xạ $f: X \to Y$ cho tương ứng **mỗi** $x \in X$ với **một và chỉ một** $y = f(x) \in Y$. Ví dụ 1.17 trên slide chỉ ra hai cách hỏng: có phần tử của $X$ có hai ảnh (vi phạm "duy nhất"), hoặc có phần tử của $X$ không có ảnh (vi phạm "mọi").`}</T>
          </Box>
          <Box kind="def" title="Ba loại ánh xạ" source={`${SRC} · slide 22`}>
            <UL
              items={[
                String.raw`**Đơn ánh**: $x_1 \neq x_2 \Rightarrow f(x_1) \neq f(x_2)$, tương đương $f(x_1) = f(x_2) \Rightarrow x_1 = x_2$.`,
                String.raw`**Toàn ánh**: mọi $y \in Y$ đều là ảnh của ít nhất một $x$, tức $f(X) = Y$.`,
                String.raw`**Song ánh**: vừa đơn ánh vừa toàn ánh: $\forall y \in Y,\ \exists! x \in X: f(x) = y$.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Cách xét nhanh: giải phương trình $f(x) = y$" source={`${SRC} · slide 23`}>
            <T>{String.raw`Coi $x$ là ẩn, $y \in Y$ là tham số:`}</T>
            <UL
              items={[
                String.raw`Với mọi $y$, phương trình có **không quá một** nghiệm trong $X$: đơn ánh.`,
                String.raw`Với mọi $y$, phương trình có **ít nhất một** nghiệm trong $X$: toàn ánh.`,
                String.raw`Với mọi $y$, có **đúng một** nghiệm: song ánh.`,
              ]}
            />
            <T>{String.raw`Với hàm số thực, hàm đơn điệu chặt là song ánh từ tập xác định lên miền giá trị của nó (slide 25).`}</T>
          </Box>
          <Box kind="tip" title="Ví dụ minh họa">
            <UL
              items={[
                String.raw`$f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$: không đơn ánh ($f(-1) = f(1)$), không toàn ánh ($-1$ không có tạo ảnh).`,
                String.raw`$f: [0, +\infty) \to [0, +\infty)$, $f(x) = x^2$: song ánh. Cùng công thức nhưng đổi tập nguồn, tập đích là đổi tính chất.`,
                String.raw`$f: \mathbb{N} \to \mathbb{N}$, $f(n) = 2n$: đơn ánh nhưng không toàn ánh (số lẻ không là ảnh).`,
              ]}
            />
          </Box>
          <Box kind="def" title="Ánh xạ ngược và ánh xạ hợp" source={`${SRC} · slide 27–29`}>
            <UL
              items={[
                String.raw`Chỉ **song ánh** mới có ánh xạ ngược $f^{-1}: Y \to X$, $f^{-1}(y) = x \iff f(x) = y$; $f^{-1}$ cũng là song ánh. Slide 27: $e^x: \mathbb{R} \to (0, +\infty)$ có ngược là $\ln x$. Slide 28: $\sin: [-\frac{\pi}{2}, \frac{\pi}{2}] \to [-1, 1]$ có ngược là $\arcsin$.`,
                String.raw`Hợp $g \circ f: X \to Z$, $(g \circ f)(x) = g(f(x))$: làm $f$ trước, $g$ sau.`,
                String.raw`Ví dụ 1.26: $f(x) = \sin x$, $g(x) = 2x^2 + 4$ cho $g \circ f(x) = 2\sin^2 x + 4$ còn $f \circ g(x) = \sin(2x^2 + 4)$. Phép hợp **không giao hoán**.`,
              ]}
            />
          </Box>
          <Box kind="def" title="Lực lượng" source={`${SRC} · slide 30`}>
            <T>{String.raw`Hai tập cùng lực lượng nếu có song ánh giữa chúng. Tập có $n$ phần tử khi có song ánh từ $\{1, \dots, n\}$ lên nó. Tập cùng lực lượng với $\mathbb{N}$ (hoặc hữu hạn) gọi là **đếm được**: $\mathbb{Z}, \mathbb{Q}$ đếm được, $\mathbb{R}$ thì không.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "boole",
      part: 1,
      kicker: `Mục 1.5 · ${SRC} slide 31–50`,
      title: "Đại số Boole và mạng chuyển mạch",
      navTitle: "1.5 Đại số Boole",
      body: (
        <>
          <Box kind="def" title="Đại số Boole $(B, \lor, \land, ')$" source={`${SRC} · slide 32`}>
            <T>{String.raw`Tập $B \neq \varnothing$ với hai phép hai ngôi $\lor, \land$ và một phép một ngôi $'$ thỏa năm tiên đề:`}</T>
            <UL
              items={[
                String.raw`B1, B2: $\lor, \land$ kết hợp và giao hoán.`,
                String.raw`B3: có $0 \neq 1$ với $a \lor 0 = a$, $a \land 1 = a$.`,
                String.raw`B4: phần tử bù: $a \lor a' = 1$, $a \land a' = 0$.`,
                String.raw`B5: phân phối hai chiều: $a \land (b \lor c) = (a \land b) \lor (a \land c)$ và $a \lor (b \land c) = (a \lor b) \land (a \lor c)$.`,
              ]}
            />
            <T>{String.raw`Ví dụ 1.43: $(\mathcal{P}(X), \cup, \cap, \text{phần bù})$ với $0 = \varnothing$, $1 = X$. Ví dụ 1.44: $B_2 = \{0, 1\}$ với phép toán như bảng chân trị.`}</T>
          </Box>
          <Box kind="formula" title="Tính chất dùng để rút gọn" source={`${SRC} · slide 38`}>
            <MD>{String.raw`\begin{aligned}
&a \lor a = a,\quad a \land a = a, \qquad a \lor 1 = 1,\quad a \land 0 = 0\\
&a \lor (a \land b) = a,\quad a \land (a \lor b) = a \qquad \text{(hấp thụ)}\\
&(a \lor b)' = a' \land b',\quad (a \land b)' = a' \lor b', \qquad (a')' = a
\end{aligned}`}</MD>
          </Box>
          <Box kind="def" title="Nguyên lý đối ngẫu" source={`${SRC} · slide 37`}>
            <T>{String.raw`Công thức **đối ngẫu** có được bằng cách đổi đồng thời $\lor \leftrightarrow \land$ và $0 \leftrightarrow 1$; các biến và dấu $'$ **giữ nguyên**. Nếu hai công thức tương đương thì hai công thức đối ngẫu của chúng cũng tương đương.`}</T>
          </Box>
          <Box kind="trap" title="Đối ngẫu không phải là lấy bù">
            <T>{String.raw`Đối ngẫu của $x' \lor 0$ là $x' \land 1$, **không** đổi $x'$ thành $x$. Đổi cả biến thành bù là phép lấy phủ định (De Morgan), một việc khác.`}</T>
          </Box>
          <Box kind="tip" title="Ví dụ 1.49 · rút gọn (slide 39)">
            <MD>{String.raw`\begin{aligned}
(x \land y) \lor (x \land y') \lor (x' \land y)
&= \big(x \land (y \lor y')\big) \lor (x' \land y) = x \lor (x' \land y)\\
&= (x \lor x') \land (x \lor y) = x \lor y
\end{aligned}`}</MD>
          </Box>
          <Box kind="formula" title="Xây dựng hàm Boole dạng tổng các tích" source={`${SRC} · slide 41–43`}>
            <UL
              ordered
              items={[
                String.raw`Lập bảng giá trị của $F$ theo các biến trong $B_2$.`,
                String.raw`Chỉ giữ các dòng $F = 1$. Mỗi dòng lập một **tích** ($\land$): lấy $x_i$ nếu $x_i = 1$, lấy $x_i'$ nếu $x_i = 0$.`,
                String.raw`$F$ là **tổng** ($\lor$) các tích đó. Đối ngẫu lại ta có dạng tích các tổng.`,
              ]}
            />
            <T>{String.raw`Ví dụ 1.52: $F(x, y) = 1$ khi $x, y$ cùng bằng $1$ hoặc cùng bằng $0$. Hai dòng $(1,1)$ và $(0,0)$ cho $F = (x \land y) \lor (x' \land y')$.`}</T>
          </Box>
          <Box kind="def" title="Mạng chuyển mạch" source={`${SRC} · slide 44–50`}>
            <T>{String.raw`Công tắc đóng là $1$, mở là $0$. Mắc **song song** ứng với $x \lor y$, mắc **nối tiếp** ứng với $x \land y$, công tắc luôn ngược trạng thái với $x$ ký hiệu $x'$. Rút gọn công thức Boole là tìm mạng tương đương ít công tắc hơn (Ví dụ 1.53–1.54). Ví dụ 1.55 (đèn cầu thang bật tắt ở hai đầu): đổi trạng thái một công tắc thì đèn đổi trạng thái, một công thức thỏa mãn là $F = (x \land y) \lor (x' \land y')$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "de-logic",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 1, 19 và 35: mệnh đề, tập hợp",
      navTitle: "Đề 101: câu 1, 19, 35",
      body: (
        <>
          <ExamQ
            n={1}
            topic="phép toán tập hợp"
            from="áp dụng 1.2.5"
            stem={String.raw`Cho $A, B, C$ là các tập con của tập $E$. Khẳng định nào **không đúng**?`}
            opts={[
              String.raw`$(A \setminus C) \cap (C \setminus B) = \varnothing$`,
              String.raw`$A \cap (B \setminus A) = \varnothing$`,
              String.raw`$(A \cap B \cap C) \subset (B \cap C)$`,
              String.raw`Nếu $A \cup C = B \cup C$ thì $A = B$`,
            ]}
            steps={[
              ["Kiểm tra A, B, C", String.raw`A: phần tử của $A \setminus C$ không thuộc $C$, phần tử của $C \setminus B$ thuộc $C$, nên giao rỗng. B: phần tử của $B \setminus A$ không thuộc $A$. C: bỏ bớt điều kiện "thuộc $A$" thì tập lớn lên. Cả ba đúng.`],
              ["Phản ví dụ cho D", String.raw`$A = \{1\}$, $B = \varnothing$, $C = \{1\}$: $A \cup C = B \cup C = \{1\}$ nhưng $A \neq B$.`],
            ]}
            answer="Chọn D"
          />
          <ExamQ
            n={19}
            topic="tương đương lôgích"
            from="áp dụng 1.1.3"
            stem={String.raw`Cho các mệnh đề $p, q, r$. Mệnh đề nào **không đúng**?`}
            opts={[
              String.raw`$\overline{p \Rightarrow q} \equiv (p \land \overline{q})$`,
              String.raw`$\big((p \Rightarrow r) \land (q \Rightarrow r)\big) \equiv \big((p \land q) \Rightarrow r\big)$`,
              String.raw`$\big((p \Rightarrow q) \land (p \Rightarrow r)\big) \equiv \big(p \Rightarrow (q \lor r)\big)$`,
              String.raw`$(p \lor q) \equiv (\overline{p} \Rightarrow q)$`,
            ]}
            steps={[
              ["A và D đúng", String.raw`$p \Rightarrow q \equiv \overline{p} \lor q$. Phủ định theo De Morgan được $p \land \overline{q}$ (A). Thay $p$ bởi $\overline{p}$: $\overline{p} \Rightarrow q \equiv p \lor q$ (D).`],
              ["B sai", String.raw`Vế trái tương đương $(p \lor q) \Rightarrow r$. Thử $p = 1, q = 0, r = 0$: vế trái $= 0 \land 1 = 0$, vế phải $= (1 \land 0) \Rightarrow 0 = 1$. Khác nhau.`],
              ["C cũng sai", String.raw`Vế trái tương đương $p \Rightarrow (q \land r)$. Thử $p = 1, q = 1, r = 0$: vế trái $= 1 \land 0 = 0$, vế phải $= 1 \Rightarrow 1 = 1$. Khác nhau.`],
            ]}
            answer="Đáp án của đề là B. Thực ra C cũng sai: đề minh họa có hai phương án thỏa yêu cầu"
          />
          <Box kind="trap" title="Về câu 19">
            <T>{String.raw`Đề minh họa có lỗi: cả B và C đều không đúng, bảng đáp án chỉ ghi B. Nhiều khả năng ý người ra đề ở C là $p \Rightarrow (q \land r)$. Gặp dạng này cứ thử bộ giá trị cho từng phương án như trên, đừng chọn theo cảm giác.`}</T>
          </Box>
          <ExamQ
            n={35}
            topic="phần tử và tập con"
            from="áp dụng 1.2.4"
            stem="Khẳng định nào dưới đây **không đúng**?"
            opts={[String.raw`$\{x\} \in \{\{x\}\}$`, String.raw`$\varnothing \in \{\varnothing, \{\varnothing\}\}$`, String.raw`$x \in \{x\}$`, String.raw`$\varnothing \in \{x\}$`]}
            steps={[
              ["Đọc từng tập", String.raw`$\{\{x\}\}$ có đúng một phần tử là $\{x\}$ (A đúng). $\{\varnothing, \{\varnothing\}\}$ có phần tử $\varnothing$ (B đúng). C hiển nhiên.`],
              ["D", String.raw`Phần tử duy nhất của $\{x\}$ là $x$, nên $\varnothing \in \{x\}$ sai. (Còn $\varnothing \subset \{x\}$ thì đúng: đừng nhầm $\in$ với $\subset$.)`],
            ]}
            answer="Chọn D"
          />
        </>
      ),
    },
    {
      id: "de-anh-xa",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 23, 26 và 38: ánh xạ, đối ngẫu",
      navTitle: "Đề 101: câu 23, 26, 38",
      body: (
        <>
          <ExamQ
            n={23}
            topic="đơn ánh, toàn ánh trên $\mathbb{N}$"
            from="áp dụng 1.4.2"
            stem={String.raw`Cho $f: \mathbb{N} \to \mathbb{N}$, $f(n) = n^2 + n$. Khẳng định nào đúng?`}
            opts={["$f$ là đơn ánh nhưng không là toàn ánh.", "$f$ là song ánh.", "$f$ là toàn ánh nhưng không là đơn ánh.", "$f$ không là đơn ánh cũng không là toàn ánh."]}
            steps={[
              ["Đơn ánh", String.raw`Trên $\mathbb{N}$, $n^2 + n$ tăng chặt theo $n$, nên $n_1 \neq n_2$ cho $f(n_1) \neq f(n_2)$.`],
              ["Không toàn ánh", String.raw`$f(0) = 0$, $f(1) = 2$, $f(2) = 6$, ... Số $1$ không là ảnh của số tự nhiên nào (mọi giá trị đều chẵn vì $n(n+1)$ là tích hai số liên tiếp).`],
            ]}
            answer="Chọn A"
          />
          <ExamQ
            n={26}
            topic="toàn ánh"
            from="áp dụng 1.4.2"
            stem="Ánh xạ nào dưới đây là toàn ánh?"
            opts={[
              String.raw`$f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^3 + 5$`,
              String.raw`$f: \mathbb{R}^* \to \mathbb{R}$, $f(x) = \frac{1}{x}$`,
              String.raw`$f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^2 + 2x$`,
              String.raw`$f: \mathbb{N} \to \mathbb{N}$, $f(n) = 2n$`,
            ]}
            steps={[
              ["Giải $f(x) = y$", String.raw`A: $x^3 = y - 5$ luôn có nghiệm $x = \sqrt[3]{y - 5}$ với mọi $y$: toàn ánh.`],
              ["Loại B, C, D", String.raw`B: $\frac{1}{x} = 0$ vô nghiệm. C: $x^2 + 2x = (x + 1)^2 - 1 \ge -1$, nên $y = -2$ không có tạo ảnh. D: số lẻ không có tạo ảnh.`],
            ]}
            answer="Chọn A"
          />
          <ExamQ
            n={38}
            topic="công thức đối ngẫu"
            from="áp dụng 1.5.2"
            stem={String.raw`Đối ngẫu của công thức Boole $(x' \lor 0) \land (y' \land z)$ là`}
            opts={[
              String.raw`$(x' \land 0) \lor (y' \lor z)$`,
              String.raw`$(x \land 1) \lor (y \lor z')$`,
              String.raw`$(x' \land 1) \lor (y' \lor z)$`,
              String.raw`$(x' \lor 1) \land (y' \land z)$`,
            ]}
            steps={[["Đổi $\\lor \\leftrightarrow \\land$, $0 \\leftrightarrow 1$, giữ biến", String.raw`$x' \lor 0 \to x' \land 1$; dấu $\land$ ở giữa thành $\lor$; $y' \land z \to y' \lor z$. A quên đổi $0$; B lấy bù các biến (sai); D không đổi phép toán.`]]}
            answer="$(x' \land 1) \lor (y' \lor z)$, chọn C"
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
            q("ds-c1-q1", String.raw`Mệnh đề $p \Rightarrow q$ sai khi`,
              [String.raw`$p = 0, q = 1$`, String.raw`$p = 1, q = 0$`, String.raw`$p = 0, q = 0$`, String.raw`$p = q$`],
              1, String.raw`Kéo theo chỉ sai khi giả thiết đúng mà kết luận sai.`),
            q("ds-c1-q2", String.raw`Phủ định của "$\forall x \in \mathbb{R},\ x^2 \ge 0$" là`,
              [String.raw`$\forall x \in \mathbb{R},\ x^2 < 0$`, String.raw`$\exists x \in \mathbb{R},\ x^2 \ge 0$`, String.raw`$\exists x \in \mathbb{R},\ x^2 < 0$`, String.raw`$\exists x \in \mathbb{R},\ x^2 \le 0$`],
              2, String.raw`Đổi $\forall$ thành $\exists$ và phủ định $x^2 \ge 0$ thành $x^2 < 0$.`),
            q("ds-c1-q3", String.raw`$X = \{a, b, c\}$. Số phần tử của $\mathcal{P}(X)$ là`,
              ["3", "6", "8", "9"],
              2, String.raw`$2^3 = 8$, kể cả $\varnothing$ và chính $X$.`),
            q("ds-c1-q4", String.raw`$f: \mathbb{R} \to [0, +\infty)$, $f(x) = x^2$ là`,
              ["Song ánh", "Đơn ánh, không toàn ánh", "Toàn ánh, không đơn ánh", "Không đơn ánh, không toàn ánh"],
              2, String.raw`Mọi $y \ge 0$ có nghiệm $x = \pm\sqrt{y}$: toàn ánh. Hai nghiệm khi $y > 0$: không đơn ánh.`),
            q("ds-c1-q5", String.raw`Rút gọn $x \lor (x \land y)$ được`,
              [String.raw`$x \land y$`, String.raw`$x$`, String.raw`$y$`, String.raw`$1$`],
              1, "Luật hấp thụ."),
            q("ds-c1-q6", String.raw`Đối ngẫu của $(x \land 1) \lor y'$ là`,
              [String.raw`$(x \lor 0) \land y'$`, String.raw`$(x' \lor 0) \land y$`, String.raw`$(x \lor 1) \land y'$`, String.raw`$(x \land 0) \lor y'$`],
              0, String.raw`Đổi $\land \leftrightarrow \lor$, $1 \leftrightarrow 0$, giữ nguyên biến và dấu $'$.`),
          ]}
        />
      ),
    },
  ],
};
