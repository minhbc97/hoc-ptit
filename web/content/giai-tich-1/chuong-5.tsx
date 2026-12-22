import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";

/** Chương V theo slide giảng viên `Chuong 5.pdf` (124 trang). Phần II dùng đề mẫu cuối kỳ mã 102. */
const SRC = "Chuong 5.pdf";

export const chuong5: LectureChapter = {
  subject: "giai-tich-1",
  slug: "chuong-5",
  number: 5,
  title: "Lý thuyết chuỗi",
  sections: [
    {
      id: "chuoi-so",
      part: 1,
      kicker: `Mục 5.1 · ${SRC} tr. 3–14`,
      title: "Chuỗi số: hội tụ, điều kiện cần, chuỗi hình học",
      navTitle: "5.1 Chuỗi số",
      body: (
        <>
          <Box kind="def" title="Chuỗi số và tổng riêng" source={`${SRC} · tr. 3–5`}>
            <T>{String.raw`Với dãy $\{u_n\}$, lập tổng riêng $S_n = u_1 + \dots + u_n$. Chuỗi $\sum_{n=1}^{\infty} u_n$ **hội tụ** về $S$ nếu $\lim S_n = S$ hữu hạn; ngược lại là phân kỳ.`}</T>
          </Box>
          <Box kind="theorem" title="Điều kiện cần và chuỗi hình học" source={`${SRC} · tr. 7–10`}>
            <UL
              items={[
                String.raw`Chuỗi hội tụ thì $u_n \to 0$. Dùng chiều phản đảo: $u_n \not\to 0$ thì chuỗi **phân kỳ**. Chiều ngược sai: $\sum \frac{1}{n}$ phân kỳ dù $\frac{1}{n} \to 0$.`,
                String.raw`**Chuỗi hình học** $\sum_{n=0}^{\infty} q^n = \frac{1}{1 - q}$ khi $|q| < 1$; phân kỳ khi $|q| \ge 1$.`,
                String.raw`Bỏ hoặc thêm hữu hạn số hạng không đổi tính hội tụ; nhân với hằng số khác $0$ cũng vậy.`,
              ]}
            />
          </Box>
          <Example
            title="Tính tổng chuỗi"
            source="Ví dụ minh họa"
            problem={<T>{String.raw`Tính $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n + 1)}$ và $\displaystyle\sum_{n=0}^{\infty} \frac{2^n + 1}{3^n}$.`}</T>}
            steps={[
              <Step key="1" title="Chuỗi thứ nhất: tổng lồng">
                <T>{String.raw`$\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n + 1}$, nên $S_n = 1 - \frac{1}{n + 1} \to 1$.`}</T>
              </Step>,
              <Step key="2" title="Chuỗi thứ hai: tách hai chuỗi hình học">
                <MD>{String.raw`\sum_{n=0}^\infty \left(\frac{2}{3}\right)^n + \sum_{n=0}^\infty \left(\frac{1}{3}\right)^n = 3 + \frac{3}{2} = \frac{9}{2}`}</MD>
              </Step>,
            ]}
            answer="$1$ và $\frac{9}{2}$"
          />
        </>
      ),
    },
    {
      id: "chuoi-duong",
      part: 1,
      kicker: `Mục 5.2 · ${SRC} tr. 15–30`,
      title: "Chuỗi số dương: so sánh, D'Alembert, Cauchy, tích phân",
      navTitle: "5.2 Chuỗi số dương",
      body: (
        <>
          <Box kind="theorem" title="Các tiêu chuẩn cho $u_n \ge 0$" source={`${SRC} · tr. 15–25`}>
            <UL
              items={[
                String.raw`**So sánh**: $0 \le u_n \le v_n$: $\sum v_n$ hội tụ $\Rightarrow$ $\sum u_n$ hội tụ; $\sum u_n$ phân kỳ $\Rightarrow$ $\sum v_n$ phân kỳ. Dạng giới hạn: $\frac{u_n}{v_n} \to k \in (0, \infty)$ thì cùng tính chất.`,
                String.raw`**D'Alembert**: $\lim \frac{u_{n+1}}{u_n} = D$. $D < 1$ hội tụ, $D > 1$ phân kỳ, $D = 1$ chưa kết luận. Hợp với giai thừa, $a^n$.`,
                String.raw`**Cauchy**: $\lim \sqrt[n]{u_n} = C$, kết luận như D'Alembert. Hợp với dạng $(\ldots)^n$.`,
                String.raw`**Tích phân**: $f$ dương, giảm, $u_n = f(n)$ thì $\sum u_n$ và $\int_1^\infty f$ cùng hội tụ hoặc cùng phân kỳ.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Chuỗi Riemann (chuỗi so sánh chuẩn)" source={`${SRC} · tr. 23`}>
            <MD>{String.raw`\sum_{n=1}^{\infty} \frac{1}{n^\alpha} \text{ hội tụ} \iff \alpha > 1`}</MD>
          </Box>
          <Example
            title="Chọn đúng tiêu chuẩn"
            source="Ví dụ minh họa"
            problem={<T>{String.raw`Xét sự hội tụ: a) $\sum \dfrac{n^2}{2^n}$; b) $\sum \left(\dfrac{2n + 1}{3n - 1}\right)^n$; c) $\sum \dfrac{n + 1}{n^3 + 2}$.`}</T>}
            steps={[
              <Step key="1" title="a) D'Alembert">
                <T>{String.raw`$\frac{u_{n+1}}{u_n} = \frac{(n + 1)^2}{2n^2} \to \frac{1}{2} < 1$: hội tụ.`}</T>
              </Step>,
              <Step key="2" title="b) Cauchy">
                <T>{String.raw`$\sqrt[n]{u_n} = \frac{2n + 1}{3n - 1} \to \frac{2}{3} < 1$: hội tụ.`}</T>
              </Step>,
              <Step key="3" title="c) So sánh với Riemann">
                <T>{String.raw`$\frac{n + 1}{n^3 + 2} \sim \frac{1}{n^2}$, $\alpha = 2 > 1$: hội tụ.`}</T>
              </Step>,
            ]}
            answer="Cả ba đều hội tụ"
          />
        </>
      ),
    },
    {
      id: "dan-dau",
      part: 1,
      kicker: `Mục 5.3 · ${SRC} tr. 31–38`,
      title: "Chuỗi đan dấu (Leibniz) và chuỗi có dấu bất kỳ",
      navTitle: "5.3 Đan dấu, Leibniz",
      body: (
        <>
          <Box kind="theorem" title="Leibniz và hội tụ tuyệt đối" source={`${SRC} · tr. 31–36`}>
            <UL
              items={[
                String.raw`**Leibniz**: $\sum (-1)^{n-1} u_n$ với $u_n \ge 0$ **giảm** và $u_n \to 0$ thì hội tụ.`,
                String.raw`$\sum |u_n|$ hội tụ thì $\sum u_n$ hội tụ (**hội tụ tuyệt đối**).`,
                String.raw`$\sum u_n$ hội tụ nhưng $\sum |u_n|$ phân kỳ: **bán hội tụ**. Ví dụ $\sum \frac{(-1)^{n-1}}{n}$.`,
              ]}
            />
          </Box>
          <Example
            title="Tuyệt đối hay bán hội tụ"
            source="Ví dụ minh họa"
            problem={<T>{String.raw`Xét $\sum \dfrac{(-1)^n}{\sqrt{n}}$ và $\sum \dfrac{\sin n}{n^2}$.`}</T>}
            steps={[
              <Step key="1" title="Chuỗi thứ nhất">
                <T>{String.raw`$\frac{1}{\sqrt{n}}$ giảm về $0$: hội tụ theo Leibniz. Nhưng $\sum \frac{1}{\sqrt{n}}$ phân kỳ ($\alpha = \frac{1}{2}$). Vậy bán hội tụ.`}</T>
              </Step>,
              <Step key="2" title="Chuỗi thứ hai">
                <T>{String.raw`$\left|\frac{\sin n}{n^2}\right| \le \frac{1}{n^2}$ hội tụ, nên chuỗi hội tụ tuyệt đối.`}</T>
              </Step>,
            ]}
          />
        </>
      ),
    },
    {
      id: "chuoi-luy-thua",
      part: 1,
      kicker: `Mục 5.4–5.5 · ${SRC} tr. 39–70`,
      title: "Chuỗi hàm và chuỗi lũy thừa: bán kính, miền hội tụ",
      navTitle: "5.4 Chuỗi lũy thừa",
      body: (
        <>
          <Box kind="def" title="Chuỗi hàm" source={`${SRC} · tr. 39–54`}>
            <T>{String.raw`$\sum u_n(x)$ có **miền hội tụ** là tập các $x$ làm chuỗi số hội tụ. Hội tụ đều (tiêu chuẩn Weierstrass: $|u_n(x)| \le a_n$ với $\sum a_n$ hội tụ) cho phép lấy giới hạn, đạo hàm, tích phân từng số hạng.`}</T>
          </Box>
          <Box kind="formula" title="Bán kính hội tụ của $\sum a_n (x - x_0)^n$" source={`${SRC} · tr. 55–58`}>
            <MD>{String.raw`R = \lim_{n\to\infty} \left|\frac{a_n}{a_{n+1}}\right| \quad \text{hoặc} \quad R = \frac{1}{\lim \sqrt[n]{|a_n|}}`}</MD>
            <T>{String.raw`Chuỗi hội tụ tuyệt đối khi $|x - x_0| < R$, phân kỳ khi $|x - x_0| > R$. Tại hai đầu mút $x_0 \pm R$ phải **xét riêng** bằng chuỗi số.`}</T>
          </Box>
          <Example
            title="Tìm miền hội tụ"
            source={`${SRC} · tr. 59–60 (dạng bài)`}
            problem={<T>{String.raw`Tìm miền hội tụ của $\displaystyle\sum_{n=1}^{\infty} \frac{(x - 2)^n}{n \cdot 3^n}$.`}</T>}
            steps={[
              <Step key="1" title="Bán kính">
                <T>{String.raw`$a_n = \frac{1}{n 3^n}$, $\left|\frac{a_n}{a_{n+1}}\right| = \frac{3(n + 1)}{n} \to 3$. Hội tụ khi $|x - 2| < 3$, tức $-1 < x < 5$.`}</T>
              </Step>,
              <Step key="2" title="Đầu mút $x = 5$">
                <T>{String.raw`Chuỗi thành $\sum \frac{1}{n}$: phân kỳ.`}</T>
              </Step>,
              <Step key="3" title="Đầu mút $x = -1$">
                <T>{String.raw`Chuỗi thành $\sum \frac{(-1)^n}{n}$: hội tụ theo Leibniz.`}</T>
              </Step>,
            ]}
            answer="Miền hội tụ $[-1, 5)$"
          />
        </>
      ),
    },
    {
      id: "taylor-fourier",
      part: 1,
      kicker: `Mục 5.6–5.7 · ${SRC} tr. 71–110`,
      title: "Khai triển Taylor và chuỗi Fourier",
      navTitle: "5.6 Taylor, Fourier",
      body: (
        <>
          <Box kind="formula" title="Khai triển Maclaurin thành chuỗi" source={`${SRC} · tr. 78–86`}>
            <MD>{String.raw`e^x = \sum_{n=0}^\infty \frac{x^n}{n!}, \quad \sin x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{(2n+1)!}, \quad \cos x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n}}{(2n)!} \quad (x \in \mathbb{R})`}</MD>
            <MD>{String.raw`\frac{1}{1 - x} = \sum_{n=0}^\infty x^n, \qquad \ln(1 + x) = \sum_{n=1}^\infty \frac{(-1)^{n-1}x^n}{n} \quad (|x| < 1)`}</MD>
            <T>{String.raw`Mẹo: biến đổi hàm cần khai triển về các hàm trong bảng (hạ bậc lượng giác, tách phân thức, đổi biến $t = x - x_0$).`}</T>
          </Box>
          <Box kind="formula" title="Chuỗi Fourier chu kỳ $2l$" source={`${SRC} · tr. 91–106`}>
            <MD>{String.raw`f(x) \sim \frac{a_0}{2} + \sum_{n=1}^\infty \left(a_n \cos\frac{n\pi x}{l} + b_n \sin\frac{n\pi x}{l}\right)`}</MD>
            <MD>{String.raw`a_n = \frac{1}{l}\int_{-l}^{l} f(x)\cos\frac{n\pi x}{l}dx, \qquad b_n = \frac{1}{l}\int_{-l}^{l} f(x)\sin\frac{n\pi x}{l}dx`}</MD>
            <T>{String.raw`$f$ lẻ thì $a_n = 0$ (chuỗi sin) và $b_n = \frac{2}{l}\int_0^l f(x)\sin\frac{n\pi x}{l}dx$; $f$ chẵn thì $b_n = 0$. **Dirichlet**: tại điểm gián đoạn, chuỗi hội tụ về trung bình $\frac{f(x^-) + f(x^+)}{2}$.`}</T>
          </Box>
          <Example
            title="Khai triển thành chuỗi Maclaurin"
            source="Ví dụ minh họa"
            problem={<T>{String.raw`Khai triển $f(x) = \dfrac{1}{x^2 - 3x + 2}$ thành chuỗi Maclaurin.`}</T>}
            steps={[
              <Step key="1" title="Tách phân thức">
                <T>{String.raw`$f = \frac{1}{x - 2} - \frac{1}{x - 1} = \frac{1}{1 - x} - \frac{1}{2}\cdot\frac{1}{1 - x/2}$.`}</T>
              </Step>,
              <Step key="2" title="Dùng chuỗi hình học">
                <MD>{String.raw`f(x) = \sum_{n=0}^\infty x^n - \sum_{n=0}^\infty \frac{x^n}{2^{n+1}} = \sum_{n=0}^\infty \left(1 - \frac{1}{2^{n+1}}\right)x^n, \quad |x| < 1`}</MD>
              </Step>,
            ]}
          />
        </>
      ),
    },
    {
      id: "de-102-c5a",
      part: 2,
      kicker: "Đề mẫu cuối kỳ · mã 102",
      title: "Câu 2, 16, 32 và 38",
      navTitle: "Đề 102: câu 2, 16, 32, 38",
      body: (
        <>
          <Example
            title="Câu 2 · tiêu chuẩn so sánh"
            source="Đề 102 · áp dụng 5.2"
            problem={<T>{String.raw`Cho $0 \le a_n \le b_n$, chuỗi (I) $\sum a_n$ và (II) $\sum b_n$. Khẳng định sai là: "(II) phân kỳ thì (I) phân kỳ".`}</T>}
            steps={[
              <Step key="1" title="Phản ví dụ">
                <T>{String.raw`$a_n = \frac{1}{n^2} \le b_n = \frac{1}{n}$: (II) phân kỳ nhưng (I) hội tụ. So sánh chỉ cho chiều "lớn hội tụ thì nhỏ hội tụ" và "nhỏ phân kỳ thì lớn phân kỳ".`}</T>
              </Step>,
            ]}
            answer="Chọn B"
          />
          <Example
            title="Câu 16 · tổng chuỗi bằng $e^x$"
            source="Đề 102 · áp dụng 5.6"
            problem={<T>{String.raw`Tính $\displaystyle\sum_{n=1}^{\infty} \frac{3^{n-2}}{n!}$.`}</T>}
            steps={[
              <Step key="1" title="Đưa về chuỗi $e^3$">
                <MD>{String.raw`\sum_{n=1}^\infty \frac{3^{n-2}}{n!} = \frac{1}{9}\sum_{n=1}^\infty \frac{3^n}{n!} = \frac{1}{9}\left(e^3 - 1\right)`}</MD>
                <T>{String.raw`Trừ $1$ vì chuỗi $e^3$ bắt đầu từ $n = 0$ với số hạng $1$.`}</T>
              </Step>,
            ]}
            answer="$\frac{e^3 - 1}{9}$, chọn C"
          />
          <Example
            title="Câu 32 · hai chuỗi"
            source="Đề 102 · áp dụng 5.2–5.3"
            problem={<T>{String.raw`(I) $\sum \dfrac{(-1)^{n-1} n}{n^2 + 1}$; (II) $\sum\left(\sin\dfrac{1}{n} + \dfrac{1}{2^n}\right)$.`}</T>}
            steps={[
              <Step key="1" title="(I) Leibniz">
                <T>{String.raw`$\frac{n}{n^2 + 1}$ giảm (với $n \ge 1$) và về $0$: hội tụ.`}</T>
              </Step>,
              <Step key="2" title="(II) So sánh">
                <T>{String.raw`$\sin\frac{1}{n} \sim \frac{1}{n}$ nên $\sum \sin\frac{1}{n}$ phân kỳ; $\sum \frac{1}{2^n}$ hội tụ. Tổng phân kỳ + hội tụ là phân kỳ.`}</T>
              </Step>,
            ]}
            answer="(I) hội tụ, (II) phân kỳ, chọn C"
          />
          <Example
            title="Câu 38 · miền hội tụ"
            source="Đề 102 · áp dụng 5.4"
            problem={<T>{String.raw`Tìm miền hội tụ của $\displaystyle\sum_{n=1}^\infty \left(\frac{n + 1}{3n + 2}\right)^n x^n$.`}</T>}
            steps={[
              <Step key="1" title="Bán kính theo Cauchy">
                <T>{String.raw`$\sqrt[n]{|a_n|} = \frac{n + 1}{3n + 2} \to \frac{1}{3}$, nên $R = 3$.`}</T>
              </Step>,
              <Step key="2" title="Đầu mút $x = \pm 3$">
                <T>{String.raw`$|u_n| = \left(\frac{3n + 3}{3n + 2}\right)^n = \left(1 + \frac{1}{3n + 2}\right)^n \to e^{1/3} \ne 0$. Vi phạm điều kiện cần, phân kỳ ở cả hai đầu.`}</T>
              </Step>,
            ]}
            answer="$(-3, 3)$, chọn B"
          />
        </>
      ),
    },
    {
      id: "de-102-c5b",
      part: 2,
      kicker: "Đề mẫu cuối kỳ · mã 102",
      title: "Câu 6, 21 và 40",
      navTitle: "Đề 102: câu 6, 21, 40",
      body: (
        <>
          <Example
            title="Câu 6 · hạ bậc rồi khai triển"
            source="Đề 102 · áp dụng 5.6"
            problem={<T>{String.raw`Khai triển Maclaurin của $f(x) = \cos^2 2x$.`}</T>}
            steps={[
              <Step key="1" title="Hạ bậc">
                <T>{String.raw`$\cos^2 2x = \frac{1}{2} + \frac{1}{2}\cos 4x$.`}</T>
              </Step>,
              <Step key="2" title="Thay $4x$ vào chuỗi $\cos$">
                <MD>{String.raw`\cos^2 2x = \frac{1}{2} + \frac{1}{2}\sum_{n=0}^\infty \frac{(-1)^n 4^{2n} x^{2n}}{(2n)!}`}</MD>
              </Step>,
            ]}
            answer="Chọn D"
          />
          <Example
            title="Câu 21 · chuỗi Fourier sin"
            source="Đề 102 · áp dụng 5.7"
            problem={<T>{String.raw`Khai triển $f(x) = x$ trên $(0, 3)$ thành chuỗi Fourier theo các hàm sin.`}</T>}
            steps={[
              <Step key="1" title="Thác triển lẻ, $l = 3$">
                <MD>{String.raw`b_n = \frac{2}{3}\int_0^3 x\sin\frac{n\pi x}{3}dx`}</MD>
              </Step>,
              <Step key="2" title="Từng phần">
                <T>{String.raw`$\int_0^3 x\sin\frac{n\pi x}{3}dx = \left[-\frac{3x}{n\pi}\cos\frac{n\pi x}{3}\right]_0^3 + \frac{3}{n\pi}\int_0^3 \cos\frac{n\pi x}{3}dx = -\frac{9}{n\pi}(-1)^n + 0$.`}</T>
                <MD>{String.raw`b_n = \frac{6(-1)^{n-1}}{n\pi} \implies x = \frac{6}{\pi}\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}\sin\frac{n\pi x}{3}`}</MD>
              </Step>,
            ]}
            answer="Chọn D"
          />
          <Example
            title="Câu 40 · khai triển Taylor tại $x_0 = 2$"
            source="Đề 102 · áp dụng 5.6"
            problem={<T>{String.raw`Khai triển $f(x) = (x - 2)^3 e^{5x}$ theo lũy thừa của $x - 2$.`}</T>}
            steps={[
              <Step key="1" title="Tách $e^{5x}$">
                <T>{String.raw`$e^{5x} = e^{10} e^{5(x - 2)} = e^{10}\sum_{n=0}^\infty \frac{5^n (x - 2)^n}{n!}$.`}</T>
              </Step>,
              <Step key="2" title="Nhân với $(x - 2)^3$">
                <MD>{String.raw`f(x) = e^{10}\sum_{n=0}^\infty \frac{5^n}{n!}(x - 2)^{n+3}`}</MD>
              </Step>,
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
      title: "Quiz Chương V",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("gt1-c5-q1", String.raw`Chuỗi nào hội tụ?`,
              [String.raw`$\sum \frac{1}{\sqrt{n}}$`, String.raw`$\sum \frac{n}{n + 1}$`, String.raw`$\sum \frac{1}{n\sqrt{n}}$`, String.raw`$\sum \frac{1}{n}$`],
              2, String.raw`Chuỗi Riemann với $\alpha = \frac{3}{2} > 1$. Chuỗi B vi phạm điều kiện cần.`),
            q("gt1-c5-q2", String.raw`$\sum \frac{n!}{n^n}$`,
              ["Hội tụ theo D'Alembert", "Phân kỳ", "Bán hội tụ", "D'Alembert không kết luận được"],
              0, String.raw`$\frac{u_{n+1}}{u_n} = \left(\frac{n}{n + 1}\right)^n \to \frac{1}{e} < 1$.`),
            q("gt1-c5-q3", String.raw`Bán kính hội tụ của $\sum \frac{x^n}{n!}$ là`,
              [String.raw`$0$`, String.raw`$1$`, String.raw`$e$`, String.raw`$+\infty$`],
              3, String.raw`$\left|\frac{a_n}{a_{n+1}}\right| = n + 1 \to \infty$: hội tụ trên $\mathbb{R}$.`),
            q("gt1-c5-q4", String.raw`$\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}$`,
              ["Hội tụ tuyệt đối", "Bán hội tụ", "Phân kỳ", String.raw`Có tổng bằng $1$`],
              1, String.raw`Hội tụ theo Leibniz (tổng $\ln 2$), nhưng $\sum \frac{1}{n}$ phân kỳ.`),
            q("gt1-c5-q5", String.raw`$\sum_{n=0}^\infty \frac{(-1)^n}{(2n + 1)!}$ bằng`,
              [String.raw`$\sin 1$`, String.raw`$\cos 1$`, String.raw`$e^{-1}$`, String.raw`$\ln 2$`],
              0, String.raw`Chuỗi $\sin x$ tại $x = 1$.`),
          ]}
        />
      ),
    },
  ],
};
