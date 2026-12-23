import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, SLIDE } from "./bai";

/** Chương 4 theo slide `Phys1-Ch4S.pdf` của cô Tô Thị Thảo. */
const S = SLIDE("Chương 4");

export const vl4: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-4",
  number: 4,
  title: "Trường hấp dẫn",
  sections: [
    {
      id: "hap-dan",
      part: 1,
      kicker: "Mục 4.1 · Định luật vạn vật hấp dẫn",
      title: "Định luật Newton về hấp dẫn vũ trụ",
      navTitle: "4.1 Lực hấp dẫn",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương ngắn nhất phần Cơ. Chỉ cần ba thứ: công thức lực hấp dẫn, $g$ thay đổi theo độ cao, và hai vận tốc vũ trụ. Cả ba đều suy ra từ $F = G\frac{Mm}{r^2}$ cộng với kiến thức chương 1 và 3.`}</T>
          </Box>
          <Box kind="theorem" title="Định luật" source={S}>
            <MD>{String.raw`F = G\frac{mm'}{r^2}, \qquad G = 6{,}67 \cdot 10^{-11}\ \text{N·m}^2/\text{kg}^2`}</MD>
            <T>{String.raw`Lực **hút**, nằm trên đường nối hai chất điểm, $\vec F + \vec F' = 0$. Áp dụng cho chất điểm hoặc hai quả cầu đồng chất ($r$ = khoảng cách hai tâm). Ví dụ slide: hai người $60$ kg cách $0{,}1$ m hút nhau chỉ $2{,}4 \cdot 10^{-5}$ N.`}</T>
          </Box>
          <Box kind="formula" title="Gia tốc trọng trường theo độ cao" source={S}>
            <MD>{String.raw`g = G\frac{M}{(R + h)^2} = g_0\Big(\frac{R}{R + h}\Big)^2 \approx g_0\Big(1 - \frac{2h}{R}\Big) \ \ (h \ll R), \qquad g_0 = G\frac{M}{R^2} \approx 9{,}8\ \text{m/s}^2`}</MD>
          </Box>
          <Box kind="formula" title="Tính khối lượng thiên thể" source={S}>
            <UL
              items={[
                String.raw`Trái Đất: $M = \frac{g_0R^2}{G} = \frac{9{,}8 \cdot (6{,}37 \cdot 10^6)^2}{6{,}67 \cdot 10^{-11}} \approx 6 \cdot 10^{24}$ kg.`,
                String.raw`Mặt Trời: lực hấp dẫn đóng vai trò lực hướng tâm của Trái Đất, $G\frac{MM'}{R'^2} = M\frac{v^2}{R'}$, $v = \frac{2\pi R'}{T}$, nên $M' = \big(\frac{2\pi}{T}\big)^2\frac{R'^3}{G} \approx 2 \cdot 10^{30}$ kg.`,
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "truong-hap-dan",
      part: 1,
      kicker: "Mục 4.2 · Trường hấp dẫn",
      title: "Tính chất thế, bảo toàn cơ năng, vận tốc vũ trụ",
      navTitle: "4.2 Trường hấp dẫn",
      body: (
        <>
          <Box kind="theorem" title="Quỹ đạo phẳng" source={S}>
            <T>{String.raw`Lực hấp dẫn hướng về tâm $O$ nên mômen đối với $O$ bằng $0$: $\vec L = $ const. Chất điểm chuyển động trong mặt phẳng vuông góc $\vec L$; quỹ đạo Trái Đất là phẳng.`}</T>
          </Box>
          <Box kind="theorem" title="Trường hấp dẫn là trường thế" source={S}>
            <MD>{String.raw`A_{AB} = \Big(-\frac{GMm}{r_A}\Big) - \Big(-\frac{GMm}{r_B}\Big), \qquad W_t(r) = -\frac{GMm}{r} \ \ (\text{gốc ở vô cực})`}</MD>
            <T>{String.raw`Công chỉ phụ thuộc điểm đầu, điểm cuối. Thế năng âm và tăng dần về $0$ khi $r \to \infty$. Cơ năng bảo toàn: $\frac{mv^2}{2} - \frac{GMm}{r} = $ const; càng xa thì thế năng càng lớn, động năng càng nhỏ.`}</T>
          </Box>
          <Box kind="formula" title="Hai vận tốc vũ trụ" source={S}>
            <MD>{String.raw`v_1 = \sqrt{g_0R} \approx 7{,}9\ \text{km/s}, \qquad v_2 = \sqrt{2g_0R} \approx 11{,}2\ \text{km/s}`}</MD>
            <UL
              items={[
                String.raw`$v_1$: gia tốc hướng tâm bằng $g_0$, $\frac{v_1^2}{R} = g_0$, bay tròn sát mặt đất.`,
                String.raw`$v_2$: cơ năng $\frac{mv^2}{2} - \frac{GMm}{R} \ge 0$ để ra được vô cực.`,
                String.raw`$v < v_1$ rơi lại; $v = v_1$ quỹ đạo tròn; $v_1 < v < v_2$ quỹ đạo elip; $v \ge v_2$ thoát khỏi Trái Đất.`,
              ]}
            />
          </Box>
          <Box kind="trap" title="$mgh$ chỉ đúng gần mặt đất">
            <T>{String.raw`$W_t = mgh$ là xấp xỉ của $-\frac{GMm}{r}$ khi $h \ll R$ (coi $g$ không đổi). Bài nào cho độ cao so được với bán kính Trái Đất (vệ tinh, tên lửa) thì phải dùng $-\frac{GMm}{r}$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Áp dụng công thức trên slide",
      title: "Gia tốc trọng trường và vận tốc vũ trụ",
      navTitle: "Bài tập chương 4",
      body: (
        <>
          <Bai
            title="Bài 1 · $g$ ở độ cao bằng bán kính Trái Đất"
            source={S}
            problem={String.raw`Ở độ cao $h = R$ so với mặt đất, gia tốc trọng trường bằng bao nhiêu phần $g_0$? Ở độ cao $h = 32$ km thì $g$ giảm khoảng bao nhiêu phần trăm ($R = 6400$ km)?`}
            steps={[
              ["$h = R$", String.raw`$g = g_0\big(\frac{R}{2R}\big)^2 = \frac{g_0}{4} \approx 2{,}45$ m/s².`],
              ["$h \\ll R$: dùng xấp xỉ", String.raw`$\frac{g_0 - g}{g_0} \approx \frac{2h}{R} = \frac{64}{6400} = 1\%$.`],
            ]}
            answer="$g = g_0/4$; giảm khoảng 1%"
          />
          <Bai
            title="Bài 2 · vận tốc vũ trụ cấp I và II"
            source={S}
            problem={String.raw`Với $g_0 = 9{,}8$ m/s², $R = 6{,}37 \cdot 10^6$ m, tính $v_1$, $v_2$ và giải thích vì sao $v_2 = \sqrt{2}\,v_1$.`}
            steps={[
              ["$v_1$", String.raw`$v_1 = \sqrt{9{,}8 \cdot 6{,}37 \cdot 10^6} \approx 7{,}9 \cdot 10^3$ m/s.`],
              ["$v_2$", String.raw`Cần $\frac{mv^2}{2} \ge \frac{GMm}{R} = mg_0R$, nên $v_2 = \sqrt{2g_0R} = \sqrt{2}\,v_1 \approx 11{,}2$ km/s.`],
            ]}
            answer="$7{,}9$ km/s và $11{,}2$ km/s"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 4",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c4-q1", "Lực hấp dẫn có đặc điểm nào? (ngân hàng, câu 4.1.19)",
              ["Là lực hút giữa hai vật bất kì", "Tỉ lệ thuận với khối lượng hai vật và tỉ lệ nghịch với khoảng cách", "Phụ thuộc môi trường chứa các vật", "Tất cả các phương án trên"],
              0, "B sai vì tỉ lệ nghịch với **bình phương** khoảng cách; C sai vì không phụ thuộc môi trường."),
            q("vl1-c4-q2", "Khi chất điểm chuyển động trong trường hấp dẫn thì (ngân hàng, câu 4.2.10)",
              ["Công của lực hấp dẫn bằng độ giảm thế năng", "Công của lực hấp dẫn bằng không", "Động năng không đổi", "Thế năng được bảo toàn"],
              0, "Định nghĩa thế năng: $A_{12} = W_{t1} - W_{t2}$."),
            q("vl1-c4-q3", "Khoảng cách hai chất điểm tăng gấp đôi thì lực hấp dẫn",
              ["Tăng 2 lần", "Giảm 2 lần", "Giảm 4 lần", "Không đổi"],
              2, "$F \\sim 1/r^2$."),
            q("vl1-c4-q4", "Vật được phóng ngang sát mặt đất với $9$ km/s. Quỹ đạo của nó là",
              ["Rơi lại mặt đất", "Đường tròn", "Elip quanh Trái Đất", "Thoát khỏi Trái Đất"],
              2, "$7{,}9 < 9 < 11{,}2$ km/s."),
          ]}
        />
      ),
    },
  ],
};
