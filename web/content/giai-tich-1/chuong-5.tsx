import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";

/** Chương V theo slide giảng viên `Chuong 5.pdf` (123 trang), đối chiếu từng trang. Phần II dùng đề mẫu cuối kỳ mã 102. */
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
      kicker: `Mục 5.1.1 · ${SRC} tr. 3–14`,
      title: "Chuỗi số: hội tụ, điều kiện cần, chuỗi hình học",
      navTitle: "5.1.1 Chuỗi số",
      body: (
        <>
          <Box kind="def" title="Chuỗi số và tổng riêng" source={`${SRC} · tr. 3–5`}>
            <T>{String.raw`Với dãy $\{u_n\}$, lập tổng riêng $S_n = u_1 + \dots + u_n$. Chuỗi $\sum_{n=1}^{\infty} u_n$ **hội tụ** về $S$ nếu $\lim S_n = S$ hữu hạn; ngược lại là phân kỳ.`}</T>
          </Box>
          <Box kind="theorem" title="Điều kiện cần và chuỗi hình học" source={`${SRC} · tr. 9–10`}>
            <UL
              items={[
                String.raw`Chuỗi hội tụ thì $u_n \to 0$. Dùng chiều phản đảo: $u_n \not\to 0$ thì chuỗi **phân kỳ**. Chiều ngược sai: $\sum \frac{1}{n}$ phân kỳ dù $\frac{1}{n} \to 0$.`,
                String.raw`**Chuỗi hình học** $\sum_{n=0}^{\infty} q^n = \frac{1}{1 - q}$ khi $|q| < 1$; phân kỳ khi $|q| \ge 1$.`,
                String.raw`Bỏ hoặc thêm hữu hạn số hạng không đổi tính hội tụ; nhân với hằng số khác $0$ cũng vậy.`,
              ]}
            />
          </Box>
          <Example
            title="Chuỗi cấp số nhân"
            source={`${SRC} · tr. 10 (Ví dụ 5.3)`}
            problem={<T>{String.raw`Xét sự hội tụ của chuỗi $\sum_{k=0}^{\infty} q^k = 1 + q + q^2 + \dots$`}</T>}
            steps={[
              <Step key="1" title="Tổng riêng">
                <T>{String.raw`$(1 + q + \dots + q^{n-1})(1 - q) = 1 - q^n$, nên $S_n = \frac{1 - q^n}{1 - q}$ khi $q \ne 1$ và $S_n = n$ khi $q = 1$.`}</T>
              </Step>,
              <Step key="2" title="$|q| < 1$">
                <T>{String.raw`$q^n \to 0$ nên $S_n \to \frac{1}{1 - q}$: chuỗi hội tụ, tổng $\frac{1}{1 - q}$.`}</T>
              </Step>,
              <Step key="3" title="$|q| \ge 1$">
                <T>{String.raw`$|q^n| \ge 1$ nên $q^n \not\to 0$: vi phạm điều kiện cần, chuỗi phân kỳ.`}</T>
              </Step>,
            ]}
            answer="Hội tụ khi và chỉ khi $|q| < 1$, khi đó tổng bằng $\frac{1}{1 - q}$"
          />
        </>
      ),
    },
    {
      id: "chuoi-duong",
      part: 1,
      kicker: `Mục 5.1.2 · ${SRC} tr. 15–30`,
      title: "Chuỗi số dương: so sánh, D'Alembert, Cauchy, tích phân",
      navTitle: "5.1.2 Chuỗi số dương",
      body: (
        <>
          <Box kind="theorem" title="Các tiêu chuẩn cho $u_n \ge 0$" source={`${SRC} · tr. 15–22`}>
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
            title="Ba cách so sánh"
            source={`${SRC} · tr. 25 (Ví dụ 5.5)`}
            problem={<T>{String.raw`Xét sự hội tụ: a) $\sum \dfrac{\arctan n^3}{n^2 + 1}$; b) $\sum\left(1 - \cos\dfrac{2}{n}\right)$; c) $\sum\left(\ln(\sqrt{n} + 1) - \frac{1}{2}\ln n\right)$.`}</T>}
            steps={[
              <Step key="1" title="a) Chặn trên">
                <T>{String.raw`$\frac{\arctan n^3}{n^2 + 1} \le \frac{\pi}{2} \cdot \frac{1}{n^2}$, mà $\sum \frac{1}{n^2}$ hội tụ: hội tụ.`}</T>
              </Step>,
              <Step key="2" title="b) Tương đương">
                <T>{String.raw`$1 - \cos\frac{2}{n} = 2\sin^2\frac{1}{n} \sim \frac{2}{n^2}$: hội tụ.`}</T>
              </Step>,
              <Step key="3" title="c) Gộp logarit rồi tương đương">
                <T>{String.raw`$\ln(\sqrt{n} + 1) - \ln\sqrt{n} = \ln\left(1 + \frac{1}{\sqrt{n}}\right) \sim \frac{1}{n^{1/2}}$, $\alpha = \frac{1}{2} \le 1$: phân kỳ.`}</T>
              </Step>,
            ]}
            answer="a), b) hội tụ; c) phân kỳ"
          />
        </>
      ),
    },
    {
      id: "dan-dau",
      part: 1,
      kicker: `Mục 5.1.3–5.1.4 · ${SRC} tr. 31–38`,
      title: "Chuỗi đan dấu (Leibniz) và chuỗi có dấu bất kỳ",
      navTitle: "5.1.3 Đan dấu, dấu bất kỳ",
      body: (
        <>
          <Box kind="theorem" title="Leibniz và hội tụ tuyệt đối" source={`${SRC} · tr. 31–34`}>
            <UL
              items={[
                String.raw`**Leibniz**: $\sum (-1)^{n-1} u_n$ với $u_n \ge 0$ **giảm** và $u_n \to 0$ thì hội tụ.`,
                String.raw`$\sum |u_n|$ hội tụ thì $\sum u_n$ hội tụ (**hội tụ tuyệt đối**).`,
                String.raw`$\sum u_n$ hội tụ nhưng $\sum |u_n|$ phân kỳ: **bán hội tụ**. Ví dụ $\sum \frac{(-1)^{n-1}}{n}$.`,
              ]}
            />
          </Box>
          <Example
            title="Leibniz và tổng của chuỗi hội tụ với chuỗi phân kỳ"
            source={`${SRC} · tr. 33 (Ví dụ 5.10)`}
            problem={<T>{String.raw`Xét $\sum \dfrac{(-1)^n}{n^\alpha}$ ($\alpha > 0$) và $\sum \dfrac{1 + (-1)^n\sqrt{n}}{n}$.`}</T>}
            steps={[
              <Step key="1" title="Chuỗi thứ nhất">
                <T>{String.raw`$\frac{1}{n^\alpha}$ giảm về $0$, thỏa Leibniz nên hội tụ. Riêng $\sum \frac{(-1)^n}{\sqrt{n}}$ hội tụ nhưng $\sum \frac{1}{\sqrt{n}}$ phân kỳ: bán hội tụ.`}</T>
              </Step>,
              <Step key="2" title="Chuỗi thứ hai: tách thành hai chuỗi">
                <T>{String.raw`$\frac{1 + (-1)^n\sqrt{n}}{n} = \frac{1}{n} + \frac{(-1)^n}{\sqrt{n}}$. Chuỗi $\sum \frac{(-1)^n}{\sqrt{n}}$ hội tụ, chuỗi điều hòa $\sum \frac{1}{n}$ phân kỳ. Theo nhận xét 6 (tr. 33): hội tụ cộng phân kỳ là phân kỳ.`}</T>
              </Step>,
            ]}
            answer="Chuỗi thứ nhất hội tụ với mọi $\alpha > 0$ (tuyệt đối khi $\alpha > 1$, bán hội tụ khi $0 < \alpha \le 1$); chuỗi thứ hai phân kỳ"
          />
        </>
      ),
    },
    {
      id: "chuoi-luy-thua",
      part: 1,
      kicker: `Mục 5.2–5.3.1 · ${SRC} tr. 39–70`,
      title: "Chuỗi hàm và chuỗi lũy thừa: bán kính, miền hội tụ",
      navTitle: "5.2–5.3 Chuỗi hàm, lũy thừa",
      body: (
        <>
          <Box kind="def" title="Chuỗi hàm" source={`${SRC} · tr. 39–54`}>
            <T>{String.raw`$\sum u_n(x)$ có **miền hội tụ** là tập các $x$ làm chuỗi số hội tụ. Hội tụ đều (tiêu chuẩn Weierstrass: $|u_n(x)| \le a_n$ với $\sum a_n$ hội tụ) cho phép lấy giới hạn, đạo hàm, tích phân từng số hạng.`}</T>
          </Box>
          <Box kind="formula" title="Bán kính hội tụ của $\sum a_n (x - x_0)^n$" source={`${SRC} · tr. 57–58`}>
            <MD>{String.raw`R = \lim_{n\to\infty} \left|\frac{a_n}{a_{n+1}}\right| \quad \text{hoặc} \quad R = \frac{1}{\lim \sqrt[n]{|a_n|}}`}</MD>
            <T>{String.raw`Chuỗi hội tụ tuyệt đối khi $|x - x_0| < R$, phân kỳ khi $|x - x_0| > R$. Tại hai đầu mút $x_0 \pm R$ phải **xét riêng** bằng chuỗi số.`}</T>
          </Box>
          <Example
            title="Tìm miền hội tụ"
            source={`${SRC} · tr. 59–60 (Ví dụ 5.17, 5.18)`}
            problem={<T>{String.raw`Tìm miền hội tụ: a) $\sum_{n\ge1} \dfrac{x^n}{n}$; b) $\sum_{n\ge0} \dfrac{x^n}{n!}$; c) $\sum_{n\ge1} \dfrac{2^n}{2n - 1}(x - 5)^{3n}$.`}</T>}
            steps={[
              <Step key="1" title="a) $R = 1$, xét hai đầu mút">
                <T>{String.raw`$\left|\frac{a_{n+1}}{a_n}\right| = \frac{n}{n + 1} \to 1$, nên $R = 1$. Tại $x = -1$: $\sum \frac{(-1)^n}{n}$ hội tụ (Leibniz). Tại $x = 1$: chuỗi điều hòa phân kỳ. Miền hội tụ $[-1, 1)$.`}</T>
              </Step>,
              <Step key="2" title="b) $R = \infty$">
                <T>{String.raw`$\frac{n!}{(n + 1)!} = \frac{1}{n + 1} \to 0$, nên $R = \infty$: hội tụ với mọi $x$.`}</T>
              </Step>,
              <Step key="3" title="c) Đổi biến $X = (x - 5)^3$">
                <T>{String.raw`Chuỗi $\sum \frac{2^n}{2n - 1}X^n$ có $\left|\frac{a_{n+1}}{a_n}\right| \to 2$, nên $R_X = \frac{1}{2}$. Tại $X = -\frac{1}{2}$: $\sum \frac{(-1)^n}{2n - 1}$ hội tụ; tại $X = \frac{1}{2}$: $\sum \frac{1}{2n - 1}$ phân kỳ.`}</T>
                <MD>{String.raw`-\frac{1}{2} \le (x - 5)^3 < \frac{1}{2} \iff 5 - \frac{1}{\sqrt[3]{2}} \le x < 5 + \frac{1}{\sqrt[3]{2}}`}</MD>
              </Step>,
            ]}
            answer="a) $[-1, 1)$; b) $\mathbb{R}$; c) $\left[5 - \frac{1}{\sqrt[3]{2}}, 5 + \frac{1}{\sqrt[3]{2}}\right)$"
          />
        </>
      ),
    },
    {
      id: "taylor-fourier",
      part: 1,
      kicker: `Mục 5.3.2 và 5.4 · ${SRC} tr. 71–110`,
      title: "Khai triển Taylor và chuỗi Fourier",
      navTitle: "5.3.2, 5.4 Taylor, Fourier",
      body: (
        <>
          <Box kind="formula" title="Khai triển Maclaurin thành chuỗi" source={`${SRC} · tr. 78–83, 121`}>
            <MD>{String.raw`e^x = \sum_{n=0}^\infty \frac{x^n}{n!}, \quad \sin x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{(2n+1)!}, \quad \cos x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n}}{(2n)!} \quad (x \in \mathbb{R})`}</MD>
            <MD>{String.raw`\frac{1}{1 - x} = \sum_{n=0}^\infty x^n, \qquad \ln(1 + x) = \sum_{n=1}^\infty \frac{(-1)^{n-1}x^n}{n} \quad (|x| < 1)`}</MD>
            <T>{String.raw`Mẹo: biến đổi hàm cần khai triển về các hàm trong bảng (hạ bậc lượng giác, tách phân thức, đổi biến $t = x - x_0$).`}</T>
          </Box>
          <Box kind="formula" title="Chuỗi Fourier chu kỳ $2l$" source={`${SRC} · tr. 94, 99–104`}>
            <MD>{String.raw`f(x) \sim \frac{a_0}{2} + \sum_{n=1}^\infty \left(a_n \cos\frac{n\pi x}{l} + b_n \sin\frac{n\pi x}{l}\right)`}</MD>
            <MD>{String.raw`a_n = \frac{1}{l}\int_{-l}^{l} f(x)\cos\frac{n\pi x}{l}dx, \qquad b_n = \frac{1}{l}\int_{-l}^{l} f(x)\sin\frac{n\pi x}{l}dx`}</MD>
            <T>{String.raw`$f$ lẻ thì $a_n = 0$ (chuỗi sin) và $b_n = \frac{2}{l}\int_0^l f(x)\sin\frac{n\pi x}{l}dx$; $f$ chẵn thì $b_n = 0$. **Dirichlet**: tại điểm gián đoạn, chuỗi hội tụ về trung bình $\frac{f(x^-) + f(x^+)}{2}$.`}</T>
          </Box>
          <Example
            title="Khai triển thành chuỗi lũy thừa của $x - 1$"
            source={`${SRC} · tr. 85 (Ví dụ 5.26)`}
            problem={<T>{String.raw`Khai triển $f(x) = \dfrac{x}{(x + 1)(x + 2)} = \dfrac{2}{x + 2} - \dfrac{1}{x + 1}$ thành chuỗi lũy thừa của $x - 1$.`}</T>}
            steps={[
              <Step key="1" title="Hệ số Taylor tại $x_0 = 1$">
                <MD>{String.raw`f^{(k)}(x) = (-1)^k k!\left(\frac{2}{(x + 2)^{k+1}} - \frac{1}{(x + 1)^{k+1}}\right) \implies \frac{f^{(k)}(1)}{k!} = (-1)^k\left(\frac{2}{3^{k+1}} - \frac{1}{2^{k+1}}\right)`}</MD>
              </Step>,
              <Step key="2" title="Miền khai triển">
                <T>{String.raw`$f$ không xác định tại $x = -1$ và $x = -2$; điểm gần $x_0 = 1$ nhất là $-1$, nên chỉ khai triển được khi $|x - 1| < 2$, tức $-1 < x < 3$.`}</T>
                <MD>{String.raw`f(x) = \sum_{n=0}^\infty (-1)^n\left(\frac{2}{3^{n+1}} - \frac{1}{2^{n+1}}\right)(x - 1)^n, \quad -1 < x < 3`}</MD>
              </Step>,
            ]}
            answer={String.raw`$f(x) = \sum_{n=0}^\infty (-1)^n\left(\frac{2}{3^{n+1}} - \frac{1}{2^{n+1}}\right)(x - 1)^n$ với $-1 < x < 3$`}
          />
          <Example
            title="Chuỗi Fourier của hàm chẵn"
            source={`${SRC} · tr. 105 (Ví dụ 5.32)`}
            problem={<T>{String.raw`Khai triển thành chuỗi Fourier hàm $f$ tuần hoàn chu kỳ $2\pi$, $f(x) = |x|$ trên $[-\pi, \pi]$. Từ đó tính $S = \sum_{m=0}^\infty \frac{1}{(2m + 1)^2}$.`}</T>}
            steps={[
              <Step key="1" title="Hàm chẵn nên $b_n = 0$">
                <MD>{String.raw`a_0 = \frac{2}{\pi}\int_0^\pi x\,dx = \pi, \qquad a_n = \frac{2}{\pi}\int_0^\pi x\cos nx\,dx = \frac{2}{\pi n^2}\big((-1)^n - 1\big)`}</MD>
                <T>{String.raw`Vậy $a_{2m} = 0$ và $a_{2m+1} = -\frac{4}{\pi(2m + 1)^2}$.`}</T>
              </Step>,
              <Step key="2" title="Chuỗi Fourier">
                <MD>{String.raw`|x| = \frac{\pi}{2} - \frac{4}{\pi}\sum_{m=0}^\infty \frac{\cos(2m + 1)x}{(2m + 1)^2}, \quad x \in [-\pi, \pi]`}</MD>
              </Step>,
              <Step key="3" title="Thay $x = 0$">
                <T>{String.raw`$0 = \frac{\pi}{2} - \frac{4}{\pi}S$, nên $S = \frac{\pi^2}{8}$.`}</T>
              </Step>,
            ]}
            answer="$S = \frac{\pi^2}{8}$"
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
            source="Đề 102 · áp dụng 5.1.2"
            problem={
              <>
                <T>{String.raw`Hai chuỗi số dương (I) $\sum a_n$, (II) $\sum b_n$ thỏa $a_n \le b_n$ với mọi $n \ge n_0$. Khẳng định nào **không** đúng?`}</T>
                <UL
                  items={[
                    String.raw`A. (II) hội tụ thì (I) hội tụ.`,
                    String.raw`B. (II) phân kỳ thì (I) phân kỳ.`,
                    String.raw`C. (I) phân kỳ thì dãy tổng riêng của (II) có giới hạn $+\infty$.`,
                    String.raw`D. (I) phân kỳ thì (II) phân kỳ.`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Phản ví dụ">
                <T>{String.raw`$a_n = \frac{1}{n^2} \le b_n = \frac{1}{n}$: (II) phân kỳ nhưng (I) hội tụ. So sánh chỉ cho chiều "lớn hội tụ thì nhỏ hội tụ" và "nhỏ phân kỳ thì lớn phân kỳ".`}</T>
              </Step>,
            ]}
            answer="Chọn B"
          />
          <Example
            title="Câu 16 · tổng chuỗi bằng $e^x$"
            source="Đề 102 · áp dụng 5.3.2"
            problem={
              <>
                <T>{String.raw`Tính $\displaystyle\sum_{n=1}^{\infty} \frac{3^{n-2}}{n!}$.`}</T>
                <UL
                  items={[
                    String.raw`A. $\ln\frac{3}{4}$`,
                    String.raw`B. $\frac{1}{9}\ln\frac{3}{4}$`,
                    String.raw`C. $\frac{1}{9}(e^3 - 1)$`,
                    String.raw`D. $\frac{1}{9}e^3$`,
                  ]}
                />
              </>
            }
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
            source="Đề 102 · áp dụng 5.1.2–5.1.3"
            problem={
              <>
                <T>{String.raw`(I) $\displaystyle\sum_{n=1}^\infty \frac{(-1)^{n-1} n}{n^2 + 1}$; (II) $\displaystyle\sum_{n=1}^\infty \sin\left[\pi\left(\frac{1}{n} + 2n\right)\right]$. Khẳng định nào đúng?`}</T>
                <UL
                  items={[
                    String.raw`A. (I) hội tụ, (II) hội tụ.`,
                    String.raw`B. (I) phân kỳ, (II) phân kỳ.`,
                    String.raw`C. (I) hội tụ, (II) phân kỳ.`,
                    String.raw`D. (I) phân kỳ, (II) hội tụ.`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="(I) Leibniz">
                <T>{String.raw`$\frac{n}{n^2 + 1}$ giảm (với $n \ge 1$) và về $0$: hội tụ.`}</T>
              </Step>,
              <Step key="2" title="(II) Bỏ chu kỳ $2\pi$ rồi so sánh">
                <T>{String.raw`$\sin\left[\pi\left(\frac{1}{n} + 2n\right)\right] = \sin\left(\frac{\pi}{n} + 2n\pi\right) = \sin\frac{\pi}{n}$ vì $\sin$ tuần hoàn chu kỳ $2\pi$.`}</T>
                <T>{String.raw`Số hạng dương và $\sin\frac{\pi}{n} \sim \frac{\pi}{n}$, mà $\sum \frac{1}{n}$ phân kỳ, nên (II) phân kỳ.`}</T>
              </Step>,
            ]}
            answer="(I) hội tụ, (II) phân kỳ, chọn C"
          />
          <Example
            title="Câu 38 · miền hội tụ"
            source="Đề 102 · áp dụng 5.3.1"
            problem={
              <>
                <T>{String.raw`Tìm miền hội tụ của $\displaystyle\sum_{n=1}^\infty \left(\frac{n + 1}{3n + 2}\right)^n x^n$.`}</T>
                <UL
                  items={[
                    String.raw`A. $(-3, 3]$`,
                    String.raw`B. $(-3, 3)$`,
                    String.raw`C. $[-3, 3)$`,
                    String.raw`D. $(-1, 1)$`,
                  ]}
                />
              </>
            }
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
            source="Đề 102 · áp dụng 5.3.2"
            problem={
              <>
                <T>{String.raw`Khai triển Maclaurin của $f(x) = \cos^2 2x$.`}</T>
                <UL
                  items={[
                    String.raw`A. $\frac{1}{2} - \frac{1}{2}\sum_{n=0}^\infty \frac{(-1)^n 4^{2n} x^{2n}}{(2n)!}$`,
                    String.raw`B. $\frac{1}{2} + \frac{1}{2}\sum_{n=1}^\infty \frac{(-1)^n 4^{2n} x^{2n}}{(2n)!}$`,
                    String.raw`C. $\frac{1}{2} - \frac{1}{2}\sum_{n=1}^\infty \frac{(-1)^n 4^{2n} x^{2n}}{(2n)!}$`,
                    String.raw`D. $\frac{1}{2} + \frac{1}{2}\sum_{n=0}^\infty \frac{(-1)^n 4^{2n} x^{2n}}{(2n)!}$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Hạ bậc">
                <T>{String.raw`$\cos^2 2x = \frac{1}{2} + \frac{1}{2}\cos 4x$.`}</T>
              </Step>,
              <Step key="2" title="Thay $4x$ vào chuỗi $\cos$">
                <MD>{String.raw`\cos^2 2x = \frac{1}{2} + \frac{1}{2}\sum_{n=0}^\infty \frac{(-1)^n 4^{2n} x^{2n}}{(2n)!}, \quad x \in \mathbb{R}`}</MD>
                <T>{String.raw`Phân biệt với B: tổng phải bắt đầu từ $n = 0$. Kiểm tra tại $x = 0$: $\cos^2 0 = 1 = \frac{1}{2} + \frac{1}{2} \cdot 1$, khớp với D.`}</T>
              </Step>,
            ]}
            answer="Chọn D"
          />
          <Example
            title="Câu 21 · chuỗi Fourier sin"
            source="Đề 102 · áp dụng 5.4"
            problem={
              <>
                <T>{String.raw`Khai triển $f(x) = x$ trên $(0, 3)$ thành chuỗi Fourier theo các hàm sin.`}</T>
                <UL
                  items={[
                    String.raw`A. $\frac{9}{\pi}\sum_{n=1}^\infty \frac{(-1)^n}{n}\sin\frac{n\pi x}{3}$`,
                    String.raw`B. $\sum_{n=1}^\infty \frac{(-1)^n}{n}\sin\frac{n\pi x}{6}$`,
                    String.raw`C. $\frac{3}{\pi}\sum_{n=1}^\infty \frac{(-1)^n}{n}\sin\frac{n\pi x}{6}$`,
                    String.raw`D. $\frac{6}{\pi}\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}\sin\frac{n\pi x}{3}$`,
                  ]}
                />
              </>
            }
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
            source="Đề 102 · áp dụng 5.3.2"
            problem={
              <>
                <T>{String.raw`Khai triển $f(x) = (x - 2)^3 e^{5x}$ theo lũy thừa của $x - 2$.`}</T>
                <UL
                  items={[
                    String.raw`A. $e^{10}\sum_{n=0}^\infty \frac{5^n}{n!}(x - 2)^{n+3}$`,
                    String.raw`B. $e^{5}\sum_{n=0}^\infty \frac{5^n}{n!}(x - 2)^{n+3}$`,
                    String.raw`C. $e^{10}\sum_{n=1}^\infty \frac{5^n}{n!}(x - 2)^{n+3}$`,
                    String.raw`D. $e^{5}\sum_{n=1}^\infty \frac{5^n}{n!}(x - 2)^{n+3}$`,
                  ]}
                />
              </>
            }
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
