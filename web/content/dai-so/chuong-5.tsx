import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { ExamQ } from "./exam";

/**
 * Chương 5 theo slide `Dai_so_Chuong_5_ra_soat.pdf` (TS. Mai Thị Ngọc Hà, 184 trang),
 * số trang là số trang PDF. Quiz lấy từ 48 câu "Kiểm tra kiến thức" trên slide.
 */
const SRC = "Dai_so_Chuong_5_ra_soat.pdf";

export const ds5: LectureChapter = {
  subject: "dai-so",
  slug: "chuong-5",
  number: 5,
  title: "Ánh xạ tuyến tính và chéo hóa",
  sections: [
    {
      id: "dinh-nghia",
      part: 1,
      kicker: `Mục 5.1 · ${SRC} tr. 4–35`,
      title: "Ánh xạ tuyến tính",
      navTitle: "5.1 Ánh xạ tuyến tính",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương 5 nối chương 1 (ánh xạ) với chương 2–3 (không gian véc tơ, ma trận): mỗi ánh xạ tuyến tính chính là một ma trận. Đề 101 có 8 câu (2, 16, 17, 20, 21, 27, 34, 36), chỉ sau chương 3 (9 câu).`}</T>
          </Box>
          <Box kind="def" title="Định nghĩa" source={`${SRC} · tr. 4`}>
            <T>{String.raw`$f: V \to W$ là **tuyến tính** nếu với mọi $u, v \in V$, $\alpha \in \mathbb{R}$:`}</T>
            <MD>{String.raw`f(u + v) = f(u) + f(v), \qquad f(\alpha u) = \alpha f(u)`}</MD>
            <T>{String.raw`Tương đương $f(\alpha u + \beta v) = \alpha f(u) + \beta f(v)$. Khi $V = W$ gọi là **tự đồng cấu**. Hệ quả: $f(0) = 0$ (tr. 16).`}</T>
          </Box>
          <Box kind="formula" title="Nhận dạng nhanh trên $\mathbb{R}^n$ và $P_n$" source={`${SRC} · tr. 9–15`}>
            <T>{String.raw`Mỗi tọa độ của ảnh là **biểu thức bậc nhất thuần nhất** của các biến (không có hằng số, tích, bình phương, trị tuyệt đối) thì tuyến tính. Ví dụ tr. 9: $g(x, y) = (x + 1, y)$ không tuyến tính vì $g(0) \neq 0$; $h(x, y) = (x^2, y)$ có $h(0) = 0$ nhưng $h(2u) \neq 2h(u)$: điều kiện $f(0) = 0$ chỉ là **cần**.`}</T>
          </Box>
          <Box kind="theorem" title="Ánh xạ xác định bởi ảnh của cơ sở" source={`${SRC} · tr. 17–19`}>
            <T>{String.raw`Cho cơ sở $e_1, \dots, e_n$ của $V$ và $w_1, \dots, w_n \in W$ tùy ý: có **duy nhất** ánh xạ tuyến tính với $f(e_i) = w_i$. Ví dụ tr. 19: $f(1, 1) = (2, 0)$, $f(1, -1) = (0, 4)$. Viết $(x, y) = \frac{x + y}{2}(1, 1) + \frac{x - y}{2}(1, -1)$, suy ra $f(x, y) = (x + y,\ 2x - 2y)$.`}</T>
          </Box>
          <Box kind="def" title="Phép toán, hợp thành, đa thức" source={`${SRC} · tr. 26–29`}>
            <T>{String.raw`Tổng, tích với số và hợp của các ánh xạ tuyến tính vẫn tuyến tính; hợp thành nói chung không giao hoán. Với tự đồng cấu, $p(f) = a_0\,\mathrm{Id} + a_1 f + \dots + a_n f^n$. Ví dụ tr. 29: $f(x, y) = (x + y, y)$ có $f^2(x, y) = (x + 2y, y)$, nên $f^2 - 2f + \mathrm{Id} = 0$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "nhan-anh",
      part: 1,
      kicker: `Mục 5.2–5.3 · ${SRC} tr. 36–75`,
      title: "Nhân, ảnh, đơn cấu, toàn cấu, đẳng cấu",
      navTitle: "5.2–5.3 Nhân và ảnh",
      body: (
        <>
          <Box kind="def" title="Nhân, ảnh, hạng" source={`${SRC} · tr. 37`}>
            <MD>{String.raw`\ker f = \{v \in V : f(v) = 0\} \le V, \qquad \operatorname{Im} f = f(V) \le W, \qquad r(f) = \dim \operatorname{Im} f`}</MD>
            <T>{String.raw`Nếu $e_1, \dots, e_n$ là cơ sở của $V$ thì $\operatorname{Im} f = \operatorname{span}\{f(e_1), \dots, f(e_n)\}$: ảnh sinh bởi **các cột** của ma trận chính tắc.`}</T>
          </Box>
          <Box kind="theorem" title="Định lý số chiều" source={`${SRC} · tr. 38`}>
            <MD>{String.raw`\dim V = \dim \ker f + r(f)`}</MD>
          </Box>
          <Example
            title="Cơ sở của nhân và ảnh"
            source={`${SRC} · tr. 40–42`}
            problem={<T>{String.raw`$f: \mathbb{R}^4 \to \mathbb{R}^3$, $f(x, y, z, t) = (x + y,\ z + t,\ x + y + z + t)$.`}</T>}
            steps={[
              <Step key="1" title="Nhân: giải $f = 0$">
                <T>{String.raw`$x + y = 0$, $z + t = 0$ (phương trình thứ ba là tổng hai phương trình đầu). $(x, y, z, t) = y(-1, 1, 0, 0) + t(0, 0, -1, 1)$, $\dim \ker f = 2$.`}</T>
              </Step>,
              <Step key="2" title="Ảnh: ảnh của cơ sở chính tắc">
                <T>{String.raw`$f(e_1) = f(e_2) = (1, 0, 1)$, $f(e_3) = f(e_4) = (0, 1, 1)$. Cơ sở ảnh $(1, 0, 1), (0, 1, 1)$, $r(f) = 2$. Kiểm tra $2 + 2 = 4 = \dim \mathbb{R}^4$.`}</T>
              </Step>,
            ]}
            answer="$\dim \ker f = 2$, $r(f) = 2$"
          />
          <Box kind="formula" title="Ba loại cấu" source={`${SRC} · tr. 49–67`}>
            <MD>{String.raw`\begin{array}{l|l|l}
\text{Đơn cấu} & \ker f = \{0\} \iff r(f) = \dim V & \text{cần } \dim V \le \dim W \\
\text{Toàn cấu} & \operatorname{Im} f = W \iff r(f) = \dim W & \text{cần } \dim V \ge \dim W \\
\text{Đẳng cấu} & \text{đơn cấu và toàn cấu} & \text{cần } \dim V = \dim W
\end{array}`}</MD>
            <T>{String.raw`Khi $\dim V = \dim W$ (ví dụ tự đồng cấu $\mathbb{R}^n \to \mathbb{R}^n$), ba khái niệm trùng nhau và đều tương đương $\det A \neq 0$. Hai không gian hữu hạn chiều đẳng cấu $\iff$ cùng số chiều; ví dụ $P_2 \cong \mathbb{R}^3$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "ma-tran",
      part: 1,
      kicker: `Mục 5.4 · ${SRC} tr. 76–115`,
      title: "Ma trận của ánh xạ tuyến tính",
      navTitle: "5.4 Ma trận biểu diễn",
      body: (
        <>
          <Box kind="def" title="Ma trận trong cặp cơ sở" source={`${SRC} · tr. 76`}>
            <T>{String.raw`Với cơ sở $B = (e_1, \dots, e_n)$ của $V$ và $C$ của $W$:`}</T>
            <MD>{String.raw`[f]_B^C = \big([f(e_1)]_C \ \cdots \ [f(e_n)]_C\big) \in M_{m \times n}`}</MD>
            <T>{String.raw`**Cột thứ $j$ = tọa độ trong $C$ của ảnh véc tơ cơ sở nguồn thứ $j$.** Cỡ: số hàng $= \dim W$ (đích), số cột $= \dim V$ (nguồn). Khi đó $Y = AX$ với $X = [v]_B$, $Y = [f(v)]_C$ (tr. 98).`}</T>
          </Box>
          <Example
            title="Ma trận trong cơ sở không chính tắc"
            source={`${SRC} · tr. 81`}
            problem={<T>{String.raw`$f(x, y) = (2x + y, x - y)$, $B = ((1, 1), (1, 0))$, $C = ((1, 0), (1, 1))$. Tìm $[f]_B^C$.`}</T>}
            steps={[
              <Step key="1" title="Ảnh của cơ sở nguồn">
                <T>{String.raw`$f(1, 1) = (3, 0)$, $f(1, 0) = (2, 1)$.`}</T>
              </Step>,
              <Step key="2" title="Tọa độ trong $C$">
                <T>{String.raw`$(3, 0) = 3(1, 0) + 0(1, 1)$; $(2, 1) = 1(1, 0) + 1(1, 1)$. Viết thành cột.`}</T>
              </Step>,
            ]}
            answer="$[f]_B^C = \begin{pmatrix}3&1\\0&1\end{pmatrix}$"
          />
          <Box kind="trap" title="Lấy cột, không lấy hàng">
            <T>{String.raw`Ma trận chính tắc của $f(x, y) = (x + y, 2x - y)$ là $\begin{pmatrix}1&1\\2&-1\end{pmatrix}$: hệ số của mỗi **tọa độ ảnh** nằm trên một hàng, còn ảnh của $e_j$ nằm trên cột $j$ (tr. 85). Với cơ sở không chính tắc, phải đổi tọa độ ảnh sang $C$ rồi mới xếp cột; quên bước này là ra ma trận chuyển vị hoặc sai cỡ.`}</T>
          </Box>
          <Box kind="theorem" title="Đổi cơ sở" source={`${SRC} · tr. 88–91`}>
            <T>{String.raw`$T$: chuyển cơ sở ở nguồn, $P$: ở đích. Khi đó $A' = P^{-1}AT$. Với tự đồng cấu: $A' = T^{-1}AT$, hai ma trận **đồng dạng**; chúng có cùng hạng, định thức, vết, đa thức đặc trưng. Ví dụ tr. 91: $A = \begin{pmatrix}2&1\\0&3\end{pmatrix}$, $T = \begin{pmatrix}1&1\\0&1\end{pmatrix}$ cho $T^{-1}AT = \operatorname{diag}(2, 3)$.`}</T>
          </Box>
          <Box kind="formula" title="Nhân, ảnh qua ma trận" source={`${SRC} · tr. 107`}>
            <T>{String.raw`$v \in \ker f \iff AX = 0$; $w \in \operatorname{Im} f \iff AX = [w]$ có nghiệm; $r(f) = r(A)$. Cơ sở ảnh: các cột **của ma trận ban đầu** ở vị trí cột trụ sau khi khử Gauss.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "cheo-hoa",
      part: 1,
      kicker: `Mục 5.5 · ${SRC} tr. 125–179`,
      title: "Giá trị riêng, véc tơ riêng và chéo hóa",
      navTitle: "5.5 Chéo hóa",
      body: (
        <>
          <Box kind="def" title="Giá trị riêng, véc tơ riêng" source={`${SRC} · tr. 125–126`}>
            <T>{String.raw`$\lambda$ là giá trị riêng nếu có $v \neq 0$ với $f(v) = \lambda v$ (với ma trận: $AX = \lambda X$, $X \neq 0$). Không gian riêng $V_\lambda = \ker(A - \lambda I)$. Giá trị riêng $0$ được phép; véc tơ riêng $0$ thì không.`}</T>
          </Box>
          <Box kind="formula" title="Kiểm tra một véc tơ có là véc tơ riêng" source={`${SRC} · tr. 128`}>
            <T>{String.raw`Nhân $Av$ rồi xem có **cùng phương** với $v$ không. Ví dụ: $f(x, y) = (3x - y, -2x + 4y)$ có $f(1, 1) = (2, 2) = 2(1, 1)$ và $f(1, -2) = (5, -10) = 5(1, -2)$.`}</T>
          </Box>
          <Box kind="def" title="Đa thức đặc trưng" source={`${SRC} · tr. 135–141`}>
            <MD>{String.raw`p_A(\lambda) = \det(A - \lambda I), \qquad \lambda \text{ là giá trị riêng} \iff p_A(\lambda) = 0`}</MD>
            <T>{String.raw`Ví dụ tr. 137–139: $A = \begin{pmatrix}3&-1\\-2&4\end{pmatrix}$, $p_A = (3 - \lambda)(4 - \lambda) - 2 = (\lambda - 2)(\lambda - 5)$. $V_2$: $x - y = 0$, cơ sở $(1, 1)$; $V_5$: $-2x - y = 0$, cơ sở $(1, -2)$. Ma trận tam giác có giá trị riêng là các phần tử đường chéo.`}</T>
          </Box>
          <Box kind="theorem" title="Tiêu chuẩn chéo hóa" source={`${SRC} · tr. 146–148`}>
            <UL
              items={[
                String.raw`$A$ chéo hóa được $\iff$ có $T$ khả nghịch với $T^{-1}AT = D$ chéo $\iff$ có cơ sở gồm $n$ véc tơ riêng. Cột của $T$ là các véc tơ riêng, $D$ là các giá trị riêng **cùng thứ tự**.`,
                String.raw`Véc tơ riêng ứng với các giá trị riêng phân biệt thì ĐLTT; $n$ giá trị riêng thực phân biệt là **đủ** để chéo hóa.`,
                String.raw`Bội hình học $d_i = \dim V_{\lambda_i}$, bội đại số $m_i$ (bội nghiệm), luôn $1 \le d_i \le m_i$. Chéo hóa được $\iff p_A$ có đủ nghiệm thực và $d_i = m_i$ với mọi $i$.`,
              ]}
            />
          </Box>
          <Box kind="trap" title="Nghiệm bội chưa chắc chéo hóa được">
            <T>{String.raw`$A = \begin{pmatrix}2&1\\0&2\end{pmatrix}$ có $p_A = (2 - \lambda)^2$ nhưng $V_2 = \{(x, 0)\}$ chỉ 1 chiều $< 2$: không chéo hóa được (tr. 150). Phép quay $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ có $p_A = \lambda^2 + 1$ vô nghiệm thực: không chéo hóa được trên $\mathbb{R}$ (tr. 179).`}</T>
          </Box>
          <Box kind="formula" title="Ứng dụng: lũy thừa" source={`${SRC} · tr. 165`}>
            <T>{String.raw`$A = TDT^{-1} \Rightarrow A^k = TD^kT^{-1}$. Ví dụ: $A = \begin{pmatrix}1&1\\0&2\end{pmatrix}$, $T = \begin{pmatrix}1&1\\0&1\end{pmatrix}$, $D = \operatorname{diag}(1, 2)$ cho $A^k = \begin{pmatrix}1&2^k - 1\\0&2^k\end{pmatrix}$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "de-anh-xa",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 16, 20, 21, 27 và 34: ánh xạ và ma trận",
      navTitle: "Đề 101: câu 16, 20, 21, 27, 34",
      body: (
        <>
          <ExamQ
            n={21}
            topic="nhận dạng ánh xạ tuyến tính"
            from="áp dụng 5.1"
            stem="Ánh xạ nào dưới đây là ánh xạ tuyến tính?"
            opts={[
              String.raw`$f: P_2 \to P_2$, $f(a_0 + a_1x + a_2x^2) = a_1 - 2a_0x + (a_1 + a_2)x^2$`,
              String.raw`$f: P_2 \to P_2$, $f(a_0 + a_1x + a_2x^2) = a_0 + a_1 - (2a_0 + 1)x + (a_1 + a_2)x^2$`,
              String.raw`$f: \mathbb{R}^3 \to \mathbb{R}$, $f(x, y, z) = 2x + 3y - z^2$`,
              String.raw`$f: \mathbb{R}^3 \to \mathbb{R}^3$, $f(x, y, z) = (xy, 2y - z, x + y - 3z)$`,
            ]}
            steps={[
              ["Xem từng hệ số của ảnh", String.raw`A: các hệ số $a_1$, $-2a_0$, $a_1 + a_2$ đều bậc nhất thuần nhất theo $(a_0, a_1, a_2)$: tuyến tính.`],
              ["Loại B, C, D", String.raw`B: hệ số của $x$ có hằng số $-1$, nên $f(0) = -x \neq 0$. C có $z^2$, D có $xy$.`],
            ]}
            answer="Chọn A"
          />
          <ExamQ
            n={16}
            topic="véc tơ thuộc ảnh"
            from="áp dụng 5.2"
            stem={String.raw`$f: \mathbb{R}^2 \to \mathbb{R}^2$ có ma trận chính tắc $\begin{pmatrix}1&-2\\-2&4\end{pmatrix}$. Véc tơ nào thuộc $\operatorname{Im} f$?`}
            opts={["$(6, -3)$", "$(4, -2)$", "$(3, 6)$", "$(3, -6)$"]}
            steps={[["Ảnh sinh bởi các cột", String.raw`Hai cột $(1, -2)$ và $(-2, 4) = -2(1, -2)$, nên $\operatorname{Im} f = \operatorname{span}\{(1, -2)\}$: véc tơ có tọa độ thứ hai bằng $-2$ lần tọa độ thứ nhất. Chỉ $(3, -6)$ thỏa.`]]}
            answer="Chọn D"
          />
          <ExamQ
            n={20}
            topic="đẳng cấu"
            from="áp dụng 5.3"
            stem={String.raw`Ánh xạ $f: \mathbb{R}^2 \to \mathbb{R}^2$ nào **không** là một đẳng cấu?`}
            opts={[String.raw`$(x + 4y,\ -x + 2y)$`, String.raw`$(x + y,\ -3x + y)$`, String.raw`$(2x + y,\ -3x + 2y)$`, String.raw`$(x - 2y,\ -2x + 4y)$`]}
            steps={[["Tự đồng cấu: đẳng cấu $\\iff \\det \\neq 0$", String.raw`Các định thức lần lượt: $2 + 4 = 6$, $1 + 3 = 4$, $4 + 3 = 7$, $4 - 4 = 0$.`]]}
            answer="Chọn D"
          />
          <ExamQ
            n={27}
            topic="số chiều của nhân"
            from="áp dụng định lý số chiều"
            stem={String.raw`$f: \mathbb{R}^4 \to \mathbb{R}^3$, $f(x, y, z, t) = (x - 2y - z - t,\ y + 2z + 3t,\ x - y + 3z)$. Số chiều của $\ker f$ là`}
            opts={["3", "2", "1", "4"]}
            steps={[
              ["Hạng của ma trận", String.raw`$\begin{pmatrix}1&-2&-1&-1\\0&1&2&3\\1&-1&3&0\end{pmatrix}$: $H_3 - H_1 = (0, 1, 4, 1)$, trừ tiếp $H_2$ được $(0, 0, 2, -2)$. Ba hàng khác không, $r(f) = 3$.`],
              ["Định lý số chiều", String.raw`$\dim \ker f = 4 - 3 = 1$.`],
            ]}
            answer="Chọn C"
          />
          <ExamQ
            n={34}
            topic="ma trận trong cặp cơ sở"
            from="áp dụng 5.4"
            stem={String.raw`$f: \mathbb{R}^3 \to \mathbb{R}^2$, $f(x, y, z) = (x - y - z,\ x + y - z)$. Ma trận của $f$ trong $B_1 = \{(0, 1, 1); (1, 1, 1); (1, 1, 0)\}$ và $B_2 = \{(1, 1); (1, 2)\}$ là`}
            opts={[
              String.raw`$\begin{pmatrix}-4&2\\-3&2\\-2&2\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}-4&2\\2&-3\\-2&2\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}-4&-3&-2\\2&2&2\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}-4&2&-2\\2&-3&2\end{pmatrix}$`,
            ]}
            steps={[
              ["Cỡ phải là $2 \\times 3$", String.raw`Đích 2 chiều, nguồn 3 chiều: loại A, B ngay.`],
              ["Ảnh của $B_1$", String.raw`$f(0, 1, 1) = (-2, 0)$, $f(1, 1, 1) = (-1, 1)$, $f(1, 1, 0) = (0, 2)$.`],
              ["Tọa độ trong $B_2$", String.raw`$(p, q) = a(1, 1) + b(1, 2)$ cho $b = q - p$, $a = 2p - q$. Được $(-4, 2)$, $(-3, 2)$, $(-2, 2)$; xếp thành cột.`],
            ]}
            answer="Chọn C (A là chuyển vị của đáp án)"
          />
        </>
      ),
    },
    {
      id: "de-rieng",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 2, 17 và 36: véc tơ riêng, hạng",
      navTitle: "Đề 101: câu 2, 17, 36",
      body: (
        <>
          <ExamQ
            n={2}
            topic="không gian riêng"
            from="áp dụng 5.5"
            stem={String.raw`Cho $A = \begin{pmatrix}8&-2&2\\-2&5&4\\2&4&5\end{pmatrix}$, biết $\lambda = 9$ là một giá trị riêng. Khẳng định nào **không đúng**?`}
            opts={[
              String.raw`$(2, 1, 2)$ là véc tơ riêng ứng với $\lambda = 9$.`,
              String.raw`$(3, 2, 3)$ là véc tơ riêng ứng với $\lambda = 9$.`,
              String.raw`$(-2, 1, 0)$ là véc tơ riêng ứng với $\lambda = 9$.`,
              String.raw`Không gian riêng ứng với $\lambda = 9$ có số chiều là 2.`,
            ]}
            steps={[
              ["Giải $(A - 9I)X = 0$", String.raw`$A - 9I = \begin{pmatrix}-1&-2&2\\-2&-4&4\\2&4&-4\end{pmatrix}$: ba hàng tỉ lệ, hạng 1. $V_9$ là mặt phẳng $x + 2y - 2z = 0$, $\dim V_9 = 3 - 1 = 2$ (D đúng).`],
              ["Thay từng véc tơ", String.raw`$(2, 1, 2)$: $2 + 2 - 4 = 0$. $(-2, 1, 0)$: $-2 + 2 - 0 = 0$. $(3, 2, 3)$: $3 + 4 - 6 = 1 \neq 0$.`],
            ]}
            answer="Chọn B"
          />
          <ExamQ
            n={17}
            topic="cơ sở gồm véc tơ riêng"
            from="áp dụng 5.5"
            stem={String.raw`$f: \mathbb{R}^2 \to \mathbb{R}^2$, $f(x, y) = (3x + 2y,\ 4x + y)$. Một cơ sở gồm các véc tơ riêng của $f$ là`}
            opts={[
              String.raw`$v_1 = (1, -2),\ v_2 = (1, -1)$`,
              String.raw`$v_1 = (1, -2),\ v_2 = (1, 1)$`,
              String.raw`$v_1 = (-2, 1),\ v_2 = (1, -1)$`,
              String.raw`$v_1 = (-2, 1),\ v_2 = (1, 1)$`,
            ]}
            steps={[
              ["Đa thức đặc trưng", String.raw`$(3 - \lambda)(1 - \lambda) - 8 = \lambda^2 - 4\lambda - 5 = (\lambda + 1)(\lambda - 5)$.`],
              ["Hoặc thử thẳng", String.raw`$f(1, -2) = (-1, 2) = -1 \cdot (1, -2)$ và $f(1, 1) = (5, 5) = 5(1, 1)$. Còn $f(1, -1) = (1, 3)$, $f(-2, 1) = (-4, -7)$ không cùng phương.`],
            ]}
            answer="Chọn B"
          />
          <ExamQ
            n={36}
            topic="số chiều ảnh theo tham số"
            from="áp dụng 5.2, 3.2.6"
            stem={String.raw`$f: P_2 \to P_2$, $f(a_0 + a_1x + a_2x^2) = (a_0 + a_1 + ma_2) + (a_0 + ma_1 + a_2)x + (ma_0 + a_1 + a_2)x^2$. Tìm $m$ để $\dim(\operatorname{Im} f) = 2$.`}
            opts={[String.raw`$m = 1$ hoặc $m = -2$`, "$m = -2$", String.raw`$m \neq 1$ và $m \neq -2$`, "$m = 1$"]}
            steps={[
              ["Ma trận trong cơ sở $1, x, x^2$", String.raw`$A = \begin{pmatrix}1&1&m\\1&m&1\\m&1&1\end{pmatrix}$, $\det A = -(m - 1)^2(m + 2)$ (cùng dạng ví dụ tr. 150 chương 3, chỉ đảo thứ tự cột).`],
              ["Xét các giá trị làm $\\det = 0$", String.raw`$m = 1$: mọi phần tử bằng 1, hạng 1. $m = -2$: định thức con $\begin{vmatrix}1&1\\1&-2\end{vmatrix} = -3 \neq 0$, hạng 2. Các $m$ khác: hạng 3.`],
            ]}
            answer="Chọn B"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · câu hỏi trên slide",
      title: "Quiz Chương 5",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("ds-c5-q1", String.raw`Tìm $m$ để $f_m(x, y) = (mx + y,\ x + (m - 2)y + m - 1)$ tuyến tính. (Câu 3, tr. 15)`,
              ["$m = 0$", "$m = 2$", "$m = 1$", "Mọi $m$"],
              2, String.raw`$f_m(0, 0) = (0, m - 1)$ phải bằng $0$.`),
            q("ds-c5-q2", String.raw`$f: \mathbb{R}^5 \to \mathbb{R}^3$, $r(f) = 2$. $\dim \ker f$ bằng (Câu 11, tr. 46)`,
              ["1", "2", "3", "5"],
              2, String.raw`$5 - 2 = 3$.`),
            q("ds-c5-q3", String.raw`Tìm $m$ để $f_m(x, y) = (mx + y,\ x + my,\ x + y)$ **không** là đơn cấu. (Câu 18, tr. 66)`,
              ["$m = -1$", "$m = 1$", "$m = 0$", String.raw`$m \neq 1$`],
              1, String.raw`Từ $x + y = 0$ suy ra $(m - 1)x = 0$; nhân khác $\{0\}$ khi $m = 1$.`),
            q("ds-c5-q4", String.raw`$f(x, y) = (x + y, y)$, $g(x, y) = (x, 2y)$. Ma trận chính tắc của $g \circ f$ là (Câu 24, tr. 87)`,
              [String.raw`$\begin{pmatrix}1&2\\0&2\end{pmatrix}$`, String.raw`$\begin{pmatrix}2&1\\0&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&0\\1&2\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&1\\0&2\end{pmatrix}$`],
              3, String.raw`$g(f(x, y)) = (x + y, 2y)$.`),
            q("ds-c5-q5", String.raw`Tìm $m$ để $(1, 1)^t$ là véc tơ riêng của $\begin{pmatrix}m&1\\2&3\end{pmatrix}$. (Câu 39, tr. 134)`,
              ["$m = 1$", "$m = 3$", "$m = 4$", "$m = 5$"],
              2, String.raw`$Av = (m + 1, 5)^t$ cùng phương $(1, 1)$ khi $m + 1 = 5$.`),
            q("ds-c5-q6", String.raw`Tìm $m$ để $\begin{pmatrix}1&m&0\\0&1&0\\0&0&2\end{pmatrix}$ chéo hóa được trên $\mathbb{R}$. (Câu 48, tr. 171)`,
              ["$m = 1$", String.raw`$m \neq 0$`, "Mọi $m$", "$m = 0$"],
              3, String.raw`$\lambda = 1$ bội 2; $\dim V_1 = 2$ chỉ khi $m = 0$.`),
          ]}
        />
      ),
    },
  ],
};
