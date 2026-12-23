import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, NH, SLIDE } from "./bai";

/** Chương 8 theo slide `Phys1-Ch8S.pdf` của cô Tô Thị Thảo. */
const S = SLIDE("Chương 8");

export const vl8: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-8",
  number: 8,
  title: "Vật dẫn",
  sections: [
    {
      id: "can-bang",
      part: 1,
      kicker: "Mục 8.1–8.2 · Cân bằng tĩnh điện, điện hưởng",
      title: "Vật dẫn cân bằng tĩnh điện và hiện tượng điện hưởng",
      navTitle: "8.1–8.2 Vật dẫn, điện hưởng",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Mọi tính chất của vật dẫn đều suy ra từ **một** điều kiện: $\vec E_{\text{trong}} = 0$. Từ đó có ngay vật dẫn đẳng thế (vì $\int\vec E\cdot d\vec s = 0$) và điện tích nằm trên mặt (dùng định lý O–G). Nắm logic này thì không phải học thuộc từng tính chất.`}</T>
          </Box>
          <Box kind="def" title="Điều kiện cân bằng tĩnh điện" source={S}>
            <UL
              items={[
                String.raw`Bên trong vật dẫn: $\vec E_{\text{trong}} = 0$.`,
                String.raw`Trên mặt vật dẫn: thành phần tiếp tuyến $E_t = 0$, tức $\vec E = \vec E_n$, đường sức **vuông góc** mặt vật dẫn.`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Tính chất" source={S}>
            <UL
              items={[
                "Vật dẫn là **khối đẳng thế**; mặt vật dẫn là mặt đẳng thế.",
                "Điện tích chỉ phân bố trên **bề mặt**; bên trong (kể cả phần rỗng và thành trong của vật dẫn rỗng) không có điện tích, điện trường bằng 0.",
                "Điện tích tập trung ở chỗ **lồi, mũi nhọn**; chỗ lõm, hốc hầu như không có. Ứng dụng: hiệu ứng mũi nhọn, cột thu lôi, lồng Faraday, máy Van de Graaff.",
              ]}
            />
          </Box>
          <Box kind="def" title="Điện hưởng" source={S}>
            <T>{String.raw`Đặt vật dẫn trung hòa $B$ gần vật mang điện $A$: electron tự do dịch chuyển ngược chiều $\vec E_0$, tạo điện trường phụ $\vec E'$ triệt tiêu $\vec E_0$ bên trong $B$ (mất khoảng $10^{-16}$ s). **Định lý các phần tử tương ứng**: điện tích cảm ứng trên hai phần tử tương ứng bằng nhau về độ lớn, trái dấu.`}</T>
            <UL
              items={[
                String.raw`**Điện hưởng một phần**: chỉ một phần đường sức của $A$ tới $B$, $|q'| < |q|$.`,
                String.raw`**Điện hưởng toàn phần**: $B$ bao kín $A$, $|q'| = |q|$. Đây là cấu tạo của tụ điện.`,
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "tu-dien",
      part: 1,
      kicker: "Mục 8.3 · Điện dung, tụ điện",
      title: "Điện dung và tụ điện",
      navTitle: "8.3 Tụ điện",
      body: (
        <>
          <Box kind="def" title="Điện dung" source={S}>
            <MD>{String.raw`\text{Vật dẫn cô lập: } C = \frac{Q}{V}, \qquad \text{tụ điện: } C = \frac{Q}{U}\ \ (\text{F})`}</MD>
            <T>{String.raw`Quả cầu trong chân không: $C = 4\pi\varepsilon_0R$. Muốn $C = 1$ F thì $R = 9 \cdot 10^9$ m, khoảng $1500$ lần bán kính Trái Đất: fara là đơn vị rất lớn, thực tế dùng $\mu$F, nF, pF.`}</T>
          </Box>
          <Box kind="formula" title="Điện dung các loại tụ" source={S}>
            <MD>{String.raw`\begin{array}{l|l}
\text{Tụ phẳng (diện tích } S\text{, khoảng cách } d) & C = \dfrac{\varepsilon_0\varepsilon S}{d} \\[8pt]
\text{Tụ cầu } (R_1 > R_2) & C = \dfrac{4\pi\varepsilon_0\varepsilon R_1R_2}{R_1 - R_2} \\[8pt]
\text{Tụ trụ dài } L\ (R_1 < R_2) & C = \dfrac{2\pi\varepsilon_0\varepsilon L}{\ln(R_2/R_1)}
\end{array}`}</MD>
            <T>{String.raw`Khi khoảng cách giữa hai bản rất nhỏ so với bán kính, tụ cầu và tụ trụ đều trở về công thức tụ phẳng $\frac{\varepsilon_0\varepsilon S}{d}$.`}</T>
          </Box>
          <Box kind="formula" title="Ghép tụ" source={S}>
            <MD>{String.raw`\text{Song song: } C = \sum C_i,\ \ U \text{ như nhau} \qquad\quad \text{Nối tiếp: } \frac{1}{C} = \sum\frac{1}{C_i},\ \ Q \text{ như nhau}`}</MD>
          </Box>
          <Box kind="trap" title="Ngược với điện trở">
            <T>{String.raw`Tụ ghép **song song** thì cộng thẳng, ghép **nối tiếp** thì cộng nghịch đảo: đúng ngược với điện trở. Ghép nối tiếp làm điện dung **nhỏ hơn** tụ nhỏ nhất.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "nang-luong",
      part: 1,
      kicker: "Mục 8.4 · Năng lượng điện trường",
      title: "Năng lượng điện trường",
      navTitle: "8.4 Năng lượng",
      body: (
        <>
          <Box kind="formula" title="Năng lượng tương tác" source={S}>
            <MD>{String.raw`\text{Hệ điện tích điểm: } W = \frac{1}{2}\sum q_iV_i, \qquad \text{vật dẫn: } W = \frac{1}{2}QV = \frac{1}{2}CV^2 = \frac{Q^2}{2C}`}</MD>
          </Box>
          <Box kind="formula" title="Năng lượng tụ điện" source={S}>
            <MD>{String.raw`W = \frac{1}{2}QU = \frac{1}{2}CU^2 = \frac{Q^2}{2C}`}</MD>
            <T>{String.raw`Ví dụ máy khử rung tim trên slide: $C = 70\,\mu$F nạp $U = 5000$ V có $W = \frac{1}{2} \cdot 70 \cdot 10^{-6} \cdot 5000^2 = 875$ J.`}</T>
          </Box>
          <Box kind="theorem" title="Mật độ năng lượng" source={S}>
            <MD>{String.raw`w_e = \frac{1}{2}\varepsilon_0\varepsilon E^2 = \frac{1}{2}ED = \frac{D^2}{2\varepsilon_0\varepsilon}, \qquad W = \int_V w_e\,dV`}</MD>
            <T>{String.raw`Suy từ tụ phẳng: $W = \frac{1}{2}\frac{\varepsilon_0\varepsilon S}{d}(Ed)^2 = \frac{1}{2}\varepsilon_0\varepsilon E^2(Sd)$. Ý nghĩa: năng lượng **định xứ trong điện trường**, không phải trên các bản.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Ví dụ trên slide và ngân hàng",
      title: "Điện dung, điện thế, chuyển động trong tụ",
      navTitle: "Bài tập chương 8",
      body: (
        <>
          <Bai
            title="Ví dụ 1 · điện tích hai quả cầu"
            source={S}
            problem={String.raw`Hai quả cầu kim loại bán kính $r = 2{,}5$ cm, đặt cách nhau $a = 1$ m, điện thế $+1200$ V và $-1200$ V. Tính điện tích mỗi quả.`}
            steps={[
              ["Coi gần đúng là cô lập ($a \\gg r$)", String.raw`$q = 4\pi\varepsilon_0rV = \frac{0{,}025 \cdot 1200}{9 \cdot 10^9} \approx 3{,}3 \cdot 10^{-9}$ C.`],
              ["Kể cả ảnh hưởng quả kia", String.raw`Quả thứ nhất có điện thế do chính nó và do quả $-q$ ở cách $a$: $V = kq\big(\frac{1}{r} - \frac{1}{a}\big)$, nên $q = \frac{1200}{9 \cdot 10^9(40 - 1)} \approx 3{,}4 \cdot 10^{-9}$ C.`],
            ]}
            answer="$q \approx \pm 3{,}4 \cdot 10^{-9}$ C"
          />
          <Bai
            title="Ví dụ 2 · hai mặt cầu đồng tâm cùng mật độ"
            source={S}
            problem={String.raw`Hai mặt cầu kim loại đồng tâm bán kính $5$ cm và $10$ cm tích điện cùng mật độ mặt $\sigma$. Đưa $1$ C từ vô cực vào tâm tốn công $100$ J. Tìm tổng điện tích.`}
            steps={[
              ["Công bằng điện thế ở tâm", String.raw`$A = qV_O$ với $q = 1$ C, nên $V_O = 100$ V. Điện thế tại tâm mặt cầu bằng điện thế trên mặt: $V_O = \frac{q_1}{4\pi\varepsilon_0R_1} + \frac{q_2}{4\pi\varepsilon_0R_2}$.`],
              ["Thay $q_i = 4\\pi R_i^2\\sigma$", String.raw`$V_O = \frac{\sigma(R_1 + R_2)}{\varepsilon_0} \Rightarrow \sigma = \frac{8{,}86 \cdot 10^{-12} \cdot 100}{0{,}15} \approx 5{,}9 \cdot 10^{-9}$ C/m².`],
              ["Tổng điện tích", String.raw`$Q = 4\pi\sigma(R_1^2 + R_2^2) = 4\pi \cdot 5{,}9 \cdot 10^{-9} \cdot 0{,}0125 \approx 9{,}3 \cdot 10^{-10}$ C.`],
            ]}
            answer="$Q \approx 9{,}3 \cdot 10^{-10}$ C"
          />
          <Bai
            title="Ví dụ 3 · electron bay qua tụ phẳng"
            source={S}
            problem={String.raw`Electron được gia tốc bởi $U_0 = 5000$ V rồi bay vào giữa tụ phẳng, vuông góc với điện trường. Bản dài $l = 5$ cm, cách nhau $d = 1$ cm. Hiệu điện thế nhỏ nhất đặt vào tụ để electron không bay ra được là bao nhiêu?`}
            steps={[
              ["Vận tốc vào tụ", String.raw`$\frac{mv_0^2}{2} = eU_0$.`],
              ["Chuyển động giống ném ngang", String.raw`Ngang đều: $t = \frac{l}{v_0}$. Dọc: gia tốc $a = \frac{eU}{md}$, độ lệch $y = \frac{1}{2}at^2 = \frac{eUl^2}{2mdv_0^2} = \frac{Ul^2}{4dU_0}$.`],
              ["Điều kiện chạm bản", String.raw`Electron vào ở giữa nên chạm bản khi $y \ge \frac{d}{2}$: $U \ge \frac{2d^2U_0}{l^2} = \frac{2 \cdot 10^{-4} \cdot 5000}{25 \cdot 10^{-4}} = 400$ V.`],
            ]}
            answer="$U_{min} = 400$ V (kết quả không phụ thuộc $e$, $m$)"
          />
          <Bai
            title="Câu 63 · điện trường ngoài quả cầu vật dẫn"
            source={NH}
            problem={String.raw`Quả cầu vật dẫn bán kính $0{,}3$ m tích điện đều, $\sigma = 9 \cdot 10^{-7}$ C/m². Độ lớn $E$ tại điểm cách tâm $0{,}5$ m là`}
            opts={["1455,0 V/m", "36568,8 V/m", "60948,1 V/m", "16167,0 V/m"]}
            steps={[
              ["Ngoài mặt cầu coi như điện tích điểm", String.raw`$Q = 4\pi R^2\sigma$ nên $E = \frac{Q}{4\pi\varepsilon_0r^2} = \frac{\sigma R^2}{\varepsilon_0r^2}$.`],
              ["Thay số", String.raw`$E = \frac{9 \cdot 10^{-7} \cdot 0{,}09}{8{,}86 \cdot 10^{-12} \cdot 0{,}25} \approx 36\,569$ V/m (đáp án dùng $\varepsilon_0 = 8{,}86 \cdot 10^{-12}$ như slide; lấy $k = 9 \cdot 10^9$ ra $36\,644$ V/m, vẫn chọn B).`],
            ]}
            answer="Chọn B"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · ngân hàng trắc nghiệm",
      title: "Quiz Chương 8",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c8-q1", "Kết luận nào **không đúng** về vật dẫn tích điện? (câu 47)",
              ["Điện tích chỉ phân bố trên bề mặt", "Trong lòng vật dẫn điện trường bằng không", "Mật độ điện lớn nhất ở chỗ lồi", "Cả trong và ngoài vật dẫn điện trường đều bằng không"],
              3, "Bên ngoài, sát mặt vật dẫn có $E = E_n \\neq 0$."),
            q("vl1-c8-q2", "Phát biểu nào **sai** về vật dẫn mang điện? (câu 30)",
              ["Vật dẫn cân bằng tĩnh điện là vật đẳng thế", "Điện thế tại mọi điểm trên bề mặt khác nhau", "Điện tích chỉ phân bố trên bề mặt", "Phân bố điện tích trên mặt phụ thuộc hình dạng vật"],
              1, "Mặt vật dẫn là mặt đẳng thế."),
            q("vl1-c8-q3", "Đường sức của quả cầu vật dẫn tích điện dương là các đường thẳng (câu 12)",
              ["Xuất phát từ bề mặt, đối xứng qua tâm", "Xuất phát từ tâm, xuyên ra ngoài", "Xuất phát từ tâm, kết thúc ở bề mặt", "Xuất phát từ bề mặt, kết thúc ở tâm"],
              0, "Bên trong $E = 0$ nên không có đường sức; điện tích nằm trên mặt."),
            q("vl1-c8-q4", "Ba tụ $2\\ \\mu$F, $3\\ \\mu$F, $6\\ \\mu$F ghép nối tiếp. Điện dung bộ tụ là",
              ["$11\\ \\mu$F", "$1\\ \\mu$F", "$2\\ \\mu$F", "$0{,}5\\ \\mu$F"],
              1, "$\\frac{1}{C} = \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = 1$."),
            q("vl1-c8-q5", "Giữ nguyên hiệu điện thế, tăng khoảng cách hai bản tụ phẳng lên gấp đôi thì năng lượng tụ",
              ["Tăng 2 lần", "Giảm 2 lần", "Tăng 4 lần", "Không đổi"],
              1, "$C$ giảm 2 lần, $W = \\frac{1}{2}CU^2$ giảm 2 lần."),
            q("vl1-c8-q6", "Mật độ năng lượng điện trường tỉ lệ với",
              ["$E$", "$E^2$", "$1/E$", "$\\sqrt{E}$"],
              1, "$w_e = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2$."),
          ]}
        />
      ),
    },
  ],
};
