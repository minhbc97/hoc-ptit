import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { ExamQ } from "./exam";

/**
 * Chương 3 theo slide `Dai_so_Chuong_3_CLO.pdf` (TS. Mai Thị Ngọc Hà, 165 trang),
 * số trang là số trang PDF. Quiz lấy từ các câu trắc nghiệm CLO trên slide.
 */
const SRC = "Dai_so_Chuong_3_CLO.pdf";

export const ds3: LectureChapter = {
  subject: "dai-so",
  slug: "chuong-3",
  number: 3,
  title: "Ma trận và định thức",
  sections: [
    {
      id: "ma-tran",
      part: 1,
      kicker: `Mục 3.1.1–3.1.2 · ${SRC} tr. 11–55`,
      title: "Ma trận và các phép toán",
      navTitle: "3.1 Phép toán ma trận",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương nặng nhất về số câu: đề 101 có 9 câu (3, 11, 12, 15, 22, 28, 29, 31, 33). Toàn là tính toán, nên điểm nằm ở việc làm đúng quy tắc và tránh mấy cái bẫy quen thuộc: nhân không giao hoán, $\det(kA) = k^n \det A$, và thứ tự trong $A^{-1}$.`}</T>
          </Box>
          <Box kind="def" title="Các loại ma trận" source={`${SRC} · tr. 11–20`}>
            <UL
              items={[
                String.raw`$A = (a_{ij})_{m \times n}$: $m$ hàng, $n$ cột. Vuông cấp $n$ khi $m = n$; các $a_{ii}$ nằm trên **đường chéo chính**.`,
                String.raw`Tam giác trên/dưới, đường chéo, đơn vị $I$, ma trận không $\theta$.`,
                String.raw`Chuyển vị $A^t$: đổi hàng thành cột. **Đối xứng** nếu $A^t = A$; **phản đối xứng** nếu $A^t = -A$ (đường chéo chính bằng $0$).`,
              ]}
            />
          </Box>
          <Box kind="def" title="Phép nhân hai ma trận" source={`${SRC} · tr. 36`}>
            <T>{String.raw`Chỉ nhân được $A_{m \times n} B_{n \times r}$ (số cột của $A$ bằng số hàng của $B$), kết quả cỡ $m \times r$, theo quy tắc **hàng nhân cột**:`}</T>
            <MD>{String.raw`c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{in}b_{nj}`}</MD>
            <T>{String.raw`Muốn một phần tử $c_{ij}$ thì chỉ cần hàng $i$ của $A$ và cột $j$ của $B$, không phải tính cả ma trận.`}</T>
          </Box>
          <Box kind="trap" title="Ba điều khác với nhân số" source={`${SRC} · tr. 40, 47`}>
            <UL
              items={[
                String.raw`Không giao hoán: $A = \begin{pmatrix}1&2\\0&3\end{pmatrix}$, $B = \begin{pmatrix}2&0\\1&1\end{pmatrix}$ cho $AB = \begin{pmatrix}4&2\\3&3\end{pmatrix} \neq BA = \begin{pmatrix}2&4\\1&5\end{pmatrix}$.`,
                String.raw`Có $A \neq 0$, $B \neq 0$ mà $AB = 0$; có $A \neq 0$ mà $A^2 = 0$, ví dụ $\begin{pmatrix}0&1\\0&0\end{pmatrix}$.`,
                String.raw`$(AB)^t = B^t A^t$ (đảo thứ tự), $(A + B)^t = A^t + B^t$.`,
              ]}
            />
          </Box>
          <Box kind="def" title="Đa thức ma trận" source={`${SRC} · tr. 44, 51`}>
            <T>{String.raw`Với $p(t) = a_0 + a_1 t + \dots + a_k t^k$, đặt $p(A) = a_0 I + a_1 A + \dots + a_k A^k$ (hằng số nhân với $I$). Ví dụ: $A = \begin{pmatrix}1&2\\0&1\end{pmatrix}$ có $(A - I)^2 = 0$, nên $A^2 - 2A = -I$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "chuyen-co-so",
      part: 1,
      kicker: `Mục 3.1.3 · ${SRC} tr. 56–67`,
      title: "Ma trận của hệ véc tơ và ma trận chuyển cơ sở",
      navTitle: "3.1.3 Chuyển cơ sở",
      body: (
        <>
          <Box kind="def" title="Ma trận chuyển cơ sở" source={`${SRC} · tr. 56–57`}>
            <T>{String.raw`Ma trận của hệ $v_1, \dots, v_m$ trong cơ sở $B$: cột thứ $j$ là tọa độ $[v_j]_B$. Ma trận chuyển **từ $B$ sang $B'$** (quy ước giáo trình) là`}</T>
            <MD>{String.raw`P = \big([e_1']_B \ \cdots \ [e_n']_B\big), \qquad [v]_B = P\,[v]_{B'}`}</MD>
            <T>{String.raw`Các cột là tọa độ của **cơ sở mới $B'$** viết theo **cơ sở cũ $B$**. Ma trận chuyển từ $B'$ về $B$ là $P^{-1}$.`}</T>
          </Box>
          <Example
            title="Đổi tọa độ"
            source={`${SRC} · tr. 59`}
            problem={<T>{String.raw`$B$ chính tắc, $B' = ((1, 1), (4, 3))$. Tìm tọa độ của $v = (5, 4)$ trong $B'$.`}</T>}
            steps={[
              <Step key="1" title="Ma trận chuyển từ $B$ sang $B'$">
                <T>{String.raw`Tọa độ của $(1,1), (4,3)$ trong cơ sở chính tắc là chính nó: $P = \begin{pmatrix}1&4\\1&3\end{pmatrix}$.`}</T>
              </Step>,
              <Step key="2" title="Giải $P[v]_{B'} = [v]_B$">
                <T>{String.raw`$x + 4y = 5$, $x + 3y = 4$ cho $x = y = 1$.`}</T>
              </Step>,
            ]}
            answer="$[v]_{B'} = (1, 1)^t$"
          />
          <Box kind="trap" title="Chiều của ma trận chuyển">
            <T>{String.raw`Đề hay hỏi "từ cơ sở $B$ sang cơ sở **chính tắc**". Khi đó cơ sở mới là chính tắc, cột là $[e_i]_B$, tức ma trận cần tìm là **nghịch đảo** của ma trận có các cột là véc tơ của $B$. Xếp thẳng véc tơ của $B$ thành cột là ra chiều ngược lại (câu 3 đề 101).`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "hang",
      part: 1,
      kicker: `Mục 3.1.4 · ${SRC} tr. 68–84`,
      title: "Hạng của ma trận",
      navTitle: "3.1.4 Hạng",
      body: (
        <>
          <Box kind="def" title="Hạng và biến đổi sơ cấp" source={`${SRC} · tr. 68–69`}>
            <T>{String.raw`$r(A)$ là hạng của hệ véc tơ cột của $A$; $r(A) = r(A^t) \le \min(m, n)$. Ba phép biến đổi sơ cấp không đổi hạng: đổi chỗ hai hàng (cột), nhân một hàng với số **khác 0**, cộng vào một hàng bội của hàng khác. Đưa về **bậc thang** rồi đếm số hàng khác không.`}</T>
          </Box>
          <Example
            title="Tìm hạng bằng khử Gauss"
            source={`${SRC} · tr. 71`}
            problem={<T>{String.raw`$A = \begin{pmatrix}1&2&3\\2&4&6\\1&1&2\end{pmatrix}$`}</T>}
            steps={[
              <Step key="1" title="$H_2 - 2H_1$, $H_3 - H_1$, rồi đổi $H_2 \leftrightarrow H_3$">
                <MD>{String.raw`\begin{pmatrix}1&2&3\\0&0&0\\0&-1&-1\end{pmatrix} \to \begin{pmatrix}1&2&3\\0&-1&-1\\0&0&0\end{pmatrix}`}</MD>
              </Step>,
            ]}
            answer="$r(A) = 2$"
          />
          <Box kind="tip" title="Ma trận sơ cấp" source={`${SRC} · tr. 72–74`}>
            <T>{String.raw`Mỗi phép biến đổi sơ cấp là nhân với một ma trận sơ cấp: nhân **bên trái** tác động lên **hàng**, nhân **bên phải** tác động lên **cột**. Ví dụ $A \cdot (I + 3E_{12})$ là cộng $3$ lần cột 1 vào cột 2.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "dinh-thuc",
      part: 1,
      kicker: `Mục 3.2.1–3.2.3 · ${SRC} tr. 85–115`,
      title: "Định thức: định nghĩa và tính chất",
      navTitle: "3.2 Định thức",
      body: (
        <>
          <Box kind="def" title="Phép thế, nghịch thế, dấu" source={`${SRC} · tr. 85–86`}>
            <T>{String.raw`Phép thế bậc $n$ là song ánh $\sigma$ của $\{1, \dots, n\}$; có $n!$ phép thế. Cặp $i < j$ mà $\sigma(i) > \sigma(j)$ là một **nghịch thế**; có $k$ nghịch thế thì $\operatorname{sgn}\sigma = (-1)^k$. Ví dụ $[3, 1, 4, 2]$ có 3 nghịch thế $(3,1), (3,2), (4,2)$, dấu $-1$.`}</T>
          </Box>
          <Box kind="def" title="Định nghĩa định thức" source={`${SRC} · tr. 95–96`}>
            <MD>{String.raw`\det A = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma)\, a_{1\sigma(1)} a_{2\sigma(2)} \cdots a_{n\sigma(n)}`}</MD>
            <T>{String.raw`Gồm $n!$ số hạng, mỗi tích lấy đúng một phần tử trên mỗi hàng và mỗi cột. Cấp 2: $ad - bc$. Cấp 3 dùng quy tắc Sarrus (chỉ cho cấp 3):`}</T>
            <MD>{String.raw`\det A = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{12}a_{21}a_{33} - a_{11}a_{23}a_{32}`}</MD>
          </Box>
          <Box kind="formula" title="Tính chất" source={`${SRC} · tr. 106–107`}>
            <UL
              items={[
                "Đổi chỗ hai hàng: đổi dấu. Nhân một hàng với $k$: định thức nhân $k$.",
                "Hai hàng tỉ lệ hoặc có hàng bằng 0: định thức bằng 0.",
                "Cộng vào một hàng tổ hợp tuyến tính các hàng khác: **không đổi**.",
                String.raw`$\det A^t = \det A$ (nên mọi tính chất theo hàng cũng đúng theo cột); $\det(AB) = \det A \cdot \det B$.`,
                "Ma trận tam giác: định thức bằng tích các phần tử đường chéo chính.",
                String.raw`$n$ véc tơ trong không gian $n$ chiều ĐLTT $\iff$ định thức tọa độ $\neq 0$ (tr. 97).`,
              ]}
            />
          </Box>
          <Box kind="trap" title="$\det(kA) = k^n \det A$">
            <T>{String.raw`Nhân **cả ma trận** cấp $n$ với $k$ là nhân **từng hàng** với $k$, nên định thức nhân $k^n$, không phải $k$. Ví dụ tr. 109: $A$ cấp 3, $\det A = -2$ thì $\det(3A^t) = 3^3 \cdot (-2) = -54$. Hệ quả: $\det(-A) = (-1)^n \det A$, với $n$ lẻ thì bằng $-\det A$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "tinh-dinh-thuc",
      part: 1,
      kicker: `Mục 3.2.4 · ${SRC} tr. 116–131`,
      title: "Các cách tính định thức",
      navTitle: "3.2.4 Tính định thức",
      body: (
        <>
          <Box kind="formula" title="Khai triển theo hàng, cột" source={`${SRC} · tr. 116`}>
            <T>{String.raw`$M_{ij}$ là định thức con khi bỏ hàng $i$, cột $j$; **phần bù đại số** $A_{ij} = (-1)^{i+j} M_{ij}$.`}</T>
            <MD>{String.raw`\det A = \sum_{j=1}^n a_{ij}A_{ij} \ \ (\text{theo hàng } i), \qquad \det A = \sum_{i=1}^n a_{ij}A_{ij} \ \ (\text{theo cột } j)`}</MD>
            <T>{String.raw`Chọn hàng hoặc cột có nhiều số $0$ nhất. Dấu $(-1)^{i+j}$ xếp theo bàn cờ: $+$ ở góc trên trái.`}</T>
          </Box>
          <Example
            title="Khai triển theo hàng"
            source={`${SRC} · tr. 118`}
            problem={<T>{String.raw`$D = \begin{vmatrix}1&2&0&1\\0&0&3&0\\2&1&1&0\\0&1&0&2\end{vmatrix}$`}</T>}
            steps={[
              <Step key="1" title="Hàng 2 chỉ có $a_{23} = 3$">
                <T>{String.raw`Dấu $(-1)^{2+3} = -1$, bỏ hàng 2, cột 3:`}</T>
                <MD>{String.raw`D = -3\begin{vmatrix}1&2&1\\2&1&0\\0&1&2\end{vmatrix} = -3(2 - 8 + 2) = 12`}</MD>
              </Step>,
            ]}
            answer="$D = 12$"
          />
          <Box kind="formula" title="Biến đổi về tam giác" source={`${SRC} · tr. 120`}>
            <MD>{String.raw`\begin{vmatrix}1&2&3\\2&5&7\\3&7&11\end{vmatrix} = \begin{vmatrix}1&2&3\\0&1&1\\0&1&2\end{vmatrix} = \begin{vmatrix}1&2&3\\0&1&1\\0&0&1\end{vmatrix} = 1`}</MD>
          </Box>
          <Box kind="theorem" title="Khai triển Laplace và định thức khối" source={`${SRC} · tr. 121–125`}>
            <T>{String.raw`Cố định $k$ hàng $I$: $\det A = \sum_J M_I^J C_I^J$, với $M_I^J$ là định thức con trên các hàng $I$, cột $J$ và $C_I^J = (-1)^{\sum i_s + \sum j_s}\det(\text{phần còn lại})$. Hệ quả hay dùng:`}</T>
            <MD>{String.raw`\begin{vmatrix} B & 0 \\ C & D \end{vmatrix} = \det B \cdot \det D`}</MD>
            <T>{String.raw`Ví dụ tr. 123: $\begin{vmatrix}1&2&0&0\\3&4&0&0\\2&1&2&1\\0&3&1&2\end{vmatrix} = (4 - 6)(4 - 1) = -6$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "nghich-dao",
      part: 1,
      kicker: `Mục 3.2.5–3.2.6 · ${SRC} tr. 132–158`,
      title: "Ma trận nghịch đảo và hạng bằng định thức",
      navTitle: "3.2.5 Nghịch đảo",
      body: (
        <>
          <Box kind="theorem" title="Điều kiện và công thức" source={`${SRC} · tr. 132–134`}>
            <T>{String.raw`$A$ khả nghịch nếu có $B$ với $AB = BA = I$; khi đó $B = A^{-1}$ duy nhất. $A$ khả nghịch $\iff \det A \neq 0$, và`}</T>
            <MD>{String.raw`A^{-1} = \frac{1}{\det A}\operatorname{adj}A, \qquad \operatorname{adj}A = (A_{ji}) = \begin{pmatrix}A_{11}&A_{21}&\cdots\\A_{12}&A_{22}&\cdots\\ \vdots&&\ddots\end{pmatrix}`}</MD>
            <T>{String.raw`Cấp 2: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`}</T>
          </Box>
          <Box kind="trap" title="Ma trận phụ hợp là **chuyển vị** của ma trận phần bù">
            <T>{String.raw`Phần tử hàng $i$, cột $j$ của $A^{-1}$ là $\frac{A_{ji}}{\det A}$: chỉ số **đảo ngược**. Quên chuyển vị là ra đúng một phương án nhiễu trong đề (câu 33).`}</T>
          </Box>
          <Box kind="formula" title="Gauss–Jordan" source={`${SRC} · tr. 135–137`}>
            <T>{String.raw`Biến đổi hàng trên ma trận ghép $(A \mid I)$ đến khi được $(I \mid B)$; khi đó $B = A^{-1}$. Ví dụ tr. 137:`}</T>
            <MD>{String.raw`\left(\begin{array}{cc|cc}1&2&1&0\\2&5&0&1\end{array}\right) \xrightarrow{H_2 - 2H_1} \left(\begin{array}{cc|cc}1&2&1&0\\0&1&-2&1\end{array}\right) \xrightarrow{H_1 - 2H_2} \left(\begin{array}{cc|cc}1&0&5&-2\\0&1&-2&1\end{array}\right)`}</MD>
          </Box>
          <Box kind="formula" title="Phương trình ma trận" source={`${SRC} · tr. 145`}>
            <T>{String.raw`$AX = B \Rightarrow X = A^{-1}B$ (nhân **bên trái**); $XA = B \Rightarrow X = BA^{-1}$ (nhân **bên phải**). Không được đổi thứ tự.`}</T>
          </Box>
          <Box kind="theorem" title="Hạng bằng định thức con" source={`${SRC} · tr. 148–150`}>
            <T>{String.raw`Hạng là cấp lớn nhất của định thức con khác $0$. Ví dụ tr. 150: $A = \begin{pmatrix}a&1&1\\1&a&1\\1&1&a\end{pmatrix}$ có $\det A = (a - 1)^2(a + 2)$. Với $a \notin \{1, -2\}$ hạng $3$; $a = 1$ ba hàng giống nhau, hạng $1$; $a = -2$ có định thức con cấp 2 bằng $a^2 - 1 = 3 \neq 0$, hạng $2$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "de-ma-tran",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 3, 12, 15 và 28: phép toán, chuyển cơ sở",
      navTitle: "Đề 101: câu 3, 12, 15, 28",
      body: (
        <>
          <ExamQ
            n={3}
            topic="ma trận chuyển cơ sở"
            from="áp dụng 3.1.3"
            stem={String.raw`Cho $B = \{(1, -3); (-2, 4)\}$ là cơ sở của $\mathbb{R}^2$. Ma trận chuyển từ cơ sở $B$ sang cơ sở chính tắc là`}
            opts={[
              String.raw`$\begin{pmatrix}1&-2\\-3&4\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}-2&-1\\-3/2&-1/2\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}4&2\\3&1\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}-2&-3/2\\-1&-1/2\end{pmatrix}$`,
            ]}
            steps={[
              ["Xác định chiều", String.raw`Cơ sở mới là chính tắc $E$, nên cột là $[e_1]_B, [e_2]_B$. Ma trận $Q = \begin{pmatrix}1&-2\\-3&4\end{pmatrix}$ (cột là véc tơ của $B$) là ma trận chuyển từ $E$ sang $B$; cần tìm $Q^{-1}$.`],
              ["Nghịch đảo cấp 2", String.raw`$\det Q = 4 - 6 = -2$, $Q^{-1} = \frac{1}{-2}\begin{pmatrix}4&2\\3&1\end{pmatrix} = \begin{pmatrix}-2&-1\\-3/2&-1/2\end{pmatrix}$.`],
              ["Thử lại", String.raw`Cột 1 là $(-2, -3/2)$: $-2(1, -3) - \frac{3}{2}(-2, 4) = (1, 0) = e_1$. Đúng.`],
            ]}
            answer="Chọn B. (A là chiều ngược lại, D là chuyển vị của đáp án)"
          />
          <ExamQ
            n={12}
            topic="tính chất ma trận vuông"
            from="áp dụng 3.1.2, 3.2.3"
            stem={String.raw`Cho $A$ là ma trận vuông cấp 3. Khẳng định nào đúng?`}
            opts={[
              String.raw`Nếu $A \neq 0$ thì $A^2 \neq 0$.`,
              "Nếu $A$ có tổng các phần tử ở mỗi hàng đều bằng 0 thì $A$ khả nghịch.",
              String.raw`Nếu $A^2 = A$ và $A \neq 0$ thì $A = I$.`,
              "Nếu $A^2$ khả nghịch thì $A$ khả nghịch.",
            ]}
            steps={[
              ["Phản ví dụ A, C", String.raw`A: $A = E_{12}$ (chỉ có $a_{12} = 1$) khác $0$ nhưng $A^2 = 0$. C: $A = \operatorname{diag}(1, 0, 0)$ có $A^2 = A \neq 0$ nhưng $A \neq I$.`],
              ["B sai", String.raw`Tổng mỗi hàng bằng $0$ nghĩa là cộng mọi cột vào cột 1 được cột $0$, nên $\det A = 0$.`],
              ["D đúng", String.raw`$\det(A^2) = (\det A)^2 \neq 0$ nên $\det A \neq 0$.`],
            ]}
            answer="Chọn D"
          />
          <ExamQ
            n={15}
            topic="một phần tử của $AB - BA$"
            from="áp dụng 3.1.2"
            stem={String.raw`Cho $A = \begin{pmatrix}1&2&1\\2&1&2\\1&2&3\end{pmatrix}$, $B = \begin{pmatrix}4&1&1\\-4&2&0\\1&2&1\end{pmatrix}$. Phần tử hàng 1, cột 2 của $AB - BA$ là`}
            opts={["$1$", "$3$", "$4$", "$-4$"]}
            steps={[
              ["$(AB)_{12}$", String.raw`Hàng 1 của $A$ nhân cột 2 của $B$: $1 \cdot 1 + 2 \cdot 2 + 1 \cdot 2 = 7$.`],
              ["$(BA)_{12}$", String.raw`Hàng 1 của $B$ nhân cột 2 của $A$: $4 \cdot 2 + 1 \cdot 1 + 1 \cdot 2 = 11$.`],
            ]}
            answer="$7 - 11 = -4$, chọn D"
          />
          <ExamQ
            n={28}
            topic="phương trình ma trận $XA = B$"
            from="áp dụng 3.2.5"
            stem={String.raw`Tìm $X$ thỏa mãn $X\begin{pmatrix}-2&-1\\2&3\end{pmatrix} = \begin{pmatrix}0&1\\2&-1\end{pmatrix}$.`}
            opts={[
              String.raw`$\begin{pmatrix}-1/2&-1/2\\1&0\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}1/2&1/2\\-2&-1\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}-2&-2\\8&4\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}2&2\\-4&0\end{pmatrix}$`,
            ]}
            steps={[
              ["$X$ đứng trước nên nhân nghịch đảo bên phải", String.raw`$M = \begin{pmatrix}-2&-1\\2&3\end{pmatrix}$, $\det M = -4$, $M^{-1} = -\frac{1}{4}\begin{pmatrix}3&1\\-2&-2\end{pmatrix}$.`],
              ["Tính $X = NM^{-1}$", String.raw`$X = \begin{pmatrix}0&1\\2&-1\end{pmatrix} \cdot \begin{pmatrix}-3/4&-1/4\\1/2&1/2\end{pmatrix} = \begin{pmatrix}1/2&1/2\\-2&-1\end{pmatrix}$.`],
              ["Thử nhanh", String.raw`Hàng 1 của $X$ nhân $M$: $(\frac{1}{2}, \frac{1}{2}) \cdot M = (0, 1)$. Đúng hàng 1 của vế phải. Trong phòng thi, thử từng phương án kiểu này còn nhanh hơn.`],
            ]}
            answer="Chọn B"
          />
        </>
      ),
    },
    {
      id: "de-dinh-thuc",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 11, 22, 29, 31 và 33: hạng, định thức, nghịch đảo",
      navTitle: "Đề 101: câu 11, 22, 29, 31, 33",
      body: (
        <>
          <ExamQ
            n={22}
            topic="định thức cấp 4 có tham số"
            from="áp dụng Laplace, tr. 121"
            stem={String.raw`Cho $D = \begin{vmatrix}1&-2&0&0\\3&4&-1&2\\a&b&0&0\\1&2&3&4\end{vmatrix}$. Khẳng định nào đúng?`}
            opts={[String.raw`$D = 10(2a + b)$`, String.raw`$D = 10(2a - b)$`, String.raw`$D = 10(b - 2a)$`, String.raw`$D = -10(2a + b)$`]}
            steps={[
              ["Khai triển Laplace theo cột 3, 4", String.raw`Hai cột này chỉ khác $0$ ở hàng 2 và 4: định thức con $\begin{vmatrix}-1&2\\3&4\end{vmatrix} = -10$.`],
              ["Phần bù", String.raw`Phần còn lại (hàng 1, 3; cột 1, 2): $\begin{vmatrix}1&-2\\a&b\end{vmatrix} = b + 2a$. Dấu $(-1)^{(2+4)+(3+4)} = -1$.`],
            ]}
            answer="$D = -1 \cdot (-10)(2a + b) = 10(2a + b)$, chọn A"
          />
          <ExamQ
            n={11}
            topic="hạng có tham số"
            from="áp dụng 3.2.6"
            stem={String.raw`$A = \begin{pmatrix}1&-2&0&0\\3&4&-1&2\\1&-1&0&0\\1&m&m^2&m^3\end{pmatrix}$. Khẳng định nào đúng?`}
            opts={[
              String.raw`$r(A) = 3$ nếu $m = 0$; $4$ nếu $m \neq 0$`,
              String.raw`$r(A) = 2$ nếu $m = 0$ hoặc $m = -2$; $4$ trường hợp còn lại`,
              String.raw`$r(A) = 3$ nếu $m = 0$ hoặc $m = 2$; $4$ trường hợp còn lại`,
              String.raw`$r(A) = 3$ nếu $m = 0$ hoặc $m = -2$; $4$ trường hợp còn lại`,
            ]}
            steps={[
              ["Tính $\\det A$ như câu 22", String.raw`Cột 3, 4 chỉ khác $0$ ở hàng 2, 4: $\begin{vmatrix}-1&2\\m^2&m^3\end{vmatrix} = -m^2(m + 2)$; phần bù $\begin{vmatrix}1&-2\\1&-1\end{vmatrix} = 1$, dấu $-1$. Vậy $\det A = m^2(m + 2)$.`],
              ["Khi $\\det A = 0$", String.raw`Định thức con hàng 1, 2, 3 và cột 1, 2, 3 bằng $\begin{vmatrix}1&-2&0\\3&4&-1\\1&-1&0\end{vmatrix} = 1 \neq 0$ với mọi $m$, nên hạng đúng bằng $3$.`],
            ]}
            answer="Chọn D"
          />
          <ExamQ
            n={29}
            topic="tính chất định thức"
            from="áp dụng 3.2.3"
            stem="Cho $A$ là ma trận vuông cấp 3. Khẳng định nào **không đúng**?"
            opts={[
              String.raw`$\det(-A) = -\det A$`,
              String.raw`$\det(A^t A) = \det(A^2)$`,
              String.raw`$\det(3A) = 3\det A$`,
              "Nếu $A$ là ma trận tam giác và có một phần tử trên đường chéo chính bằng 0 thì $\\det A = 0$.",
            ]}
            steps={[
              ["Dùng $\\det(kA) = k^3 \\det A$", String.raw`A: $(-1)^3 = -1$, đúng. C: $\det(3A) = 27\det A$, sai.`],
              ["B, D", String.raw`B: cả hai vế bằng $(\det A)^2$. D: định thức tam giác là tích đường chéo.`],
            ]}
            answer="Chọn C"
          />
          <ExamQ
            n={31}
            topic="điều kiện khả nghịch"
            from="áp dụng 3.2.5"
            stem={String.raw`Cho $A = \begin{pmatrix}m-1&3&-3\\-3&m+5&-3\\5&-5&m-2\end{pmatrix}$. Điều kiện cần và đủ để $A$ có nghịch đảo là`}
            opts={[String.raw`$m \neq -2$ và $m \neq 1$`, String.raw`$m = -2$ hoặc $m = 1$`, String.raw`$m \neq 2$ và $m \neq -2$`, String.raw`$m = 2$ hoặc $m = -2$`]}
            steps={[
              ["Tạo nhân tử chung", String.raw`$C_1 \leftarrow C_1 + C_2$ cho cột 1 là $(m + 2, m + 2, 0)$; rồi $H_2 \leftarrow H_2 - H_1$:`],
              ["Khai triển", String.raw`$$\det A = \begin{vmatrix}m+2&3&-3\\0&m+2&0\\0&-5&m-2\end{vmatrix} = (m + 2)^2(m - 2)$$`],
            ]}
            answer="$m \neq \pm 2$, chọn C"
          />
          <ExamQ
            n={33}
            topic="một phần tử của $A^{-1}$"
            from="áp dụng 3.2.5"
            stem={String.raw`Cho $A = \begin{pmatrix}1&-1&1\\0&0&3\\4&2&0\end{pmatrix}$. Phần tử ở hàng 2, cột 1 của $A^{-1}$ là`}
            opts={[String.raw`$\frac{2}{3}$`, String.raw`$-\frac{1}{9}$`, String.raw`$\frac{1}{9}$`, String.raw`$-\frac{2}{3}$`]}
            steps={[
              ["$\\det A$", String.raw`Khai triển hàng 2 (chỉ có $a_{23} = 3$): $\det A = -3\begin{vmatrix}1&-1\\4&2\end{vmatrix} = -18$.`],
              ["Lấy đúng phần bù $A_{12}$", String.raw`$(A^{-1})_{21} = \frac{A_{12}}{\det A}$ với $A_{12} = (-1)^{1+2}\begin{vmatrix}0&3\\4&0\end{vmatrix} = 12$.`],
            ]}
            answer="$\frac{12}{-18} = -\frac{2}{3}$, chọn D. (Dùng nhầm $A_{21}$ ra $-\frac{1}{9}$, phương án B)"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · câu trắc nghiệm CLO trên slide",
      title: "Quiz Chương 3",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("ds-c3-q1", String.raw`$A$ cỡ $2 \times 3$, $B$ cỡ $3 \times 4$. Ma trận $AB$ có cỡ (tr. 160)`,
              [String.raw`$3 \times 3$`, String.raw`$2 \times 4$`, String.raw`$4 \times 2$`, String.raw`$2 \times 3$`],
              1, "Số hàng của $A$ nhân số cột của $B$."),
            q("ds-c3-q2", String.raw`Cho $P = \begin{pmatrix}2&1\\1&1\end{pmatrix}$ là ma trận chuyển từ $B$ sang $B'$ và $[v]_{B'} = (1, 3)^t$. Khi đó $[v]_B$ là (tr. 65)`,
              [String.raw`$(4, 5)^t$`, String.raw`$(3, 4)^t$`, String.raw`$(5, 4)^t$`, String.raw`$(5, 3)^t$`],
              2, String.raw`$[v]_B = P[v]_{B'} = (2 + 3, 1 + 3)^t$.`),
            q("ds-c3-q3", String.raw`Hoán vị $[3, 2, 1, 4]$ có bao nhiêu nghịch thế? (tr. 92)`,
              ["2", "3", "4", "6"],
              1, String.raw`Các cặp $(3,2), (3,1), (2,1)$.`),
            q("ds-c3-q4", String.raw`$A$ cấp 3, $\det A = 2$. Tìm $m$ để $\det(mA^2) = 32$. (tr. 115)`,
              ["$m = 2$", "$m = 4$", "$m = -2$", "$m = 8$"],
              0, String.raw`$\det(mA^2) = m^3 \cdot 4 = 32$.`),
            q("ds-c3-q5", String.raw`Tìm $m$ để $\begin{vmatrix}m&1&0&0\\1&m&0&0\\2&0&2&1\\0&3&1&2\end{vmatrix} = 9$. (tr. 131)`,
              ["$m = 0$", "$m = 1$", String.raw`$m = \pm 1$`, String.raw`$m = \pm 2$`],
              3, String.raw`Định thức khối: $(m^2 - 1) \cdot 3 = 9$.`),
            q("ds-c3-q6", String.raw`$A = \begin{pmatrix}m&1&0\\1&m&0\\0&0&m-1\end{pmatrix}$. Tìm $m$ để $r(A) = 2$. (tr. 158)`,
              ["$m = 1$", String.raw`$m \neq \pm 1$`, "$m = -1$", "$m = 0$"],
              2, String.raw`$\det A = (m - 1)^2(m + 1)$. $m = 1$ cho hạng 1, $m = -1$ cho hạng 2.`),
          ]}
        />
      ),
    },
  ],
};
