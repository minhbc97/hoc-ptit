import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";

/** Chương IV theo slide giảng viên `Chuong 4.pdf` (146 trang), đối chiếu từng trang. Phần II dùng đề mẫu cuối kỳ mã 102. */
const SRC = "Chuong 4.pdf";

export const chuong4: LectureChapter = {
  subject: "giai-tich-1",
  slug: "chuong-4",
  number: 4,
  title: "Phép tính tích phân",
  sections: [
    {
      id: "nguyen-ham",
      part: 1,
      kicker: `Mục 4.1 · ${SRC} tr. 1–14`,
      title: "Nguyên hàm, đổi biến và tích phân từng phần",
      navTitle: "4.1 Nguyên hàm",
      body: (
        <>
          <Box kind="def" title="Nguyên hàm và tích phân bất định" source={`${SRC} · tr. 2–4`}>
            <T>{String.raw`$F$ là nguyên hàm của $f$ trên $I$ nếu $F'(x) = f(x)$ với mọi $x \in I$. Tập mọi nguyên hàm $\int f(x)\,dx = F(x) + C$.`}</T>
            <MD>{String.raw`\left(\int f(x)\,dx\right)' = f(x), \qquad d\left(\int f(x)\,dx\right) = f(x)\,dx, \qquad \int dF(x) = F(x) + C`}</MD>
          </Box>
          <Box kind="formula" title="Bảng nguyên hàm hay dùng" source={`${SRC} · tr. 5`}>
            <MD>{String.raw`\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\arctan\frac{x}{a} + C, \qquad \int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a} + C`}</MD>
            <MD>{String.raw`\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x - a}{x + a}\right| + C, \qquad \int \frac{dx}{\sqrt{x^2 + k}} = \ln\left|x + \sqrt{x^2 + k}\right| + C`}</MD>
          </Box>
          <Box kind="formula" title="Hai phương pháp" source={`${SRC} · tr. 6–13`}>
            <UL
              items={[
                String.raw`**Đổi biến** (tr. 6): $\int f(u(x)) u'(x)\,dx = \int f(u)\,du$.`,
                String.raw`**Từng phần** (tr. 10): $\int u\,dv = uv - \int v\,du$. Chọn $u$ theo thứ tự ưu tiên "logarit, lượng giác ngược, đa thức, lượng giác, mũ".`,
              ]}
            />
          </Box>
          <Example
            title="Tích phân từng phần"
            source={`${SRC} · tr. 11 (Ví dụ 4.6)`}
            problem={<T>{String.raw`Tính $F(x) = \int x\arctan x\,dx$.`}</T>}
            steps={[
              <Step key="1" title="Chọn $u$, $dv$">
                <T>{String.raw`$u = \arctan x \Rightarrow du = \frac{dx}{1 + x^2}$; $dv = x\,dx \Rightarrow v = \frac{x^2}{2}$.`}</T>
              </Step>,
              <Step key="2" title="Áp dụng công thức">
                <MD>{String.raw`F(x) = \frac{x^2}{2}\arctan x - \int \frac{x^2}{2} \cdot \frac{dx}{1 + x^2} = \frac{x^2}{2}\arctan x - \frac{1}{2}\int \left(1 - \frac{1}{1 + x^2}\right)dx`}</MD>
              </Step>,
              <Step key="3" title="Hoàn tất">
                <MD>{String.raw`F(x) = \frac{x^2}{2}\arctan x - \frac{1}{2}x + \frac{1}{2}\arctan x + C`}</MD>
              </Step>,
            ]}
            answer="$\frac{x^2 + 1}{2}\arctan x - \frac{x}{2} + C$"
          />
        </>
      ),
    },
    {
      id: "huu-ty",
      part: 1,
      kicker: `Mục 4.1 · ${SRC} tr. 15–29`,
      title: "Tích phân hàm hữu tỷ, lượng giác và vô tỷ",
      navTitle: "4.1 Hữu tỷ, lượng giác",
      body: (
        <>
          <Box kind="formula" title="Hàm hữu tỷ $\frac{P(x)}{Q(x)}$" source={`${SRC} · tr. 15–20`}>
            <UL
              items={[
                String.raw`Bậc $P \ge$ bậc $Q$: chia đa thức trước.`,
                String.raw`Phân tích $Q$ thành tích nhân tử bậc một và bậc hai vô nghiệm, rồi tách thành tổng các phân thức đơn giản $\frac{A}{(x - a)^k}$, $\frac{Mx + N}{(x^2 + px + q)^k}$.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Hàm lượng giác và vô tỷ" source={`${SRC} · tr. 21–29`}>
            <UL
              items={[
                String.raw`$R(\sin x, \cos x)$: đặt $t = \tan\frac{x}{2}$, khi đó $\sin x = \frac{2t}{1 + t^2}$, $\cos x = \frac{1 - t^2}{1 + t^2}$, $dx = \frac{2\,dt}{1 + t^2}$.`,
                String.raw`$\int \frac{dx}{\sqrt{ax^2 + bx + c}}$: tách bình phương đủ rồi dùng bảng ($\arcsin$ khi $a < 0$, $\ln$ khi $a > 0$).`,
              ]}
            />
          </Box>
          <Example
            title="Tách phân thức đơn giản"
            source={`${SRC} · tr. 18 (Ví dụ 4.10)`}
            problem={<T>{String.raw`Tính $F(x) = \int \dfrac{dx}{(x^2 + 3)(x^2 - 1)}$.`}</T>}
            steps={[
              <Step key="1" title="Công thức tách">
                <T>{String.raw`Dùng $\frac{1}{(t + a)(t + b)} = \frac{1}{b - a}\left(\frac{1}{t + a} - \frac{1}{t + b}\right)$ hai lần (lần đầu với $t = x^2$):`}</T>
                <MD>{String.raw`\frac{1}{(x^2 + 3)(x^2 - 1)} = \frac{1}{4}\left[\frac{1}{x^2 - 1} - \frac{1}{x^2 + 3}\right] = \frac{1}{8}\cdot\frac{1}{x - 1} - \frac{1}{8}\cdot\frac{1}{x + 1} - \frac{1}{4}\cdot\frac{1}{x^2 + 3}`}</MD>
              </Step>,
              <Step key="2" title="Lấy nguyên hàm từng phân thức">
                <MD>{String.raw`F(x) = \frac{1}{8}\ln\left|\frac{x - 1}{x + 1}\right| - \frac{1}{4\sqrt{3}}\arctan\frac{x}{\sqrt{3}} + C`}</MD>
              </Step>,
            ]}
            answer={String.raw`$F(x) = \frac{1}{8}\ln\left|\frac{x - 1}{x + 1}\right| - \frac{1}{4\sqrt{3}}\arctan\frac{x}{\sqrt{3}} + C$`}
          />
        </>
      ),
    },
    {
      id: "tich-phan-xac-dinh",
      part: 1,
      kicker: `Mục 4.2 · ${SRC} tr. 30–60`,
      title: "Tích phân xác định và công thức Newton–Leibniz",
      navTitle: "4.2 Tích phân xác định",
      body: (
        <>
          <Box kind="def" title="Tổng Riemann" source={`${SRC} · tr. 32–34`}>
            <T>{String.raw`Chia $[a, b]$ thành $n$ đoạn, chọn $\xi_i$ trong mỗi đoạn, lập tổng $\sum f(\xi_i)\Delta x_i$. Giới hạn khi độ dài đoạn lớn nhất $\to 0$ (không phụ thuộc cách chia, cách chọn) là $\int_a^b f(x)\,dx$. Hàm liên tục trên $[a, b]$ thì khả tích.`}</T>
            <T>{String.raw`Chia đều $[0, 1]$ và chọn mút phải cho công thức rất hay dùng trong đề:`}</T>
            <MD>{String.raw`\lim_{n \to \infty} \frac{1}{n}\sum_{k=1}^{n} f\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx`}</MD>
          </Box>
          <Box kind="theorem" title="Tính chất và Newton–Leibniz" source={`${SRC} · tr. 39–45`}>
            <UL
              items={[
                String.raw`Tuyến tính, cộng miền; $f \le g$ thì $\int_a^b f \le \int_a^b g$.`,
                String.raw`**Định lý giá trị trung bình**: có $c \in [a, b]$ với $\int_a^b f = f(c)(b - a)$ ($f$ liên tục).`,
                String.raw`**Đạo hàm theo cận trên**: $\left(\int_a^x f(t)\,dt\right)' = f(x)$.`,
                String.raw`**Newton–Leibniz**: $\int_a^b f(x)\,dx = F(b) - F(a)$ với $F$ là một nguyên hàm.`,
              ]}
            />
          </Box>
          <Example
            title="Tính tích phân bằng định nghĩa"
            source={`${SRC} · tr. 37–38 (Ví dụ 3.22)`}
            problem={<T>{String.raw`Bằng định nghĩa, tính $\int_0^1 x\,dx$ (Newton–Leibniz cho ngay kết quả $\frac{1}{2}$).`}</T>}
            steps={[
              <Step key="1" title="Chia đều và chọn điểm">
                <T>{String.raw`$f(x) = x$ liên tục nên khả tích trên $[0, 1]$. Chia $[0, 1]$ thành $n$ đoạn bằng nhau bởi $x_i = \frac{i}{n}$, $\Delta x_i = \frac{1}{n}$; chọn $\xi_i = x_i$.`}</T>
              </Step>,
              <Step key="2" title="Tổng Riemann">
                <MD>{String.raw`\sum_{i=1}^{n} \frac{i}{n} \cdot \frac{1}{n} = \frac{1}{n^2} \cdot \frac{n(n + 1)}{2} = \frac{n + 1}{2n} \xrightarrow{n \to \infty} \frac{1}{2}`}</MD>
              </Step>,
            ]}
            answer="$\int_0^1 x\,dx = \frac{1}{2}$"
          />
        </>
      ),
    },
    {
      id: "ung-dung",
      part: 1,
      kicker: `Mục 4.3 · ${SRC} tr. 61–92`,
      title: "Ứng dụng: diện tích, độ dài cung, thể tích",
      navTitle: "4.3 Ứng dụng",
      body: (
        <>
          <Box kind="formula" title="Bốn công thức hình học" source={`${SRC} · tr. 61–92`}>
            <MD>{String.raw`S = \int_a^b |f(x) - g(x)|\,dx, \qquad L = \int_a^b \sqrt{1 + f'(x)^2}\,dx`}</MD>
            <MD>{String.raw`V_{Ox} = \pi \int_a^b f^2(x)\,dx, \qquad S_{xq} = 2\pi \int_a^b |f(x)|\sqrt{1 + f'(x)^2}\,dx`}</MD>
          </Box>
          <Example
            title="Diện tích giữa hai đường"
            source={`${SRC} · tr. 64 (Ví dụ 4.34)`}
            problem={<T>{String.raw`Tính diện tích hình phẳng giới hạn bởi $y = x$ và $y = x^3$.`}</T>}
            steps={[
              <Step key="1" title="Giao điểm">
                <T>{String.raw`$x = x^3 \iff x \in \{-1, 0, 1\}$. Hàm $|x - x^3|$ chẵn, nên dùng tính đối xứng.`}</T>
              </Step>,
              <Step key="2" title="Tích phân">
                <MD>{String.raw`S = \int_{-1}^{1} |x - x^3|\,dx = 2\int_0^1 (x - x^3)\,dx = 2\left[\frac{x^2}{2} - \frac{x^4}{4}\right]_0^1 = \frac{1}{2}`}</MD>
              </Step>,
            ]}
            answer="$S = \frac{1}{2}$"
          />
        </>
      ),
    },
    {
      id: "suy-rong",
      part: 1,
      kicker: `Mục 4.4 · ${SRC} tr. 93–135`,
      title: "Tích phân suy rộng loại 1 và loại 2",
      navTitle: "4.4 Tích phân suy rộng",
      body: (
        <>
          <Box kind="def" title="Hai loại tích phân suy rộng" source={`${SRC} · tr. 93, 112`}>
            <UL
              items={[
                String.raw`**Loại 1** (cận vô hạn): $\int_a^{+\infty} f(x)\,dx = \lim_{b \to +\infty} \int_a^b f(x)\,dx$. Giới hạn hữu hạn thì hội tụ.`,
                String.raw`**Loại 2** (hàm không bị chặn tại $b$): $\int_a^b f(x)\,dx = \lim_{\varepsilon \to 0^+} \int_a^{b - \varepsilon} f(x)\,dx$.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Hai tích phân mẫu" source={`${SRC} · tr. 103 (Ví dụ 4.51), tr. 112–120`}>
            <MD>{String.raw`\int_1^{+\infty} \frac{dx}{x^\alpha} \text{ hội tụ} \iff \alpha > 1, \qquad \int_0^1 \frac{dx}{x^\alpha} \text{ hội tụ} \iff \alpha < 1`}</MD>
          </Box>
          <Box kind="theorem" title="Tiêu chuẩn so sánh (hàm không âm)" source={`${SRC} · tr. 105–107, 122–124`}>
            <UL
              items={[
                String.raw`$0 \le f \le g$: $\int g$ hội tụ thì $\int f$ hội tụ; $\int f$ phân kỳ thì $\int g$ phân kỳ.`,
                String.raw`$\lim \frac{f}{g} = k \in (0, +\infty)$: hai tích phân cùng hội tụ hoặc cùng phân kỳ. Thường so với $\frac{1}{x^\alpha}$.`,
                String.raw`$\int |f|$ hội tụ thì $\int f$ hội tụ (hội tụ tuyệt đối).`,
              ]}
            />
          </Box>
          <Example
            title="Tính trực tiếp theo định nghĩa"
            source={`${SRC} · tr. 96 (Ví dụ 3.47)`}
            problem={<T>{String.raw`Tính $\displaystyle\int_0^{+\infty} \frac{dx}{1 + x^2}$, $\displaystyle\int_0^{+\infty} \sin x\,dx$ và $\displaystyle\int_1^{+\infty} \frac{x\,dx}{x^2 + 1}$.`}</T>}
            steps={[
              <Step key="1" title="Tích phân thứ nhất">
                <T>{String.raw`$\lim_{b\to+\infty} \arctan b - \arctan 0 = \frac{\pi}{2}$: hội tụ.`}</T>
              </Step>,
              <Step key="2" title="Tích phân thứ hai">
                <T>{String.raw`$\int_0^b \sin x\,dx = 1 - \cos b$ không có giới hạn khi $b \to +\infty$: phân kỳ.`}</T>
              </Step>,
              <Step key="3" title="Tích phân thứ ba">
                <T>{String.raw`$\frac{1}{2}\ln(x^2 + 1)\Big|_1^{b} \to +\infty$: phân kỳ, bằng $+\infty$.`}</T>
              </Step>,
            ]}
            answer="Lần lượt: hội tụ về $\frac{\pi}{2}$; phân kỳ; phân kỳ"
          />
          <Example
            title="Xét hội tụ bằng so sánh"
            source={`${SRC} · tr. 111 (Ví dụ 4.53)`}
            problem={<T>{String.raw`Xét sự hội tụ của $\displaystyle\int_0^{+\infty} \frac{\cos \alpha x}{k^2 + x^2}dx$ ($k \ne 0$) và $\displaystyle\int_1^{+\infty} \frac{x\,dx}{\sqrt{e^{2x} - 1}}$.`}</T>}
            steps={[
              <Step key="1" title="Tích phân thứ nhất: hội tụ tuyệt đối">
                <T>{String.raw`$\left|\frac{\cos\alpha x}{k^2 + x^2}\right| \le \frac{1}{k^2 + x^2} \sim \frac{1}{x^2}$ khi $x \to +\infty$, mà $\int \frac{dx}{x^2}$ hội tụ. Vậy tích phân hội tụ tuyệt đối.`}</T>
              </Step>,
              <Step key="2" title="Tích phân thứ hai">
                <T>{String.raw`$\frac{x}{\sqrt{e^{2x} - 1}} = \frac{x}{e^x\sqrt{1 - e^{-2x}}} \sim \frac{x}{e^x}$ khi $x \to +\infty$, và $\int_1^{+\infty} x e^{-x}dx$ hội tụ (Ví dụ 4.52). Vậy hội tụ.`}</T>
              </Step>,
            ]}
            answer="Cả hai tích phân đều hội tụ"
          />
        </>
      ),
    },
    {
      id: "de-102-c4a",
      part: 2,
      kicker: "Đề mẫu cuối kỳ · mã 102",
      title: "Câu 12, 18, 19 và 28",
      navTitle: "Đề 102: câu 12, 18, 19, 28",
      body: (
        <>
          <Example
            title="Câu 12 · tính chất tích phân bất định"
            source="Đề 102 · áp dụng 4.1"
            problem={
              <>
                <T>{String.raw`Khẳng định nào về tích phân bất định **không** đúng?`}</T>
                <UL
                  items={[
                    String.raw`A. $\int \lambda f(x)\,dx = \lambda\int f(x)\,dx$ ($\lambda \ne 0$)`,
                    String.raw`B. $\left(\int f(x)\,dx\right)' = f(x)$`,
                    String.raw`C. $d\left(\int f(x)\,dx\right) = f(x)$`,
                    String.raw`D. $\int [f(x) - g(x)]\,dx = \int f(x)\,dx - \int g(x)\,dx$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="So với công thức đúng">
                <T>{String.raw`A, B, D là các tính chất đúng. Với C, công thức đúng là $d\left(\int f(x)\,dx\right) = f(x)\,dx$: vi phân phải có $dx$. Thiếu $dx$ là sai.`}</T>
              </Step>,
            ]}
            answer="Chọn C"
          />
          <Example
            title="Câu 18 · tổng Riemann ra $\ln 2$"
            source="Đề 102 · áp dụng 4.2"
            problem={
              <>
                <T>{String.raw`Xét $S_n = \sqrt[n]{e}\left(\dfrac{1}{n + 1} + \dfrac{1}{n + 2} + \dots + \dfrac{1}{n + n}\right)$. Tính $\displaystyle\lim_{n\to\infty} S_n$.`}</T>
                <UL
                  items={[
                    String.raw`A. $0$`,
                    String.raw`B. $\frac{\pi}{4}$`,
                    String.raw`C. $\frac{\pi}{2}$`,
                    String.raw`D. $\ln 2$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Đưa về dạng $\frac{1}{n}\sum f(k/n)$">
                <MD>{String.raw`\sum_{k=1}^{n} \frac{1}{n + k} = \frac{1}{n}\sum_{k=1}^{n} \frac{1}{1 + k/n}`}</MD>
              </Step>,
              <Step key="2" title="Tích phân">
                <T>{String.raw`Tổng trong ngoặc tiến về $\int_0^1 \frac{dx}{1 + x} = \ln 2$, còn $\sqrt[n]{e} = e^{1/n} \to 1$. Vậy $\lim S_n = 1 \cdot \ln 2 = \ln 2$.`}</T>
              </Step>,
            ]}
            answer="$\ln 2$, chọn D"
          />
          <Example
            title="Câu 19 · Newton–Leibniz"
            source="Đề 102 · áp dụng 4.2"
            problem={
              <>
                <T>{String.raw`Tính $\int_0^1 e^{-3x}\,dx$.`}</T>
                <UL
                  items={[
                    String.raw`A. $I = 3 + 3e^3$`,
                    String.raw`B. $I < 0$`,
                    String.raw`C. $I = \frac{1}{3} - \frac{1}{3e^3}$`,
                    String.raw`D. $I = 3 - \frac{3}{e^3}$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Nguyên hàm rồi thay cận">
                <MD>{String.raw`\int_0^1 e^{-3x}\,dx = \left[-\frac{e^{-3x}}{3}\right]_0^1 = \frac{1}{3} - \frac{1}{3e^3}`}</MD>
              </Step>,
            ]}
            answer="Chọn C"
          />
          <Example
            title="Câu 28 · tổng Riemann có tham số"
            source="Đề 102 · áp dụng 4.2"
            problem={
              <>
                <T>{String.raw`Với $a \ne 0$, xét $S_n = \dfrac{1}{n}\left(1 + \cos\dfrac{a}{n} + \cos\dfrac{2a}{n} + \dots + \cos\dfrac{(n - 1)a}{n}\right)$. Tính $\lim S_n$.`}</T>
                <UL
                  items={[
                    String.raw`A. $\frac{\sin a}{a}$`,
                    String.raw`B. $\frac{1 + \cos a}{a}$`,
                    String.raw`C. $\frac{1 + \sin a}{a}$`,
                    String.raw`D. $\frac{\cos a}{a}$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Nhận dạng">
                <T>{String.raw`$S_n = \frac{1}{n}\sum_{k=0}^{n-1} \cos\left(a \cdot \frac{k}{n}\right)$: tổng Riemann (chọn mút trái) của $f(x) = \cos ax$ trên $[0, 1]$.`}</T>
              </Step>,
              <Step key="2" title="Tính">
                <T>{String.raw`$\int_0^1 \cos ax\,dx = \frac{\sin a}{a}$.`}</T>
              </Step>,
            ]}
            answer="$\frac{\sin a}{a}$, chọn A"
          />
        </>
      ),
    },
    {
      id: "de-102-c4b",
      part: 2,
      kicker: "Đề mẫu cuối kỳ · mã 102",
      title: "Câu 29 và 39",
      navTitle: "Đề 102: câu 29, 39",
      body: (
        <>
          <Example
            title="Câu 29 · tách bình phương dưới căn"
            source="Đề 102 · áp dụng 4.1"
            problem={
              <>
                <T>{String.raw`Tính $\int \dfrac{dx}{\sqrt{(4x + 1)(1 - x)}}$.`}</T>
                <UL
                  items={[
                    String.raw`A. $\frac{1}{2}\arcsin\frac{8x - 3}{5} + C$`,
                    String.raw`B. $\arccos\frac{8x - 3}{5} + C$`,
                    String.raw`C. $\arcsin\frac{8x - 3}{5} + C$`,
                    String.raw`D. $\frac{1}{2}\arccos\frac{8x - 3}{5} + C$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Khai triển và tách bình phương">
                <MD>{String.raw`(4x + 1)(1 - x) = -4x^2 + 3x + 1 = 4\left[\frac{25}{64} - \left(x - \frac{3}{8}\right)^2\right]`}</MD>
              </Step>,
              <Step key="2" title="Dùng $\int \frac{du}{\sqrt{a^2 - u^2}} = \arcsin\frac{u}{a}$">
                <T>{String.raw`Với $u = x - \frac{3}{8}$, $a = \frac{5}{8}$:`}</T>
                <MD>{String.raw`\int \frac{dx}{2\sqrt{a^2 - u^2}} = \frac{1}{2}\arcsin\frac{x - 3/8}{5/8} + C = \frac{1}{2}\arcsin\frac{8x - 3}{5} + C`}</MD>
              </Step>,
            ]}
            answer="Chọn A"
          />
          <Example
            title="Câu 39 · tích phân suy rộng loại 1"
            source="Đề 102 · áp dụng 4.4"
            problem={
              <>
                <T>{String.raw`Với $a > 1$, tính $I = \displaystyle\int_1^{+\infty} \frac{dx}{x^2 + (a + 1)x + a}$.`}</T>
                <UL
                  items={[
                    String.raw`A. $-\ln\frac{a + 1}{2}$`,
                    String.raw`B. $\ln\frac{a + 1}{2}$`,
                    String.raw`C. $-\frac{1}{a + 1}\ln(a + 1)$`,
                    String.raw`D. $\frac{1}{a - 1}\ln\frac{a + 1}{2}$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Phân tích mẫu rồi tách phân thức">
                <T>{String.raw`$x^2 + (a + 1)x + a = (x + 1)(x + a)$ (hai nghiệm $-1$ và $-a$).`}</T>
                <MD>{String.raw`\frac{1}{(x + 1)(x + a)} = \frac{1}{a - 1}\left(\frac{1}{x + 1} - \frac{1}{x + a}\right)`}</MD>
              </Step>,
              <Step key="2" title="Lấy giới hạn">
                <MD>{String.raw`\frac{1}{a - 1}\left[\ln\frac{x + 1}{x + a}\right]_1^{+\infty} = \frac{1}{a - 1}\left(0 - \ln\frac{2}{1 + a}\right) = \frac{1}{a - 1}\ln\frac{a + 1}{2}`}</MD>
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
      title: "Quiz Chương IV",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("gt1-c4-q1", String.raw`$\int x e^x\,dx$ bằng`,
              [String.raw`$xe^x + C$`, String.raw`$(x - 1)e^x + C$`, String.raw`$(x + 1)e^x + C$`, String.raw`$\frac{x^2}{2}e^x + C$`],
              1, String.raw`Từng phần $u = x$, $dv = e^x dx$: $xe^x - \int e^x dx$.`),
            q("gt1-c4-q2", String.raw`$\int_1^{+\infty} \frac{dx}{x\sqrt{x}}$`,
              ["Phân kỳ", String.raw`Hội tụ, bằng $2$`, String.raw`Hội tụ, bằng $\frac{1}{2}$`, String.raw`Hội tụ, bằng $1$`],
              1, String.raw`$\alpha = \frac{3}{2} > 1$; $\left[-2x^{-1/2}\right]_1^\infty = 2$.`),
            q("gt1-c4-q3", String.raw`$\left(\int_0^{x} \sin t^2\,dt\right)'$ bằng`,
              [String.raw`$\cos x^2$`, String.raw`$\sin x^2$`, String.raw`$2x\sin x^2$`, String.raw`$2x\cos x^2$`],
              1, "Đạo hàm theo cận trên: thay $t = x$ vào hàm dưới dấu tích phân."),
            q("gt1-c4-q4", String.raw`$\int_0^1 \frac{dx}{x^\alpha}$ hội tụ khi`,
              [String.raw`$\alpha > 1$`, String.raw`$\alpha < 1$`, String.raw`$\alpha \ge 1$`, String.raw`Mọi $\alpha$`],
              1, "Tích phân suy rộng loại 2 mẫu."),
            q("gt1-c4-q5", String.raw`Thể tích khối tròn xoay khi quay $y = \sqrt{x}$, $0 \le x \le 2$ quanh $Ox$ là`,
              [String.raw`$\pi$`, String.raw`$2\pi$`, String.raw`$4\pi$`, String.raw`$\frac{\pi}{2}$`],
              1, String.raw`$V = \pi\int_0^2 x\,dx = 2\pi$.`),
          ]}
        />
      ),
    },
  ],
};
