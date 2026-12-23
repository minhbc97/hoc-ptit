import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, NH, SLIDE } from "./bai";

/** Chương 1 theo slide `Phys1-Ch1-1S.pdf` (động học) và `Phys1-Ch1-2S.pdf` (động lực học) của cô Tô Thị Thảo. */
const S1 = SLIDE("Chương I.1");
const S2 = SLIDE("Chương I.2");

export const vl1: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-1",
  number: 1,
  title: "Động lực học chất điểm",
  sections: [
    {
      id: "dong-hoc",
      part: 1,
      kicker: "Mục 1.1 · Động học chất điểm",
      title: "Vận tốc và gia tốc",
      navTitle: "1.1 Vận tốc, gia tốc",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Toàn bộ chương này chỉ xoay quanh hai phép lấy đạo hàm: $\vec v = d\vec r/dt$, $\vec a = d\vec v/dt$, và một phương trình $m\vec a = \vec F$. Học chắc cách tách gia tốc thành **tiếp tuyến** và **pháp tuyến** là làm được phần lớn bài tập cơ học sau này.`}</T>
          </Box>
          <Box kind="def" title="Các khái niệm mở đầu" source={S1}>
            <UL
              items={[
                "Chuyển động có tính **tương đối**: phải chọn hệ quy chiếu (vật làm mốc + đồng hồ).",
                "**Chất điểm**: vật có kích thước nhỏ so với khoảng cách xét, coi khối lượng tập trung tại một điểm.",
                String.raw`**Phương trình chuyển động**: $\vec r(t) = x(t)\vec i + y(t)\vec j + z(t)\vec k$. Khử $t$ được **phương trình quỹ đạo**. Ví dụ $x = a\cos\omega t$, $y = a\sin\omega t$ cho $x^2 + y^2 = a^2$: quỹ đạo tròn.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Vận tốc" source={S1}>
            <MD>{String.raw`v_{tb} = \frac{\Delta s}{\Delta t}, \qquad \vec v = \frac{d\vec r}{dt}, \qquad v = \sqrt{\Big(\frac{dx}{dt}\Big)^2 + \Big(\frac{dy}{dt}\Big)^2 + \Big(\frac{dz}{dt}\Big)^2}`}</MD>
            <T>{String.raw`$\vec v$ nằm trên **tiếp tuyến** quỹ đạo, cùng chiều chuyển động.`}</T>
          </Box>
          <Box kind="formula" title="Gia tốc tiếp tuyến và pháp tuyến" source={S1}>
            <MD>{String.raw`\vec a = \frac{d\vec v}{dt} = \vec a_t + \vec a_n, \qquad a_t = \frac{dv}{dt}, \qquad a_n = \frac{v^2}{R}, \qquad a = \sqrt{a_t^2 + a_n^2}`}</MD>
            <UL
              items={[
                String.raw`$a_t$: thay đổi **độ lớn** vận tốc; cùng chiều chuyển động khi nhanh dần, ngược chiều khi chậm dần.`,
                String.raw`$a_n$: thay đổi **phương** vận tốc; luôn hướng vào phía lõm của quỹ đạo.`,
                String.raw`$a_n = 0$: chuyển động thẳng. $a_t = 0$: cong đều. $a = 0$: thẳng đều.`,
              ]}
            />
          </Box>
          <Box kind="trap" title="Tốc độ trung bình không phải trung bình cộng tốc độ">
            <T>{String.raw`$v_{tb} = \frac{\text{tổng quãng đường}}{\text{tổng thời gian}}$. Chỉ khi chuyển động **thẳng biến đổi đều** mới có $v_{tb} = \frac{v_0 + v}{2}$. Đi hai nửa **quãng đường** với $v_1, v_2$ thì $v_{tb} = \frac{2v_1v_2}{v_1 + v_2}$ (trung bình điều hòa), xem Bài 1.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "chuyen-dong-don-gian",
      part: 1,
      kicker: "Mục 1.1.4 · Một số chuyển động đơn giản",
      title: "Thẳng biến đổi đều và chuyển động tròn",
      navTitle: "1.1.4 Các dạng chuyển động",
      body: (
        <>
          <Box kind="formula" title="Thẳng biến đổi đều ($a_n = 0$, $a = $ const)" source={S1}>
            <MD>{String.raw`v = v_0 + at, \qquad s = v_0t + \frac{at^2}{2}, \qquad v^2 - v_0^2 = 2as`}</MD>
            <T>{String.raw`Chọn chiều dương là chiều chuyển động: nhanh dần $a > 0$, chậm dần $a < 0$ (gia tốc ngược chiều vận tốc). Rơi tự do: $v_0 = 0$, $a = g$.`}</T>
          </Box>
          <Box kind="formula" title="Chuyển động tròn" source={S1}>
            <MD>{String.raw`\omega = \frac{d\theta}{dt}, \quad T = \frac{2\pi}{\omega}, \quad f = \frac{1}{T}, \quad v = \omega R, \quad a_n = \frac{v^2}{R} = \omega^2 R, \quad \vec v = \vec\omega \wedge \vec R`}</MD>
            <T>{String.raw`Gia tốc góc $\beta = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2}$ (rad/s²), và $a_t = \beta R$. Tròn biến đổi đều có bộ công thức y hệt thẳng biến đổi đều, chỉ thay $s \to \theta$, $v \to \omega$, $a \to \beta$:`}</T>
            <MD>{String.raw`\omega = \omega_0 + \beta t, \qquad \theta = \omega_0t + \frac{\beta t^2}{2}, \qquad \omega^2 - \omega_0^2 = 2\beta\theta`}</MD>
          </Box>
          <Box kind="tip" title="Ném ngang, ném xiên: tách hai trục">
            <T>{String.raw`Gia tốc không đổi $\vec a = \vec g$: theo phương ngang chuyển động **đều**, theo phương đứng **rơi tự do**. Vì thế viên bi thả rơi và viên bi bắn ngang từ cùng độ cao chạm đất **cùng lúc**: thời gian rơi chỉ phụ thuộc $h = \frac{1}{2}gt^2$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "newton",
      part: 1,
      kicker: "Mục 1.2 · Động lực học chất điểm",
      title: "Định luật Newton, động lượng, các lực liên kết",
      navTitle: "1.2 Định luật Newton",
      body: (
        <>
          <Box kind="theorem" title="Ba định luật Newton" source={S2}>
            <UL
              ordered
              items={[
                String.raw`**Quán tính**: chất điểm cô lập đứng yên thì đứng yên mãi, chuyển động thì chuyển động thẳng đều. Hệ quy chiếu nghiệm đúng điều này là **hệ quy chiếu quán tính**.`,
                String.raw`**Phương trình cơ bản**: $m\vec a = \vec F = \sum \vec F_i$ (trong hệ quán tính). Trong chuyển động cong: $F_t = ma_t$, $F_n = m\frac{v^2}{R}$ (lực hướng tâm).`,
                String.raw`**Lực và phản lực**: $\vec F = -\vec F'$, cùng phương, ngược chiều, cùng độ lớn, **đặt lên hai vật khác nhau** nên không triệt tiêu nhau. Tổng nội lực của một hệ bằng $0$.`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Định lý về động lượng" source={S2}>
            <MD>{String.raw`\vec p = m\vec v, \qquad \frac{d\vec p}{dt} = \vec F, \qquad \Delta\vec p = \int_{t_1}^{t_2}\vec F\,dt \ \ (= \vec F\Delta t \text{ khi } \vec F = \text{const})`}</MD>
            <T>{String.raw`Độ biến thiên động lượng bằng **xung lượng** của lực. Ý nghĩa: tác dụng của lực phụ thuộc cả cường độ lẫn thời gian tác dụng (vì thế nhảy xuống đệm êm thì lực nhỏ hơn: $\Delta t$ lớn).`}</T>
          </Box>
          <Box kind="def" title="Các lực liên kết" source={S2}>
            <UL
              items={[
                String.raw`**Ma sát trượt** $f = kN$, ngược chiều chuyển động; $N$ là áp lực vuông góc, **không phải lúc nào cũng bằng $mg$**.`,
                String.raw`**Ma sát nghỉ** chỉ xuất hiện khi vật có xu hướng chuyển động, độ lớn bằng ngoại lực tiếp tuyến, tối đa $k_nN$.`,
                String.raw`**Lực căng** dây nhẹ, không dãn: như nhau dọc theo dây.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Ví dụ trên slide · hai vật nối dây qua ròng rọc, A trên mặt nghiêng" source={S2}>
            <T>{String.raw`A ($m_A$) trượt không ma sát trên mặt nghiêng góc $\alpha$, B ($m_B$) treo thẳng đứng; giả sử A đi xuống, B đi lên. Chiếu lên chiều chuyển động:`}</T>
            <MD>{String.raw`m_Ag\sin\alpha - T = m_Aa, \quad T - m_Bg = m_Ba \ \Rightarrow\ a = \frac{m_A\sin\alpha - m_B}{m_A + m_B}g, \quad T = \frac{m_Am_B(1 + \sin\alpha)}{m_A + m_B}g`}</MD>
            <T>{String.raw`Nếu ra $a < 0$ thì hệ chuyển động theo chiều ngược lại với giả sử.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "momen-tuong-doi",
      part: 1,
      kicker: "Mục 1.3–1.4 · Mômen động lượng, chuyển động tương đối",
      title: "Mômen động lượng và nguyên lý Galilê",
      navTitle: "1.3–1.4 Mômen, Galilê",
      body: (
        <>
          <Box kind="theorem" title="Định lý mômen động lượng" source={S2}>
            <MD>{String.raw`\vec L = \vec r \wedge m\vec v, \qquad \frac{d\vec L}{dt} = \vec M_{/O}(\vec F) = \vec r \wedge \vec F`}</MD>
            <T>{String.raw`Mômen $|\vec M| = rF\sin(\vec r, \vec F)$, bằng $0$ khi lực đi qua $O$. Chất điểm chuyển động tròn: $L = mvR = (mR^2)\omega = I\omega$ với $I = mR^2$; lực hướng tâm có mômen $0$ nên chỉ lực tiếp tuyến làm $L$ thay đổi.`}</T>
          </Box>
          <Box kind="formula" title="Tổng hợp vận tốc, gia tốc" source={S2}>
            <MD>{String.raw`\vec v = \vec v' + \vec V, \qquad \vec a = \vec a' + \vec A`}</MD>
            <T>{String.raw`$\vec v, \vec a$: đối với hệ đứng yên $O$; $\vec v', \vec a'$: đối với hệ $O'$; $\vec V, \vec A$: của $O'$ đối với $O$. Cơ học cổ điển: thời gian và chiều dài là tuyệt đối (phép biến đổi Galilê $x = x' + Vt$, $t = t'$).`}</T>
          </Box>
          <Box kind="theorem" title="Nguyên lý tương đối Galilê" source={S2}>
            <T>{String.raw`Mọi hệ chuyển động **thẳng đều** đối với một hệ quán tính cũng là hệ quán tính; các định luật cơ học có dạng như nhau trong mọi hệ quán tính.`}</T>
          </Box>
          <Box kind="formula" title="Lực quán tính" source={S2}>
            <MD>{String.raw`m\vec a' = \vec F + \vec F_{qt}, \qquad \vec F_{qt} = -m\vec A`}</MD>
            <T>{String.raw`Trong hệ chuyển động có gia tốc $\vec A$ phải thêm lực quán tính, ngược chiều $\vec A$. Giải thích tăng, giảm, mất trọng lượng (thang máy, tàu vũ trụ).`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-dong-hoc",
      part: 2,
      kicker: "Bài tập trên slide · Chương I.1",
      title: "Bài 1–3: tốc độ trung bình, biến đổi đều, chuyển động tròn",
      navTitle: "Bài tập động học",
      body: (
        <>
          <Bai
            title="Bài 1 · tốc độ trung bình"
            source={S1}
            problem={String.raw`Ô tô 1 chạy nửa đầu **quãng đường** với $v_1$, nửa sau với $v_2$. Ô tô 2 chạy nửa đầu **thời gian** với $v_1$, nửa sau với $v_2$. Tìm tốc độ trung bình của mỗi xe, biết $v_1 = 60$ km/h, $v_2 = 40$ km/h.`}
            steps={[
              ["Ô tô 1: chia đôi quãng đường", String.raw`Gọi quãng đường $2s$. Thời gian $t = \frac{s}{v_1} + \frac{s}{v_2}$, nên $v_{tb} = \frac{2s}{t} = \frac{2v_1v_2}{v_1 + v_2} = \frac{2 \cdot 60 \cdot 40}{100} = 48$ km/h.`],
              ["Ô tô 2: chia đôi thời gian", String.raw`Thời gian $2t$, quãng đường $v_1t + v_2t$, nên $v_{tb} = \frac{v_1 + v_2}{2} = 50$ km/h.`],
            ]}
            answer="48 km/h và 50 km/h: chia đôi thời gian thì mới được trung bình cộng"
          />
          <Bai
            title="Bài 2 · nhanh dần rồi chậm dần đều"
            source={S1}
            problem={String.raw`Xe lửa đi giữa hai điểm cách nhau $1{,}5$ km: nửa đầu nhanh dần đều (từ nghỉ), nửa sau chậm dần đều, độ lớn gia tốc hai đoạn bằng nhau, vận tốc lớn nhất $50$ km/h. Tính gia tốc và thời gian đi hết quãng đường.`}
            steps={[
              ["Đổi đơn vị", String.raw`$v_{max} = 50$ km/h $= \frac{125}{9} \approx 13{,}9$ m/s; mỗi nửa đường $s = 750$ m.`],
              ["Gia tốc", String.raw`Nửa đầu: $v_{max}^2 - 0 = 2as \Rightarrow a = \frac{v_{max}^2}{2s} = \frac{(125/9)^2}{1500} \approx 0{,}129$ m/s².`],
              ["Thời gian", String.raw`Mỗi nửa $t_1 = \frac{v_{max}}{a} = \frac{2s}{v_{max}} = \frac{1500}{125/9} = 108$ s. Nửa sau đối xứng nên tổng $2t_1 = 216$ s $= 3{,}6$ phút.`],
            ]}
            answer="$a \approx 0{,}129$ m/s², $t = 216$ s"
          />
          <Bai
            title="Bài 3 · chuyển động tròn đều"
            source={S1}
            problem={String.raw`$x = a\cos\omega t$, $y = b\sin\omega t$ với $a = b = 20$ cm, $\omega = 31{,}4$ rad/s. Tìm quỹ đạo, vận tốc, chu kỳ và gia tốc.`}
            steps={[
              ["Quỹ đạo", String.raw`Khử $t$: $x^2 + y^2 = a^2$, đường tròn tâm $O$, $R = 0{,}2$ m.`],
              ["Vận tốc, chu kỳ", String.raw`$v_x = -a\omega\sin\omega t$, $v_y = a\omega\cos\omega t$ nên $v = \omega R = 31{,}4 \cdot 0{,}2 = 6{,}28$ m/s (không đổi: tròn đều). $T = \frac{2\pi}{\omega} = 0{,}2$ s.`],
              ["Gia tốc", String.raw`$a_t = \frac{dv}{dt} = 0$, chỉ còn $a = a_n = \omega^2R = 31{,}4^2 \cdot 0{,}2 \approx 197$ m/s², hướng vào tâm.`],
            ]}
            answer="Tròn bán kính 0,2 m; $v = 6{,}28$ m/s; $T = 0{,}2$ s; $a \approx 197$ m/s²"
          />
        </>
      ),
    },
    {
      id: "bai-dong-luc-hoc",
      part: 2,
      kicker: "Bài tập trên slide · Chương I.2 và ngân hàng",
      title: "Áp dụng định luật Newton",
      navTitle: "Bài tập động lực học",
      body: (
        <>
          <Bai
            title="Bài tập 1 · tàu điện"
            source={S2}
            problem={String.raw`Tàu xuất phát với gia tốc $0{,}5$ m/s², sau $12$ s tắt máy, chuyển động chậm dần đều đến khi dừng. Hệ số ma sát $k = 0{,}01$, $g = 10$ m/s². Tìm vận tốc lớn nhất, gia tốc lúc chậm dần, tổng thời gian và tổng quãng đường.`}
            steps={[
              ["Vận tốc lớn nhất", String.raw`$v_{max} = a_1t_1 = 0{,}5 \cdot 12 = 6$ m/s.`],
              ["Khi tắt máy chỉ còn ma sát", String.raw`$-kmg = ma_2 \Rightarrow a_2 = -kg = -0{,}1$ m/s².`],
              ["Thời gian", String.raw`$t_2 = \frac{0 - 6}{-0{,}1} = 60$ s; tổng $12 + 60 = 72$ s.`],
              ["Quãng đường", String.raw`$s_1 = \frac{1}{2}a_1t_1^2 = 36$ m; $s_2 = \frac{v_{max}^2}{2|a_2|} = 180$ m; tổng $216$ m.`],
            ]}
            answer="$6$ m/s; $-0{,}1$ m/s²; $72$ s; $216$ m"
          />
          <Bai
            title="Bài tập 2 · ô tô qua cầu"
            source={S2}
            problem={String.raw`Ô tô $m = 2{,}5$ tấn chạy đều $54$ km/h. Tìm lực nén lên cầu khi cầu phẳng, cầu vồng lên và cầu lõm xuống bán kính $50$ m (xe ở giữa cầu), $g = 10$ m/s².`}
            steps={[
              ["Số liệu", String.raw`$v = 15$ m/s, $\frac{v^2}{R} = \frac{225}{50} = 4{,}5$ m/s². Lực nén bằng phản lực $N$ (định luật III).`],
              ["Cầu phẳng", String.raw`$N = mg = 25\,000$ N.`],
              ["Cầu vồng: gia tốc hướng tâm hướng xuống", String.raw`$mg - N = m\frac{v^2}{R} \Rightarrow N = 2500(10 - 4{,}5) = 13\,750$ N.`],
              ["Cầu lõm: gia tốc hướng tâm hướng lên", String.raw`$N - mg = m\frac{v^2}{R} \Rightarrow N = 2500(10 + 4{,}5) = 36\,250$ N.`],
            ]}
            answer="25 000 N; 13 750 N; 36 250 N"
          />
          <Bai
            title="Câu 2.4.6 · lực ma sát khi kéo xiên"
            source={NH}
            problem={String.raw`Vật $m = 3$ kg đứng yên trên sàn ngang, chịu lực kéo $F = 10$ N hướng xiên lên $30°$. Hệ số ma sát trượt $0{,}20$, ma sát nghỉ $0{,}25$, $g = 10$ m/s². Lực ma sát tác dụng lên vật là`}
            opts={["5 N", "4,5 N", "7,5 N", "6 N"]}
            steps={[
              ["Áp lực giảm vì lực kéo xiên lên", String.raw`$N = mg - F\sin 30° = 30 - 5 = 25$ N.`],
              ["Vật có trượt không?", String.raw`Thành phần kéo ngang $F\cos 30° \approx 8{,}66$ N lớn hơn ma sát nghỉ cực đại $0{,}25 \cdot 25 = 6{,}25$ N, nên vật trượt.`],
              ["Ma sát trượt", String.raw`$f = 0{,}20 \cdot 25 = 5$ N. (Lấy $N = mg$ sẽ ra $6$ N, phương án nhiễu D.)`],
            ]}
            answer="Chọn A"
          />
          <Bai
            title="Câu 2.3.9–10 · máy Atwood"
            source={NH}
            problem={String.raw`Dây nhẹ không dãn vắt qua ròng rọc nhẹ, hai đầu treo $m_1 = 3$ kg, $m_2 = 2$ kg, $g = 10$ m/s². Tìm gia tốc và lực căng dây.`}
            steps={[
              ["Gia tốc", String.raw`$m_1g - T = m_1a$, $T - m_2g = m_2a \Rightarrow a = \frac{m_1 - m_2}{m_1 + m_2}g = 2$ m/s².`],
              ["Lực căng", String.raw`$T = m_2(g + a) = 2 \cdot 12 = 24$ N (cũng bằng $\frac{2m_1m_2}{m_1 + m_2}g$).`],
            ]}
            answer="$a = 2$ m/s² (câu 9: B); $T = 24$ N (câu 10: C)"
          />
          <Bai
            title="Bài tập 3 · thang máy"
            source={S2}
            problem="Thang máy đi lên: nhanh dần đều, rồi đều, rồi chậm dần đều trước khi dừng. Lực căng cáp và cảm giác của người trong thang thay đổi thế nào?"
            steps={[
              ["Phương trình", String.raw`Chiều dương hướng lên: $T - mg = ma \Rightarrow T = m(g + a)$. Trong hệ thang máy, người chịu thêm lực quán tính $-m\vec a$.`],
              ["Ba giai đoạn", String.raw`Nhanh dần ($a > 0$): $T > mg$, người thấy **nặng hơn**. Đều ($a = 0$): $T = mg$, bình thường. Chậm dần ($a < 0$): $T < mg$, người thấy **nhẹ đi**.`],
            ]}
            answer="Lực căng lớn nhất lúc tăng tốc, nhỏ nhất lúc hãm"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · ngân hàng trắc nghiệm",
      title: "Quiz Chương 1",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c1-q1", "Trong chuyển động thẳng **chậm dần đều** $v = v_0 + at$ thì",
              ["$v$ luôn dương", "$a$ luôn dương", "$a$ luôn ngược dấu với $v$", "$a$ luôn cùng dấu với $v$"],
              2, "Chậm dần: gia tốc ngược chiều vận tốc, bất kể chọn chiều dương nào."),
            q("vl1-c1-q2", "Ô tô thẳng nhanh dần đều qua A với $4$ m/s, qua B với $6$ m/s. Tốc độ trung bình trên AB là",
              ["5 m/s", "4 m/s", "6 m/s", "3 m/s"],
              0, String.raw`Chỉ với chuyển động biến đổi đều mới có $v_{tb} = \frac{v_A + v_B}{2}$.`),
            q("vl1-c1-q3", "Hai bi ở cùng độ cao, A thả rơi tự do, B bắn ngang. Bỏ qua sức cản thì",
              ["Hai viên chạm đất cùng lúc", "A chạm đất trước", "B chạm đất trước", "Viên nặng hơn chạm đất trước"],
              0, String.raw`Theo phương đứng cả hai rơi tự do, $t = \sqrt{2h/g}$.`),
            q("vl1-c1-q4", "Phát biểu nào **sai**?",
              ["Khối lượng đặc trưng cho mức quán tính", "Định luật I Newton còn gọi là định luật quán tính", "Chuyển động thẳng đều là chuyển động theo quán tính", "Quán tính là xu hướng bảo toàn gia tốc của vật"],
              3, "Quán tính là xu hướng bảo toàn **vận tốc**."),
            q("vl1-c1-q5", "Vật nằm yên trên bàn. Phản lực (theo định luật III) của trọng lực $\\vec P$ là",
              ["Phản lực $N$ của mặt bàn", "Lực mà vật hút Trái Đất", "Áp lực vật đè lên bàn", "Lực ma sát"],
              1, String.raw`$\vec P$ là Trái Đất hút vật, nên phản lực là vật hút Trái Đất. $\vec N$ cân bằng với $\vec P$ nhưng không phải cặp lực–phản lực (cùng đặt lên vật).`),
            q("vl1-c1-q6", "Ô tô dự định đi AB với $40$ km/h; đi được $\\frac{1}{4}$ đường thì dừng sửa $60$ phút, rồi đi tiếp $60$ km/h và đến đúng giờ. Thời gian dự định là",
              ["3 giờ", "3,5 giờ", "4 giờ", "4,5 giờ"],
              2, String.raw`$\frac{d}{160} + 1 + \frac{3d}{4 \cdot 60} = \frac{d}{40} \Rightarrow d = 160$ km, $t = 4$ giờ. (Câu 14 cùng đề hỏi quãng đường nhưng không có phương án 160 km: ngân hàng ghi sai.)`),
          ]}
        />
      ),
    },
  ],
};
