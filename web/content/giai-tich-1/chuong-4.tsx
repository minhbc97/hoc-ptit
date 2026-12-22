import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";

/** Chương IV theo slide giảng viên `Chuong 4.pdf` (147 trang). Phần II dùng đề mẫu cuối kỳ mã 102. */
const SRC = "Chuong 4.pdf";

export const chuong4: LectureChapter = {
  subject: "giai-tich-1",
  slug: "chuong-4",
  number: 4,
  title: "Phép tính tích phân hàm một biến",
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
            source={`${SRC} · tr. 11–12 (dạng bài)`}
            problem={<T>{String.raw`Tính $\int x\ln x\,dx$.`}</T>}
            steps={[
              <Step key="1" title="Chọn $u$, $dv$">
                <T>{String.raw`$u = \ln x \Rightarrow du = \frac{dx}{x}$; $dv = x\,dx \Rightarrow v = \frac{x^2}{2}$.`}</T>
              </Step>,
              <Step key="2" title="Áp dụng công thức">
                <MD>{String.raw`\int x\ln x\,dx = \frac{x^2}{2}\ln x - \int \frac{x^2}{2} \cdot \frac{dx}{x} = \frac{x^2}{2}\ln x - \frac{x^2}{4} + C`}</MD>
              </Step>,
            ]}
            answer="$\frac{x^2}{2}\ln x - \frac{x^2}{4} + C$"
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
            source="Ví dụ minh họa"
            problem={<T>{String.raw`Tính $\int \dfrac{dx}{x^2 - 3x + 2}$.`}</T>}
            steps={[
              <Step key="1" title="Phân tích mẫu">
                <T>{String.raw`$x^2 - 3x + 2 = (x - 1)(x - 2)$, nên $\frac{1}{(x-1)(x-2)} = \frac{1}{x - 2} - \frac{1}{x - 1}$.`}</T>
              </Step>,
              <Step key="2" title="Lấy nguyên hàm">
                <MD>{String.raw`\int \frac{dx}{x^2 - 3x + 2} = \ln|x - 2| - \ln|x - 1| + C = \ln\left|\frac{x - 2}{x - 1}\right| + C`}</MD>
              </Step>,
            ]}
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
            title="Giới hạn tổng bằng tích phân"
            source="Ví dụ minh họa"
            problem={<T>{String.raw`Tính $\displaystyle\lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^{n} \frac{1}{1 + (k/n)^2}$.`}</T>}
            steps={[
              <Step key="1" title="Nhận dạng tổng Riemann">
                <T>{String.raw`Đây là tổng Riemann của $f(x) = \frac{1}{1 + x^2}$ trên $[0, 1]$.`}</T>
              </Step>,
              <Step key="2" title="Tính tích phân">
                <MD>{String.raw`\int_0^1 \frac{dx}{1 + x^2} = \arctan 1 - \arctan 0 = \frac{\pi}{4}`}</MD>
              </Step>,
            ]}
            answer="$\frac{\pi}{4}$"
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
            source="Ví dụ minh họa"
            problem={<T>{String.raw`Tính diện tích miền giới hạn bởi $y = x^2$ và $y = x$.`}</T>}
            steps={[
              <Step key="1" title="Giao điểm">
                <T>{String.raw`$x^2 = x \iff x = 0$ hoặc $x = 1$. Trên $[0, 1]$ có $x \ge x^2$.`}</T>
              </Step>,
              <Step key="2" title="Tích phân">
                <MD>{String.raw`S = \int_0^1 (x - x^2)\,dx = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}`}</MD>
              </Step>,
            ]}
            answer="$S = \frac{1}{6}$"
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
          <Box kind="formula" title="Hai tích phân mẫu" source={`${SRC} · tr. 98, 117`}>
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
            title="Xét hội tụ bằng so sánh giới hạn"
            source="Ví dụ minh họa"
            problem={<T>{String.raw`Xét sự hội tụ của $\displaystyle\int_1^{+\infty} \frac{x + 1}{x^3 + 2}\,dx$ và $\displaystyle\int_0^1 \frac{dx}{\sqrt{x}(1 + x)}$.`}</T>}
            steps={[
              <Step key="1" title="Tích phân thứ nhất (loại 1)">
                <T>{String.raw`Khi $x \to +\infty$: $\frac{x + 1}{x^3 + 2} \sim \frac{1}{x^2}$, mà $\int_1^\infty \frac{dx}{x^2}$ hội tụ ($\alpha = 2 > 1$). Vậy hội tụ.`}</T>
              </Step>,
              <Step key="2" title="Tích phân thứ hai (loại 2 tại $x = 0$)">
                <T>{String.raw`Khi $x \to 0^+$: $\frac{1}{\sqrt{x}(1 + x)} \sim \frac{1}{x^{1/2}}$, $\alpha = \frac{1}{2} < 1$ nên hội tụ.`}</T>
              </Step>,
            ]}
            answer="Cả hai đều hội tụ"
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
            problem={<T>{String.raw`Khẳng định nào sai? (C) $d\left(\int f(x)\,dx\right) = f(x)$.`}</T>}
            steps={[
              <Step key="1" title="So với công thức đúng">
                <T>{String.raw`Đúng là $d\left(\int f(x)\,dx\right) = f(x)\,dx$: vi phân phải có $dx$. Thiếu $dx$ là sai.`}</T>
              </Step>,
            ]}
            answer="Chọn C"
          />
          <Example
            title="Câu 18 · tổng Riemann ra $\ln 2$"
            source="Đề 102 · áp dụng 4.2"
            problem={<T>{String.raw`Tính $\displaystyle\lim_{n\to\infty} \sum_{k=1}^{n} \frac{1}{n + k}$.`}</T>}
            steps={[
              <Step key="1" title="Đưa về dạng $\frac{1}{n}\sum f(k/n)$">
                <MD>{String.raw`\sum_{k=1}^{n} \frac{1}{n + k} = \frac{1}{n}\sum_{k=1}^{n} \frac{1}{1 + k/n}`}</MD>
              </Step>,
              <Step key="2" title="Tích phân">
                <T>{String.raw`$\int_0^1 \frac{dx}{1 + x} = \ln 2$.`}</T>
              </Step>,
            ]}
            answer="$\ln 2$, chọn D"
          />
          <Example
            title="Câu 19 · Newton–Leibniz"
            source="Đề 102 · áp dụng 4.2"
            problem={<T>{String.raw`Tính $\int_0^1 e^{-3x}\,dx$.`}</T>}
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
            problem={<T>{String.raw`Với $a \ne 0$, tính $\displaystyle\lim_{n\to\infty} \frac{1}{n}\sum_{k=0}^{n-1} \cos\frac{ka}{n}$.`}</T>}
            steps={[
              <Step key="1" title="Nhận dạng">
                <T>{String.raw`Tổng Riemann (mút trái) của $f(x) = \cos ax$ trên $[0, 1]$.`}</T>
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
            problem={<T>{String.raw`Tính $\int \dfrac{dx}{\sqrt{(4x + 1)(1 - x)}}$.`}</T>}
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
            problem={<T>{String.raw`Với $a > 0$, $a \ne 1$, tính $\displaystyle\int_1^{+\infty} \frac{dx}{(x + 1)(x + a)}$.`}</T>}
            steps={[
              <Step key="1" title="Tách phân thức">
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
