import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, NH, SLIDE } from "./bai";

/** Chương 2 theo slide `Phys1-Ch2S.pdf` của cô Tô Thị Thảo. */
const S = SLIDE("Chương 2");

export const vl2: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-2",
  number: 2,
  title: "Động lực học hệ chất điểm – vật rắn",
  sections: [
    {
      id: "khoi-tam",
      part: 1,
      kicker: "Mục 2.1–2.2 · Khối tâm, bảo toàn động lượng",
      title: "Khối tâm và định luật bảo toàn động lượng",
      navTitle: "2.1–2.2 Khối tâm, động lượng",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương 2 là chương 1 "nhân lên" cho nhiều chất điểm. Mọi công thức quay đều có bản sao tịnh tiến: $m \leftrightarrow I$, $\vec F \leftrightarrow \vec M$, $\vec a \leftrightarrow \vec\beta$, $\vec p \leftrightarrow \vec L$. Nhớ bảng này là nhớ được nửa chương.`}</T>
          </Box>
          <Box kind="def" title="Khối tâm" source={S}>
            <MD>{String.raw`\sum_i m_i\overrightarrow{M_iG} = \vec 0 \iff \vec R_G = \frac{\sum m_i\vec r_i}{\sum m_i}, \qquad X_G = \frac{\sum m_ix_i}{\sum m_i}, \ \dots`}</MD>
          </Box>
          <Box kind="theorem" title="Chuyển động của khối tâm" source={S}>
            <MD>{String.raw`\vec V_G = \frac{\sum m_i\vec v_i}{\sum m_i}, \qquad \vec p = \Big(\sum m_i\Big)\vec V_G, \qquad \Big(\sum m_i\Big)\vec A_G = \sum \vec F_{\text{ngoại}}`}</MD>
            <T>{String.raw`Khối tâm chuyển động như **một chất điểm** mang toàn bộ khối lượng và chịu tổng **ngoại lực** (nội lực không ảnh hưởng).`}</T>
          </Box>
          <Box kind="theorem" title="Định luật bảo toàn động lượng" source={S}>
            <MD>{String.raw`\sum\vec F_{\text{ngoại}} = \vec 0 \ \Rightarrow\ m_1\vec v_1 + m_2\vec v_2 + \dots + m_n\vec v_n = \overrightarrow{\text{const}}`}</MD>
            <UL
              items={[
                "Hệ cô lập: khối tâm đứng yên hoặc chuyển động thẳng đều.",
                String.raw`Ngoại lực khác $0$ nhưng hình chiếu lên phương $x$ bằng $0$: **bảo toàn theo phương $x$**, $\sum m_iv_{ix} = $ const (ví dụ bệ súng trên ray ngang: trọng lực và phản lực đều thẳng đứng).`,
                String.raw`Súng giật: $m\vec v + M\vec V = 0 \Rightarrow \vec V = -\frac{m}{M}\vec v$ (dấu trừ: ngược chiều đạn).`,
                String.raw`Tên lửa (công thức Xiôncôpxki): $v = u\ln\frac{M_0}{M}$, $u$ là vận tốc khí phụt so với tên lửa.`,
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "quay",
      part: 1,
      kicker: "Mục 2.3 · Chuyển động quay của vật rắn",
      title: "Phương trình cơ bản của chuyển động quay",
      navTitle: "2.3 Phương trình quay",
      body: (
        <>
          <Box kind="def" title="Tịnh tiến và quay" source={S}>
            <UL
              items={[
                String.raw`**Tịnh tiến**: mọi điểm vạch quỹ đạo giống nhau, cùng $\vec v$, $\vec a$; chỉ cần xét khối tâm: $m\vec a = \vec F$.`,
                String.raw`**Quay quanh trục $\Delta$ cố định**: mọi điểm vạch đường tròn đồng trục $\Delta$, cùng $\omega$, $\beta$; $\vec v = \vec\omega \wedge \vec r$, $\vec a_t = \vec\beta \wedge \vec r$.`,
                "Lăn (bánh xe): tịnh tiến của trục + quay quanh trục.",
              ]}
            />
          </Box>
          <Box kind="def" title="Mômen lực đối với trục" source={S}>
            <T>{String.raw`Tách $\vec F = \vec F_\Delta + \vec F_n + \vec F_t$. Chỉ thành phần **tiếp tuyến** $\vec F_t$ gây quay: $M = rF_t$ (N·m). $M = 0$ khi lực song song trục hoặc cắt trục.`}</T>
          </Box>
          <Box kind="theorem" title="Phương trình cơ bản" source={S}>
            <MD>{String.raw`I\vec\beta = \vec M, \qquad I = \sum m_ir_i^2 = \int r^2\,dm`}</MD>
            <T>{String.raw`Gia tốc góc tỉ lệ thuận với tổng mômen ngoại lực, tỉ lệ nghịch với mômen quán tính (vai trò "khối lượng" của chuyển động quay).`}</T>
          </Box>
          <Box kind="formula" title="Mômen quán tính đối với trục qua khối tâm" source={S}>
            <MD>{String.raw`\begin{array}{ll}
\text{Thanh mảnh dài } l \text{ (trục } \perp \text{ thanh qua trung điểm)} & \dfrac{ml^2}{12} \\[4pt]
\text{Đĩa tròn, trụ đặc} & \dfrac{mR^2}{2} \\[4pt]
\text{Vành tròn, trụ rỗng thành mỏng} & mR^2 \\[4pt]
\text{Khối cầu đặc} & \dfrac{2}{5}mR^2 \\[4pt]
\text{Bản chữ nhật } a \times b & \dfrac{m(a^2 + b^2)}{12}
\end{array}`}</MD>
            <T>{String.raw`Cầu rỗng thành mỏng (không có trên slide, hay gặp trong ngân hàng): $\frac{2}{3}mR^2$.`}</T>
          </Box>
          <Box kind="theorem" title="Định lý Steiner–Huyghens" source={S}>
            <MD>{String.raw`I_\Delta = I_G + md^2`}</MD>
            <T>{String.raw`$d$: khoảng cách giữa trục $\Delta$ và trục song song qua khối tâm. Ví dụ thanh quay quanh một đầu: $\frac{ml^2}{12} + m\big(\frac{l}{2}\big)^2 = \frac{ml^2}{3}$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "momen-dong-luong",
      part: 1,
      kicker: "Mục 2.4 · Bảo toàn mômen động lượng",
      title: "Định luật bảo toàn mômen động lượng",
      navTitle: "2.4 Bảo toàn mômen ĐL",
      body: (
        <>
          <Box kind="theorem" title="Định lý mômen động lượng cho hệ" source={S}>
            <MD>{String.raw`\vec L = \sum \vec r_i \wedge m_i\vec v_i, \qquad \frac{d\vec L}{dt} = \vec M_{\text{ngoại}}, \qquad \text{vật rắn: } \vec L = I\vec\omega, \ \ \Delta\vec L = \int_{t_1}^{t_2}\vec M\,dt`}</MD>
          </Box>
          <Box kind="theorem" title="Định luật bảo toàn" source={S}>
            <T>{String.raw`Hệ cô lập, hoặc tổng mômen ngoại lực bằng $0$: $\vec L = $ const. Với hệ quay quanh một trục: $I_1\omega_1 + I_2\omega_2 + \dots = $ const; một vật có $I$ thay đổi: $I\omega = $ const.`}</T>
          </Box>
          <Box kind="tip" title="Ví dụ trên slide">
            <T>{String.raw`Diễn viên balê, người ngồi ghế quay cầm hai quả tạ: **co tay** làm $I$ giảm nên $\omega$ tăng; **dang tay** thì quay chậm lại. Không có mômen ngoại lực nên $I\omega$ giữ nguyên.`}</T>
          </Box>
          <Box kind="formula" title="Bảng đối chiếu tịnh tiến – quay">
            <MD>{String.raw`\begin{array}{c|c}
\text{Tịnh tiến} & \text{Quay quanh trục cố định} \\ \hline
m & I \\
\vec F & \vec M \\
m\vec a = \vec F & I\vec\beta = \vec M \\
\vec p = m\vec v & \vec L = I\vec\omega \\
d\vec p/dt = \vec F & d\vec L/dt = \vec M
\end{array}`}</MD>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Bài tập trên slide và ngân hàng",
      title: "Bảo toàn động lượng, phương trình quay",
      navTitle: "Bài tập chương 2",
      body: (
        <>
          <Bai
            title="Bài 1 · bệ súng trên đường ray"
            source={S}
            problem={String.raw`Bệ súng $10$ tấn mang đại bác $5$ tấn, chuyển động không ma sát trên ray. Đạn $100$ kg bắn dọc ray, vận tốc đầu nòng $500$ m/s. Tìm vận tốc bệ ngay sau khi bắn nếu: (1) ban đầu đứng yên; (2) ban đầu đi $18$ km/h theo chiều bắn; (3) ban đầu đi $18$ km/h ngược chiều bắn.`}
            steps={[
              ["Bảo toàn động lượng theo phương ray", String.raw`Ngoại lực (trọng lực, phản lực ray) đều thẳng đứng. Gọi $M = 15\,000$ kg (bệ + đại bác), $m = 100$ kg, $v = 500$ m/s (coi là vận tốc đạn so với đất, như giáo trình), $V_0$ vận tốc ban đầu, chiều dương là chiều bắn: $(M + m)V_0 = MV + mv$.`],
              ["(1) $V_0 = 0$", String.raw`$V = -\frac{mv}{M} = -\frac{100 \cdot 500}{15\,000} \approx -3{,}33$ m/s: bệ giật lùi.`],
              ["(2) $V_0 = +5$ m/s", String.raw`$V = \frac{15\,100 \cdot 5 - 50\,000}{15\,000} \approx 1{,}7$ m/s: vẫn đi tới nhưng chậm lại.`],
              ["(3) $V_0 = -5$ m/s", String.raw`$V = \frac{-75\,500 - 50\,000}{15\,000} \approx -8{,}37$ m/s.`],
            ]}
            answer="$-3{,}33$ m/s; $1{,}7$ m/s; $-8{,}37$ m/s"
          />
          <Bai
            title="Câu 3.3.13 · ròng rọc có khối lượng"
            source={NH}
            problem={String.raw`Dây vắt qua ròng rọc là đĩa đồng chất $M = 0{,}8$ kg, hai đầu treo $m_1 = 2{,}6$ kg, $m_2 = 1$ kg; dây không trượt, $g = 10$ m/s². Lực căng dây treo $m_1$ là`}
            opts={["15,6 N", "14 N", "6 N", "16,5 N"]}
            steps={[
              ["Ba phương trình", String.raw`$m_1g - T_1 = m_1a$; $T_2 - m_2g = m_2a$; ròng rọc: $(T_1 - T_2)R = I\beta = \frac{MR^2}{2}\cdot\frac{a}{R}$, tức $T_1 - T_2 = \frac{M}{2}a$.`],
              ["Cộng lại", String.raw`$a = \frac{(m_1 - m_2)g}{m_1 + m_2 + M/2} = \frac{16}{4} = 4$ m/s².`],
              ["Lực căng", String.raw`$T_1 = m_1(g - a) = 2{,}6 \cdot 6 = 15{,}6$ N. Ròng rọc có khối lượng thì $T_1 \neq T_2$ ($T_2 = 14$ N, phương án nhiễu B).`],
            ]}
            answer="Chọn A"
          />
          <Bai
            title="Câu 3.2.15 · mômen hãm vô lăng"
            source={NH}
            problem={String.raw`Vô lăng hình đĩa $m = 20$ kg, $R = 20$ cm quay $240$ vòng/phút thì bị hãm đều, dừng sau $20$ s. Độ lớn mômen hãm là`}
            opts={["0,13 N·m", "0,50 N·m", "0,25 N·m", "1 N·m"]}
            steps={[
              ["Đổi đơn vị", String.raw`$\omega_0 = 240$ vòng/phút $= 4$ vòng/s $= 8\pi$ rad/s.`],
              ["Gia tốc góc và mômen", String.raw`$|\beta| = \frac{8\pi}{20} \approx 1{,}257$ rad/s²; $I = \frac{mR^2}{2} = 0{,}4$ kg·m²; $M = I|\beta| \approx 0{,}50$ N·m.`],
            ]}
            answer="Chọn B"
          />
          <Bai
            title="Câu 3.3.23 · số vòng khi quay chậm dần đều"
            source={NH}
            problem={String.raw`Vô lăng quay $720$ vòng/phút thì ngắt điện, chậm dần đều, sau $30$ s còn $180$ vòng/phút. Số vòng quay trong $30$ s đó là`}
            opts={["540 vòng", "270 vòng", "225 vòng", "45 vòng"]}
            steps={[["Dùng vận tốc góc trung bình", String.raw`$12$ vòng/s xuống $3$ vòng/s, đều nên $N = \frac{12 + 3}{2} \cdot 30 = 225$ vòng. (Hệ dừng hẳn sau $\frac{12}{9/30} = 40$ s, đó là câu 25.)`]]}
            answer="Chọn C"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · ngân hàng trắc nghiệm",
      title: "Quiz Chương 2",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c2-q1", "Vật rắn quay quanh trục $\\Delta$ cố định với vận tốc góc $\\omega$ thì các điểm của nó vạch ra",
              ["Các đường tròn đồng tâm, cùng $\\omega$", "Các đường tròn đồng trục $\\Delta$, cùng $\\omega$", "Các đường tròn đồng trục $\\Delta$, $\\omega$ khác nhau", "Các quỹ đạo khác nhau"],
              1, "Các đường tròn nằm trên các mặt phẳng khác nhau vuông góc với $\\Delta$, nên là đồng trục chứ không đồng tâm."),
            q("vl1-c2-q2", "Thành phần lực nào thực sự làm vật rắn quay quanh trục?",
              ["Song song với trục quay", "Không có thành phần nào", "Cắt trục quay", "Tiếp tuyến với quỹ đạo của điểm đặt"],
              3, "Chỉ $F_t$ tạo mômen $M = rF_t$."),
            q("vl1-c2-q3", "Bánh xe bán kính $R$ lăn không trượt một vòng thì khối tâm đi được",
              ["$R$", "$8R$", "$2\\pi R$", "$\\pi R$"],
              2, "Lăn không trượt: quãng đường bằng chu vi."),
            q("vl1-c2-q4", "Thanh mảnh đồng chất $AB = a$, khối lượng $m$. Mômen quán tính đối với trục qua $A$, vuông góc $AB$ là",
              ["$\\frac{1}{4}ma^2$", "$\\frac{1}{3}ma^2$", "$\\frac{1}{12}ma^2$", "$\\frac{1}{2}ma^2$"],
              1, "Steiner: $\\frac{ma^2}{12} + m\\frac{a^2}{4} = \\frac{ma^2}{3}$."),
            q("vl1-c2-q5", "Cầu rỗng thành mỏng $R = 1$ m, chịu mômen $960$ N·m, quay với gia tốc góc $6$ rad/s². Khối lượng cầu là",
              ["160 kg", "200 kg", "240 kg", "400 kg"],
              2, "$I = M/\\beta = 160$ kg·m² $= \\frac{2}{3}mR^2$ nên $m = 240$ kg. (Đáp án A là quên hệ số $\\frac{2}{3}$.)"),
            q("vl1-c2-q6", "Người ngồi ghế quay đang dang tay cầm tạ, bỏ qua ma sát. Khi co tay lại thì",
              ["Quay chậm đi", "Quay nhanh lên", "Vận tốc góc không đổi", "Dừng lại"],
              1, "$I\\omega$ bảo toàn, $I$ giảm thì $\\omega$ tăng."),
          ]}
        />
      ),
    },
  ],
};
