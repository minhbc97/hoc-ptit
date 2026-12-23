import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { ExamQ } from "./exam";

/**
 * Chương 2 theo slide `Dai_so_Chuong_2_bo_sung.pdf` (TS. Mai Thị Ngọc Hà, 122 trang),
 * số trang là số trang PDF. Quiz lấy từ các "Trắc nghiệm – Dạng" trên slide.
 */
const SRC = "Dai_so_Chuong_2_bo_sung.pdf";

export const ds2: LectureChapter = {
  subject: "dai-so",
  slug: "chuong-2",
  number: 2,
  title: "Không gian véc tơ",
  sections: [
    {
      id: "kgvt",
      part: 1,
      kicker: `Mục 2.1 · ${SRC} tr. 4–27`,
      title: "Không gian véc tơ và tổ hợp tuyến tính",
      navTitle: "2.1 Không gian véc tơ",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Từ chương này trở đi là đại số tuyến tính. Ý tưởng: thứ gì cộng được với nhau và nhân được với số theo đúng luật quen thuộc thì gọi là "véc tơ", dù đó là bộ số, đa thức hay hàm số. Đề 101 có 5 câu ở chương này (câu 6, 10, 13, 25, 40), nhưng khái niệm cơ sở, số chiều sẽ quay lại ở mọi chương sau.`}</T>
          </Box>
          <Box kind="def" title="Định nghĩa 2.1 · tám tiên đề" source={`${SRC} · tr. 5–7`}>
            <T>{String.raw`Cho $V \neq \varnothing$, $\mathbb{K} = \mathbb{R}$ hoặc $\mathbb{C}$, với phép cộng $u + v$ và phép nhân vô hướng $\alpha u$. $V$ là không gian véc tơ nếu với mọi $u, v, w \in V$, $\alpha, \beta \in \mathbb{K}$:`}</T>
            <UL
              items={[
                String.raw`V1) $(u + v) + w = u + (v + w)$; V2) có $0$ với $u + 0 = u$; V3) có $-u$ với $u + (-u) = 0$; V4) $u + v = v + u$.`,
                String.raw`V5) $(\alpha + \beta)u = \alpha u + \beta u$; V6) $\alpha(u + v) = \alpha u + \alpha v$; V7) $(\alpha\beta)u = \alpha(\beta u)$; V8) $1u = u$.`,
              ]}
            />
          </Box>
          <Box kind="tip" title="Ba không gian dùng suốt môn học" source={`${SRC} · tr. 10–11`}>
            <UL
              items={[
                String.raw`$\mathbb{K}^n$: cộng và nhân theo từng tọa độ. Thực hành trên slide: $u = (1, 2, -1)$, $v = (3, 0, 2)$ cho $2u - v = (-1, 4, -4)$.`,
                String.raw`$P_n = \{a_0 + a_1 t + \dots + a_n t^n\}$: đa thức bậc **không quá** $n$, kể cả đa thức $0$.`,
                String.raw`$\mathbb{R}^X$: các hàm $X \to \mathbb{R}$, với $(f + g)(t) = f(t) + g(t)$, $(\alpha f)(t) = \alpha f(t)$.`,
              ]}
            />
          </Box>
          <Box kind="trap" title="Kiểm tra nhanh 2.1 (tr. 15, 27)">
            <T>{String.raw`Trên $\mathbb{R}^2$ giữ phép cộng thường nhưng đặt $\alpha(x, y) = (2\alpha x, 2\alpha y)$. Không phải không gian véc tơ: $1 \cdot (1, 0) = (2, 0) \neq (1, 0)$, vi phạm V8. Đề hay đổi phép nhân vô hướng kiểu này; hãy thử V8 trước tiên.`}</T>
          </Box>
          <Box kind="formula" title="Tính chất 2.1.2" source={`${SRC} · tr. 13`}>
            <T>{String.raw`$0u = 0$, $\alpha 0 = 0$, $(-1)u = -u$, và $\alpha u = 0 \Rightarrow \alpha = 0$ hoặc $u = 0$. Chứng minh mẫu: $0u = (0 + 0)u = 0u + 0u$, giản ước được $0u = 0$.`}</T>
          </Box>
          <Box kind="def" title="Tổ hợp tuyến tính" source={`${SRC} · tr. 17`}>
            <T>{String.raw`$u = \alpha_1 u_1 + \dots + \alpha_n u_n$ là một tổ hợp tuyến tính của $u_1, \dots, u_n$. Tìm các hệ số là giải một hệ phương trình. Ví dụ trên slide: $(7, -3) = a(1, 1) + b(1, -1)$ cho $a + b = 7$, $a - b = -3$, nên $a = 2$, $b = 5$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "kg-con",
      part: 1,
      kicker: `Mục 2.2 · ${SRC} tr. 28–55`,
      title: "Không gian con, không gian sinh, tổng trực tiếp",
      navTitle: "2.2 Không gian con",
      body: (
        <>
          <Box kind="theorem" title="Định lý 2.2 · tiêu chuẩn không gian con" source={`${SRC} · tr. 28–30`}>
            <T>{String.raw`$W \subset V$, $W \neq \varnothing$ là không gian con khi và chỉ khi $\alpha u + \beta v \in W$ với mọi $u, v \in W$ và mọi $\alpha, \beta \in \mathbb{K}$. Chỉ cần kiểm tra "đóng với cộng và nhân vô hướng", các tiên đề khác được thừa hưởng từ $V$. $\{0\}$ và $V$ luôn là không gian con.`}</T>
          </Box>
          <Example
            title="Kiểm tra không gian con"
            source={`${SRC} · tr. 32`}
            problem={<T>{String.raw`$W = \{(x, y, z) \in \mathbb{R}^3 : 2x - 3y + 4z = 0\}$ có là không gian con?`}</T>}
            steps={[
              <Step key="1" title="Lấy hai phần tử bất kỳ">
                <T>{String.raw`$0 \in W$. Với $u = (x, y, z)$, $v = (a, b, c) \in W$:`}</T>
                <MD>{String.raw`2(\alpha x + \beta a) - 3(\alpha y + \beta b) + 4(\alpha z + \beta c) = \alpha(2x - 3y + 4z) + \beta(2a - 3b + 4c) = 0`}</MD>
              </Step>,
            ]}
            answer="$W$ là không gian con"
          />
          <Box kind="formula" title="Nhận dạng nhanh trong đề">
            <UL
              items={[
                String.raw`Tập nghiệm của **hệ phương trình tuyến tính thuần nhất** (vế phải bằng 0, không có tích, bình phương) luôn là không gian con.`,
                String.raw`Không chứa $0$ (như $x = 1$, hay $\{(x, y, 1)\}$): không phải.`,
                String.raw`Có tích hoặc bất đẳng thức ($xy = 0$, $xz \ge 0$, $z \ge 0$, $x^2 + y^2 \le 1$): thường không đóng với phép cộng hoặc nhân vô hướng; tìm một phản ví dụ cụ thể (tr. 34, 36).`,
              ]}
            />
          </Box>
          <Box kind="def" title="Không gian sinh" source={`${SRC} · tr. 37–42`}>
            <MD>{String.raw`\operatorname{span} S = \Big\{\sum_{i=1}^n \alpha_i u_i : \alpha_i \in \mathbb{K}\Big\}, \qquad S = \{u_1, \dots, u_n\}`}</MD>
            <T>{String.raw`$\operatorname{span} S$ là không gian con nhỏ nhất chứa $S$ (Định lý 2.4); $S$ gọi là **hệ sinh** của nó. Giao của các không gian con là không gian con (Định lý 2.3). Tìm hệ sinh của $W = \{2x - 3y + 4z = 0\}$: rút $x = \frac{3}{2}y - 2z$, nên $(x, y, z) = y(\frac{3}{2}, 1, 0) + z(-2, 0, 1)$ và $W = \operatorname{span}\{(3, 2, 0), (-2, 0, 1)\}$.`}</T>
          </Box>
          <Box kind="def" title="Tổng và tổng trực tiếp" source={`${SRC} · tr. 48–53`}>
            <T>{String.raw`$W_1 + W_2 = \{w_1 + w_2 : w_i \in W_i\}$ là không gian con nhỏ nhất chứa cả hai. Tổng là **trực tiếp**, viết $W_1 \oplus W_2$, khi mỗi phần tử biểu diễn **duy nhất** dạng $w_1 + w_2$. Định lý 2.5:`}</T>
            <MD>{String.raw`W_1 + W_2 = W_1 \oplus W_2 \iff W_1 \cap W_2 = \{0\}`}</MD>
            <T>{String.raw`Phản ví dụ tr. 53: $W_1 = \{(x, y, 0)\}$, $W_2 = \{(0, y, z)\}$ có tổng là $\mathbb{R}^3$ nhưng giao là trục $Oy$, nên $(1, 2, 3) = (1, 2, 0) + (0, 0, 3) = (1, 0, 0) + (0, 2, 3)$ có hai cách viết.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "dltt",
      part: 1,
      kicker: `Mục 2.3–2.4 · ${SRC} tr. 56–81, 109–116`,
      title: "Độc lập tuyến tính và hạng của hệ véc tơ",
      navTitle: "2.3–2.4 ĐLTT, hạng",
      body: (
        <>
          <Box kind="def" title="ĐLTT và PTTT" source={`${SRC} · tr. 56–59`}>
            <UL
              items={[
                String.raw`**Độc lập tuyến tính (ĐLTT)**: $\alpha_1 u_1 + \dots + \alpha_n u_n = 0$ chỉ xảy ra khi mọi $\alpha_i = 0$.`,
                String.raw`**Phụ thuộc tuyến tính (PTTT)**: có bộ hệ số không đồng thời bằng $0$ cho tổ hợp bằng $0$. Hai véc tơ PTTT khi và chỉ khi cùng phương (tỉ lệ).`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Định lý 2.6 · tính chất" source={`${SRC} · tr. 62`}>
            <UL
              items={[
                "Hệ chứa véc tơ không thì PTTT.",
                "Hệ chứa một hệ con PTTT thì PTTT; hệ con của hệ ĐLTT thì ĐLTT.",
                "Hệ (từ hai véc tơ) PTTT khi và chỉ khi có một véc tơ là tổ hợp tuyến tính của các véc tơ còn lại.",
                String.raw`Nếu $S$ ĐLTT thì mỗi véc tơ thuộc $\operatorname{span} S$ biểu diễn duy nhất theo $S$.`,
              ]}
            />
          </Box>
          <Example
            title="ĐLTT có tham số"
            source={`${SRC} · tr. 67`}
            problem={<T>{String.raw`Tìm $m$ để $u = (1, 0, 1)$, $v = (0, 1, 1)$, $w = (1, 1, m)$ ĐLTT.`}</T>}
            steps={[
              <Step key="1" title="Lập hệ $au + bv + cw = 0$">
                <MD>{String.raw`\begin{cases} a + c = 0 \\ b + c = 0 \\ a + b + mc = 0 \end{cases} \Rightarrow a = b = -c,\quad (m - 2)c = 0`}</MD>
              </Step>,
              <Step key="2" title="Kết luận">
                <T>{String.raw`Nếu $m \neq 2$ thì $c = 0$ kéo theo $a = b = 0$: ĐLTT. Nếu $m = 2$ thì $w = u + v$: PTTT.`}</T>
              </Step>,
            ]}
            answer="$m \neq 2$"
          />
          <Box kind="tip" title="Cách nhanh với $n$ véc tơ trong $\mathbb{R}^n$">
            <T>{String.raw`Xếp $n$ véc tơ thành ma trận vuông: ĐLTT $\iff$ định thức $\neq 0$ (Chương 3). Ví dụ trên: $\det\begin{pmatrix}1&0&1\\0&1&1\\1&1&m\end{pmatrix} = m - 2$. Còn **nhiều hơn** $n$ véc tơ trong $\mathbb{R}^n$ thì chắc chắn PTTT.`}</T>
          </Box>
          <Box kind="def" title="Hệ con ĐLTT tối đại và hạng" source={`${SRC} · tr. 70–77`}>
            <T>{String.raw`Hệ con $S_0 \subset S$ là **ĐLTT tối đại** nếu $S_0$ ĐLTT và thêm bất kỳ véc tơ nào khác của $S$ vào thì PTTT. Mọi hệ con ĐLTT tối đại có cùng số véc tơ (nhờ bổ đề Steinitz); số đó là **hạng** $r(S)$. Ví dụ tr. 77: $u_3 = 2u_1 + u_2$, $u_4 = u_1 + 2u_2$ với $u_1, u_2$ ĐLTT nên $r = 2$.`}</T>
          </Box>
          <Box kind="formula" title="Tìm hạng bằng biến đổi sơ cấp" source={`${SRC} · tr. 109–115`}>
            <UL
              ordered
              items={[
                "Viết tọa độ các véc tơ thành các cột (hoặc các hàng) của một bảng.",
                "Đổi chỗ, nhân với số khác 0, cộng vào một cột bội của cột khác: không làm đổi không gian sinh và hạng.",
                "Đưa về bậc thang; số cột (hàng) khác không là hạng.",
              ]}
            />
            <T>{String.raw`$r(S) = \dim \operatorname{span} S$ (Định lý 2.16). Ví dụ 2.20: hệ $v_1, \dots, v_5$ trong $\mathbb{R}^4$ có $v_3 = 2v_1 - v_2$, $v_5 = \frac{3}{2}v_1 - \frac{1}{2}v_2$ và $v_1, v_2, v_4$ ĐLTT, nên hạng bằng $3$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "co-so",
      part: 1,
      kicker: `Mục 2.5 · ${SRC} tr. 82–107`,
      title: "Cơ sở, số chiều, tọa độ",
      navTitle: "2.5 Cơ sở, số chiều",
      body: (
        <>
          <Box kind="def" title="Cơ sở và tọa độ" source={`${SRC} · tr. 82–86`}>
            <T>{String.raw`**Cơ sở** = hệ sinh + ĐLTT. Tương đương: hệ ĐLTT tối đại, hoặc mọi véc tơ biểu diễn duy nhất theo nó (Định lý 2.10). Với cơ sở có thứ tự $B = (e_1, \dots, e_n)$ và $u = x_1 e_1 + \dots + x_n e_n$ thì tọa độ $(u)_B = (x_1, \dots, x_n)$. Ví dụ tr. 84: $(5, 4) = 1 \cdot (1, 1) + 1 \cdot (4, 3)$ nên $(u)_B = (1, 1)$.`}</T>
          </Box>
          <Box kind="def" title="Số chiều" source={`${SRC} · tr. 87–89`}>
            <T>{String.raw`Mọi cơ sở của $V$ có cùng số véc tơ, gọi là $\dim V$; $\dim\{0\} = 0$.`}</T>
            <MD>{String.raw`\dim \mathbb{R}^n = n, \qquad \dim P_n = n + 1 \ \ (\text{cơ sở } 1, t, \dots, t^n)`}</MD>
          </Box>
          <Box kind="trap" title="$\dim P_n = n + 1$, không phải $n$">
            <T>{String.raw`$P_2$ có cơ sở $1, t, t^2$ nên $\dim P_2 = 3$. Muốn sinh $P_2$ cần ít nhất $3$ đa thức.`}</T>
          </Box>
          <Box kind="theorem" title="Định lý 2.14 · tiêu chuẩn cơ sở" source={`${SRC} · tr. 93`}>
            <T>{String.raw`$\dim V = n$, hệ $S$ có $m$ véc tơ. Nếu $S$ ĐLTT thì $m \le n$; nếu $S$ sinh $V$ thì $m \ge n$. Khi $m = n$: ĐLTT $\iff$ hệ sinh $\iff$ cơ sở. Đủ $n$ véc tơ thì chỉ cần kiểm tra **một** điều kiện.`}</T>
          </Box>
          <Example
            title="Cơ sở và số chiều của không gian con"
            source={`${SRC} · tr. 97`}
            problem={<T>{String.raw`$W = \{(a, b, c, d) : c = a - b,\ d = a + b\}$.`}</T>}
            steps={[
              <Step key="1" title="Tham số hóa">
                <MD>{String.raw`(a, b, a - b, a + b) = a(1, 0, 1, 1) + b(0, 1, -1, 1)`}</MD>
              </Step>,
              <Step key="2" title="Kiểm tra ĐLTT">
                <T>{String.raw`Hai tọa độ đầu là $a, b$, nên tổ hợp bằng $0$ buộc $a = b = 0$.`}</T>
              </Step>,
            ]}
            answer="Cơ sở $\{(1, 0, 1, 1), (0, 1, -1, 1)\}$, $\dim W = 2$"
          />
          <Box kind="formula" title="Mẹo đếm số chiều">
            <T>{String.raw`Không gian nghiệm của hệ thuần nhất trong $\mathbb{R}^n$ có số chiều $= n - (\text{số phương trình độc lập})$ = số ẩn tự do. Một phương trình không tầm thường trong $\mathbb{R}^4$ cho không gian $3$ chiều.`}</T>
          </Box>
          <Box kind="theorem" title="Định lý 2.15 · công thức Grassmann" source={`${SRC} · tr. 101`}>
            <MD>{String.raw`\dim(W_1 + W_2) = \dim W_1 + \dim W_2 - \dim(W_1 \cap W_2)`}</MD>
            <T>{String.raw`Hệ quả: tổng trực tiếp $\iff \dim(W_1 \cap W_2) = 0$, và khi đó $\dim(W_1 \oplus W_2) = \dim W_1 + \dim W_2$. Hai mặt phẳng ($\dim 2$) trong $\mathbb{R}^3$ luôn cắt nhau theo ít nhất một đường thẳng, vì $2 + 2 - \dim(W_1 \cap W_2) \le 3$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "de-kg-con",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 6, 13 và 40: không gian con, hệ sinh",
      navTitle: "Đề 101: câu 6, 13, 40",
      body: (
        <>
          <ExamQ
            n={6}
            topic="nhận biết không gian con"
            from="áp dụng Định lý 2.2"
            stem={String.raw`Cho $A = \{(x, y, z) \mid xz \ge 0\}$, $B = \{(x, y, z) \mid x = 2z\}$ trong $\mathbb{R}^3$. Khẳng định nào đúng?`}
            opts={["Chỉ có $B$ là không gian véc tơ con của $\\mathbb{R}^3$.", "$A$ và $B$ là các không gian véc tơ con.", "Chỉ có $A$ là không gian véc tơ con.", "$A$ và $B$ không là các không gian véc tơ con."]}
            steps={[
              ["$B$", String.raw`$x - 2z = 0$ là phương trình tuyến tính thuần nhất: $B$ là không gian con.`],
              ["$A$ không đóng với phép cộng", String.raw`$u = (1, 0, 0)$ và $v = (0, 0, -1)$ đều có $xz = 0 \ge 0$, nhưng $u + v = (1, 0, -1)$ có $xz = -1 < 0$.`],
            ]}
            answer="Chọn A"
          />
          <ExamQ
            n={13}
            topic="hệ sinh của $P_2$"
            from="áp dụng Định lý 2.14"
            stem={String.raw`Hệ véc tơ nào sinh ra $P_2$?`}
            opts={[
              String.raw`$\{3 + t + 2t^2,\ -1 + t - 2t^2,\ -1 + 5t + 3t^2\}$`,
              String.raw`$\{1 + t^2,\ 2 - t + t^2,\ 4 - 3t + t^2\}$`,
              String.raw`$\{2 - t + 3t^2,\ 4 - 2t + 6t^2,\ 1 - 3t + 5t^2\}$`,
              String.raw`$\{1 - 3t + 5t^2,\ -3 + 8t - 2t^2\}$`,
            ]}
            steps={[
              ["Đếm số véc tơ", String.raw`$\dim P_2 = 3$ nên hệ sinh phải có ít nhất $3$ đa thức: loại D. Với đúng $3$ đa thức, hệ sinh $\iff$ ĐLTT $\iff$ định thức ma trận hệ số $\neq 0$.`],
              ["Loại C", String.raw`Đa thức thứ hai bằng $2$ lần đa thức thứ nhất: PTTT.`],
              ["Tính định thức A, B", String.raw`Xếp hệ số $(a_0, a_1, a_2)$ thành hàng: $\det\begin{pmatrix}3&1&2\\-1&1&-2\\-1&5&3\end{pmatrix} = 36 \neq 0$, còn $\det\begin{pmatrix}1&0&1\\2&-1&1\\4&-3&1\end{pmatrix} = 0$.`],
            ]}
            answer="Chọn A"
          />
          <ExamQ
            n={40}
            topic="tham số để véc tơ thuộc không gian sinh"
            from="áp dụng 2.2.2"
            stem={String.raw`Với giá trị nào của $a$ thì $x = (1, 2, a)$ thuộc không gian con sinh bởi $(3, 1, 2)$, $(-1, 1, -2)$, $(2, -1, 3)$ của $\mathbb{R}^3$?`}
            opts={[String.raw`$a \neq 1$`, String.raw`$a = -1$`, String.raw`$a \neq -1$`, String.raw`$a = 1$`]}
            steps={[
              ["Ba véc tơ sinh chỉ là một mặt phẳng", String.raw`Định thức của ba véc tơ bằng $0$; thật vậy $(2, -1, 3) = \frac{1}{4}(3, 1, 2) - \frac{5}{4}(-1, 1, -2)$. Vậy không gian sinh là $\operatorname{span}\{v_1, v_2\}$ với $v_1 = (3, 1, 2)$, $v_2 = (-1, 1, -2)$.`],
              ["Điều kiện $x \in \operatorname{span}\{v_1, v_2\}$", String.raw`$v_1, v_2, x$ phải PTTT: $\det\begin{pmatrix}3&-1&1\\1&1&2\\2&-2&a\end{pmatrix} = 4(a + 1) = 0$.`],
            ]}
            answer="$a = -1$, chọn B"
          />
          <Box kind="trap" title="Đừng vội chọn $a \neq \dots$">
            <T>{String.raw`Nếu ba véc tơ sinh ĐLTT thì chúng sinh cả $\mathbb{R}^3$ và **mọi** $a$ đều được, không có phương án nào khớp. Đó là dấu hiệu phải kiểm tra định thức của ba véc tơ sinh trước.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "de-so-chieu",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 10 và 25: số chiều, tổng trực tiếp",
      navTitle: "Đề 101: câu 10, 25",
      body: (
        <>
          <ExamQ
            n={10}
            topic="số chiều không gian nghiệm"
            from="áp dụng 2.5"
            stem={String.raw`Cho $U = \{(x, y, z, t) \mid x + 2y + z - 3t = 0\}$ của $\mathbb{R}^4$. Khẳng định nào đúng?`}
            opts={[String.raw`$\dim U = 2$`, String.raw`$\dim U = 4$`, String.raw`$\dim U = 1$`, String.raw`$\dim U = 3$`]}
            steps={[
              ["Đếm ẩn tự do", String.raw`Rút $x = -2y - z + 3t$, còn $y, z, t$ tự do: $(x, y, z, t) = y(-2, 1, 0, 0) + z(-1, 0, 1, 0) + t(3, 0, 0, 1)$, ba véc tơ ĐLTT.`],
            ]}
            answer="$\dim U = 4 - 1 = 3$, chọn D"
          />
          <Box kind="tip" title="Lỗi đánh máy trong đề">
            <T>{String.raw`Đề gốc viết phương trình là $x + 2y + z - 3w = 0$ trong khi biến là $(x, y, z, t)$; hiểu $w$ là $t$.`}</T>
          </Box>
          <ExamQ
            n={25}
            topic="tổng trực tiếp"
            from="áp dụng Định lý 2.5, 2.15"
            stem={String.raw`Cho $W_1, W_2$ là các không gian con của $\mathbb{R}^3$. Khẳng định nào **không đúng**?`}
            opts={[
              String.raw`Nếu $W_1 = \{(x, y, 0)\}$, $W_2 = \{(0, y, y)\}$ thì $\mathbb{R}^3 = W_1 \oplus W_2$.`,
              String.raw`Nếu $W_1 = \{(x, y, 0)\}$, $W_2 = \{(x, y, z) \mid x - y + 2z = 0\}$ thì $\mathbb{R}^3 = W_1 \oplus W_2$.`,
              String.raw`$W_1 + W_2$ là tổng trực tiếp khi và chỉ khi $\dim(W_1 \cap W_2) = 0$.`,
              String.raw`Nếu $\mathbb{R}^3 = W_1 \oplus W_2$ thì $\dim W_1 + \dim W_2 = 3$.`,
            ]}
            steps={[
              ["A đúng", String.raw`$(0, y, y)$ có tọa độ thứ ba bằng $0$ chỉ khi $y = 0$, nên giao bằng $\{0\}$; số chiều $2 + 1 = 3$.`],
              ["B sai", String.raw`Hai mặt phẳng: $\dim W_1 = \dim W_2 = 2$. Nếu tổng trực tiếp thì $\dim = 4 > 3$, vô lý. Cụ thể $(1, 1, 0)$ thuộc cả hai.`],
              ["C, D đúng", "C là Định lý 2.5 viết theo số chiều; D là hệ quả của công thức Grassmann."],
            ]}
            answer="Chọn B"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · các dạng trắc nghiệm trên slide",
      title: "Quiz Chương 2",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("ds-c2-q1", String.raw`Tập nào là không gian con của $\mathbb{R}^3$? (Dạng 6, tr. 36)`,
              [String.raw`$\{xy = 0\}$`, String.raw`$\{z \ge 0\}$`, String.raw`$\{x = 1\}$`, String.raw`$\{x + y - z = 0\}$`],
              3, "Tập nghiệm phương trình tuyến tính thuần nhất. Các tập còn lại lần lượt không đóng với cộng, với nhân vô hướng, và không chứa véc tơ không."),
            q("ds-c2-q2", String.raw`Tìm $m$ để $(2, 3, m) \in \operatorname{span}\{(1, 0, 1), (0, 1, 2)\}$. (Dạng 5, tr. 25)`,
              ["$m = 9$", "$m = 7$", "$m = 10$", "$m = 8$"],
              3, String.raw`Hai tọa độ đầu cho hệ số $2, 3$, nên $m = 2 \cdot 1 + 3 \cdot 2 = 8$.`),
            q("ds-c2-q3", String.raw`Tìm $m$ để $(1, 2, 0)$, $(2, m, 0)$, $(0, 1, 1)$ ĐLTT. (Dạng 12, tr. 69)`,
              [String.raw`$m \in \mathbb{R}$`, "$m = 4$", String.raw`$m \neq 4$`, String.raw`$m \neq 2$`],
              2, String.raw`Định thức bằng $m - 4$.`),
            q("ds-c2-q4", String.raw`Tọa độ của $v = (1, 5, 7)$ trong cơ sở $B = ((1, 1, 0), (0, 1, 1), (0, 0, 1))$ là (Dạng 18, tr. 86)`,
              ["$(1, 5, 7)$", "$(1, 4, 3)$", "$(1, 5, 2)$", "$(1, 4, 7)$"],
              1, String.raw`Giải $a = 1$, $a + b = 5$, $b + c = 7$ được $(1, 4, 3)$.`),
            q("ds-c2-q5", String.raw`$\dim U = 3$, $\dim W = 4$, $\dim(U \cap W) = 1$. Khi đó $\dim(U + W)$ bằng (Dạng 20, tr. 103)`,
              ["5", "7", "6", "8"],
              2, String.raw`Grassmann: $3 + 4 - 1 = 6$.`),
            q("ds-c2-q6", String.raw`$\dim V = 4$. Hệ nào chắc chắn là cơ sở của $V$? (Dạng 16, tr. 95)`,
              ["4 véc tơ bất kỳ", "3 véc tơ ĐLTT", "5 véc tơ sinh $V$", "4 véc tơ ĐLTT"],
              3, "Đủ số chiều véc tơ và ĐLTT thì là cơ sở."),
          ]}
        />
      ),
    },
  ],
};
