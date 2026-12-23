import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, NH, SLIDE } from "./bai";

/** Chương 7 theo slide `Phys1_Ch7S.pdf` của cô Tô Thị Thảo. */
const S = SLIDE("Chương 7");

export const vl7: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-7",
  number: 7,
  title: "Trường tĩnh điện",
  sections: [
    {
      id: "coulomb",
      part: 1,
      kicker: "Mục 7.1–7.2 · Mở đầu, định luật Coulomb",
      title: "Điện tích và định luật Coulomb",
      navTitle: "7.1–7.2 Định luật Coulomb",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Phần Điện–Từ là phần nặng điểm nhất của Vật lý 1, và chương 7 là nền của nó. Mọi bài đều quy về hai đại lượng: **véc tơ** $\vec E$ (cộng bằng hình học) và **vô hướng** $V$ (cộng đại số). Nhầm hai cách cộng này là lỗi số 1.`}</T>
          </Box>
          <Box kind="def" title="Điện tích" source={S}>
            <UL
              items={[
                String.raw`Hai loại điện tích; điện tích nguyên tố $e = 1{,}6 \cdot 10^{-19}$ C; mọi điện tích $Q = ne$. Electron $m_e = 9{,}1 \cdot 10^{-31}$ kg.`,
                "**Bảo toàn điện tích**: tổng đại số điện tích của hệ cô lập không đổi.",
                "Vật liệu: dẫn điện (điện tích tự do), điện môi (điện tích định xứ), bán dẫn, siêu dẫn.",
              ]}
            />
          </Box>
          <Box kind="theorem" title="Định luật Coulomb" source={S}>
            <MD>{String.raw`F = k\frac{|q_1q_2|}{\varepsilon r^2}, \qquad k = \frac{1}{4\pi\varepsilon_0} = 9 \cdot 10^9\ \frac{\text{N·m}^2}{\text{C}^2}, \qquad \varepsilon_0 \approx 8{,}86 \cdot 10^{-12}\ \frac{\text{C}^2}{\text{N·m}^2}`}</MD>
            <T>{String.raw`Lực nằm trên đường nối hai điện tích; cùng dấu đẩy, trái dấu hút. Trong môi trường hằng số điện môi $\varepsilon$, lực giảm $\varepsilon$ lần. Hai quả cầu tích điện đều coi như điện tích điểm đặt ở tâm.`}</T>
          </Box>
          <Box kind="theorem" title="Nguyên lý chồng chất" source={S}>
            <MD>{String.raw`\vec F = \vec F_1 + \vec F_2 + \dots + \vec F_n, \qquad \text{phân bố liên tục: } \vec F = \frac{q_0}{4\pi\varepsilon\varepsilon_0}\int\frac{dq}{r^2}\frac{\vec r}{r}`}</MD>
          </Box>
        </>
      ),
    },
    {
      id: "dien-truong",
      part: 1,
      kicker: "Mục 7.3 · Điện trường",
      title: "Véc tơ cường độ điện trường",
      navTitle: "7.3 Cường độ điện trường",
      body: (
        <>
          <Box kind="def" title="Định nghĩa" source={S}>
            <MD>{String.raw`\vec E = \frac{\vec F}{q_0}, \qquad \text{điện tích điểm: } E = k\frac{|q|}{\varepsilon r^2}\ \ (\text{V/m})`}</MD>
            <T>{String.raw`Điện trường là dạng vật chất bao quanh điện tích, tác dụng lực lên điện tích đặt trong nó. $q > 0$: $\vec E$ hướng **ra xa** $q$; $q < 0$: hướng **vào** $q$. Lực lên điện tích âm ngược chiều $\vec E$.`}</T>
          </Box>
          <Box kind="theorem" title="Chồng chất điện trường" source={S}>
            <MD>{String.raw`\vec E = \sum\vec E_i, \qquad \vec E = \int\frac{dq}{4\pi\varepsilon_0\varepsilon r^2}\frac{\vec r}{r}, \quad dq = \lambda\,dl,\ \sigma\,dS,\ \rho\,dV`}</MD>
            <T>{String.raw`Với phân bố liên tục, vẽ hình để xác định phương chiều, dùng đối xứng để triệt tiêu các thành phần, rồi chỉ tích phân thành phần còn lại.`}</T>
          </Box>
          <Box kind="formula" title="Hai kết quả có sẵn trên slide" source={S}>
            <UL
              items={[
                String.raw`**Dây thẳng dài vô hạn**, mật độ dài $\lambda$: $E = \frac{|\lambda|}{2\pi\varepsilon\varepsilon_0 r}$ (giảm theo $\frac{1}{r}$).`,
                String.raw`**Lưỡng cực điện** $\vec p_e = q\vec l$ (hướng từ $-q$ sang $+q$), ở xa ($r \gg l$): trên trung trực $\vec E = -\frac{k\vec p_e}{\varepsilon r^3}$; trên trục $\vec E = \frac{2k\vec p_e}{\varepsilon r^3}$. Đặt trong điện trường đều chịu mômen ngẫu lực $\vec\mu = \vec p_e \wedge \vec E$.`,
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "gauss",
      part: 1,
      kicker: "Mục 7.4 · Điện thông, định lý O–G",
      title: "Đường sức, điện thông và định lý Ôxtrôgratxki–Gauss",
      navTitle: "7.4 Định lý O–G",
      body: (
        <>
          <Box kind="def" title="Đường sức và véc tơ điện cảm" source={S}>
            <UL
              items={[
                String.raw`Đường sức: tiếp tuyến trùng phương $\vec E$. **Không khép kín**: đi ra từ điện tích dương, kết thúc ở điện tích âm (hoặc vô cực); không cắt nhau.`,
                String.raw`Qua mặt phân cách hai điện môi $E$ đổi đột ngột, nên dùng **véc tơ điện cảm** $\vec D = \varepsilon\varepsilon_0\vec E$ (C/m²), không phụ thuộc môi trường. Điện tích điểm: $D = \frac{|q|}{4\pi r^2}$.`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Định lý O–G" source={S}>
            <MD>{String.raw`\Phi_e = \oint_S\vec D\cdot d\vec S = \sum_{\text{trong }S} q_i, \qquad \text{dạng vi phân: } \operatorname{div}\vec D = \rho`}</MD>
            <T>{String.raw`Pháp tuyến hướng ra ngoài. Điện thông qua mặt kín chỉ phụ thuộc điện tích **bên trong**, không phụ thuộc hình dạng mặt hay vị trí điện tích; mặt kín không bao điện tích nào thì $\Phi_e = 0$.`}</T>
          </Box>
          <Box kind="formula" title="Cách dùng O–G cho hệ đối xứng" source={S}>
            <UL
              ordered
              items={[
                "Nhận ra đối xứng: cầu, trụ hoặc phẳng.",
                String.raw`Chọn mặt Gauss đi qua điểm cần tính, trên đó $D$ có cùng độ lớn và song song (hoặc vuông góc) với pháp tuyến.`,
                String.raw`Tính $\oint D\,dS = D \cdot S_{\text{Gauss}}$ và cho bằng điện tích bên trong; suy ra $E = \frac{D}{\varepsilon\varepsilon_0}$.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Kết quả quan trọng" source={S}>
            <MD>{String.raw`\begin{array}{l|l|l}
& r < R & r \ge R \\ \hline
\text{Mặt cầu tích điện đều } Q & E = 0 & E = \dfrac{Q}{4\pi\varepsilon\varepsilon_0 r^2} \\[6pt]
\text{Khối cầu tích điện đều } Q & E = \dfrac{Qr}{4\pi\varepsilon\varepsilon_0 R^3} & E = \dfrac{Q}{4\pi\varepsilon\varepsilon_0 r^2}
\end{array}`}</MD>
            <T>{String.raw`Mặt phẳng vô hạn mật độ $\sigma$: $E = \frac{\sigma}{2\varepsilon\varepsilon_0}$, đều, không phụ thuộc khoảng cách. Hai mặt phẳng song song tích điện $\pm\sigma$: giữa hai mặt $E = \frac{\sigma}{\varepsilon\varepsilon_0}$, bên ngoài $E = 0$ (đây là tụ phẳng ở chương 8).`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "dien-the",
      part: 1,
      kicker: "Mục 7.5–7.6 · Điện thế",
      title: "Điện thế, hiệu điện thế, mặt đẳng thế",
      navTitle: "7.5–7.6 Điện thế",
      body: (
        <>
          <Box kind="theorem" title="Trường tĩnh điện là trường thế" source={S}>
            <MD>{String.raw`A_{MN} = \frac{qq_0}{4\pi\varepsilon\varepsilon_0 r_M} - \frac{qq_0}{4\pi\varepsilon\varepsilon_0 r_N}, \qquad \oint\vec E\cdot d\vec s = 0`}</MD>
            <T>{String.raw`Công không phụ thuộc đường đi; **lưu số** của $\vec E$ tĩnh dọc đường cong kín bằng $0$. Thế năng của $q_0$ trong trường của $q$ (gốc ở vô cực): $W = \frac{qq_0}{4\pi\varepsilon\varepsilon_0 r}$.`}</T>
          </Box>
          <Box kind="def" title="Điện thế, hiệu điện thế" source={S}>
            <MD>{String.raw`V = \frac{W}{q_0}, \qquad V = \frac{q}{4\pi\varepsilon\varepsilon_0 r}, \qquad V = \sum V_i, \qquad A_{MN} = q_0(V_M - V_N)`}</MD>
            <T>{String.raw`Điện thế là đại lượng **vô hướng, có dấu**: cộng đại số, không cộng véc tơ. $V_M$ bằng công dịch chuyển một đơn vị điện tích dương từ $M$ ra vô cực.`}</T>
          </Box>
          <Box kind="theorem" title="Liên hệ $\vec E$ và $V$">
            <MD>{String.raw`\vec E = -\operatorname{grad}V, \qquad E_s = -\frac{dV}{ds}, \qquad \text{điện trường đều: } U = V_1 - V_2 = Ed`}</MD>
            <UL
              items={[
                "**Mặt đẳng thế**: quỹ tích các điểm cùng điện thế; đường sức luôn **vuông góc** với mặt đẳng thế.",
                String.raw`$\vec E$ hướng theo chiều **giảm** điện thế. Dịch chuyển điện tích trên một mặt đẳng thế thì công bằng $0$.`,
              ]}
            />
          </Box>
          <Box kind="trap" title="$\vec E = 0$ không có nghĩa là $V = 0$ (và ngược lại)">
            <T>{String.raw`Tại trung điểm hai điện tích **bằng nhau cùng dấu**: $\vec E = 0$ nhưng $V = 2k\frac{q}{r} \neq 0$. Tại trung điểm hai điện tích **trái dấu** bằng nhau: $V = 0$ nhưng $\vec E \neq 0$ (câu 45 phía dưới).`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Ví dụ trên slide",
      title: "Lực Coulomb, điện trường, điện thế",
      navTitle: "Ví dụ trên slide",
      body: (
        <>
          <Bai
            title="Ví dụ 1 · lực tổng hợp lên một điện tích"
            source={S}
            problem={String.raw`$q_1 = 3\,\mu$C, $q_2 = -2\,\mu$C, $q_3 = -6\,\mu$C đặt tại $A$, $B$, $C$ với $AB = 3$ cm, $AC = 4$ cm, $BC = 5$ cm (chân không). Tìm lực điện lên $q_2$.`}
            steps={[
              ["Tam giác vuông tại $A$", String.raw`$3^2 + 4^2 = 5^2$. Đặt $A(0, 0)$, $B(3, 0)$, $C(0, 4)$ (cm).`],
              ["Từng lực", String.raw`$F_{12} = 9 \cdot 10^9\frac{3 \cdot 2 \cdot 10^{-12}}{0{,}03^2} = 60$ N, **hút** về $A$. $F_{32} = 9 \cdot 10^9\frac{6 \cdot 2 \cdot 10^{-12}}{0{,}05^2} = 43{,}2$ N, **đẩy** theo hướng $\overrightarrow{CB} = (0{,}6;\,-0{,}8)$.`],
              ["Cộng véc tơ", String.raw`$F_x = -60 + 43{,}2 \cdot 0{,}6 = -34{,}08$ N; $F_y = -43{,}2 \cdot 0{,}8 = -34{,}56$ N. $F = \sqrt{F_x^2 + F_y^2} \approx 48{,}5$ N.`],
            ]}
            answer="$F \approx 48{,}5$ N, hướng xuống chéo về phía $A$ (gần 45°)"
          />
          <Bai
            title="Ví dụ 2 · cường độ, điện thế và công"
            source={S}
            problem={String.raw`$q_1 = 8 \cdot 10^{-8}$ C tại $M$, $q_2 = -3 \cdot 10^{-8}$ C tại $N$, $MN = 10$ cm (không khí). $MA = 9$ cm, $NA = 7$ cm; $B$ nằm trên $MN$ với $MB = 4$ cm, $NB = 6$ cm; $q_0 = 5 \cdot 10^{-10}$ C. Tính $E$, $V$ tại $A$, $B$ và công dịch chuyển $q_0$ từ $A$ đến $B$.`}
            steps={[
              ["$E_B$: hai véc tơ cùng chiều", String.raw`$E_1 = \frac{9 \cdot 10^9 \cdot 8 \cdot 10^{-8}}{0{,}04^2} = 4{,}5 \cdot 10^5$ V/m (ra xa $M$, tức hướng về $N$); $E_2 = \frac{270}{0{,}06^2} = 7{,}5 \cdot 10^4$ V/m (hướng vào $q_2$, cũng về $N$). $E_B = 5{,}25 \cdot 10^5$ V/m.`],
              ["$E_A$: hai véc tơ lệch góc", String.raw`$E_1 = \frac{720}{0{,}09^2} \approx 8{,}89 \cdot 10^4$, $E_2 = \frac{270}{0{,}07^2} \approx 5{,}51 \cdot 10^4$ V/m. Trong tam giác $MAN$: $\cos\hat A = \frac{81 + 49 - 100}{2 \cdot 9 \cdot 7} \approx 0{,}238$. Góc giữa $\vec E_1$ (hướng ra xa $M$) và $\vec E_2$ (hướng về $N$) là $180° - \hat A$, nên $E_A = \sqrt{E_1^2 + E_2^2 - 2E_1E_2\cos\hat A} \approx 9{,}28 \cdot 10^4$ V/m.`],
              ["Điện thế: cộng đại số", String.raw`$V_A = 9 \cdot 10^9\big(\frac{8 \cdot 10^{-8}}{0{,}09} - \frac{3 \cdot 10^{-8}}{0{,}07}\big) \approx 4143$ V; $V_B = 9 \cdot 10^9\big(\frac{8 \cdot 10^{-8}}{0{,}04} - \frac{3 \cdot 10^{-8}}{0{,}06}\big) = 13\,500$ V.`],
              ["Công", String.raw`$A_{AB} = q_0(V_A - V_B) = 5 \cdot 10^{-10}(4143 - 13\,500) \approx -4{,}68 \cdot 10^{-6}$ J (âm: phải tốn công đưa $q_0$ lại gần $q_1$).`],
            ]}
            answer="$E_A \approx 9{,}28 \cdot 10^4$ V/m, $E_B = 5{,}25 \cdot 10^5$ V/m; $V_A \approx 4143$ V, $V_B = 13\,500$ V; $A \approx -4{,}68\ \mu$J"
          />
          <Bai
            title="Ví dụ 3 · đĩa tròn tích điện đều"
            source={S}
            problem={String.raw`Đĩa bán kính $R = 8$ cm, $\sigma = 10^{-3}$ C/m². Tìm $E$ trên trục cách tâm $h = 6$ cm; xét các giới hạn $h \to 0$ và $h \gg R$.`}
            steps={[
              ["Chia đĩa thành vành khăn", String.raw`Vành bán kính $x$, bề rộng $dx$: $dq = \sigma 2\pi x\,dx$. Thành phần ngang triệt tiêu theo đối xứng; thành phần dọc trục cộng lại:`],
              ["Tích phân", String.raw`$$E = \frac{\sigma h}{2\varepsilon_0}\int_0^R\frac{x\,dx}{(x^2 + h^2)^{3/2}} = \frac{\sigma}{2\varepsilon_0}\Big(1 - \frac{h}{\sqrt{h^2 + R^2}}\Big)$$`],
              ["Thay số", String.raw`$\frac{h}{\sqrt{h^2 + R^2}} = \frac{6}{10}$, nên $E = \frac{10^{-3}}{2 \cdot 8{,}86 \cdot 10^{-12}} \cdot 0{,}4 \approx 2{,}26 \cdot 10^7$ V/m.`],
              ["Hai giới hạn", String.raw`$h \to 0$: $E \to \frac{\sigma}{2\varepsilon_0}$, đúng công thức mặt phẳng vô hạn. $h \gg R$: $1 - \frac{h}{\sqrt{h^2 + R^2}} \approx \frac{R^2}{2h^2}$, nên $E \approx \frac{\sigma\pi R^2}{4\pi\varepsilon_0h^2} = \frac{Q}{4\pi\varepsilon_0h^2}$: điện tích điểm.`],
            ]}
            answer="$E \approx 2{,}26 \cdot 10^7$ V/m"
          />
        </>
      ),
    },
    {
      id: "trac-nghiem",
      part: 2,
      kicker: "Ngân hàng trắc nghiệm · Chương 7, 8, 9",
      title: "Câu 37, 40, 45",
      navTitle: "Ngân hàng: câu 37, 40, 45",
      body: (
        <>
          <Bai
            title="Câu 37 · cường độ điện trường của điện tích điểm"
            source={NH}
            problem={String.raw`$q = 5$ nC đặt tại $O$ trong chân không. Tại $P$ cách $O$ $15$ cm, $E$ bằng`}
            opts={["300 V/m", "150 V/m", "600 V/m", "2000 V/m"]}
            steps={[["Thay số", String.raw`$E = 9 \cdot 10^9 \cdot \frac{5 \cdot 10^{-9}}{0{,}15^2} = \frac{45}{0{,}0225} = 2000$ V/m. (Quên bình phương $r$ ra $300$ V/m, phương án A.)`]]}
            answer="Chọn D"
          />
          <Bai
            title="Câu 40 · hướng của điện trường tổng hợp"
            source={NH}
            problem={String.raw`Hai điện tích $q = -10$ nC tại $A(-3; 0)$ và $B(3; 0)$ (cm). $\vec E$ tại $M(0; 4)$ hướng`}
            opts={["Theo chiều dương trục $x$", "Theo chiều âm trục $x$", "Theo chiều dương trục $y$", "Theo chiều âm trục $y$"]}
            steps={[
              ["Điện tích âm: $\\vec E$ hướng vào điện tích", String.raw`$\vec E_A$ hướng từ $M$ về $A$, $\vec E_B$ hướng từ $M$ về $B$, cùng độ lớn.`],
              ["Đối xứng", String.raw`Thành phần $x$ triệt tiêu, thành phần $y$ đều hướng xuống trục $x$.`],
            ]}
            answer="Chọn D"
          />
          <Bai
            title="Câu 45 · trung điểm hai điện tích trái dấu"
            source={NH}
            problem={String.raw`$q_1 = 8$ nC, $q_2 = -8$ nC tại $A$, $B$ cách nhau $10$ cm (chân không). Độ lớn $\vec E$ tại trung điểm $M$ của $AB$ là`}
            opts={["5,76·10⁴ V/m", "7,2·10⁴ V/m", "8,85·10⁵ V/m", "0 V/m"]}
            steps={[["Hai véc tơ cùng chiều (từ $A$ sang $B$)", String.raw`$E = 2 \cdot 9 \cdot 10^9 \cdot \frac{8 \cdot 10^{-9}}{0{,}05^2} = 5{,}76 \cdot 10^4$ V/m. Phương án D là nhầm với điện thế (tại $M$ thì $V = 0$).`]]}
            answer="Chọn A"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · ngân hàng trắc nghiệm",
      title: "Quiz Chương 7",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c7-q1", "Phát biểu nào **sai**?",
              ["Trường tĩnh điện là dạng vật chất tồn tại quanh điện tích đứng yên", "$\\vec E$ đặc trưng cho điện trường về phương diện tác dụng lực", "Đường sức điện trường là các đường cong kín", "Trong điện trường đều, đường sức là các đường thẳng song song cách đều"],
              2, "Đường sức tĩnh điện hở: bắt đầu ở điện tích dương, kết thúc ở điện tích âm."),
            q("vl1-c7-q2", "Điện tích **âm** đặt tại $O$. $\\vec E$ tại điểm $M$ trên trục $Oy$ hướng",
              ["Theo trục $x$ về phía $O$", "Theo trục $x$ ra xa $O$", "Theo trục $y$ ra xa $O$", "Theo trục $y$ về phía $O$"],
              3, "Điện tích âm: $\\vec E$ hướng vào điện tích."),
            q("vl1-c7-q3", "$q_1 = -5$ nC tác dụng lên $q_2 = 10$ nC lực $15$ mN hướng lên. Lực $q_2$ tác dụng lên $q_1$",
              ["7,5 mN, hướng lên", "7,5 mN, hướng xuống", "15 mN, hướng xuống", "30 mN, hướng xuống"],
              2, "Định luật III Newton: cùng độ lớn, ngược chiều, dù hai điện tích khác độ lớn."),
            q("vl1-c7-q4", "Điện tích $q = 5\\ \\mu$C đặt trong điện trường $E = 3000$ V/m chịu lực",
              ["$15 \\cdot 10^3$ N", "$15 \\cdot 10^{-3}$ N", "600 N", "$6 \\cdot 10^{-3}$ N"],
              1, "$F = |q|E = 5 \\cdot 10^{-6} \\cdot 3000$."),
            q("vl1-c7-q5", "Điện thông qua một mặt kín **không** bao điện tích nào thì",
              ["Dương", "Âm", "Bằng 0", "Phụ thuộc hình dạng mặt"],
              2, "Bao nhiêu đường sức đi vào thì bấy nhiêu đi ra (định lý O–G)."),
            q("vl1-c7-q6", "Bên trong một mặt cầu tích điện đều trên bề mặt thì",
              ["$E = 0$", "$E$ tăng tuyến tính theo $r$", "$E$ giảm theo $1/r^2$", "$E$ bằng giá trị trên mặt cầu"],
              0, "Mặt Gauss bên trong không chứa điện tích. (Khối cầu tích điện đều thì $E \\sim r$ bên trong.)"),
          ]}
        />
      ),
    },
  ],
};
