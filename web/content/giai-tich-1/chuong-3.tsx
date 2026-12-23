import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";

/** Chương III theo slide giảng viên `Chuong 3.pdf` (98 trang), đối chiếu từng trang. Phần II dùng đề mẫu cuối kỳ mã 102. */
const SRC = "Chuong 3.pdf";

export const chuong3: LectureChapter = {
  subject: "giai-tich-1",
  slug: "chuong-3",
  number: 3,
  title: "Phép tính vi phân của hàm số một biến số",
  sections: [
    {
      id: "dao-ham",
      part: 1,
      kicker: `Mục 3.1 · ${SRC} tr. 1–22`,
      title: "Đạo hàm: định nghĩa, quy tắc, hàm ngược và tham số",
      navTitle: "3.1 Đạo hàm",
      body: (
        <>
          <Box kind="def" title="Đạo hàm tại một điểm" source={`${SRC} · tr. 2–4`}>
            <MD>{String.raw`f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}`}</MD>
            <T>{String.raw`Đạo hàm trái $f'(x_0^-)$, phải $f'(x_0^+)$ lấy giới hạn một phía. $f$ có đạo hàm tại $x_0$ khi và chỉ khi hai đạo hàm một phía tồn tại và bằng nhau. Ý nghĩa hình học: $f'(x_0)$ là hệ số góc tiếp tuyến tại $(x_0, f(x_0))$.`}</T>
          </Box>
          <Box kind="theorem" title="Khả vi thì liên tục" source={`${SRC} · tr. 6–8`}>
            <T>{String.raw`$f$ có đạo hàm tại $x_0$ thì $f$ liên tục tại $x_0$. Chiều ngược lại sai. Slide tr. 8 dùng $f(x) = x\sin\frac{1}{x}$ ($x \ne 0$), $f(0) = 0$: $f$ liên tục tại $0$ vì $\left|x\sin\frac{1}{x}\right| \le |x| \to 0$, nhưng $\frac{f(x) - f(0)}{x - 0} = \sin\frac{1}{x}$ không có giới hạn khi $x \to 0$, nên $f$ không khả vi tại $0$.`}</T>
          </Box>
          <Box kind="formula" title="Quy tắc tính" source={`${SRC} · tr. 8–21`}>
            <UL
              items={[
                String.raw`$(uv)' = u'v + uv'$, $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$; hàm hợp $[f(u(x))]' = f'(u) \cdot u'(x)$.`,
                String.raw`Hàm ngược: $(f^{-1})'(y_0) = \frac{1}{f'(x_0)}$ với $y_0 = f(x_0)$, $f'(x_0) \ne 0$.`,
                String.raw`Hàm mũ–lũy thừa $y = u^v$: lấy logarit $\ln y = v \ln u$, đạo hàm hai vế: $y' = u^v\left(v' \ln u + \frac{v u'}{u}\right)$.`,
                String.raw`Hàm cho bởi tham số $x = x(t)$, $y = y(t)$: $y'_x = \dfrac{y'(t)}{x'(t)}$ (tr. 21).`,
              ]}
            />
            <MD>{String.raw`(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}, \quad (\arccos x)' = \frac{-1}{\sqrt{1 - x^2}}, \quad (\arctan x)' = \frac{1}{1 + x^2}, \quad (\operatorname{arccot} x)' = \frac{-1}{1 + x^2}`}</MD>
          </Box>
          <Example
            title="Đạo hàm hàm mũ–lũy thừa"
            source="Ví dụ minh họa (dùng cho câu 30 đề 102)"
            problem={<T>{String.raw`Tính đạo hàm của $y = x^x$, $x > 0$.`}</T>}
            steps={[
              <Step key="1" title="Lấy logarit">
                <T>{String.raw`$\ln y = x \ln x$.`}</T>
              </Step>,
              <Step key="2" title="Đạo hàm hai vế theo $x$">
                <MD>{String.raw`\frac{y'}{y} = \ln x + x \cdot \frac{1}{x} = \ln x + 1 \implies y' = x^x(\ln x + 1)`}</MD>
              </Step>,
            ]}
            answer="$y' = x^x(\ln x + 1)$"
          />
        </>
      ),
    },
    {
      id: "vi-phan-cap-cao",
      part: 1,
      kicker: `Mục 3.2–3.3 · ${SRC} tr. 23–41`,
      title: "Vi phân, đạo hàm và vi phân cấp cao",
      navTitle: "3.2 Vi phân, cấp cao",
      body: (
        <>
          <Box kind="def" title="Vi phân cấp một" source={`${SRC} · tr. 23–26`}>
            <T>{String.raw`$f$ khả vi tại $x_0$ khi $\Delta f = A \Delta x + o(\Delta x)$; khi đó $A = f'(x_0)$ và vi phân $df(x_0) = f'(x_0)\,dx$. Ứng dụng tính gần đúng: $f(x_0 + \Delta x) \approx f(x_0) + f'(x_0)\Delta x$. Vi phân cấp một có **tính bất biến**: $df = f'(u)\,du$ dù $u$ là biến độc lập hay hàm.`}</T>
          </Box>
          <Box kind="formula" title="Đạo hàm cấp $n$ thường gặp" source={`${SRC} · tr. 31–35, 41`}>
            <MD>{String.raw`(e^{ax})^{(n)} = a^n e^{ax}, \qquad (\sin x)^{(n)} = \sin\left(x + \frac{n\pi}{2}\right), \qquad (\cos x)^{(n)} = \cos\left(x + \frac{n\pi}{2}\right)`}</MD>
            <MD>{String.raw`\left(\frac{1}{x + a}\right)^{(n)} = \frac{(-1)^n n!}{(x + a)^{n+1}}, \qquad \big(\ln(x + a)\big)^{(n)} = \frac{(-1)^{n-1}(n - 1)!}{(x + a)^n}`}</MD>
            <T>{String.raw`**Công thức Leibniz**: $(uv)^{(n)} = \sum_{k=0}^{n} C_n^k u^{(k)} v^{(n-k)}$. Dùng khi một thừa số là đa thức bậc thấp (đạo hàm cao bị triệt tiêu).`}</T>
            <T>{String.raw`**Vi phân cấp cao** (với $x$ là biến độc lập): $d^n f = f^{(n)}(x)\,dx^n$. Vi phân cấp $\ge 2$ không còn tính bất biến.`}</T>
          </Box>
          <Example
            title="Vi phân và tính gần đúng"
            source={`${SRC} · tr. 27 (Ví dụ 13)`}
            problem={<T>{String.raw`Cho $y = \arcsin\dfrac{1 - x}{1 + x}$. a) Tìm vi phân $dy$. b) Tính $dy$ tại $x = 4$ với $\Delta x = 0{,}02$.`}</T>}
            steps={[
              <Step key="1" title="Miền xác định">
                <T>{String.raw`Cần $-1 \le \frac{1 - x}{1 + x} \le 1$. Viết $\frac{1 - x}{1 + x} = \frac{2}{1 + x} - 1$: điều kiện thành $0 \le \frac{2}{1 + x} \le 2$, tức $x \ge 0$.`}</T>
              </Step>,
              <Step key="2" title="Đạo hàm hàm hợp">
                <MD>{String.raw`y' = \frac{1}{\sqrt{1 - \frac{(1 - x)^2}{(1 + x)^2}}} \cdot \frac{-2}{(1 + x)^2} = \frac{-2}{(1 + x)^2 \sqrt{\frac{4x}{(1 + x)^2}}} = \frac{-1}{(1 + x)\sqrt{x}}`}</MD>
                <T>{String.raw`Vậy $dy = \dfrac{-1}{(1 + x)\sqrt{x}}\,dx$.`}</T>
              </Step>,
              <Step key="3" title="Thay số">
                <T>{String.raw`$dy(4) = \frac{-1}{5 \cdot 2}\,dx = -\frac{1}{10}dx$. Với $\Delta x = 0{,}02$: $dy(4) = -0{,}002$.`}</T>
              </Step>,
            ]}
            answer="$dy = -\frac{dx}{(1 + x)\sqrt{x}}$; $dy(4) = -0{,}002$"
          />
          <Example
            title="Đạo hàm cấp $n$ bằng công thức Leibniz"
            source={`${SRC} · tr. 37 (Ví dụ 17)`}
            problem={<T>{String.raw`Cho $f(x) = x^3 \ln(x + 1)$. Tính $f^{(n)}(0)$ với $n > 3$.`}</T>}
            steps={[
              <Step key="1" title="Chọn $U = x^3$, $V = \ln(x + 1)$">
                <T>{String.raw`$U' = 3x^2$, $U'' = 6x$, $U''' = 6$, $U^{(k)} = 0$ với $k \ge 4$. Và $V^{(k)} = \frac{(-1)^{k-1}(k - 1)!}{(x + 1)^k}$ với $k \ge 1$.`}</T>
              </Step>,
              <Step key="2" title="Leibniz, chỉ còn 4 số hạng">
                <MD>{String.raw`f^{(n)} = C_n^0 x^3 V^{(n)} + C_n^1 3x^2 V^{(n-1)} + C_n^2 6x V^{(n-2)} + C_n^3 \cdot 6 \cdot V^{(n-3)}`}</MD>
              </Step>,
              <Step key="3" title="Thay $x = 0$">
                <T>{String.raw`Ba số hạng đầu chứa $x$ nên bằng $0$. Còn lại:`}</T>
                <MD>{String.raw`f^{(n)}(0) = 6\,C_n^3\,(-1)^{n-4}(n - 4)! = 6 \cdot \frac{n!}{3!\,(n - 3)!}(-1)^n (n - 4)! = (-1)^n \frac{n!}{n - 3}`}</MD>
              </Step>,
            ]}
            answer="$f^{(n)}(0) = (-1)^n \frac{n!}{n - 3}$"
          />
        </>
      ),
    },
    {
      id: "gia-tri-trung-binh",
      part: 1,
      kicker: `Mục 3.5.1–3.5.2 · ${SRC} tr. 42–49`,
      title: "Điều kiện cần của cực trị và các định lý giá trị trung bình",
      navTitle: "3.5 Cực trị địa phương, định lý trung bình",
      body: (
        <>
          <Box kind="theorem" title="Fermat, Rolle, Lagrange, Cauchy" source={`${SRC} · tr. 43–48`}>
            <UL
              items={[
                String.raw`**Fermat**: $f$ đạt cực trị tại điểm trong $c$ và khả vi tại $c$ thì $f'(c) = 0$.`,
                String.raw`**Rolle**: $f$ liên tục trên $[a, b]$, khả vi trên $(a, b)$, $f(a) = f(b)$ thì có $c \in (a, b)$ với $f'(c) = 0$.`,
                String.raw`**Lagrange**: $f$ liên tục trên $[a, b]$, khả vi trên $(a, b)$ thì có $c \in (a, b)$: $f(b) - f(a) = f'(c)(b - a)$.`,
                String.raw`**Cauchy**: thêm $g'(x) \ne 0$ thì có $c$: $\dfrac{f(b) - f(a)}{g(b) - g(a)} = \dfrac{f'(c)}{g'(c)}$.`,
              ]}
            />
          </Box>
          <Example
            title="Dùng định lý Rolle với hàm phụ"
            source={`${SRC} · tr. 46 (Ví dụ 20)`}
            problem={<T>{String.raw`$f$ liên tục trên $[a, b]$, khả vi trên $(a, b)$, $f(a) = f(b) = 0$. Chứng minh với mọi hằng số $k$, phương trình $f'(x) = kf(x)$ có nghiệm trong $(a, b)$.`}</T>}
            steps={[
              <Step key="1" title="Hàm phụ">
                <T>{String.raw`Xét $g(x) = f(x)e^{-kx}$: liên tục trên $[a, b]$, khả vi trên $(a, b)$, $g(a) = g(b) = 0$.`}</T>
              </Step>,
              <Step key="2" title="Áp dụng Rolle">
                <T>{String.raw`Có $c \in (a, b)$ với $g'(c) = 0$. Mà $g'(x) = e^{-kx}\big(f'(x) - kf(x)\big)$ và $e^{-kc} \ne 0$, nên $f'(c) = kf(c)$.`}</T>
              </Step>,
            ]}
          />
        </>
      ),
    },
    {
      id: "taylor",
      part: 1,
      kicker: `Mục 3.5 (Taylor) · ${SRC} tr. 50–63`,
      title: "Công thức Taylor và Maclaurin",
      navTitle: "3.5 Taylor, Maclaurin",
      body: (
        <>
          <Box kind="formula" title="Công thức Taylor với phần dư Peano" source={`${SRC} · tr. 52, 56`}>
            <MD>{String.raw`f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k + o\big((x - x_0)^n\big)`}</MD>
            <T>{String.raw`Với $x_0 = 0$ gọi là công thức **Maclaurin**. Phần dư Lagrange: $R_n = \frac{f^{(n+1)}(c)}{(n + 1)!}(x - x_0)^{n+1}$, $c$ nằm giữa $x_0$ và $x$.`}</T>
          </Box>
          <Box kind="formula" title="Năm khai triển Maclaurin phải thuộc" source={`${SRC} · tr. 57–59, 96`}>
            <MD>{String.raw`\begin{aligned} e^x &= 1 + x + \frac{x^2}{2!} + \dots + \frac{x^n}{n!} + o(x^n) \\ \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots + (-1)^{n}\frac{x^{2n+1}}{(2n+1)!} + o(x^{2n+2}) \\ \cos x &= 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots + (-1)^n \frac{x^{2n}}{(2n)!} + o(x^{2n+1}) \\ \ln(1 + x) &= x - \frac{x^2}{2} + \frac{x^3}{3} - \dots + (-1)^{n-1}\frac{x^n}{n} + o(x^n) \\ (1 + x)^\alpha &= 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2!}x^2 + \dots + o(x^n) \end{aligned}`}</MD>
          </Box>
          <Example
            title="Viết công thức Taylor tại $x_0 = -2$"
            source={`${SRC} · tr. 61 (Ví dụ 22)`}
            problem={<T>{String.raw`Viết công thức Taylor của $f(x) = \dfrac{1}{1 + x}$ trong lân cận $x = -2$ đến số hạng $o\big((x + 2)^5\big)$.`}</T>}
            steps={[
              <Step key="1" title="Cách 1: đưa về $\frac{1}{1 - X}$">
                <T>{String.raw`$f(x) = \frac{1}{x + 2 - 1} = -\frac{1}{1 - (x + 2)}$. Dùng $\frac{1}{1 - X} = 1 + X + \dots + X^n + o(X^n)$ với $X = x + 2$.`}</T>
              </Step>,
              <Step key="2" title="Cách 2: tính hệ số trực tiếp">
                <T>{String.raw`$\left(\frac{1}{1 + x}\right)^{(k)} = \frac{(-1)^k k!}{(1 + x)^{k+1}}$, nên $\frac{f^{(k)}(-2)}{k!} = \frac{(-1)^k}{(-1)^{k+1}} = -1$ với mọi $k$.`}</T>
              </Step>,
            ]}
            answer="$f(x) = -\left[1 + (x + 2) + \dots + (x + 2)^5\right] + o\big((x + 2)^5\big)$"
          />
          <Box kind="tip">
            <T>{String.raw`Khi tương đương VCB bị triệt tiêu (hiệu hai VCB cùng bậc), hãy khai triển Maclaurin đến bậc bằng bậc của mẫu.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "lopital",
      part: 1,
      kicker: `Mục 3.5.4 · ${SRC} tr. 64–74`,
      title: "Quy tắc L'Hôpital",
      navTitle: "3.5.4 L'Hôpital",
      body: (
        <>
          <Box kind="theorem" title="Quy tắc L'Hôpital" source={`${SRC} · tr. 64–67`}>
            <T>{String.raw`Nếu $\lim f = \lim g = 0$ (hoặc cùng $\infty$), $g'(x) \ne 0$ gần $a$, và $\lim \frac{f'}{g'}$ tồn tại (hữu hạn hoặc vô hạn) thì`}</T>
            <MD>{String.raw`\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}`}</MD>
            <T>{String.raw`Dạng $0 \cdot \infty$, $\infty - \infty$: biến đổi về thương. Dạng $1^\infty$, $0^0$, $\infty^0$: lấy logarit, $\lim u^v = e^{\lim v \ln u}$.`}</T>
          </Box>
          <Example
            title="Dạng $\frac{0}{0}$"
            source={`${SRC} · tr. 68 (Ví dụ 24)`}
            problem={<T>{String.raw`Tìm $\displaystyle\lim_{x \to \pi/2} \frac{\cos x}{2x - \pi}$.`}</T>}
            steps={[
              <Step key="1" title="Kiểm tra dạng">
                <T>{String.raw`Tại $x = \frac{\pi}{2}$ tử và mẫu đều bằng $0$.`}</T>
              </Step>,
              <Step key="2" title="Đạo hàm tử và mẫu">
                <MD>{String.raw`\lim_{x \to \pi/2} \frac{(\cos x)'}{(2x - \pi)'} = \lim_{x \to \pi/2} \frac{-\sin x}{2} = -\frac{1}{2}`}</MD>
              </Step>,
            ]}
            answer="$-\frac{1}{2}$"
          />
          <Example
            title="Dạng $0^0$"
            source="Ví dụ minh họa"
            problem={<T>{String.raw`Tính $\displaystyle\lim_{x \to 0^+} x^{x}$.`}</T>}
            steps={[
              <Step key="1" title="Lấy logarit">
                <T>{String.raw`$x^x = e^{x \ln x}$. Cần $\lim_{x\to 0^+} x\ln x$, dạng $0 \cdot \infty$.`}</T>
              </Step>,
              <Step key="2" title="Chuyển về $\frac{\infty}{\infty}$ rồi L'Hôpital">
                <MD>{String.raw`\lim_{x \to 0^+} \frac{\ln x}{1/x} = \lim_{x \to 0^+} \frac{1/x}{-1/x^2} = \lim_{x \to 0^+}(-x) = 0`}</MD>
              </Step>,
              <Step key="3" title="Kết luận">
                <T>{String.raw`$\lim_{x \to 0^+} x^x = e^0 = 1$.`}</T>
              </Step>,
            ]}
            answer="$1$"
          />
          <Box kind="trap">
            <T>{String.raw`Chỉ dùng L'Hôpital khi đúng dạng $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$. Nếu $\lim \frac{f'}{g'}$ không tồn tại thì chưa kết luận được gì, ví dụ $\lim_{x\to\infty} \frac{x + \sin x}{x} = 1$ dù $\frac{1 + \cos x}{1}$ không có giới hạn.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "cuc-tri",
      part: 1,
      kicker: `Mục 3.6–3.7 · ${SRC} tr. 75–92`,
      title: "Đơn điệu, cực trị, giá trị lớn nhất và nhỏ nhất",
      navTitle: "3.6–3.7 Khảo sát, GTLN, GTNN",
      body: (
        <>
          <Box kind="theorem" title="Đơn điệu và cực trị" source={`${SRC} · tr. 75–86`}>
            <UL
              items={[
                String.raw`$f' \ge 0$ trên khoảng $I$ thì $f$ tăng trên $I$; $f' \le 0$ thì giảm.`,
                String.raw`**Điều kiện đủ 1**: $f'$ đổi dấu từ $+$ sang $-$ khi qua $x_0$ thì $x_0$ là cực đại; từ $-$ sang $+$ là cực tiểu.`,
                String.raw`**Điều kiện đủ 2**: $f'(x_0) = 0$, $f''(x_0) < 0$ thì cực đại; $f''(x_0) > 0$ thì cực tiểu.`,
                String.raw`**GTLN, GTNN trên $[a, b]$**: so sánh $f$ tại các điểm tới hạn trong $(a, b)$ (nơi $f' = 0$ hoặc không tồn tại) và tại hai đầu mút.`,
              ]}
            />
          </Box>
          <Example
            title="Giá trị lớn nhất, nhỏ nhất trên đoạn"
            source="Ví dụ minh họa"
            problem={<T>{String.raw`Tìm GTLN, GTNN của $f(x) = x^3 - 3x + 1$ trên $[0, 2]$.`}</T>}
            steps={[
              <Step key="1" title="Điểm tới hạn">
                <T>{String.raw`$f'(x) = 3x^2 - 3 = 0 \iff x = \pm 1$. Chỉ $x = 1$ thuộc $(0, 2)$.`}</T>
              </Step>,
              <Step key="2" title="So sánh giá trị">
                <T>{String.raw`$f(0) = 1$, $f(1) = -1$, $f(2) = 3$.`}</T>
              </Step>,
            ]}
            answer="GTLN $= 3$ tại $x = 2$; GTNN $= -1$ tại $x = 1$"
          />
        </>
      ),
    },
    {
      id: "de-102-c3a",
      part: 2,
      kicker: "Đề mẫu cuối kỳ · mã 102",
      title: "Câu 10, 13, 14 và 15",
      navTitle: "Đề 102: câu 10, 13, 14, 15",
      body: (
        <>
          <Example
            title="Câu 10 · đạo hàm hàm hợp"
            source="Đề 102 · áp dụng 3.1"
            problem={
              <>
                <T>{String.raw`Tính $f'(x)$ với $f(x) = (3 + \cos 5x^2)^{-4}$.`}</T>
                <UL
                  items={[
                    String.raw`A. $f'(x) = \dfrac{-40x\sin 5x^2}{(3 + \cos 5x^2)^5}$`,
                    String.raw`B. $f'(x) = \dfrac{40x\sin 5x^2}{(3 + \cos 5x^2)^5}$`,
                    String.raw`C. $f'(x) = -\dfrac{\sin 5x^2}{(3 + \cos 5x^2)^5}$`,
                    String.raw`D. $f'(x) = \dfrac{\sin 5x^2}{(3 + \cos 5x^2)^5}$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Lớp ngoài">
                <T>{String.raw`$(u^{-4})' = -4u^{-5} u'$ với $u = 3 + \cos 5x^2$.`}</T>
              </Step>,
              <Step key="2" title="Lớp trong">
                <T>{String.raw`$u' = -\sin 5x^2 \cdot 10x$.`}</T>
                <MD>{String.raw`f'(x) = -4(3 + \cos 5x^2)^{-5} \cdot (-10x \sin 5x^2) = \frac{40x \sin 5x^2}{(3 + \cos 5x^2)^5}`}</MD>
                <T>{String.raw`Hai dấu trừ (của số mũ $-4$ và của đạo hàm $\cos$) triệt tiêu nhau, nên kết quả mang dấu dương. Phương án A quên điều này.`}</T>
              </Step>,
            ]}
            answer="Chọn B"
          />
          <Example
            title="Câu 13 · vi phân cấp hai"
            source="Đề 102 · áp dụng 3.3"
            problem={
              <>
                <T>{String.raw`Cho $f(x) = x^2 e^{2x - 1}$. Tính $d^2 f(1)$.`}</T>
                <UL
                  items={[
                    String.raw`A. $-2\,dx^2$`,
                    String.raw`B. $14e\,dx^2$`,
                    String.raw`C. $10e\,dx^2$`,
                    String.raw`D. $2e\,dx^2$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Leibniz cấp 2">
                <MD>{String.raw`f'' = 2e^{2x-1} + 2 \cdot 2x \cdot 2e^{2x-1} + x^2 \cdot 4e^{2x-1} = e^{2x-1}(4x^2 + 8x + 2)`}</MD>
              </Step>,
              <Step key="2" title="Thay $x = 1$">
                <T>{String.raw`$f''(1) = e(4 + 8 + 2) = 14e$, nên $d^2 f(1) = 14e\,dx^2$.`}</T>
              </Step>,
            ]}
            answer="$14e\,dx^2$, chọn B"
          />
          <Example
            title="Câu 14 · bất đẳng thức Lagrange"
            source="Đề 102 · áp dụng 3.5.2 (Lagrange)"
            problem={
              <>
                <T>{String.raw`Cho $0 < a < b < \frac{\pi}{2}$. Áp dụng định lý Lagrange, khẳng định nào đúng?`}</T>
                <UL
                  items={[
                    String.raw`A. $\sin b - \sin a < (b - a)\cos b$`,
                    String.raw`B. $\sin b - \sin a > \frac{b - a}{2}\cos a$`,
                    String.raw`C. $\sin b - \sin a > (b - a)\cos a$`,
                    String.raw`D. $\sin b - \sin a < (b - a)\cos a$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Lagrange cho $\sin x$">
                <T>{String.raw`$\sin b - \sin a = (b - a)\cos c$ với $a < c < b$.`}</T>
              </Step>,
              <Step key="2" title="So sánh $\cos c$">
                <T>{String.raw`$\cos$ giảm trên $\left(0, \frac{\pi}{2}\right)$ nên $\cos b < \cos c < \cos a$. Suy ra $(b - a)\cos b < \sin b - \sin a < (b - a)\cos a$.`}</T>
              </Step>,
            ]}
            answer="Chọn D"
          />
          <Example
            title="Câu 15 · đạo hàm cấp 2023 tại 0"
            source="Đề 102 · áp dụng Leibniz"
            problem={
              <>
                <T>{String.raw`Cho $y = x\cos 3x$. Tính $y^{(2023)}(0)$.`}</T>
                <UL
                  items={[
                    String.raw`A. $3^{2022} \cdot 2021$`,
                    String.raw`B. $-2023 \cdot 3^{2022}$`,
                    String.raw`C. $2023 \cdot 3^{2022}$`,
                    String.raw`D. $-3^{2021} \cdot 2022$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Leibniz với $u = x$">
                <T>{String.raw`$y^{(n)} = x(\cos 3x)^{(n)} + n(\cos 3x)^{(n-1)}$. Tại $x = 0$ số hạng đầu bằng $0$.`}</T>
              </Step>,
              <Step key="2" title="Tính $(\cos 3x)^{(2022)}(0)$">
                <T>{String.raw`$(\cos 3x)^{(m)} = 3^m \cos\left(3x + \frac{m\pi}{2}\right)$. Với $m = 2022$: $\cos(1011\pi) = -1$.`}</T>
                <MD>{String.raw`y^{(2023)}(0) = 2023 \cdot 3^{2022} \cdot (-1) = -2023 \cdot 3^{2022}`}</MD>
              </Step>,
            ]}
            answer="Chọn B"
          />
        </>
      ),
    },
    {
      id: "de-102-c3b",
      part: 2,
      kicker: "Đề mẫu cuối kỳ · mã 102",
      title: "Câu 23, 24 và 30",
      navTitle: "Đề 102: câu 23, 24, 30",
      body: (
        <>
          <Example
            title="Câu 23 · đạo hàm hàm tham số"
            source="Đề 102 · áp dụng 3.1"
            problem={
              <>
                <T>{String.raw`$x = t^3 + 2t$, $y = t^5 + 4t + 1$. Tính $y'(x)$ tại $t = 2$.`}</T>
                <UL
                  items={[
                    String.raw`A. $5$`,
                    String.raw`B. $\frac{5}{2}$`,
                    String.raw`C. $6$`,
                    String.raw`D. $\frac{1}{6}$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Đạo hàm theo $t$">
                <T>{String.raw`$x'(t) = 3t^2 + 2 = 14$, $y'(t) = 5t^4 + 4 = 84$ tại $t = 2$.`}</T>
              </Step>,
              <Step key="2" title="Chia">
                <T>{String.raw`$y'_x = \frac{84}{14} = 6$.`}</T>
              </Step>,
            ]}
            answer="$6$, chọn C"
          />
          <Example
            title="Câu 24 · khai triển Taylor tại $x_0 = 1$"
            source="Đề 102 · áp dụng 3.5"
            problem={
              <>
                <T>{String.raw`Khai triển Taylor của $f(x) = \ln(5 + x)$ tại $x_0 = 1$ đến $o((x - 1)^3)$.`}</T>
                <UL
                  items={[
                    String.raw`A. $\ln 5 + \sum_{n=1}^{3} \frac{(-1)^n (x - 1)^n}{(n + 1)5^{n+1}} + o\big((x - 1)^3\big)$`,
                    String.raw`B. $\ln 5 + \sum_{n=0}^{2} \frac{(-1)^n (x - 1)^{n+1}}{(n + 1)5^{n+1}} + o\big((x - 1)^3\big)$`,
                    String.raw`C. $\ln 6 + \sum_{n=1}^{3} \frac{(-1)^n (x - 1)^n}{(n + 1)6^n} + o\big((x - 1)^3\big)$`,
                    String.raw`D. $\ln 6 + \sum_{n=0}^{2} \frac{(-1)^n (x - 1)^{n+1}}{(n + 1)6^{n+1}} + o\big((x - 1)^3\big)$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Đặt $t = x - 1$">
                <MD>{String.raw`\ln(5 + x) = \ln(6 + t) = \ln 6 + \ln\left(1 + \frac{t}{6}\right)`}</MD>
              </Step>,
              <Step key="2" title="Khai triển $\ln(1 + u)$ với $u = \frac{t}{6}$">
                <T>{String.raw`$\ln(1 + u) = u - \frac{u^2}{2} + \frac{u^3}{3} + o(u^3)$, thay $u = \frac{x - 1}{6}$:`}</T>
                <MD>{String.raw`\ln(5 + x) = \ln 6 + \frac{x - 1}{6} - \frac{(x - 1)^2}{2 \cdot 6^2} + \frac{(x - 1)^3}{3 \cdot 6^3} + o\big((x - 1)^3\big)`}</MD>
                <T>{String.raw`Viết gọn bằng dấu tổng (đúng dạng phương án D):`}</T>
                <MD>{String.raw`\ln(5 + x) = \ln 6 + \sum_{n=0}^{2} \frac{(-1)^n (x - 1)^{n+1}}{(n + 1) 6^{n+1}} + o\big((x - 1)^3\big)`}</MD>
              </Step>,
            ]}
            answer="Chọn D"
          />
          <Example
            title="Câu 30 · khẳng định sai về $x^{2x}$"
            source="Đề 102 · áp dụng hàm mũ–lũy thừa"
            problem={
              <>
                <T>{String.raw`Cho $f(x) = x^{2x}$, $x > 0$. Khẳng định nào **không** đúng?`}</T>
                <UL
                  items={[
                    String.raw`A. $f(x) > 16$ với mọi $x > 2$`,
                    String.raw`B. $f(x) = e^{2x\ln x}$`,
                    String.raw`C. $f'(2) = 32$`,
                    String.raw`D. $f'(1) = 2$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Logarit hóa">
                <T>{String.raw`$\ln f = 2x \ln x$, nên $\frac{f'}{f} = 2\ln x + 2$ và $f'(x) = x^{2x}(2\ln x + 2)$.`}</T>
              </Step>,
              <Step key="2" title="Thay $x = 2$">
                <T>{String.raw`$f'(2) = 16(2\ln 2 + 2) \approx 54{,}2 \ne 32$, nên C sai. Các câu còn lại đúng: $f'(1) = 1 \cdot (0 + 2) = 2$; $x^{2x} = e^{2x\ln x}$; $f$ tăng khi $x > 1$ nên $f(x) > f(2) = 16$ với $x > 2$.`}</T>
              </Step>,
            ]}
            answer="Chọn C"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương III",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("gt1-c3-q1", String.raw`Đạo hàm của $y = \arcsin 2x$ là`,
              [String.raw`$\frac{1}{\sqrt{1 - 4x^2}}$`, String.raw`$\frac{2}{\sqrt{1 - 4x^2}}$`, String.raw`$\frac{2}{1 + 4x^2}$`, String.raw`$\frac{-2}{\sqrt{1 - 4x^2}}$`],
              1, String.raw`Hàm hợp: $\frac{1}{\sqrt{1 - (2x)^2}} \cdot 2$.`),
            q("gt1-c3-q2", String.raw`$\displaystyle\lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$ bằng`,
              [String.raw`$0$`, String.raw`$1$`, String.raw`$\frac{1}{2}$`, String.raw`$2$`],
              2, String.raw`$e^x = 1 + x + \frac{x^2}{2} + o(x^2)$, nên tử $\sim \frac{x^2}{2}$.`),
            q("gt1-c3-q3", String.raw`$(\sin x)^{(10)}$ bằng`,
              [String.raw`$\sin x$`, String.raw`$-\sin x$`, String.raw`$\cos x$`, String.raw`$-\cos x$`],
              1, String.raw`$\sin\left(x + 5\pi\right) = -\sin x$.`),
            q("gt1-c3-q4", String.raw`Hàm $f(x) = |x - 1|$ tại $x = 1$`,
              ["Không liên tục", "Liên tục nhưng không có đạo hàm", "Có đạo hàm bằng 0", "Có đạo hàm bằng 1"],
              1, String.raw`$f'(1^-) = -1 \ne 1 = f'(1^+)$, nhưng $f$ liên tục.`),
            q("gt1-c3-q5", String.raw`Hàm $f(x) = x^3 - 3x^2$ đạt cực tiểu tại`,
              [String.raw`$x = 0$`, String.raw`$x = 2$`, String.raw`$x = 1$`, "Không có cực tiểu"],
              1, String.raw`$f' = 3x^2 - 6x = 0 \Rightarrow x = 0, 2$; $f''(2) = 6 > 0$ nên cực tiểu tại $x = 2$.`),
          ]}
        />
      ),
    },
  ],
};
