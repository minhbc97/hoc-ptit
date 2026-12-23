import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, NH, SLIDE } from "./bai";

/** Chương 10 theo slide `Phys1-Ch10S.pdf` của cô Tô Thị Thảo. */
const S = SLIDE("Chương 10");

export const vl10: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-10",
  number: 10,
  title: "Từ trường của dòng điện không đổi",
  sections: [
    {
      id: "biot-savart",
      part: 1,
      kicker: "Mục 10.1–10.2 · Định luật Ampère, cảm ứng từ",
      title: "Định luật Biot–Savart–Laplace",
      navTitle: "10.1–10.2 Biot–Savart",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương 10 đi song song với chương 7. Đặt hai chương cạnh nhau: điện tích điểm $\leftrightarrow$ phần tử dòng $I\,d\vec l$; Coulomb $\leftrightarrow$ Biot–Savart; $\vec E$, $\vec D$ $\leftrightarrow$ $\vec B$, $\vec H$; O–G điện $\leftrightarrow$ O–G từ; lưu số $\oint\vec E\,d\vec l = 0$ $\leftrightarrow$ định lý Ampère $\oint\vec H\,d\vec l = \sum I$. Học theo cặp sẽ nhớ gấp đôi.`}</T>
          </Box>
          <Box kind="def" title="Từ trường" source={S}>
            <T>{String.raw`Tương tác giữa các dòng điện (Ampère) và giữa dòng điện với nam châm (Oersted) là **tương tác từ**. Từ trường là khoảng không gian bao quanh dòng điện và nam châm, qua đó có lực từ. $\mu_0 = 4\pi \cdot 10^{-7}$ H/m là hằng số từ, $\mu$ là độ từ thẩm của môi trường.`}</T>
          </Box>
          <Box kind="theorem" title="Định luật Biot–Savart–Laplace" source={S}>
            <MD>{String.raw`d\vec B = \frac{\mu_0\mu}{4\pi}\frac{I\,d\vec l \wedge \vec r}{r^3}, \qquad dB = \frac{\mu_0\mu}{4\pi}\frac{I\,dl\sin\theta}{r^2}\ \ (\text{T})`}</MD>
            <T>{String.raw`$d\vec B$ vuông góc với mặt phẳng chứa $I\,d\vec l$ và điểm khảo sát; chiều theo quy tắc bàn tay phải (cái vặn nút chai). Chồng chất: $\vec B = \int d\vec B$, $\vec B = \sum\vec B_i$. **Cường độ từ trường** $\vec H = \frac{\vec B}{\mu_0\mu}$ (A/m) không phụ thuộc môi trường, giống vai trò của $\vec D$.`}</T>
          </Box>
          <Box kind="formula" title="Ba kết quả phải thuộc" source={S}>
            <UL
              items={[
                String.raw`**Đoạn dây thẳng**, cách điểm khảo sát $a$: $B = \frac{\mu_0\mu I}{4\pi a}(\cos\theta_1 - \cos\theta_2)$. Dây **dài vô hạn**: $B = \frac{\mu_0\mu I}{2\pi a}$, $H = \frac{I}{2\pi a}$.`,
                String.raw`**Dòng điện tròn** bán kính $R$, tại điểm trên trục cách tâm $h$: $B = \frac{\mu_0\mu IR^2}{2(R^2 + h^2)^{3/2}}$; tại tâm: $B = \frac{\mu_0\mu I}{2R}$.`,
                String.raw`**Điện tích chuyển động**: $\vec B = \frac{\mu_0\mu}{4\pi}\frac{q\vec v \wedge \vec r}{r^3}$ (điện tích âm thì $\vec B$ đổi chiều).`,
              ]}
            />
            <T>{String.raw`**Mômen từ** của dòng điện kín: $\vec p_m = I\vec S$ (chiều $\vec n$ theo vặn nút chai thuận chiều dòng). Trên trục dòng tròn ở xa: $\vec B = \frac{\mu_0\mu}{2\pi}\frac{\vec p_m}{r^3}$, đúng dạng lưỡng cực.`}</T>
          </Box>
          <Box kind="trap" title="Góc $\theta_1$, $\theta_2$ trong công thức đoạn dây">
            <T>{String.raw`$\theta_1$, $\theta_2$ là góc giữa **chiều dòng điện** và các tia nối hai đầu dây tới điểm khảo sát. Điểm nằm trên đường thẳng chứa dây thì $\sin\theta = 0$, $B = 0$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "tu-thong-ampere",
      part: 1,
      kicker: "Mục 10.3–10.4 · Từ thông, định lý Ampère",
      title: "Từ thông, định lý O–G cho từ trường, định lý Ampère",
      navTitle: "10.3–10.4 Định lý Ampère",
      body: (
        <>
          <Box kind="def" title="Đường cảm ứng từ và từ thông" source={S}>
            <UL
              items={[
                String.raw`Đường cảm ứng từ là **đường cong kín** (khác đường sức điện), không cắt nhau.`,
                String.raw`Từ thông: $\Phi_m = \int_S\vec B\cdot d\vec S$; từ trường đều vuông góc mặt phẳng: $\Phi_m = BS$. Đơn vị Wb; $1\ \text{T} = 1\ \text{Wb/m}^2$.`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Định lý O–G cho từ trường" source={S}>
            <MD>{String.raw`\oint_S\vec B\cdot d\vec S = 0 \qquad \Longleftrightarrow \qquad \operatorname{div}\vec B = 0`}</MD>
            <T>{String.raw`Không tồn tại "từ tích": từ trường có tính **xoáy**.`}</T>
          </Box>
          <Box kind="theorem" title="Định lý Ampère về dòng điện toàn phần" source={S}>
            <MD>{String.raw`\oint_{(C)}\vec H\cdot d\vec l = \sum_i I_i`}</MD>
            <T>{String.raw`Tổng **đại số** các dòng xuyên qua diện tích giới hạn bởi $(C)$; dòng dương khi chiều đi của $(C)$ và chiều dòng theo quy tắc vặn nút chai. Vế phải khác $0$ nên từ trường **không phải trường thế** (so với $\oint\vec E\,d\vec l = 0$).`}</T>
          </Box>
          <Box kind="formula" title="Ứng dụng" source={S}>
            <UL
              items={[
                String.raw`**Cuộn dây hình xuyến** $n$ vòng, bên trong ở bán kính $R$: $H \cdot 2\pi R = nI \Rightarrow B = \frac{\mu_0\mu nI}{2\pi R}$; bên ngoài $B = 0$.`,
                String.raw`**Ống dây thẳng dài** ($L > 20d$), $n_0$ vòng trên một mét: $B = \mu_0\mu n_0I$, từ trường đều bên trong.`,
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "luc-tu",
      part: 1,
      kicker: "Mục 10.5–10.6 · Lực Ampère, lực Lorentz",
      title: "Tác dụng của từ trường lên dòng điện và hạt mang điện",
      navTitle: "10.5–10.6 Lực từ",
      body: (
        <>
          <Box kind="theorem" title="Lực Ampère" source={S}>
            <MD>{String.raw`d\vec F = I\,d\vec l \wedge \vec B, \qquad dF = IB\,dl\sin\alpha`}</MD>
            <T>{String.raw`Hai dòng thẳng song song dài, cách nhau $d$: lực trên đoạn dài $l$ là $F = \frac{\mu_0\mu I_1I_2l}{2\pi d}$; **cùng chiều hút, ngược chiều đẩy** (ngược với điện tích). Từ đây định nghĩa ampe: $I_1 = I_2 = 1$ A, $d = 1$ m cho $2 \cdot 10^{-7}$ N trên mỗi mét.`}</T>
          </Box>
          <Box kind="theorem" title="Khung dây trong từ trường đều" source={S}>
            <MD>{String.raw`\vec M = \vec p_m \wedge \vec B,\ \ M = p_mB\sin\alpha; \qquad W_m = -\vec p_m\cdot\vec B; \qquad A = I\,\Delta\Phi_m`}</MD>
            <T>{String.raw`Ngẫu lực quay khung cho tới khi $\vec p_m$ cùng hướng $\vec B$ (năng lượng nhỏ nhất). Công của lực từ khi mạch dịch chuyển bằng $I$ nhân độ biến thiên từ thông.`}</T>
          </Box>
          <Box kind="theorem" title="Lực Lorentz" source={S}>
            <MD>{String.raw`\vec F_L = q\vec v \wedge \vec B, \qquad F_L = |q|vB\sin\alpha`}</MD>
            <T>{String.raw`$\vec F_L \perp \vec v$ nên **không sinh công**: tốc độ và động năng không đổi, chỉ hướng thay đổi. Bay vào vuông góc $\vec B$: chuyển động tròn đều với lực Lorentz là lực hướng tâm:`}</T>
            <MD>{String.raw`|q|vB = \frac{mv^2}{R} \ \Rightarrow\ R = \frac{mv}{|q|B}, \qquad T = \frac{2\pi m}{|q|B}\ \ (\text{không phụ thuộc } v)`}</MD>
            <T>{String.raw`Bay xiên góc $\alpha$: chuyển động xoắn ốc, bán kính $\frac{mv\sin\alpha}{|q|B}$, bước $h = v\cos\alpha \cdot T$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Ngân hàng trắc nghiệm · Từ trường",
      title: "Tính cảm ứng từ và lực từ",
      navTitle: "Bài tập ngân hàng",
      body: (
        <>
          <Bai
            title="Câu 54 · tâm vòng dây tròn"
            source={NH}
            problem={String.raw`$I = 10$ A chạy trong vòng dây tròn bán kính $5$ cm, trong không khí. $B$ tại tâm gần đúng bằng`}
            opts={["10⁻⁵ T", "3,14·10⁻⁵ T", "1,26·10⁻⁴ T", "6,28·10⁻⁵ T"]}
            steps={[["Công thức tại tâm", String.raw`$B = \frac{\mu_0I}{2R} = \frac{4\pi \cdot 10^{-7} \cdot 10}{0{,}1} = 4\pi \cdot 10^{-5} \approx 1{,}26 \cdot 10^{-4}$ T.`]]}
            answer="Chọn C"
          />
          <Bai
            title="Câu 62 · đoạn dây hữu hạn"
            source={NH}
            problem={String.raw`Đoạn dây $AB = 1$ m mang $I = 10$ A. $P$ trên trung trực của $AB$ sao cho tam giác $PAB$ đều. $B$ tại $P$ xấp xỉ`}
            opts={["1,15 μT", "1,73 μT", "2,31 μT", "3,46 μT"]}
            steps={[
              ["Khoảng cách và góc", String.raw`$a$ = đường cao tam giác đều $= \frac{\sqrt 3}{2}$ m. Góc tại $A$ và $B$ bằng $60°$, nên $\theta_1 = 60°$, $\theta_2 = 120°$, $\cos\theta_1 - \cos\theta_2 = 1$.`],
              ["Thay số", String.raw`$B = \frac{10^{-7} \cdot 10}{0{,}866} \cdot 1 \approx 1{,}15 \cdot 10^{-6}$ T.`],
            ]}
            answer="Chọn A"
          />
          <Bai
            title="Câu 64 · tam giác vuông cân"
            source={NH}
            problem={String.raw`Đoạn dây $AB = 80$ cm, $I = 12$ A, chân không. $M$ trên trung trực sao cho tam giác $AMB$ vuông cân tại $M$. $B$ tại $M$ xấp xỉ`}
            opts={["4,24·10⁻⁶ T", "6·10⁻⁶ T", "8,49·10⁻⁶ T", "2,67·10⁻⁵ T"]}
            steps={[
              ["Hình học", String.raw`Vuông cân tại $M$: góc tại $A$, $B$ bằng $45°$; khoảng cách $a = \frac{AB}{2} = 0{,}4$ m; $\cos 45° - \cos 135° = \sqrt 2$.`],
              ["Thay số", String.raw`$B = \frac{10^{-7} \cdot 12}{0{,}4} \cdot \sqrt 2 \approx 4{,}24 \cdot 10^{-6}$ T.`],
            ]}
            answer="Chọn A"
          />
          <Bai
            title="Câu 88 · lực Lorentz"
            source={NH}
            problem={String.raw`Electron bay vào từ trường đều $B = 0{,}2$ T với $v_0 = 2 \cdot 10^5$ m/s vuông góc đường sức. Lực từ có độ lớn`}
            opts={["3,2·10⁻¹⁴ N", "6,4·10⁻¹⁴ N", "3,2·10⁻¹⁵ N", "6,4·10⁻¹⁵ N"]}
            steps={[
              ["Thay số", String.raw`$F = |q|vB = 1{,}6 \cdot 10^{-19} \cdot 2 \cdot 10^5 \cdot 0{,}2 = 6{,}4 \cdot 10^{-15}$ N.`],
              ["Mở rộng: bán kính quỹ đạo", String.raw`$R = \frac{mv}{|q|B} = \frac{9{,}1 \cdot 10^{-31} \cdot 2 \cdot 10^5}{1{,}6 \cdot 10^{-19} \cdot 0{,}2} \approx 5{,}7 \cdot 10^{-6}$ m.`],
            ]}
            answer="Chọn D"
          />
          <Box kind="trap" title="Câu 57 trong ngân hàng thiếu dữ kiện">
            <T>{String.raw`Đề cho dòng điện nằm dọc trục $Ox$ (từ $O$ ra vô cực) và điểm $P$ **cũng trên trục $Ox$**. Khi đó $\sin\theta = 0$ ở mọi phần tử, $B = 0$, không có phương án nào đúng. Nếu $P$ nằm trên trục $Oy$ cách $O$ $20$ cm thì $B = \frac{\mu_0I}{4\pi R}(\cos 0 - \cos 90°) = 5 \cdot 10^{-6}$ T (phương án D): nhiều khả năng đề gõ nhầm $Oy$ thành $Ox$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · ngân hàng trắc nghiệm",
      title: "Quiz Chương 10",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c10-q1", "$I = 1$ A trong dây thẳng dài vô hạn (chân không). $B$ tại điểm cách dây $10$ cm là (câu 53)",
              ["$2 \\cdot 10^{-8}$ T", "$4 \\cdot 10^{-6}$ T", "$2 \\cdot 10^{-6}$ T", "$4 \\cdot 10^{-7}$ T"],
              2, "$B = \\frac{\\mu_0I}{2\\pi a} = \\frac{2 \\cdot 10^{-7}}{0{,}1}$."),
            q("vl1-c10-q2", "Dây dẫn mang dòng điện **không** tương tác từ với (câu 10)",
              ["Các điện tích chuyển động", "Nam châm đứng yên", "Các điện tích đứng yên", "Nam châm chuyển động"],
              2, "Lực từ chỉ tác dụng lên điện tích chuyển động ($\\vec F = q\\vec v \\wedge \\vec B$)."),
            q("vl1-c10-q3", "Electron bay vào từ trường đều vuông góc đường sức (bỏ qua trọng lực). Phát biểu đúng (câu 18)",
              ["Quỹ đạo là đường tròn", "Quỹ đạo là đường thẳng", "Động năng tăng dần", "Tốc độ tăng dần"],
              0, "Lực Lorentz vuông góc vận tốc, đóng vai trò lực hướng tâm và không sinh công."),
            q("vl1-c10-q4", "Bắn proton và electron cùng vận tốc ban đầu, vuông góc từ trường đều. Kết luận đúng (câu 19)",
              ["Lực từ lên chúng cùng độ lớn", "Động lượng bằng nhau", "Quỹ đạo cùng bán kính", "Động năng bằng nhau"],
              0, "$F = |q|vB$ như nhau vì $|q| = e$; khối lượng khác nên $p$, $R$, $W_đ$ khác."),
            q("vl1-c10-q5", "Hai dòng điện thẳng song song **cùng chiều** thì",
              ["Đẩy nhau", "Hút nhau", "Không tương tác", "Quay vuông góc nhau"],
              1, "Ngược với điện tích: dòng cùng chiều hút, ngược chiều đẩy."),
            q("vl1-c10-q6", "Phát biểu **không** đúng (câu 5)",
              ["Đường sức của từ trường đều là các đường thẳng song song cách đều", "Từ trường đều có $\\vec B$ như nhau tại mọi điểm", "Từ trường của dây thẳng mang dòng điện là từ trường đều", "Từ trường trong lòng ống dây dài là từ trường đều"],
              2, "Dây thẳng: $B \\sim 1/a$, đường sức là các đường tròn đồng tâm."),
          ]}
        />
      ),
    },
  ],
};
