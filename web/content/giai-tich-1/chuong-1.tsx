import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";

/**
 * Chương I theo slide giảng viên `Chuong 1.pdf` (65 trang), đối chiếu từng trang.
 * Ví dụ ghi số trang là ví dụ có trên slide; "Ví dụ minh họa" là ví dụ tự soạn thêm.
 * Phần II dùng đề mẫu cuối kỳ mã 102.
 */
const SRC = "Chuong 1.pdf";

export const chuong1: LectureChapter = {
  subject: "giai-tich-1",
  slug: "chuong-1",
  number: 1,
  title: "Các tập số, dãy số, hàm số",
  sections: [
    {
      id: "so-thuc",
      part: 1,
      kicker: `Mục 1.1 · ${SRC} tr. 2–14`,
      title: String.raw`Tập số thực $\mathbb{R}$, sup, inf và tập mở rộng`,
      navTitle: "1.1 Tập số thực",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương I có ba mục: số thực (tr. 2–14), số phức (tr. 15–35) và dãy số (tr. 36–65). Phần đề thi hỏi nhiều nhất là dãy số, nhưng muốn hiểu giới hạn dãy thì phải nắm chắc sup, inf và giá trị tuyệt đối ở mục này trước.`}</T>
          </Box>
          <h2>Vì sao phải mở rộng tập số</h2>
          <UL
            items={[
              String.raw`$\mathbb{N} = \{0, 1, 2, \dots\}$ dùng để đếm nhưng không trừ được $3 - 5$, nên mở rộng sang số nguyên $\mathbb{Z}$.`,
              String.raw`$\mathbb{Z}$ không chia được $1 : 2$, nên mở rộng sang số hữu tỉ $\mathbb{Q} = \left\{\frac{p}{q} : p, q \in \mathbb{Z},\ q \neq 0\right\}$. Đó là các số thập phân hữu hạn như $2{,}4$ hoặc vô hạn tuần hoàn như $\frac{11}{3} = 3{,}666\ldots$`,
              String.raw`$\mathbb{Q}$ vẫn còn "lỗ": đường chéo hình vuông cạnh $1$ dài $\sqrt{2} = 1{,}41421\ldots$, là số thập phân vô hạn không tuần hoàn (số vô tỉ). Gộp $\mathbb{Q}$ với các số vô tỉ ta được $\mathbb{R}$, lấp kín trục số.`,
            ]}
          />
          <MD>{String.raw`\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}`}</MD>
          <Box kind="def" title="Chặn trên, $\sup X$ và $\max X$" source={`${SRC} · tr. 9–10`}>
            <T>{String.raw`Cho $X \subset \mathbb{R}$ khác rỗng.`}</T>
            <UL
              items={[
                String.raw`**Chặn trên** $M$: mọi phần tử của $X$ đều $\le M$. Có vô số chặn trên: nếu $3$ là chặn trên thì $4, 10, 100$ cũng vậy.`,
                String.raw`**Cận trên đúng** $\sup X$: chặn trên **nhỏ nhất** của $X$. Mọi tập khác rỗng, bị chặn trên trong $\mathbb{R}$ đều có $\sup$ (tính đầy đủ của $\mathbb{R}$).`,
                String.raw`**Phần tử lớn nhất** $\max X$: chỉ tồn tại khi $\sup X \in X$.`,
                String.raw`Tương tự cho chặn dưới, $\inf X$ và $\min X$.`,
              ]}
            />
            <T>{String.raw`Slide tr. 9 dùng cách viết với $\varepsilon$, rất tiện khi chứng minh:`}</T>
            <MD>{String.raw`p = \sup X \iff \begin{cases} \forall x \in X: x \le p \\ \forall \varepsilon > 0,\ \exists x_0 \in X: p - \varepsilon < x_0 \end{cases}`}</MD>
            <T>{String.raw`Dòng thứ hai nói: lùi khỏi $p$ một chút bất kỳ là đã gặp phần tử của $X$, nên không có chặn trên nào nhỏ hơn $p$.`}</T>
          </Box>
          <Box kind="tip" title="Ví dụ minh họa">
            <UL
              items={[
                String.raw`$X = [1, 3]$: $\sup X = 3$, và vì $3 \in X$ nên $\max X = 3$. Tương tự $\inf X = \min X = 1$.`,
                String.raw`$Y = [1, 3)$: mọi phần tử đều $< 3$ và lấy được số trong $Y$ sát $3$ tùy ý, nên $\sup Y = 3$. Nhưng $3 \notin Y$ nên **không có** $\max Y$. Còn $\min Y = \inf Y = 1$.`,
              ]}
            />
          </Box>
          <h2>Tập số thực mở rộng</h2>
          <T>{String.raw`$\overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$. Các phép toán làm được: $x + (+\infty) = +\infty$; với $x > 0$ thì $x \cdot (+\infty) = +\infty$; với $x < 0$ thì $x \cdot (+\infty) = -\infty$.`}</T>
          <Box kind="trap" title="Bốn dạng vô định">
            <MD>{String.raw`0 \cdot \infty, \qquad \infty - \infty, \qquad \frac{\infty}{\infty}, \qquad \frac{0}{0}`}</MD>
            <T>{String.raw`Gặp các dạng này phải biến đổi để khử, không được đoán kết quả.`}</T>
          </Box>
          <h2>Giá trị tuyệt đối và khoảng cách</h2>
          <T>{String.raw`Khoảng cách giữa hai điểm trên trục số: $d(x, y) = |x - y|$. Hai bất đẳng thức tam giác hay dùng:`}</T>
          <MD>{String.raw`|x + y| \le |x| + |y|, \qquad \big||x| - |y|\big| \le |x - y|`}</MD>
          <T>{String.raw`Dấu bằng ở $|x + y| = |x| + |y|$ xảy ra khi và chỉ khi $x, y$ cùng dấu (tính cả trường hợp có số bằng $0$).`}</T>
        </>
      ),
    },
    {
      id: "so-phuc-dai-so",
      part: 1,
      kicker: `Mục 1.2 · ${SRC} tr. 15–19`,
      title: String.raw`Số phức $\mathbb{C}$: dạng đại số và các phép toán`,
      navTitle: "1.2 Số phức dạng đại số",
      body: (
        <>
          <T>{String.raw`Trên $\mathbb{R}$, phương trình $x^2 + 1 = 0$ vô nghiệm vì bình phương số thực luôn $\ge 0$. Ta thêm **đơn vị ảo** $i$ với $i^2 = -1$. Khi đó mọi đa thức bậc $n$ đều có đủ $n$ nghiệm (kể cả bội).`}</T>
          <Box kind="formula" title="Kiến thức cốt lõi" source={`${SRC} · tr. 15–17`}>
            <UL
              items={[
                String.raw`Dạng đại số: $z = x + iy$ với $x, y \in \mathbb{R}$; $\operatorname{Re} z = x$ là phần thực, $\operatorname{Im} z = y$ là phần ảo.`,
                String.raw`Bằng nhau: $x_1 + iy_1 = x_2 + iy_2 \iff x_1 = x_2$ và $y_1 = y_2$.`,
                String.raw`Liên hợp: $\overline{z} = x - iy$, và $z \cdot \overline{z} = x^2 + y^2 = |z|^2 \ge 0$.`,
                String.raw`Môđun: $|z| = \sqrt{x^2 + y^2}$.`,
                String.raw`Chia: nhân cả tử và mẫu với liên hợp của mẫu, $\dfrac{z_1}{z_2} = \dfrac{z_1 \overline{z_2}}{|z_2|^2}$.`,
                String.raw`Lũy thừa của $i$ lặp lại theo chu kỳ $4$: $i^1 = i,\ i^2 = -1,\ i^3 = -i,\ i^4 = 1$.`,
              ]}
            />
          </Box>
          <Example
            title="Tính toán số phức và giải phương trình bậc hai"
            source={`${SRC} · tr. 18–19 (Ví dụ 1.2, 1.5)`}
            problem={
              <>
                <T>{String.raw`a) Rút gọn $A = \dfrac{-5 + 5i}{4 - 3i}$ và $B = \dfrac{i + i^2 + i^3 + i^4 + i^5}{1 + i}$.`}</T>
                <T>{String.raw`b) Giải phương trình $z^2 + 2z + 10 = 0$ trên $\mathbb{C}$.`}</T>
              </>
            }
            steps={[
              <Step key="1" title="Câu a, tính $A$">
                <T>{String.raw`Nhân tử và mẫu với liên hợp của mẫu là $4 + 3i$. Mẫu: $(4 - 3i)(4 + 3i) = 4^2 + 3^2 = 25$.`}</T>
                <MD>{String.raw`A = \frac{(-5 + 5i)(4 + 3i)}{25} = \frac{-20 - 15i + 20i + 15i^2}{25} = \frac{-35 + 5i}{25} = -\frac{7}{5} + \frac{1}{5}i`}</MD>
              </Step>,
              <Step key="2" title="Câu a, tính $B$">
                <T>{String.raw`Thay $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, $i^5 = i$ vào tử: $i - 1 - i + 1 + i = i$.`}</T>
                <MD>{String.raw`B = \frac{i}{1 + i} = \frac{i(1 - i)}{(1 + i)(1 - i)} = \frac{i - i^2}{2} = \frac{1}{2} + \frac{1}{2}i`}</MD>
              </Step>,
              <Step key="3" title="Câu b">
                <T>{String.raw`Tách bình phương đủ và viết $9 = -(3i)^2$:`}</T>
                <MD>{String.raw`z^2 + 2z + 10 = (z + 1)^2 + 9 = (z + 1)^2 - (3i)^2 = (z + 1 - 3i)(z + 1 + 3i)`}</MD>
                <T>{String.raw`Cho từng thừa số bằng $0$: $z = -1 + 3i$ hoặc $z = -1 - 3i$. Kiểm tra nhanh bằng Vi-ét: tổng hai nghiệm $-2$, tích $1 + 9 = 10$.`}</T>
              </Step>,
            ]}
            answer={String.raw`$A = -\frac{7}{5} + \frac{1}{5}i$, $B = \frac{1}{2} + \frac{1}{2}i$; $z = -1 \pm 3i$`}
          />
        </>
      ),
    },
    {
      id: "so-phuc-luong-giac",
      part: 1,
      kicker: `Mục 1.2 · ${SRC} tr. 20–35`,
      title: "Dạng lượng giác, công thức Euler, Moivre và căn bậc $n$",
      navTitle: "1.2 Dạng lượng giác, Moivre",
      body: (
        <>
          <T>{String.raw`Mỗi số phức $z = x + iy$ là một điểm $(x, y)$ trên mặt phẳng. Gọi $r = |z|$ là khoảng cách tới gốc và $\varphi$ là góc so với trục thực thì $x = r\cos\varphi$, $y = r\sin\varphi$.`}</T>
          <Box kind="formula" title="Ba công thức chính" source={`${SRC} · tr. 20–33`}>
            <T>{String.raw`**Euler và dạng lượng giác, dạng mũ.** Với $r = \sqrt{x^2 + y^2}$, $\cos\varphi = \frac{x}{r}$, $\sin\varphi = \frac{y}{r}$:`}</T>
            <MD>{String.raw`z = r(\cos\varphi + i\sin\varphi) = r e^{i\varphi}`}</MD>
            <T>{String.raw`**Moivre** (lũy thừa bậc $n$): nâng môđun lên lũy thừa $n$, nhân góc với $n$.`}</T>
            <MD>{String.raw`z^n = r^n(\cos n\varphi + i\sin n\varphi) = r^n e^{in\varphi}`}</MD>
            <T>{String.raw`**Căn bậc $n$**: có đúng $n$ căn, nằm ở $n$ đỉnh của một đa giác đều.`}</T>
            <MD>{String.raw`\omega_k = \sqrt[n]{r}\left[\cos\frac{\varphi + 2k\pi}{n} + i\sin\frac{\varphi + 2k\pi}{n}\right], \quad k = 0, 1, \dots, n - 1`}</MD>
          </Box>
          <Example
            title="Dùng Moivre tính $(1 + i)^8$"
            source={`${SRC} · tr. 26 (Ví dụ 1.8)`}
            problem={<T>{String.raw`Tính $(1 + i)^8$.`}</T>}
            steps={[
              <Step key="1" title="Đổi sang dạng lượng giác">
                <MD>{String.raw`r = \sqrt{1^2 + 1^2} = \sqrt{2}, \qquad \cos\varphi = \sin\varphi = \frac{1}{\sqrt{2}} \implies \varphi = \frac{\pi}{4}`}</MD>
                <T>{String.raw`Vậy $1 + i = \sqrt{2}\, e^{i\pi/4}$.`}</T>
              </Step>,
              <Step key="2" title="Áp dụng Moivre với $n = 8$">
                <MD>{String.raw`(1 + i)^8 = (\sqrt{2})^8 e^{i \cdot 8 \cdot \frac{\pi}{4}} = 16\, e^{2\pi i} = 16(\cos 2\pi + i \sin 2\pi) = 16`}</MD>
              </Step>,
            ]}
            answer="$(1 + i)^8 = 16$"
          />
          <Example
            title="Bốn căn bậc bốn của $1 + i$"
            source={`${SRC} · tr. 33 (Ví dụ 1.11)`}
            problem={<T>{String.raw`Tìm tất cả các giá trị của $\sqrt[4]{1 + i}$.`}</T>}
            steps={[
              <Step key="1" title="Dạng lượng giác">
                <MD>{String.raw`1 + i = \sqrt{2}\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)`}</MD>
              </Step>,
              <Step key="2" title="Môđun, góc đầu, bước nhảy">
                <UL
                  items={[
                    String.raw`Môđun của căn: $\sqrt[4]{\sqrt{2}} = (2^{1/2})^{1/4} = 2^{1/8} = \sqrt[8]{2}$.`,
                    String.raw`Góc đầu ($k = 0$): $\frac{\pi/4}{4} = \frac{\pi}{16}$.`,
                    String.raw`Bước nhảy giữa hai căn liên tiếp: $\frac{2\pi}{4} = \frac{\pi}{2}$.`,
                  ]}
                />
              </Step>,
              <Step key="3" title="Liệt kê đủ 4 căn">
                <MD>{String.raw`\omega_k = \sqrt[8]{2}\left[\cos\left(\frac{\pi}{16} + \frac{k\pi}{2}\right) + i\sin\left(\frac{\pi}{16} + \frac{k\pi}{2}\right)\right], \quad k = 0, 1, 2, 3`}</MD>
                <T>{String.raw`Nhân với $i$ là quay $90^\circ$, nên $\omega_1 = i\omega_0$, $\omega_2 = -\omega_0$, $\omega_3 = -i\omega_0$: bốn đỉnh của một hình vuông trên đường tròn bán kính $\sqrt[8]{2}$.`}</T>
              </Step>,
            ]}
            answer={String.raw`$\omega_k = \sqrt[8]{2}\left[\cos\left(\frac{\pi}{16} + \frac{k\pi}{2}\right) + i\sin\left(\frac{\pi}{16} + \frac{k\pi}{2}\right)\right]$, $k = 0, 1, 2, 3$`}
          />
        </>
      ),
    },
    {
      id: "day-so-hoi-tu",
      part: 1,
      kicker: `Mục 1.3.1 · ${SRC} tr. 36–38`,
      title: "Dãy số thực: hội tụ, phân kỳ, bị chặn",
      navTitle: "1.3.1 Dãy hội tụ",
      body: (
        <>
          <T>{String.raw`Dãy số thực là một ánh xạ $u: \mathbb{N} \to \mathbb{R}$, ta liệt kê thành $u_1, u_2, \dots, u_n, \dots$ và viết $\{u_n\}$.`}</T>
          <Box kind="def" title="Dãy hội tụ" source={`${SRC} · tr. 36`}>
            <T>{String.raw`Dãy $\{u_n\}$ hội tụ về số thực $a$, viết $\lim_{n\to\infty} u_n = a$, nếu`}</T>
            <MD>{String.raw`\forall \varepsilon > 0,\ \exists n_0 \in \mathbb{N}:\ \forall n > n_0 \implies |u_n - a| < \varepsilon.`}</MD>
          </Box>
          <Box kind="teacher">
            <T>{String.raw`Đọc định nghĩa thành lời: bạn chọn một sai số $\varepsilon$ nhỏ tùy ý quanh $a$, ví dụ $0{,}001$ hay $10^{-9}$. Tôi phải chỉ ra được một chỉ số $n_0$ sao cho từ đó trở đi, **mọi** số hạng của dãy đều nằm trong dải $(a - \varepsilon, a + \varepsilon)$. Ai chọn $\varepsilon$ trước, ai tìm $n_0$ sau, thứ tự này là cốt lõi.`}</T>
          </Box>
          <Example
            title="Chứng minh $\lim \frac{1}{n} = 0$ bằng định nghĩa"
            source={`${SRC} · tr. 38 (Ví dụ 1.13)`}
            problem={<T>{String.raw`Chứng minh $\lim_{n\to\infty} \dfrac{1}{n} = 0$.`}</T>}
            steps={[
              <Step key="1" title="Viết điều cần có">
                <T>{String.raw`Cho trước $\varepsilon > 0$. Cần tìm $n_0$ để với mọi $n > n_0$ thì $\left|\frac{1}{n} - 0\right| = \frac{1}{n} < \varepsilon$, tức là $n > \frac{1}{\varepsilon}$.`}</T>
              </Step>,
              <Step key="2" title="Chọn $n_0$">
                <T>{String.raw`Chọn $n_0 = \left\lfloor \frac{1}{\varepsilon} \right\rfloor$ (phần nguyên). Khi đó với mọi $n > n_0$ thì $n \ge n_0 + 1 > \frac{1}{\varepsilon}$, nên $\frac{1}{n} < \varepsilon$.`}</T>
              </Step>,
            ]}
            answer="Theo định nghĩa, $\lim \frac{1}{n} = 0$"
          />
          <Box kind="def" title="Bị chặn và phân kỳ" source={`${SRC} · tr. 37–38`}>
            <UL
              items={[
                String.raw`**Bị chặn**: có $M > 0$ để $|u_n| \le M$ với mọi $n$. Ví dụ $\left\{\frac{1}{n}\right\}$, $\{(-1)^n\}$, $\{\arctan n\}$, $\{\sin n\}$.`,
                String.raw`**Không bị chặn**: ví dụ $\{(-1)^n n\}$, $\{\ln n\}$.`,
                String.raw`**Phân kỳ**: dãy không có giới hạn hữu hạn, tức là không có giới hạn hoặc tiến tới $\pm\infty$.`,
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "tinh-chat-kep",
      part: 1,
      kicker: `Mục 1.3.2 · ${SRC} tr. 39–45, 63–65`,
      title: "Tính chất dãy hội tụ, nguyên lý kẹp, giới hạn chuẩn",
      navTitle: "1.3.2 Nguyên lý kẹp",
      body: (
        <>
          <Box kind="theorem" title="Tính chất cơ bản" source={`${SRC} · tr. 39–41`}>
            <UL
              items={[
                String.raw`Giới hạn nếu có thì **duy nhất** (ĐL 1.1).`,
                String.raw`Hội tụ $\implies$ bị chặn. Chiều ngược lại sai: $(-1)^n$ bị chặn nhưng phân kỳ. Suy ra dãy không bị chặn chắc chắn phân kỳ.`,
                String.raw`Tiến về $+\infty$ thì bị chặn dưới; tiến về $-\infty$ thì bị chặn trên.`,
                String.raw`Cộng, trừ, nhân, chia giới hạn được khi cả hai dãy hội tụ (mẫu có giới hạn khác $0$).`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Vô cùng bé nhân bị chặn bằng 0">
            <MD>{String.raw`\lim_{n\to\infty} u_n = 0 \ \text{ và } \ |v_n| \le M \implies \lim_{n\to\infty} u_n v_n = 0`}</MD>
          </Box>
          <Box kind="theorem" title="Nguyên lý kẹp" source={`${SRC} · tr. 42`}>
            <T>{String.raw`Nếu $u_n \le v_n \le w_n$ với mọi $n > n_0$ và $\lim u_n = \lim w_n = a$ thì $\lim v_n = a$.`}</T>
            <T>{String.raw`**Hình dung**: $u_n$ là sàn, $w_n$ là trần, $v_n$ bị nhốt ở giữa. Khi $n$ lớn, sàn và trần cùng dồn về điểm $a$, khoảng hở giữa chúng nhỏ dần về $0$. $v_n$ không ra khỏi khoảng hở đó được, nên cũng bị ép về $a$.`}</T>
          </Box>
          <Box kind="tip" title="Khi nào và cách dùng nguyên lý kẹp">
            <T>{String.raw`Dùng khi $v_n$ khó tính trực tiếp (có $\sin$, $\cos$, $\arctan$, phần nguyên, hoặc là tổng $n$ số hạng) nhưng dễ chặn trên và chặn dưới bằng biểu thức đơn giản hơn.`}</T>
            <UL
              items={[
                String.raw`**Bước 1**: tìm chặn dưới $u_n$ và chặn trên $w_n$ đơn giản, sao cho $u_n \le v_n \le w_n$.`,
                String.raw`**Bước 2**: tính $\lim u_n$ và $\lim w_n$.`,
                String.raw`**Bước 3**: hai giới hạn **bằng nhau** thì kết luận. Khác nhau thì kẹp quá lỏng, phải chọn lại chặn.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Các giới hạn cần nhớ" source={`${SRC} · tr. 43–45, 65`}>
            <MD>{String.raw`\lim_{n\to\infty} a^n = 0 \ (|a| < 1), \qquad \lim_{n\to\infty} \sqrt[n]{a} = 1 \ (a > 0), \qquad \lim_{n\to\infty} \sqrt[n]{n} = 1`}</MD>
            <MD>{String.raw`\lim_{n\to\infty} \frac{a^n}{n^\alpha} = +\infty \ (a > 1), \qquad \lim_{n\to\infty} \frac{a^n}{n!} = 0 \ (\forall a)`}</MD>
            <T>{String.raw`Thứ tự tăng nhanh khi $n \to \infty$: $\ln n \ll n^\alpha \ll a^n \ll n!$ (với $\alpha > 0$, $a > 1$).`}</T>
          </Box>
          <Example
            title="Áp dụng nguyên lý kẹp"
            source={`${SRC} · tr. 43 (Ví dụ 1.14)`}
            problem={
              <>
                <T>{String.raw`a) $\displaystyle\lim_{n\to\infty} \frac{\arctan n^2}{n}$`}</T>
                <T>{String.raw`b) $\displaystyle\lim_{n\to\infty} \left(\frac{n}{n^2 + 1} + \frac{n}{n^2 + 2} + \dots + \frac{n}{n^2 + n}\right)$`}</T>
              </>
            }
            steps={[
              <Step key="1" title="Câu a, chặn tử số">
                <T>{String.raw`Tử số $\arctan n^2$ không rút gọn được, nhưng hàm $\arctan$ luôn cho giá trị trong $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$. Ở đây $n^2 \ge 0$ nên $0 \le \arctan n^2 < \frac{\pi}{2}$.`}</T>
              </Step>,
              <Step key="2" title="Câu a, chia cho $n$ rồi kẹp">
                <T>{String.raw`Chia cả ba vế cho $n > 0$ (số dương nên không đổi chiều):`}</T>
                <MD>{String.raw`0 \le \frac{\arctan n^2}{n} < \frac{\pi}{2n}`}</MD>
                <T>{String.raw`Sàn là $0$, trần $\frac{\pi}{2n} \to 0$ (hằng số chia cho $n$). Hai đầu cùng về $0$ nên $\lim \frac{\arctan n^2}{n} = 0$. Tử bị chặn, mẫu tăng mãi, nên phân số bị ép về $0$; đây cũng là quy tắc "vô cùng bé nhân bị chặn" ở trên.`}</T>
              </Step>,
              <Step key="3" title="Câu b, vì sao không tính thẳng">
                <T>{String.raw`Đây là tổng $n$ số hạng có mẫu khác nhau, không có công thức rút gọn, và số số hạng tăng theo $n$. Số hạng tổng quát là $\frac{n}{n^2 + k}$ với $k = 1, 2, \dots, n$.`}</T>
              </Step>,
              <Step key="4" title="Câu b, kẹp từng số hạng">
                <T>{String.raw`Mẫu nhỏ nhất khi $k = 1$, lớn nhất khi $k = n$: $n^2 + 1 \le n^2 + k \le n^2 + n$. Mẫu càng lớn thì phân số càng nhỏ, nên lật ngược thì đổi chiều:`}</T>
                <MD>{String.raw`\frac{n}{n^2 + n} \le \frac{n}{n^2 + k} \le \frac{n}{n^2 + 1}`}</MD>
                <T>{String.raw`Nghĩa là số hạng cuối ($k = n$) nhỏ nhất, số hạng đầu ($k = 1$) lớn nhất.`}</T>
              </Step>,
              <Step key="5" title="Câu b, cộng $n$ bất đẳng thức">
                <T>{String.raw`Ý chính: tổng của $n$ số luôn nằm giữa $n \times$ (số nhỏ nhất) và $n \times$ (số lớn nhất). Giống một lớp 3 bạn, mỗi bạn được từ 5 đến 9 điểm thì tổng điểm nằm giữa $3 \times 5 = 15$ và $3 \times 9 = 27$.`}</T>
                <T>{String.raw`**Thử với $n = 3$**: $S_3 = \frac{3}{10} + \frac{3}{11} + \frac{3}{12}$. Số hạng lớn nhất là $\frac{3}{10}$, nhỏ nhất là $\frac{3}{12}$. Thay cả 3 số hạng bằng số lớn nhất, rồi bằng số nhỏ nhất:`}</T>
                <MD>{String.raw`3 \cdot \frac{3}{12} \le S_3 \le 3 \cdot \frac{3}{10} \quad\text{tức là}\quad 0{,}75 \le S_3 \approx 0{,}823 \le 0{,}9`}</MD>
                <T>{String.raw`**Với $n$ tổng quát**: có đúng $n$ số hạng, thay hết bằng số hạng nhỏ nhất $\frac{n}{n^2 + n}$ được chặn dưới, thay hết bằng số hạng lớn nhất $\frac{n}{n^2 + 1}$ được chặn trên:`}</T>
                <MD>{String.raw`n \cdot \frac{n}{n^2 + n} \le \sum_{k=1}^{n} \frac{n}{n^2 + k} \le n \cdot \frac{n}{n^2 + 1}`}</MD>
                <T>{String.raw`Nhân $n$ vào tử ($n \cdot n = n^2$):`}</T>
                <MD>{String.raw`\frac{n^2}{n^2 + n} \le S_n \le \frac{n^2}{n^2 + 1}`}</MD>
                <T>{String.raw`$S_n$ là tổng nhiều phân số khác mẫu nên không tính được; hai đầu chặn chỉ còn **một** phân số, tính giới hạn rất dễ.`}</T>
              </Step>,
              <Step key="6" title="Câu b, tính giới hạn hai đầu">
                <T>{String.raw`Chia tử và mẫu cho $n^2$:`}</T>
                <MD>{String.raw`\frac{n^2}{n^2 + n} = \frac{1}{1 + \frac{1}{n}} \to 1, \qquad \frac{n^2}{n^2 + 1} = \frac{1}{1 + \frac{1}{n^2}} \to 1`}</MD>
                <T>{String.raw`Hai đầu cùng về $1$ nên tổng tiến về $1$. Trực giác: mỗi số hạng xấp xỉ $\frac{n}{n^2} = \frac{1}{n}$, có $n$ số hạng nên tổng xấp xỉ $n \cdot \frac{1}{n} = 1$; nguyên lý kẹp biến nhận xét đó thành chứng minh.`}</T>
              </Step>,
            ]}
            answer="a) $0$; b) $1$"
          />
          <Box kind="trap" title="Không lấy giới hạn từng số hạng rồi cộng">
            <T>{String.raw`Ở câu b, mỗi số hạng $\frac{n}{n^2 + k} \to 0$, nhưng tổng **không** bằng $0$. Quy tắc "giới hạn của tổng bằng tổng các giới hạn" chỉ đúng khi số số hạng cố định; ở đây số số hạng là $n$, tăng theo $n$.`}</T>
            <T>{String.raw`Mẹo cho dạng tổng $n$ số hạng: chặn dưới bằng $n \times$ (số hạng nhỏ nhất), chặn trên bằng $n \times$ (số hạng lớn nhất). Hai giới hạn trùng nhau thì xong.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "weierstrass-so-e",
      part: 1,
      kicker: `Mục 1.3.3 · ${SRC} tr. 46–54`,
      title: "Dãy đơn điệu (Weierstrass), dãy truy hồi và số $e$",
      navTitle: "1.3.3 Weierstrass, số e",
      body: (
        <>
          <Box kind="theorem" title="Weierstrass và dãy kề nhau" source={`${SRC} · tr. 46–54`}>
            <UL
              items={[
                String.raw`Dãy **tăng** hội tụ khi và chỉ khi bị chặn trên, khi đó $\lim u_n = \sup u_n$. Không bị chặn trên thì $u_n \to +\infty$.`,
                String.raw`Dãy **giảm** hội tụ khi và chỉ khi bị chặn dưới, khi đó $\lim u_n = \inf u_n$. Không bị chặn dưới thì $u_n \to -\infty$.`,
                String.raw`**Dãy kề nhau**: $\{u_n\}$ tăng, $\{v_n\}$ giảm và $\lim(v_n - u_n) = 0$ thì hai dãy cùng hội tụ về một số $l$ với $u_n \le l \le v_n$ (ĐL 1.4, tr. 54).`,
                String.raw`**Định lý Stolz** (Ví dụ 1.21, tr. 52): $\{v_n\}$ giảm ngặt, $\lim u_n = \lim v_n = 0$ và $\lim \frac{u_{n+1} - u_n}{v_{n+1} - v_n} = l$ thì $\lim \frac{u_n}{v_n} = l$.`,
                String.raw`**Số $e$** (Ví dụ 1.20, tr. 49–51): $e_n = \left(1 + \frac{1}{n}\right)^n$ tăng và bị chặn trên bởi $3$, nên hội tụ; giới hạn đó là $e \approx 2{,}71828$.`,
              ]}
            />
          </Box>
          <Example
            title="Giới hạn của dãy truy hồi"
            source={`${SRC} · tr. 48 (Ví dụ 1.19)`}
            problem={<T>{String.raw`Tìm giới hạn của dãy $x_n = \dfrac{5 + x_{n-1}^2}{2x_{n-1}}$ với $x_1 > 5$.`}</T>}
            steps={[
              <Step key="1" title="Bị chặn dưới bởi $\sqrt{5}$">
                <T>{String.raw`Quy nạp được $x_n > 0$ với mọi $n$. Viết lại và dùng bất đẳng thức Cauchy $\frac{A + B}{2} \ge \sqrt{AB}$:`}</T>
                <MD>{String.raw`x_n = \frac{1}{2}\left(\frac{5}{x_{n-1}} + x_{n-1}\right) \ge \sqrt{\frac{5}{x_{n-1}} \cdot x_{n-1}} = \sqrt{5}, \quad n \ge 2`}</MD>
                <T>{String.raw`Thêm $x_1 > 5 > \sqrt{5}$ nên mọi $x_n \ge \sqrt{5}$.`}</T>
              </Step>,
              <Step key="2" title="Dãy giảm">
                <T>{String.raw`Vì $x_n \ge \sqrt{5}$ nên $x_n^2 \ge 5$, tức $x_n \ge \frac{5}{x_n}$. Cộng $x_n$ vào hai vế:`}</T>
                <MD>{String.raw`2x_n \ge \frac{5}{x_n} + x_n = 2x_{n+1} \implies x_n \ge x_{n+1}`}</MD>
                <T>{String.raw`Dãy giảm và bị chặn dưới nên theo Weierstrass có giới hạn $a \ge \sqrt{5}$.`}</T>
              </Step>,
              <Step key="3" title="Chuyển qua giới hạn">
                <MD>{String.raw`a = \frac{5 + a^2}{2a} \iff 2a^2 = 5 + a^2 \iff a^2 = 5 \xrightarrow{\ a \ge \sqrt{5}\ } a = \sqrt{5}`}</MD>
              </Step>,
            ]}
            answer="$\lim x_n = \sqrt{5}$"
          />
          <Example
            title="Dãy truy hồi: xét riêng chỉ số chẵn và lẻ"
            source={`${SRC} · tr. 58 (Ví dụ 1.24)`}
            problem={<T>{String.raw`Cho $u_0 = 1$, $u_{n+1} = \dfrac{3}{u_n} + 2$ với mọi $n \in \mathbb{N}$. Chứng minh $\lim u_n = 3$.`}</T>}
            steps={[
              <Step key="1" title="Đoán giới hạn">
                <T>{String.raw`Quy nạp được $u_n > 0$. Nếu $\lim u_n = l$ thì $l = \frac{3}{l} + 2 \iff l^2 - 2l - 3 = 0 \iff l = 3$ hoặc $l = -1$ (loại vì $l \ge 0$).`}</T>
              </Step>,
              <Step key="2" title="Dãy không đơn điệu, nên nhảy hai bước">
                <T>{String.raw`$u_0 = 1$, $u_1 = 5$, $u_2 = 2{,}6$: dãy lên xuống xen kẽ. Tính $u_{n+2}$ theo $u_n$:`}</T>
                <MD>{String.raw`u_{n+2} = \frac{3}{u_{n+1}} + 2 = \frac{3u_n}{2u_n + 3} + 2`}</MD>
                <MD>{String.raw`u_{n+2} - u_n = \frac{2(u_n + 1)(3 - u_n)}{2u_n + 3} \ (*), \qquad u_{n+2} - 3 = \frac{u_n - 3}{2u_n + 3} \ (**)`}</MD>
              </Step>,
              <Step key="3" title="Dãy chỉ số chẵn">
                <T>{String.raw`$u_0 = 1 < 3$; theo $(**)$, $u_n - 3$ và $u_{n+2} - 3$ cùng dấu, nên mọi $u_{2n} < 3$. Theo $(*)$ thì $u_{2n+2} > u_{2n}$. Dãy chẵn tăng, bị chặn trên bởi $3$.`}</T>
              </Step>,
              <Step key="4" title="Dãy chỉ số lẻ và kết luận">
                <T>{String.raw`$u_1 = 5 > 3$, tương tự mọi $u_{2n+1} > 3$ và dãy lẻ giảm. Cả hai dãy con đều hội tụ (Weierstrass), và giới hạn của mỗi dãy thỏa $l = \frac{3l}{2l + 3} + 2$, tức $l^2 - 2l - 3 = 0$, nên $l = 3$ (loại $l = -1$ vì $u_n > 0$). Hai dãy con chẵn, lẻ cùng về $3$ nên $\lim u_n = 3$.`}</T>
              </Step>,
            ]}
            answer="$\lim u_n = 3$"
          />
        </>
      ),
    },
    {
      id: "day-con-cauchy",
      part: 1,
      kicker: `Mục 1.3.4–1.3.5 · ${SRC} tr. 55–61`,
      title: "Dãy con, Bolzano–Weierstrass và nguyên lý Cauchy",
      navTitle: "1.3.4 Dãy con, Cauchy",
      body: (
        <>
          <Box kind="def" title="Dãy con" source={`${SRC} · tr. 55–56`}>
            <T>{String.raw`Chọn từ $\{u_n\}$ vô hạn số hạng với chỉ số **tăng ngặt** $n_1 < n_2 < \dots$, ta được dãy con $\{u_{n_k}\}$.`}</T>
            <UL
              items={[
                String.raw`$\{u_{2n}\}$, $\{u_{2n+1}\}$, $\{u_{n^2}\}$ là dãy con.`,
                String.raw`$\{u_{n^2 - n}\}$ không là dãy con: $n = 0$ và $n = 1$ cùng cho chỉ số $0$, chỉ số không tăng ngặt.`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Dãy con và giới hạn" source={`${SRC} · ĐL 1.5, 1.6`}>
            <UL
              items={[
                String.raw`Nếu $\lim u_n = l$ thì **mọi** dãy con cũng tiến về $l$. Vậy tìm được hai dãy con có giới hạn khác nhau thì dãy phân kỳ. Ví dụ $(-1)^{2n} = 1$, $(-1)^{2n+1} = -1$ nên $\{(-1)^n\}$ phân kỳ.`,
                String.raw`$\lim u_n = l \iff \lim u_{2n} = \lim u_{2n+1} = l$.`,
                String.raw`**Bolzano–Weierstrass** (tr. 59): từ mọi dãy bị chặn luôn trích được một dãy con hội tụ.`,
              ]}
            />
          </Box>
          <Box kind="def" title="Dãy Cauchy" source={`${SRC} · ĐL 1.7, tr. 60`}>
            <MD>{String.raw`\forall \varepsilon > 0,\ \exists N:\ \forall n, m > N \implies |u_n - u_m| < \varepsilon`}</MD>
            <T>{String.raw`Trong $\mathbb{R}$: dãy hội tụ **khi và chỉ khi** là dãy Cauchy. Lợi thế là kiểm tra được mà không cần biết trước giới hạn.`}</T>
          </Box>
          <Example
            title="Dãy con chẵn lẻ và tiêu chuẩn Cauchy"
            source={`${SRC} · tr. 57, 61 (Ví dụ 1.23, 1.25)`}
            problem={
              <>
                <T>{String.raw`a) Cho $0 \le u_{n+m} \le \dfrac{n + m}{nm}$ với mọi $n, m \ge 1$. Chứng minh $\lim u_n = 0$.`}</T>
                <T>{String.raw`b) Chứng minh dãy $u_n = 1 + \frac{1}{2} + \dots + \frac{1}{n}$ phân kỳ.`}</T>
              </>
            }
            steps={[
              <Step key="1" title="Câu a, tách chỉ số chẵn và lẻ">
                <UL
                  items={[
                    String.raw`Chọn $m = n$: $0 \le u_{2n} \le \frac{2n}{n^2} = \frac{2}{n} \to 0$.`,
                    String.raw`Chọn $m = n + 1$: $0 \le u_{2n+1} \le \frac{2n + 1}{n(n + 1)} \to 0$.`,
                  ]}
                />
                <T>{String.raw`Hai dãy con chẵn và lẻ cùng về $0$ nên $\lim u_n = 0$.`}</T>
              </Step>,
              <Step key="2" title="Câu b, phủ định điều kiện Cauchy">
                <T>{String.raw`Hiệu $u_{2n} - u_n$ gồm $n$ phân số, mỗi phân số $\ge \frac{1}{2n}$:`}</T>
                <MD>{String.raw`u_{2n} - u_n = \frac{1}{n + 1} + \dots + \frac{1}{2n} \ge n \cdot \frac{1}{2n} = \frac{1}{2}`}</MD>
                <T>{String.raw`Chọn $\varepsilon = \frac{1}{2}$: với mọi $N$ luôn có $n > N$, $m = 2n$ mà $|u_m - u_n| \ge \frac{1}{2}$. Dãy không là dãy Cauchy nên phân kỳ.`}</T>
              </Step>,
            ]}
          />
        </>
      ),
    },
    {
      id: "de-102-cau-1-3-25",
      part: 2,
      kicker: "Đề mẫu cuối kỳ · mã 102",
      title: "Câu 1, 3 và 25",
      navTitle: "Đề 102: câu 1, 3, 25",
      body: (
        <>
          <Example
            title="Câu 1 · nhận diện số hạng"
            source="Đề 102 · áp dụng 1.3.1"
            problem={
              <>
                <T>{String.raw`Dãy nào có số hạng thứ hai $u_2 = \frac{1}{15}$?`}</T>
                <UL
                  items={[
                    String.raw`A. $u_n = \frac{1}{3} + \frac{1}{9} + \dots + \frac{1}{3^n}$`,
                    String.raw`B. $u_n = \frac{n + 3}{2n - 1}$`,
                    String.raw`C. $u_n = \frac{1 - (-1)^n}{3n + 1}$`,
                    String.raw`D. $u_n = \frac{(-1)^n}{1 \cdot 3 \cdot 5 \cdots (2n + 1)}$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Thay $n = 2$ vào A, B, C">
                <T>{String.raw`A: $\frac{1}{3} + \frac{1}{9} = \frac{4}{9}$. B: $\frac{5}{3}$. C: $\frac{1 - 1}{7} = 0$. Loại cả ba.`}</T>
              </Step>,
              <Step key="2" title="Kiểm tra D">
                <T>{String.raw`$n = 2$ thì $2n + 1 = 5$, tích ở mẫu là $1 \cdot 3 \cdot 5 = 15$, nên $u_2 = \frac{(-1)^2}{15} = \frac{1}{15}$.`}</T>
              </Step>,
            ]}
            answer="Chọn D"
          />
          <Example
            title="Câu 3 · đơn điệu, bị chặn, hội tụ"
            source="Đề 102 · áp dụng 1.3.1, 1.3.3"
            problem={
              <>
                <T>{String.raw`Xét $u_n = \dfrac{n - 2}{3} - 5$. Khẳng định nào đúng?`}</T>
                <UL
                  items={[
                    "A. Bị chặn, giảm, hội tụ.",
                    "B. Không bị chặn, tăng, phân kỳ.",
                    "C. Không bị chặn, không đơn điệu, phân kỳ.",
                    "D. Bị chặn, tăng, hội tụ.",
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Xét đơn điệu">
                <MD>{String.raw`u_{n+1} - u_n = \frac{n - 1}{3} - \frac{n - 2}{3} = \frac{1}{3} > 0 \implies \text{dãy tăng}`}</MD>
              </Step>,
              <Step key="2" title="Xét bị chặn và hội tụ">
                <T>{String.raw`$u_n \to +\infty$ nên dãy không bị chặn trên, do đó không bị chặn và phân kỳ.`}</T>
              </Step>,
            ]}
            answer="Chọn B"
          />
          <Example
            title="Câu 25 · phát biểu đúng về dãy đơn điệu"
            source="Đề 102 · áp dụng ĐL Weierstrass"
            problem={
              <UL
                items={[
                  "A. Dãy bị chặn là dãy đơn điệu.",
                  "B. Dãy đơn điệu là dãy hội tụ.",
                  "C. Dãy giảm và bị chặn dưới thì hội tụ.",
                  "D. Dãy tăng thì không bị chặn trên.",
                ]}
              />
            }
            steps={[
              <Step key="1" title="Tìm phản ví dụ cho A, B, D">
                <T>{String.raw`A sai: $(-1)^n$ bị chặn nhưng không đơn điệu. B sai: $u_n = n$ tăng nhưng phân kỳ. D sai: $u_n = 1 - \frac{1}{n}$ tăng nhưng bị chặn trên bởi $1$.`}</T>
              </Step>,
              <Step key="2" title="C là định lý Weierstrass">
                <T>{String.raw`Dãy giảm và bị chặn dưới thì hội tụ về $\inf u_n$.`}</T>
              </Step>,
            ]}
            answer="Chọn C"
          />
        </>
      ),
    },
    {
      id: "de-102-cau-5-8-9",
      part: 2,
      kicker: "Đề mẫu cuối kỳ · mã 102",
      title: "Câu 5, 8 và 9",
      navTitle: "Đề 102: câu 5, 8, 9",
      body: (
        <>
          <Example
            title="Câu 5 · hàm bị chặn trong căn"
            source="Đề 102 · áp dụng 1.3.2"
            problem={
              <>
                <T>{String.raw`Tính $I = \displaystyle\lim_{n\to\infty} \frac{3n + 2}{\sqrt{n^2 + 8\arctan n^4}}$.`}</T>
                <UL
                  items={[
                    String.raw`A. Giới hạn không tồn tại.`,
                    String.raw`B. $I = 3$`,
                    String.raw`C. $I = 0$`,
                    String.raw`D. $I = \frac{3}{2\sqrt{\pi}}$`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Chia tử và mẫu cho $n$">
                <MD>{String.raw`I = \lim_{n\to\infty} \frac{3 + \frac{2}{n}}{\sqrt{1 + \frac{8\arctan n^4}{n^2}}}`}</MD>
              </Step>,
              <Step key="2" title="Dùng tính bị chặn của arctan">
                <T>{String.raw`$|\arctan n^4| < \frac{\pi}{2}$ nên $\frac{8 \arctan n^4}{n^2} \to 0$ (bị chặn nhân vô cùng bé). Vậy $I = \frac{3}{\sqrt{1}} = 3$.`}</T>
              </Step>,
            ]}
            answer="$I = 3$, chọn B"
          />
          <Example
            title="Câu 8 · tham số $\alpha$ và vô cùng bé tương đương"
            source="Đề 102 · VCB tương đương (Chương II, tr. 55–59)"
            problem={
              <>
                <T>{String.raw`Cho $u_n = n^\alpha\left(e^{1/n^2} - 1\right)$. Với giá trị nào của $\alpha$ thì dãy hội tụ?`}</T>
                <UL
                  items={[
                    String.raw`A. Hội tụ khi $\alpha > 3$.`,
                    String.raw`B. Hội tụ khi và chỉ khi $\alpha \le 1$.`,
                    String.raw`C. Hội tụ khi $\alpha \le 2$.`,
                    String.raw`D. Phân kỳ với mọi $\alpha$.`,
                  ]}
                />
              </>
            }
            steps={[
              <Step key="1" title="Thay tương đương trong tích">
                <T>{String.raw`$\frac{1}{n^2} \to 0$ nên $e^{1/n^2} - 1 \sim \frac{1}{n^2}$, do đó $u_n \sim n^{\alpha - 2}$.`}</T>
              </Step>,
              <Step key="2" title="Xét ba trường hợp">
                <UL
                  items={[
                    String.raw`$\alpha > 2$: $n^{\alpha - 2} \to +\infty$, phân kỳ.`,
                    String.raw`$\alpha = 2$: $n^0 = 1$, hội tụ về $1$.`,
                    String.raw`$\alpha < 2$: $n^{\alpha - 2} \to 0$, hội tụ về $0$.`,
                  ]}
                />
              </Step>,
            ]}
            answer="Hội tụ khi $\alpha \le 2$, chọn C"
          />
          <Example
            title="Câu 9 · kiểm tra công thức tổng"
            source="Đề 102 · cấp số"
            problem={
              <>
                <T>{String.raw`(I) $1 + 4 + 7 + \dots + (3n - 2) = \dfrac{n(3n - 1)}{2}$`}</T>
                <T>{String.raw`(II) $1 + \frac{1}{5} + \frac{1}{25} + \dots + \frac{1}{5^n} = \dfrac{5^{n+1} - 1}{4 \cdot 5^{n+1}}$`}</T>
                <UL items={["A. (I) đúng, (II) sai.", "B. (I) sai, (II) sai.", "C. (I) đúng, (II) đúng.", "D. (I) sai, (II) đúng."]} />
              </>
            }
            steps={[
              <Step key="1" title="Xét (I)">
                <T>{String.raw`Cấp số cộng $u_1 = 1$, $u_n = 3n - 2$, có $n$ số hạng: $S_n = \frac{n(1 + 3n - 2)}{2} = \frac{n(3n - 1)}{2}$. (I) đúng.`}</T>
              </Step>,
              <Step key="2" title="Xét (II), thử $n = 1$">
                <T>{String.raw`Vế trái $1 + \frac{1}{5} = \frac{6}{5}$. Vế phải $\frac{25 - 1}{4 \cdot 25} = \frac{6}{25}$. Khác nhau nên (II) sai. Mẫu đúng phải là $4 \cdot 5^n$.`}</T>
              </Step>,
            ]}
            answer="(I) đúng, (II) sai, chọn A"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương I",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("gt1-c1-q1", String.raw`Cho $X = (0, 2]$. Khẳng định nào đúng?`,
              [String.raw`$\inf X = \min X = 0$`, String.raw`$\sup X = \max X = 2$, không có $\min X$`, String.raw`Không có $\sup X$`, String.raw`$\max X$ không tồn tại`],
              1, String.raw`$2 \in X$ nên $\sup X = \max X = 2$. $\inf X = 0$ nhưng $0 \notin X$ nên không có $\min X$.`),
            q("gt1-c1-q2", String.raw`Môđun của $z = \dfrac{3 + 4i}{1 - i}$ bằng`,
              [String.raw`$5$`, String.raw`$\frac{5}{2}$`, String.raw`$\frac{5}{\sqrt{2}}$`, String.raw`$5\sqrt{2}$`],
              2, String.raw`$|z| = \frac{|3 + 4i|}{|1 - i|} = \frac{5}{\sqrt{2}}$. Không cần chia ra dạng đại số.`),
            q("gt1-c1-q3", String.raw`$(1 + i\sqrt{3})^6$ bằng`,
              [String.raw`$64$`, String.raw`$-64$`, String.raw`$64i$`, String.raw`$8$`],
              0, String.raw`$1 + i\sqrt{3} = 2e^{i\pi/3}$, nên lũy thừa 6 bằng $2^6 e^{2\pi i} = 64$.`),
            q("gt1-c1-q4", String.raw`$\displaystyle\lim_{n\to\infty}\left(1 + \frac{2}{n}\right)^{3n}$ bằng`,
              [String.raw`$1$`, String.raw`$e^{2/3}$`, String.raw`$e^{6}$`, String.raw`$e^{3/2}$`],
              2, String.raw`Dạng $1^\infty$: $u_n B_n = \frac{2}{n} \cdot 3n = 6$, kết quả $e^6$.`),
            q("gt1-c1-q5", String.raw`$\displaystyle\lim_{n\to\infty} \frac{n \sin n}{n^2 + 1}$ bằng`,
              [String.raw`$1$`, String.raw`$0$`, "Không tồn tại", String.raw`$+\infty$`],
              1, String.raw`$\frac{n}{n^2 + 1} \to 0$ và $|\sin n| \le 1$: vô cùng bé nhân bị chặn bằng $0$.`),
            q("gt1-c1-q6", "Khẳng định nào sai?",
              ["Dãy hội tụ thì bị chặn.", "Dãy bị chặn thì hội tụ.", "Dãy không bị chặn thì phân kỳ.", "Dãy tăng và bị chặn trên thì hội tụ."],
              1, String.raw`Phản ví dụ $(-1)^n$: bị chặn nhưng phân kỳ.`),
          ]}
        />
      ),
    },
  ],
};
