import { Box, Example, Step } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { ExamQ } from "./exam";

/**
 * Chương 6 theo slide `Dai_so_Chuong_6.pdf` (TS. Mai Thị Ngọc Hà, 229 trang),
 * số trang là số trang PDF. Quiz lấy từ 66 câu "Kiểm tra kiến thức" trên slide.
 */
const SRC = "Dai_so_Chuong_6.pdf";

export const ds6: LectureChapter = {
  subject: "dai-so",
  slug: "chuong-6",
  number: 6,
  title: "Dạng toàn phương và không gian Euclide",
  sections: [
    {
      id: "song-tuyen-tinh",
      part: 1,
      kicker: `Mục 6.1 · ${SRC} tr. 4–31`,
      title: "Dạng song tuyến tính",
      navTitle: "6.1 Song tuyến tính",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương cuối dùng lại gần như mọi thứ: ma trận đối xứng, định thức con, giá trị riêng. Đề 101 có 6 câu (9, 14, 18, 32, 37, 39). Điểm mấu chốt cần nhớ: ma trận dạng toàn phương phải **chia đôi** hệ số chéo, và đổi cơ sở theo $T^tAT$ chứ không phải $T^{-1}AT$.`}</T>
          </Box>
          <Box kind="def" title="Định nghĩa và các tính chất" source={`${SRC} · tr. 4–5`}>
            <T>{String.raw`$\eta: V \times V \to \mathbb{R}$ là **dạng song tuyến tính** nếu tuyến tính theo từng biến khi cố định biến kia. Các tính chất:`}</T>
            <UL
              items={[
                String.raw`**Đối xứng**: $\eta(u, v) = \eta(v, u)$.`,
                String.raw`**Xác định dương**: $\eta(u, u) > 0$ với mọi $u \neq 0$ (không âm, không dương tương tự).`,
                String.raw`Đối xứng và xác định dương là hai điều kiện **độc lập**: có dạng xác định dương mà không đối xứng (câu 9 đề 101).`,
              ]}
            />
          </Box>
          <Box kind="def" title="Ma trận và biểu thức tọa độ" source={`${SRC} · tr. 14–16`}>
            <MD>{String.raw`a_{ij} = \eta(e_i, e_j), \qquad \eta(u, v) = \sum_{i,j} a_{ij}x_iy_j = X^tAY`}</MD>
            <T>{String.raw`Đọc hệ số của $x_iy_j$ điền vào vị trí $(i, j)$. Ví dụ tr. 16: $\eta = 2xs - xt + 3ys + 4yt$ có $A = \begin{pmatrix}2&-1\\3&4\end{pmatrix}$. $\eta$ đối xứng $\iff A = A^t$.`}</T>
          </Box>
          <Box kind="theorem" title="Đổi cơ sở: phép đồng dư" source={`${SRC} · tr. 23–25`}>
            <T>{String.raw`$T$ có cột là tọa độ cơ sở mới theo cơ sở cũ, $X = TX'$. Khi đó`}</T>
            <MD>{String.raw`A' = T^tAT, \qquad \det A' = (\det T)^2 \det A`}</MD>
            <T>{String.raw`Khác với ánh xạ tuyến tính ($T^{-1}AT$, đồng dạng). Ví dụ tr. 25: $A = \operatorname{diag}(1, 2)$, $T = \begin{pmatrix}1&1\\1&-1\end{pmatrix}$ cho $T^tAT = \begin{pmatrix}3&-1\\-1&3\end{pmatrix}$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "toan-phuong",
      part: 1,
      kicker: `Mục 6.2 · ${SRC} tr. 32–100`,
      title: "Dạng toàn phương và dạng chính tắc",
      navTitle: "6.2 Dạng toàn phương",
      body: (
        <>
          <Box kind="def" title="Dạng toàn phương, dạng cực" source={`${SRC} · tr. 32–43`}>
            <T>{String.raw`$Q(u) = \eta(u, u)$; trong tọa độ là **đa thức thuần nhất bậc hai** (không có số hạng bậc nhất, hằng số). Mỗi $Q$ có duy nhất một dạng song tuyến tính **đối xứng** sinh ra nó, gọi là dạng cực: $\eta(u, v) = \frac{1}{2}[Q(u + v) - Q(u) - Q(v)]$.`}</T>
          </Box>
          <Box kind="formula" title="Ma trận của dạng toàn phương" source={`${SRC} · tr. 50–52`}>
            <MD>{String.raw`Q = \sum_i a_{ii}x_i^2 + 2\sum_{i<j} a_{ij}x_ix_j, \qquad A = A^t`}</MD>
            <T>{String.raw`Hệ số của $x_i^2$ đặt lên đường chéo; hệ số của $x_ix_j$ **chia đôi** rồi đặt vào cả hai vị trí $(i, j)$, $(j, i)$. Ví dụ tr. 52: $Q = 2x^2 - y^2 + 4xy - 6xz + 2yz$ có $A = \begin{pmatrix}2&2&-3\\2&-1&1\\-3&1&0\end{pmatrix}$.`}</T>
          </Box>
          <Box kind="formula" title="Lagrange: hoàn thành bình phương" source={`${SRC} · tr. 68–75`}>
            <T>{String.raw`Gom hết các số hạng chứa $x_1$ vào một bình phương, lặp lại với phần còn lại. Nếu không có số hạng bình phương mà có $x_1x_2$, đặt $x_1 = s + t$, $x_2 = s - t$. Ví dụ tr. 71:`}</T>
            <MD>{String.raw`x^2 + 4xy + 3y^2 + 2yz + z^2 = (x + 2y)^2 - y^2 + 2yz + z^2 = (x + 2y)^2 - (y - z)^2 + 2z^2`}</MD>
          </Box>
          <Box kind="formula" title="Jacobi" source={`${SRC} · tr. 80–83`}>
            <T>{String.raw`$D_k$ là định thức con góc trái cấp $k$ ($D_0 = 1$). Nếu mọi $D_k \neq 0$ thì có dạng chính tắc (theo chuẩn hóa của giáo trình)`}</T>
            <MD>{String.raw`Q = \frac{D_0}{D_1}y_1^2 + \frac{D_1}{D_2}y_2^2 + \dots + \frac{D_{n-1}}{D_n}y_n^2`}</MD>
            <T>{String.raw`Nhiều sách viết hệ số là $\frac{D_k}{D_{k-1}}$ (chỉ khác cách chọn tỷ lệ biến). Hai cách cho hệ số **cùng dấu**, nên kết luận về $p$, $q$ và xác định dương/âm không đổi.`}</T>
          </Box>
          <Box kind="theorem" title="Luật quán tính và tiêu chuẩn Sylvester" source={`${SRC} · tr. 90–92`}>
            <UL
              items={[
                String.raw`Mọi dạng chính tắc của cùng $Q$ có cùng số hệ số dương $p$, số hệ số âm $q$ (cặp chỉ số quán tính), và $r(Q) = p + q$. Các hệ số cụ thể thì có thể khác nhau.`,
                String.raw`Xác định dương $\iff p = n \iff D_k > 0$ với mọi $k$.`,
                String.raw`Xác định âm $\iff q = n \iff (-1)^kD_k > 0$ (dấu $D_1 < 0, D_2 > 0, D_3 < 0, \dots$).`,
              ]}
            />
          </Box>
          <Box kind="tip" title="Ví dụ tr. 94 · phân loại theo tham số">
            <T>{String.raw`$Q_m = x^2 + 2xy + my^2 + z^2 = (x + y)^2 + (m - 1)y^2 + z^2$. $m > 1$: xác định dương. $m = 1$: nửa xác định dương, hạng 2. $m < 1$: không xác định ($p = 2$, $q = 1$).`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "euclide",
      part: 1,
      kicker: `Mục 6.3 · ${SRC} tr. 101–142`,
      title: "Tích vô hướng, Gram–Schmidt, phần bù trực giao",
      navTitle: "6.3 Không gian Euclide",
      body: (
        <>
          <Box kind="def" title="Tích vô hướng và chuẩn" source={`${SRC} · tr. 101–103`}>
            <T>{String.raw`Tích vô hướng = dạng song tuyến tính **đối xứng, xác định dương**. Không gian hữu hạn chiều có tích vô hướng là **không gian Euclide**. Chuẩn $\|u\| = \sqrt{\langle u, u\rangle}$; bất đẳng thức Cauchy–Schwarz $|\langle u, v\rangle| \le \|u\|\,\|v\|$; $\cos\theta = \frac{\langle u, v\rangle}{\|u\|\,\|v\|}$.`}</T>
          </Box>
          <Box kind="trap" title="Chuẩn phụ thuộc tích vô hướng đang dùng">
            <T>{String.raw`Với $\langle u, v\rangle = 2xs + 3yt$, véc tơ $u = (1, 2)$ có $\|u\| = \sqrt{2 \cdot 1 + 3 \cdot 4} = \sqrt{14}$, không phải $\sqrt{5}$ (tr. 105). Đề cho tích vô hướng lạ thì phải tính $\langle u, u\rangle = X^tAX$ theo đúng ma trận đó.`}</T>
          </Box>
          <Box kind="formula" title="Gram–Schmidt" source={`${SRC} · tr. 113–115`}>
            <MD>{String.raw`w_1 = u_1,\qquad w_j = u_j - \sum_{i<j}\langle u_j, e_i\rangle e_i,\qquad e_j = \frac{w_j}{\|w_j\|}`}</MD>
            <T>{String.raw`Ví dụ tr. 115: $u_1 = (1, 1, 0)$, $u_2 = (1, 0, 1)$. $e_1 = \frac{1}{\sqrt{2}}(1, 1, 0)$; $w_2 = u_2 - \frac{1}{2}(1, 1, 0) = (\frac{1}{2}, -\frac{1}{2}, 1)$, $e_2 = \frac{1}{\sqrt{6}}(1, -1, 2)$.`}</T>
          </Box>
          <Box kind="formula" title="Tọa độ trong cơ sở trực chuẩn và trực giao" source={`${SRC} · tr. 124–126`}>
            <T>{String.raw`Cơ sở **trực chuẩn**: $x_i = \langle u, e_i\rangle$ và $\|u\|^2 = \sum x_i^2$. Cơ sở chỉ **trực giao** (chưa chuẩn hóa): phải chia cho bình phương chuẩn,`}</T>
            <MD>{String.raw`x_i = \frac{\langle u, u_i\rangle}{\|u_i\|^2}`}</MD>
          </Box>
          <Box kind="def" title="Phần bù trực giao" source={`${SRC} · tr. 133–136`}>
            <T>{String.raw`$W^\perp = \{v : \langle v, w\rangle = 0\ \forall w \in W\}$; $V = W \oplus W^\perp$, $\dim W^\perp = n - \dim W$. Với $W = \operatorname{span}\{u_1, \dots, u_k\}$, $W^\perp$ là nghiệm của hệ $\langle x, u_i\rangle = 0$. Ví dụ tr. 136: $W = \operatorname{span}\{(1, 1, 0), (0, 1, 1)\}$ cho $W^\perp = \operatorname{span}\{(1, -1, 1)\}$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "cheo-hoa-truc-giao",
      part: 1,
      kicker: `Mục 6.4–6.5 · ${SRC} tr. 143–219`,
      title: "Ma trận trực giao và chéo hóa trực giao",
      navTitle: "6.4–6.5 Chéo hóa trực giao",
      body: (
        <>
          <Box kind="def" title="Ma trận trực giao" source={`${SRC} · tr. 143–145`}>
            <T>{String.raw`$A$ trực giao $\iff A^tA = I \iff A^{-1} = A^t \iff$ các cột (hàng) là hệ trực chuẩn. Khi đó $\det A = \pm 1$, nhưng điều ngược lại sai: $\det A = \pm 1$ chỉ là điều kiện **cần**. Ví dụ: $\frac{1}{5}\begin{pmatrix}3&-4\\4&3\end{pmatrix}$.`}</T>
          </Box>
          <Box kind="theorem" title="Định lý phổ" source={`${SRC} · tr. 170, 188–189`}>
            <T>{String.raw`Ma trận thực chéo hóa trực giao được ($T^tAT = D$, $T$ trực giao) $\iff$ $A$ **đối xứng**. Giá trị riêng của ma trận đối xứng thực đều thực, và véc tơ riêng ứng với các giá trị riêng khác nhau thì trực giao.`}</T>
          </Box>
          <Box kind="formula" title="Thuật toán" source={`${SRC} · tr. 198`}>
            <UL
              ordered
              items={[
                String.raw`Kiểm tra $A = A^t$; giải $\det(A - \lambda I) = 0$.`,
                String.raw`Với mỗi $\lambda$, tìm cơ sở không gian riêng.`,
                "Trực chuẩn hóa (Gram–Schmidt) từng không gian riêng; các không gian riêng khác nhau đã trực giao sẵn.",
                String.raw`Xếp các véc tơ riêng đơn vị làm cột của $T$, $D$ là giá trị riêng đúng thứ tự.`,
              ]}
            />
          </Box>
          <Example
            title="Đưa dạng toàn phương về chính tắc bằng chéo hóa trực giao"
            source={`${SRC} · tr. 212`}
            problem={<T>{String.raw`$Q = 3x^2 + 2xy + 3y^2$.`}</T>}
            steps={[
              <Step key="1" title="Ma trận và giá trị riêng">
                <T>{String.raw`$A = \begin{pmatrix}3&1\\1&3\end{pmatrix}$, $(3 - \lambda)^2 - 1 = 0$ nên $\lambda = 2, 4$, véc tơ riêng $(1, -1)$ và $(1, 1)$.`}</T>
              </Step>,
              <Step key="2" title="Chuẩn hóa, đổi biến $X = TY$">
                <MD>{String.raw`T = \frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\-1&1\end{pmatrix}, \qquad Q = 2s^2 + 4t^2`}</MD>
              </Step>,
            ]}
            answer="$Q = 2s^2 + 4t^2$: hệ số là các giá trị riêng"
          />
          <Box kind="tip" title="So sánh ba phương pháp (tr. 219)">
            <T>{String.raw`Lagrange dùng được cho mọi dạng; Jacobi cần mọi $D_k \neq 0$; chéo hóa trực giao cho hệ số là giá trị riêng và bảo toàn chuẩn. Ba cách cho hệ số khác nhau nhưng **cùng $(p, q)$**. Hỏi chỉ số quán tính thì chọn cách nhanh nhất, thường là Lagrange hoặc Jacobi.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "de-toan-phuong",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 9, 18 và 32: song tuyến tính, toàn phương",
      navTitle: "Đề 101: câu 9, 18, 32",
      body: (
        <>
          <ExamQ
            n={9}
            topic="đối xứng và xác định dương"
            from="áp dụng 6.1"
            stem={String.raw`$\eta(u, v) = x_1y_1 - 3x_1y_2 + x_2y_1 + 4x_2y_2$ trên $\mathbb{R}^2$. Khẳng định nào đúng?`}
            opts={["$\\eta$ đối xứng nhưng không xác định dương.", "$\\eta$ xác định dương nhưng không đối xứng.", "$\\eta$ đối xứng và xác định dương.", "$\\eta$ không đối xứng cũng không xác định dương."]}
            steps={[
              ["Đối xứng?", String.raw`$A = \begin{pmatrix}1&-3\\1&4\end{pmatrix} \neq A^t$: không đối xứng.`],
              ["Xác định dương?", String.raw`$\eta(u, u) = x_1^2 - 3x_1x_2 + x_1x_2 + 4x_2^2 = x_1^2 - 2x_1x_2 + 4x_2^2 = (x_1 - x_2)^2 + 3x_2^2 > 0$ khi $u \neq 0$.`],
            ]}
            answer="Chọn B"
          />
          <ExamQ
            n={18}
            topic="ma trận dạng toàn phương"
            from="áp dụng 6.2"
            stem={String.raw`$Q(x, y, z) = x^2 + 2y^2 - z^2 + 2xy + 2yz$. Ma trận của $Q$ trong cơ sở chính tắc là`}
            opts={[
              String.raw`$\begin{pmatrix}1&1&0\\1&2&1\\0&1&-1\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}1&1&0\\0&2&1\\0&0&-1\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}1&2&0\\0&2&2\\0&0&-1\end{pmatrix}$`,
              String.raw`$\begin{pmatrix}1&2&0\\2&2&2\\0&2&-1\end{pmatrix}$`,
            ]}
            steps={[["Chia đôi hệ số chéo", String.raw`Đường chéo $1, 2, -1$. $2xy$ cho $a_{12} = a_{21} = 1$; $2yz$ cho $a_{23} = a_{32} = 1$; không có $xz$. Ma trận phải đối xứng: loại B, C ngay; D quên chia đôi.`]]}
            answer="Chọn A"
          />
          <ExamQ
            n={32}
            topic="chỉ số quán tính"
            from="áp dụng luật quán tính"
            stem={String.raw`Với cùng $Q$ ở câu 18, ký hiệu $(p, q)$ là cặp chỉ số quán tính dương và âm. Khẳng định nào đúng?`}
            opts={["$p = 0, q = 3$", "$p = 1, q = 2$", "$p = 1, q = 1$", "$p = 2, q = 1$"]}
            steps={[
              ["Lagrange", String.raw`$Q = (x + y)^2 + y^2 + 2yz - z^2 = (x + y)^2 + (y + z)^2 - 2z^2$.`],
              ["Kiểm tra bằng Jacobi", String.raw`$D_1 = 1$, $D_2 = 2 - 1 = 1$, $D_3 = \det A = -2$. Hệ số $1, 1, -\frac{1}{2}$: hai dương, một âm.`],
            ]}
            answer="Chọn D"
          />
        </>
      ),
    },
    {
      id: "de-euclide",
      part: 2,
      kicker: "Đề minh họa · mã 101",
      title: "Câu 14, 37 và 39: trực giao, chuẩn",
      navTitle: "Đề 101: câu 14, 37, 39",
      body: (
        <>
          <ExamQ
            n={14}
            topic="ma trận trực giao"
            from="áp dụng 6.4"
            stem="Cho ma trận trực giao $A$. Khẳng định nào đúng?"
            opts={["$\\det A = -1$", "Các véc tơ hàng của $A$ không tạo thành hệ trực chuẩn.", "$\\det A = 1$", "$A$ khả nghịch và $A^{-1} = A^t$"]}
            steps={[["Theo định nghĩa", String.raw`$A^tA = I$ nên $A^{-1} = A^t$. $\det A$ bằng $1$ **hoặc** $-1$, không cố định, nên A, C sai; các hàng luôn trực chuẩn nên B sai.`]]}
            answer="Chọn D"
          />
          <ExamQ
            n={37}
            topic="tọa độ trong cơ sở trực giao"
            from="áp dụng 6.3"
            stem={String.raw`Trong $\mathbb{R}^3$, xét cơ sở trực giao $B = \{u_1 = (1, 1, 1),\ u_2 = (1, -1, 0),\ u_3 = (1, 1, -2)\}$. Tọa độ của $u = (a, b, c)$ là $(x, y, z)$. Khẳng định nào đúng?`}
            opts={["$x = a$", String.raw`$x = \frac{a + b + c}{\sqrt{3}}$`, "$x = a + b + c$", String.raw`$x = \frac{a + b + c}{3}$`]}
            steps={[["Chia cho **bình phương** chuẩn", String.raw`$x = \frac{\langle u, u_1\rangle}{\|u_1\|^2} = \frac{a + b + c}{3}$. Phương án B, $\frac{a + b + c}{\sqrt{3}}$, là tọa độ theo véc tơ **đã chuẩn hóa** $e_1 = u_1/\sqrt{3}$. Đề hỏi theo $u_1$ chưa chuẩn hóa nên phải chia cho $\|u_1\|^2 = 3$.`]]}
            answer="Chọn D"
          />
          <ExamQ
            n={39}
            topic="chuẩn theo tích vô hướng cho trước"
            from="áp dụng 6.3"
            stem={String.raw`Tích vô hướng $\eta(u, v) = x_1y_1 - 2x_1y_2 - 2x_2y_1 + 5x_2y_2$ trên $\mathbb{R}^2$. Với $v = (1, 2)$, khẳng định nào đúng?`}
            opts={[String.raw`$\|v\| = \sqrt{13}$`, String.raw`$\|v\| = 13$`, String.raw`$\|v\| = 1$`, String.raw`$\|v\| = \sqrt{5}$`]}
            steps={[["Tính $\\eta(v, v)$", String.raw`$1 - 2 \cdot 2 - 2 \cdot 2 + 5 \cdot 4 = 13$, nên $\|v\| = \sqrt{13}$. ($\sqrt{5}$ là chuẩn theo tích vô hướng thông thường, B quên lấy căn.)`]]}
            answer="Chọn A"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · câu hỏi trên slide",
      title: "Quiz Chương 6",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("ds-c6-q1", String.raw`Ma trận của $Q(x, y) = 3x^2 - 4xy + y^2$ là (Câu 17, tr. 56)`,
              [String.raw`$\begin{pmatrix}3&-2\\-2&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}3&-4\\-4&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}3&-4\\0&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&-2\\-2&3\end{pmatrix}$`],
              0, String.raw`Hệ số $-4$ chia đôi thành hai phần tử $-2$.`),
            q("ds-c6-q2", String.raw`$A$ cấp 2, $\det A = -2$, $\det T = 3$. Định thức ma trận của dạng trong cơ sở mới là (Câu 9, tr. 31)`,
              ["$-18$", "$-6$", "$-2$", "$18$"],
              0, String.raw`$\det(T^tAT) = (\det T)^2\det A$.`),
            q("ds-c6-q3", String.raw`Tìm $m$ để $Q = x^2 + 2mxy + 9y^2$ xác định dương. (Câu 24, tr. 79)`,
              [String.raw`$|m| > 3$`, "$m = 3$", "Mọi $m$", String.raw`$|m| < 3$`],
              3, String.raw`$Q = (x + my)^2 + (9 - m^2)y^2$.`),
            q("ds-c6-q4", String.raw`Tìm $m$ để $Q_m = -2x^2 + 2xy - my^2$ xác định âm. (Câu 30, tr. 100)`,
              [String.raw`$m < \frac{1}{2}$`, String.raw`$m > \frac{1}{2}$`, String.raw`$m = \frac{1}{2}$`, "$m > 0$"],
              1, String.raw`$D_1 = -2 < 0$, $D_2 = 2m - 1 > 0$.`),
            q("ds-c6-q5", String.raw`Với $\langle u, v\rangle = xs + m(xt + ys) + 4yt$, tìm $m$ để đây là tích vô hướng. (Câu 33, tr. 111)`,
              [String.raw`$|m| < 2$`, String.raw`$|m| > 2$`, "$m = 2$", "Mọi $m$"],
              0, String.raw`Sylvester: $D_1 = 1 > 0$, $D_2 = 4 - m^2 > 0$.`),
            q("ds-c6-q6", String.raw`Đưa $Q = 2x^2 + 4xy + 2y^2$ về chính tắc bằng đổi tọa độ trực giao được (Câu 65, tr. 216)`,
              [String.raw`$4s^2 + 0t^2$`, String.raw`$2s^2 + 2t^2$`, String.raw`$4s^2 - 4t^2$`, String.raw`$s^2 + t^2$`],
              0, String.raw`Ma trận $\begin{pmatrix}2&2\\2&2\end{pmatrix}$ có giá trị riêng $4$ và $0$.`),
          ]}
        />
      ),
    },
  ],
};
