import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";

/** Chương II theo slide giảng viên `Chuong 2.pdf` (84 trang), đối chiếu từng trang. Phần II dùng đề mẫu cuối kỳ mã 102. */
const SRC = "Chuong 2.pdf";

export const chuong2: LectureChapter = {
  subject: "giai-tich-1",
  slug: "chuong-2",
  number: 2,
  title: "Giới hạn của hàm số một biến số",
  sections: [
    {
      id: "ham-so",
      part: 1,
      kicker: `Mục 2.1 · ${SRC} tr. 1–17`,
      title: "Các khái niệm cơ bản về hàm số",
      navTitle: "2.1 Hàm số cơ bản",
      body: (
        <>
          <Box kind="def" title="Hàm chẵn, hàm lẻ" source={`${SRC} · tr. 2–3`}>
            <T>{String.raw`Cho $f$ xác định trên tập $X$ đối xứng (tức $x \in X \Rightarrow -x \in X$).`}</T>
            <UL
              items={[
                String.raw`$f$ **chẵn** nếu $f(-x) = f(x)$ với mọi $x \in X$: đồ thị đối xứng qua trục $Oy$.`,
                String.raw`$f$ **lẻ** nếu $f(-x) = -f(x)$ với mọi $x \in X$: đồ thị đối xứng qua gốc $O$.`,
                String.raw`Đa thức chỉ chứa lũy thừa bậc chẵn là hàm chẵn, chỉ chứa bậc lẻ là hàm lẻ. Tích hai hàm cùng tính chẵn lẻ là hàm chẵn, khác tính là hàm lẻ.`,
              ]}
            />
          </Box>
          <Box kind="def" title="Đơn điệu, bị chặn" source={`${SRC} · tr. 4–10`}>
            <UL
              items={[
                String.raw`**Tăng** trên $X$: $x_1 < x_2 \Rightarrow f(x_1) \le f(x_2)$; tăng ngặt nếu có dấu $<$. Giảm định nghĩa tương tự.`,
                String.raw`**Bị chặn trên**: có $M$ để $f(x) \le M$ với mọi $x \in X$; khi đó tồn tại $\sup_X f$. Bị chặn dưới tương tự với $\inf_X f$.`,
              ]}
            />
          </Box>
          <Box kind="def" title="Hàm hợp, hàm ngược" source={`${SRC} · tr. 11–13`}>
            <T>{String.raw`Hàm hợp $(g \circ f)(x) = g(f(x))$. Hàm $f$ đơn điệu ngặt là một song ánh từ $X$ lên $f(X)$, nên có hàm ngược $f^{-1}$; đồ thị của $f$ và $f^{-1}$ đối xứng qua đường $y = x$.`}</T>
          </Box>
          <Box kind="formula" title="Bốn hàm lượng giác ngược" source={`${SRC} · tr. 14–17`}>
            <MD>{String.raw`\begin{aligned} y &= \arcsin x: & [-1, 1] &\to \left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right] \\ y &= \arccos x: & [-1, 1] &\to [0, \pi] \\ y &= \arctan x: & \mathbb{R} &\to \left(-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right) \\ y &= \operatorname{arccot} x: & \mathbb{R} &\to (0, \pi) \end{aligned}`}</MD>
            <T>{String.raw`$\arcsin$, $\arctan$ là hàm lẻ và tăng; $\arccos$, $\operatorname{arccot}$ giảm. $\arctan$ và $\operatorname{arccot}$ **luôn bị chặn**, dùng rất nhiều trong bài giới hạn.`}</T>
          </Box>
          <Example
            title="Nhận diện hàm chẵn, hàm lẻ"
            source={`${SRC} · tr. 3 (Ví dụ 2.1)`}
            problem={<T>{String.raw`Xét $f(x) = 3x^4 - 4x^2 + 7$, $g(x) = x^5 - 4x^3 + 2x$, $h(x) = x^5 - 4x^2 + 2x$.`}</T>}
            steps={[
              <Step key="1" title="$f$ chỉ chứa bậc chẵn">
                <T>{String.raw`$f(-x) = 3x^4 - 4x^2 + 7 = f(x)$: hàm chẵn.`}</T>
              </Step>,
              <Step key="2" title="$g$ chỉ chứa bậc lẻ">
                <T>{String.raw`$g(-x) = -x^5 + 4x^3 - 2x = -g(x)$: hàm lẻ.`}</T>
              </Step>,
              <Step key="3" title="$h$ lẫn cả bậc chẵn và lẻ">
                <T>{String.raw`$h(-x) = -x^5 - 4x^2 - 2x$, khác cả $h(x)$ lẫn $-h(x)$: không chẵn, không lẻ.`}</T>
              </Step>,
            ]}
          />
        </>
      ),
    },
    {
      id: "gioi-han",
      part: 1,
      kicker: `Mục 2.2 · ${SRC} tr. 28–54`,
      title: "Giới hạn của hàm số",
      navTitle: "2.2 Giới hạn hàm số",
      body: (
        <>
          <Box kind="def" title="Giới hạn tại một điểm" source={`${SRC} · tr. 28`}>
            <MD>{String.raw`\lim_{x \to a} f(x) = l \iff \forall \varepsilon > 0,\ \exists \delta > 0:\ 0 < |x - a| < \delta \Rightarrow |f(x) - l| < \varepsilon`}</MD>
            <T>{String.raw`Tương đương (ngôn ngữ dãy): với **mọi** dãy $x_n \to a$, $x_n \ne a$ thì $f(x_n) \to l$. Muốn chứng minh không có giới hạn, chỉ cần tìm hai dãy $x_n, x_n' \to a$ mà $f(x_n)$, $f(x_n')$ có hai giới hạn khác nhau.`}</T>
          </Box>
          <Box kind="theorem" title="Giới hạn một phía" source={`${SRC} · tr. 29–30, ĐL 2.3`}>
            <MD>{String.raw`\lim_{x \to a} f(x) = l \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = l`}</MD>
          </Box>
          <Box kind="theorem" title="Các tính chất dùng để tính" source={`${SRC} · tr. 35–48`}>
            <UL
              items={[
                String.raw`Cộng, trừ, nhân, chia giới hạn như dãy số (mẫu có giới hạn khác $0$).`,
                String.raw`**Kẹp**: $g \le f \le h$ gần $a$ và $\lim g = \lim h = l$ thì $\lim f = l$.`,
                String.raw`**Vô cùng bé nhân bị chặn**: $\lim_{x\to a} u(x) = 0$ và $|v(x)| \le M$ thì $\lim u v = 0$.`,
                String.raw`**Hàm sơ cấp** liên tục trên miền xác định: tại điểm $a$ thuộc miền xác định thì $\lim_{x \to a} f(x) = f(a)$.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Giới hạn cơ bản" source={`${SRC} · tr. 50–51`}>
            <MD>{String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \lim_{x \to \infty}\left(1 + \frac{1}{x}\right)^x = e, \qquad \lim_{x \to 0} (1 + x)^{1/x} = e`}</MD>
            <MD>{String.raw`\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1, \qquad \lim_{x \to 0} \frac{e^x - 1}{x} = 1, \qquad \lim_{x \to 0} \frac{(1 + x)^\alpha - 1}{x} = \alpha`}</MD>
          </Box>
          <Example
            title="Chứng minh giới hạn không tồn tại bằng hai dãy"
            source={`${SRC} · tr. 36 (Ví dụ 2.7)`}
            problem={<T>{String.raw`Chứng minh không tồn tại $\displaystyle\lim_{x \to +\infty} \sin x$.`}</T>}
            steps={[
              <Step key="1" title="Chọn hai dãy cùng tiến ra $+\infty$">
                <T>{String.raw`$x_n = \frac{\pi}{2} + 2n\pi$ và $x_n' = 2n\pi$, $n = 0, 1, 2, \dots$`}</T>
              </Step>,
              <Step key="2" title="Tính giá trị hàm trên hai dãy">
                <T>{String.raw`$\sin x_n = \sin\frac{\pi}{2} = 1 \to 1$, còn $\sin x_n' = \sin 0 = 0 \to 0$.`}</T>
              </Step>,
              <Step key="3" title="Kết luận">
                <T>{String.raw`Hai giới hạn khác nhau, nên theo hệ quả của ĐL 2.2 không tồn tại $\lim_{x\to+\infty} \sin x$. Tương tự với $\cos x$.`}</T>
              </Step>,
            ]}
            answer={String.raw`Không tồn tại $\lim_{x\to+\infty} \sin x$`}
          />
          <Example
            title="Dùng các giới hạn cơ bản"
            source={`${SRC} · tr. 52 (Ví dụ 2.7)`}
            problem={<T>{String.raw`Tính a) $\displaystyle\lim_{x \to 0} (1 + \sin x)^{3/x}$; b) $\displaystyle\lim_{x \to \infty} \left(\frac{x^2 - 1}{x^2 + 1}\right)^{x^2}$; c) $\displaystyle\lim_{x \to 1} \frac{\ln x}{x^2 + x - 2}$.`}</T>}
            steps={[
              <Step key="1" title="a) Dạng $1^\infty$">
                <MD>{String.raw`(1 + \sin x)^{3/x} = \left[(1 + \sin x)^{\frac{1}{\sin x}}\right]^{3 \cdot \frac{\sin x}{x}} \longrightarrow e^{3 \cdot 1} = e^3`}</MD>
              </Step>,
              <Step key="2" title="b) Dạng $1^\infty$">
                <T>{String.raw`$\frac{x^2 - 1}{x^2 + 1} = 1 + \frac{-2}{1 + x^2}$, và $\frac{-2}{1 + x^2} \cdot x^2 \to -2$, nên giới hạn bằng $e^{-2}$.`}</T>
              </Step>,
              <Step key="3" title="c) Dạng $\frac{0}{0}$">
                <MD>{String.raw`\lim_{x \to 1} \frac{\ln(1 + (x - 1))}{(x - 1)(x + 2)} = \lim_{x\to 1} \frac{\ln(1 + (x - 1))}{x - 1} \cdot \frac{1}{x + 2} = 1 \cdot \frac{1}{3}`}</MD>
              </Step>,
            ]}
            answer="a) $e^3$; b) $e^{-2}$; c) $\frac{1}{3}$"
          />
          <Box kind="trap">
            <T>{String.raw`Mẫu chứa $a^{1/x}$ hoặc $a^{-1/x}$ khi $x \to 0$: luôn tách hai phía, vì một phía ra $0$, phía kia ra $\infty$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "vcb-vcl",
      part: 1,
      kicker: `Mục 2.3 · ${SRC} tr. 55–65`,
      title: "Vô cùng bé, vô cùng lớn và quy tắc ngắt bỏ",
      navTitle: "2.3 VCB, VCL",
      body: (
        <>
          <Box kind="def" title="Vô cùng bé và so sánh" source={`${SRC} · tr. 55–57`}>
            <T>{String.raw`$\alpha(x)$ là **vô cùng bé** (VCB) khi $x \to a$ nếu $\lim_{x\to a} \alpha(x) = 0$. Với hai VCB $\alpha, \beta$, xét $k = \lim \frac{\alpha}{\beta}$:`}</T>
            <UL
              items={[
                String.raw`$k = 0$: $\alpha$ là VCB **bậc cao hơn** $\beta$, viết $\alpha = o(\beta)$.`,
                String.raw`$k \ne 0$ hữu hạn: cùng bậc. Riêng $k = 1$: **tương đương**, viết $\alpha \sim \beta$.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Bảng tương đương khi $u \to 0$" source={`${SRC} · tr. 58`}>
            <MD>{String.raw`\begin{aligned} \sin u \sim \tan u \sim \arcsin u \sim \arctan u &\sim u, & 1 - \cos u &\sim \tfrac{u^2}{2} \\ e^u - 1 \sim \ln(1 + u) &\sim u, & a^u - 1 &\sim u \ln a \\ (1 + u)^\alpha - 1 &\sim \alpha u \end{aligned}`}</MD>
            <T>{String.raw`Thay tương đương được trong **tích và thương**: nếu $\alpha \sim \alpha_1$, $\beta \sim \beta_1$ thì $\lim \frac{\alpha}{\beta} = \lim \frac{\alpha_1}{\beta_1}$.`}</T>
          </Box>
          <Box kind="theorem" title="Quy tắc ngắt bỏ" source={`${SRC} · tr. 59, 64`}>
            <UL
              items={[
                String.raw`Tổng các VCB tương đương với VCB **bậc thấp nhất** trong tổng (khi không triệt tiêu).`,
                String.raw`Tổng các VCL (vô cùng lớn) tương đương với VCL **bậc cao nhất**.`,
              ]}
            />
          </Box>
          <Example
            title="Thay vô cùng bé tương đương"
            source={`${SRC} · tr. 65 (Ví dụ 2.12)`}
            problem={<T>{String.raw`Tính a) $\displaystyle\lim_{x \to 0} \frac{\sin 2x}{\sin 4x}$; b) $\displaystyle\lim_{x \to 0} \frac{\tan^2 x - x^3}{\sin^2 x}$.`}</T>}
            steps={[
              <Step key="1" title="Câu a">
                <T>{String.raw`$\sin 2x \sim 2x$, $\sin 4x \sim 4x$ nên giới hạn bằng $\lim \frac{2x}{4x} = \frac{1}{2}$.`}</T>
              </Step>,
              <Step key="2" title="Câu b, ngắt bỏ VCB cấp cao">
                <T>{String.raw`Tử: $\tan^2 x \sim x^2$ là cấp 2, còn $x^3$ cấp 3 nên bỏ: $\tan^2 x - x^3 \sim x^2$. Mẫu $\sin^2 x \sim x^2$. Giới hạn bằng $1$.`}</T>
              </Step>,
            ]}
            answer="a) $\frac{1}{2}$; b) $1$"
          />
          <Example
            title="Biến hiệu thành tích rồi mới thay tương đương"
            source={`${SRC} · tr. 53 (Ví dụ 2.10)`}
            problem={<T>{String.raw`Tính $\displaystyle\lim_{x \to 0} \frac{\cos x - \cos 3x}{x^2}$.`}</T>}
            steps={[
              <Step key="1" title="Công thức cộng thành nhân">
                <MD>{String.raw`\cos x - \cos 3x = -2\sin 2x \sin(-x) = 2 \sin 2x \sin x`}</MD>
              </Step>,
              <Step key="2" title="Tách thành các giới hạn cơ bản">
                <MD>{String.raw`\frac{2\sin 2x \sin x}{x^2} = 4 \cdot \frac{\sin 2x}{2x} \cdot \frac{\sin x}{x} \xrightarrow{x \to 0} 4 \cdot 1 \cdot 1 = 4`}</MD>
              </Step>,
            ]}
            answer="$4$"
          />
          <Box kind="trap" title="Ví dụ minh họa">
            <T>{String.raw`Slide tr. 59 nhắc: quy tắc ngắt bỏ chỉ dùng cho **tỉ số** hai VCB. Ví dụ $\lim_{x\to 0} \frac{\tan x - \sin x}{x^3}$: thay $\tan x \sim x$, $\sin x \sim x$ vào **hiệu** sẽ ra $0$, sai. Đúng là $\tan x - \sin x = \tan x(1 - \cos x) \sim x \cdot \frac{x^2}{2}$, nên giới hạn bằng $\frac{1}{2}$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "lien-tuc",
      part: 1,
      kicker: `Mục 2.3 (hàm liên tục) · ${SRC} tr. 66–79`,
      title: "Hàm số liên tục và điểm gián đoạn",
      navTitle: "2.3 Liên tục",
      body: (
        <>
          <Box kind="def" title="Liên tục tại một điểm" source={`${SRC} · tr. 66–67`}>
            <MD>{String.raw`f \text{ liên tục tại } x_0 \iff \lim_{x \to x_0} f(x) = f(x_0) \iff \lim_{x \to x_0^-} f(x) = \lim_{x \to x_0^+} f(x) = f(x_0)`}</MD>
            <T>{String.raw`Liên tục trái, liên tục phải: chỉ dùng một phía. Liên tục trên đoạn $[a, b]$: liên tục tại mọi điểm trong, liên tục phải tại $a$, liên tục trái tại $b$.`}</T>
          </Box>
          <Box kind="def" title="Phân loại điểm gián đoạn" source={`${SRC} · tr. 69–70`}>
            <UL
              items={[
                String.raw`**Loại I**: hai giới hạn một phía $f(x_0^-)$, $f(x_0^+)$ đều hữu hạn. Nếu chúng bằng nhau (khác $f(x_0)$ hoặc $f$ không xác định tại $x_0$) là gián đoạn **bỏ được**; khác nhau là **bước nhảy** $|f(x_0^+) - f(x_0^-)|$.`,
                String.raw`**Loại II**: ít nhất một giới hạn một phía vô hạn hoặc không tồn tại.`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Phép toán và hàm hợp" source={`${SRC} · tr. 73–74, ĐL 2.15`}>
            <T>{String.raw`$f, g$ liên tục tại $x_0$ thì $f \pm g$, $fg$, $|f|$ và $\frac{f}{g}$ (khi $g(x_0) \ne 0$) liên tục tại $x_0$. Hàm hợp của hai hàm liên tục là liên tục. **Chiều ngược lại không đúng**: $f + g$ liên tục không suy ra được $f$, $g$ liên tục.`}</T>
          </Box>
          <Box kind="theorem" title="Hàm liên tục trên đoạn" source={`${SRC} · tr. 75–77`}>
            <UL
              items={[
                String.raw`**Weierstrass**: $f$ liên tục trên $[a, b]$ thì bị chặn và đạt được giá trị lớn nhất, nhỏ nhất trên đoạn đó.`,
                String.raw`**Bolzano–Cauchy**: $f$ liên tục trên $[a, b]$ và $f(a) f(b) < 0$ thì có $c \in (a, b)$ với $f(c) = 0$.`,
              ]}
            />
          </Box>
          <Example
            title="Áp dụng Bolzano–Cauchy: điểm bất động"
            source={`${SRC} · tr. 76 (Ví dụ 2.13)`}
            problem={<T>{String.raw`Cho $f: [a, b] \to [a, b]$ liên tục trên $[a, b]$. Chứng minh tồn tại $c \in [a, b]$ sao cho $f(c) = c$.`}</T>}
            steps={[
              <Step key="1" title="Xét hàm phụ">
                <T>{String.raw`$\varphi(x) = f(x) - x$ liên tục trên $[a, b]$.`}</T>
              </Step>,
              <Step key="2" title="Xét dấu ở hai đầu">
                <T>{String.raw`Vì $f(a), f(b) \in [a, b]$ nên $\varphi(a) = f(a) - a \ge 0$ và $\varphi(b) = f(b) - b \le 0$, do đó $\varphi(a)\varphi(b) \le 0$.`}</T>
              </Step>,
              <Step key="3" title="Kết luận">
                <T>{String.raw`Theo hệ quả 2 (tr. 76) tồn tại $c \in [a, b]$ với $\varphi(c) = 0$, tức $f(c) = c$.`}</T>
              </Step>,
            ]}
          />
        </>
      ),
    },
    {
      id: "de-102-c2",
      part: 2,
      kicker: "Đề mẫu cuối kỳ · mã 102",
      title: "Câu 7, 17, 20, 33 và 37",
      navTitle: "Đề 102: câu 7, 17, 20, 33, 37",
      body: (
        <>
          <Example
            title="Câu 7 · giới hạn một phía có hàm mũ"
            source="Đề 102 · áp dụng 2.2"
            problem={
              <>
                <T>{String.raw`Cho $f(x) = \dfrac{2 + 5^{-2/x}}{3 - 4^{-3/x}}$, $x \ne 0$. Tính $\lim_{x \to 0^+} f(x)$.`}</T>
                <UL
                  items={[
                    String.raw`A. $-\frac{5}{4}$`,
                    String.raw`B. Không tồn tại`,
                    String.raw`C. $-7$`,
                    String.raw`D. $\frac{2}{3}$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Xét các số mũ">
                <T>{String.raw`$x \to 0^+$ thì $-\frac{2}{x} \to -\infty$ và $-\frac{3}{x} \to -\infty$, nên $5^{-2/x} \to 0$, $4^{-3/x} \to 0$.`}</T>
              </Step>,
              <Step key="2" title="Thay vào">
                <MD>{String.raw`\lim_{x \to 0^+} f(x) = \frac{2 + 0}{3 - 0} = \frac{2}{3}`}</MD>
              </Step>,
            ]}
            answer="$\frac{2}{3}$, chọn D"
          />
          <Example
            title="Câu 17 · tìm $m$ để liên tục"
            source="Đề 102 · áp dụng 2.3"
            problem={
              <>
                <T>{String.raw`$f(x) = \dfrac{\ln(1 + 3x) - \ln(1 - 2x)}{\sin 7x}$ khi $0 < |x| < \frac{1}{3}$ và $f(0) = m$. Tìm $m$ để $f$ liên tục tại $0$.`}</T>
                <UL
                  items={[
                    String.raw`A. $m = \frac{1}{7}$`,
                    String.raw`B. $m = 1$`,
                    String.raw`C. $m = \frac{1}{12}$`,
                    String.raw`D. $m = \frac{5}{7}$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Tương đương từng số hạng">
                <T>{String.raw`$\ln(1 + 3x) \sim 3x$, $\ln(1 - 2x) \sim -2x$. Hiệu $3x - (-2x) = 5x \ne 0$ nên không bị triệt tiêu, tử $\sim 5x$. Mẫu $\sin 7x \sim 7x$.`}</T>
              </Step>,
              <Step key="2" title="Giới hạn và điều kiện">
                <T>{String.raw`$\lim_{x \to 0} f(x) = \frac{5x}{7x} = \frac{5}{7}$. Liên tục khi $m = \frac{5}{7}$.`}</T>
              </Step>,
            ]}
            answer="$m = \frac{5}{7}$, chọn D"
          />
          <Example
            title="Câu 20 · chẵn lẻ"
            source="Đề 102 · áp dụng 2.1"
            problem={
              <>
                <T>{String.raw`$f(x) = (x^4 - 2)\cos x$ và $g(x) = \dfrac{x}{\pi(x^2 + 3)}$. Khẳng định nào đúng?`}</T>
                <UL
                  items={[
                    String.raw`A. $f$ lẻ, $g$ chẵn.`,
                    String.raw`B. $f$ chẵn, $g$ lẻ.`,
                    String.raw`C. $f$ chẵn, $g$ chẵn.`,
                    String.raw`D. $f$ lẻ, $g$ lẻ.`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Thay $-x$">
                <T>{String.raw`$f(-x) = (x^4 - 2)\cos x = f(x)$: chẵn. $g(-x) = \frac{-x}{\pi(x^2 + 3)} = -g(x)$: lẻ. Nhớ: $\cos$ chẵn, đa thức bậc chẵn nhân $\cos$ vẫn chẵn.`}</T>
              </Step>,
            ]}
            answer="$f$ chẵn, $g$ lẻ, chọn B"
          />
          <Example
            title="Câu 33 · tính chất hàm liên tục"
            source="Đề 102 · áp dụng 2.3"
            problem={
              <>
                <T>Khẳng định nào không đúng?</T>
                <UL
                  items={[
                    String.raw`A. $f, g$ liên tục tại $x_0$ $\iff$ $f + g$ liên tục tại $x_0$.`,
                    String.raw`B. $f$ liên tục tại $x_0$ thì $f$ liên tục phải tại $x_0$.`,
                    String.raw`C. $f, g$ liên tục tại $x_0$ thì $f - g$ liên tục tại $x_0$.`,
                    String.raw`D. $f$ liên tục tại $x_0$ thì $|f|$ liên tục tại $x_0$.`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Phản ví dụ cho chiều ngược của A">
                <T>{String.raw`Lấy $f(x) = \operatorname{sign} x$ và $g(x) = -\operatorname{sign} x$: cả hai gián đoạn tại $0$, nhưng $f + g \equiv 0$ liên tục. Vậy "$\iff$" sai.`}</T>
              </Step>,
            ]}
            answer="Chọn A"
          />
          <Example
            title="Câu 37 · hàm $\arctan ax$"
            source="Đề 102 · áp dụng 2.1"
            problem={<T>{String.raw`Cho $y = \arctan ax$, $a > 0$. Khẳng định nào đúng: A. không bị chặn; B. miền xác định $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$; C. miền giá trị $\mathbb{R}$; D. $y' = \dfrac{a}{1 + a^2x^2}$.`}</T>}
            steps={[
              <Step key="1" title="Loại A, B, C">
                <T>{String.raw`$\arctan$ xác định trên $\mathbb{R}$, giá trị trong $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, nên bị chặn. A, B, C đều sai.`}</T>
              </Step>,
              <Step key="2" title="Kiểm tra D">
                <T>{String.raw`Đạo hàm hàm hợp: $y' = \frac{1}{1 + (ax)^2} \cdot a$.`}</T>
              </Step>,
            ]}
            answer="Chọn D"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương II",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("gt1-c2-q1", String.raw`$\displaystyle\lim_{x \to 0} \frac{e^{2x} - 1}{\sin 5x}$ bằng`,
              [String.raw`$\frac{5}{2}$`, String.raw`$\frac{2}{5}$`, String.raw`$1$`, String.raw`$0$`],
              1, String.raw`$e^{2x} - 1 \sim 2x$, $\sin 5x \sim 5x$, thương $\to \frac{2}{5}$.`),
            q("gt1-c2-q2", String.raw`$\displaystyle\lim_{x \to 0} \frac{1 - \cos 4x}{x \tan x}$ bằng`,
              [String.raw`$4$`, String.raw`$16$`, String.raw`$8$`, String.raw`$2$`],
              2, String.raw`$1 - \cos 4x \sim 8x^2$, $x\tan x \sim x^2$, thương $\to 8$.`),
            q("gt1-c2-q3", String.raw`Điểm $x = 0$ của $f(x) = \dfrac{\sin x}{|x|}$ là`,
              ["Điểm liên tục", "Gián đoạn bỏ được", "Gián đoạn loại I, bước nhảy 2", "Gián đoạn loại II"],
              2, String.raw`$f(0^+) = 1$, $f(0^-) = -1$: hữu hạn và khác nhau, bước nhảy $|1 - (-1)| = 2$.`),
            q("gt1-c2-q4", String.raw`Miền giá trị của $y = \arccos x$ là`,
              [String.raw`$\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$`, String.raw`$[0, \pi]$`, String.raw`$(0, \pi)$`, String.raw`$[-1, 1]$`],
              1, String.raw`$\arccos: [-1, 1] \to [0, \pi]$.`),
            q("gt1-c2-q5", String.raw`$\displaystyle\lim_{x \to \infty} \left(\frac{x + 3}{x - 1}\right)^{x}$ bằng`,
              [String.raw`$e^4$`, String.raw`$e^3$`, String.raw`$1$`, String.raw`$e^{-4}$`],
              0, String.raw`Dạng $1^\infty$: $\frac{x + 3}{x - 1} - 1 = \frac{4}{x - 1}$, nhân với $x$ được $\to 4$, kết quả $e^4$.`),
          ]}
        />
      ),
    },
  ],
};
