import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, NH, SLIDE } from "./bai";

/** Chương 3 theo slide `Phys1-Ch3S.pdf` của cô Tô Thị Thảo. */
const S = SLIDE("Chương 3");

export const vl3: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-3",
  number: 3,
  title: "Năng lượng",
  sections: [
    {
      id: "cong",
      part: 1,
      kicker: "Mục 3.1–3.2 · Công, công suất, năng lượng",
      title: "Công, công suất và định luật bảo toàn năng lượng",
      navTitle: "3.1–3.2 Công, công suất",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Bài toán cơ học nào hỏi **vận tốc ở một vị trí** (không hỏi thời gian) thì gần như luôn giải nhanh hơn bằng năng lượng thay vì $m\vec a = \vec F$. Chương này cho bạn công cụ đó.`}</T>
          </Box>
          <Box kind="def" title="Công" source={S}>
            <MD>{String.raw`A = \vec F\cdot\vec s = Fs\cos\alpha \ \ (\vec F \text{ không đổi, đường thẳng}), \qquad A = \int_{(C)}\vec F\cdot d\vec s \ \ (\text{tổng quát})`}</MD>
            <T>{String.raw`Công là đại lượng **vô hướng**: $A > 0$ lực phát động, $A < 0$ lực cản, $A = 0$ khi lực vuông góc với chuyển dời (phản lực mặt ngang, lực hướng tâm). Đơn vị J.`}</T>
          </Box>
          <Box kind="def" title="Công suất" source={S}>
            <MD>{String.raw`P = \frac{dA}{dt} = \vec F\cdot\vec v, \qquad \text{quay: } dA = M\,d\theta, \ \ P = \vec M\cdot\vec\omega`}</MD>
            <T>{String.raw`Đơn vị W; $1$ mã lực $\approx 746$ W; $1$ kWh $= 3{,}6 \cdot 10^6$ J.`}</T>
          </Box>
          <Box kind="theorem" title="Năng lượng và bảo toàn năng lượng" source={S}>
            <T>{String.raw`Năng lượng là **hàm trạng thái**, công là **hàm quá trình**: $W_2 - W_1 = A$ (công hệ nhận được). Hệ cô lập: $W = $ const. Năng lượng không tự sinh ra, không tự mất đi, chỉ chuyển hóa; vì thế không có động cơ vĩnh cửu.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "dong-the-nang",
      part: 1,
      kicker: "Mục 3.3–3.4 · Động năng, thế năng",
      title: "Động năng, thế năng, bảo toàn cơ năng",
      navTitle: "3.3–3.4 Động năng, thế năng",
      body: (
        <>
          <Box kind="theorem" title="Định lý động năng" source={S}>
            <MD>{String.raw`W_đ = \frac{mv^2}{2}, \qquad A_{\text{ngoại lực}} = W_{đ2} - W_{đ1}`}</MD>
            <T>{String.raw`Vật rắn quay: $W_đ = \frac{I\omega^2}{2}$. Vừa quay vừa tịnh tiến (lăn): $W_đ = \frac{mv^2}{2} + \frac{I\omega^2}{2}$.`}</T>
          </Box>
          <Box kind="def" title="Trường lực thế, thế năng" source={S}>
            <UL
              items={[
                String.raw`**Lực thế**: công $A_{12}$ chỉ phụ thuộc điểm đầu và điểm cuối, không phụ thuộc đường đi; tương đương $\oint \vec F\cdot d\vec s = 0$. Ví dụ trọng lực, lực hấp dẫn, lực tĩnh điện. Ma sát **không** phải lực thế.`,
                String.raw`**Thế năng** $W_t$: $A_{MN} = W_t(M) - W_t(N)$. Xác định sai khác một hằng số (tùy gốc thế năng), nhưng **hiệu** thế năng thì xác định. Trọng trường đều: $W_t = mgh$.`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Bảo toàn cơ năng" source={S}>
            <MD>{String.raw`\text{Chỉ có lực thế sinh công:}\quad W = W_đ + W_t = \text{const}, \qquad \frac{mv^2}{2} + mgh = \text{const}`}</MD>
            <T>{String.raw`Có lực không thế (ma sát): $W_2 - W_1 = A_{ms}$ (âm), phần cơ năng mất đi thành nhiệt.`}</T>
          </Box>
          <Box kind="tip" title="Lăn không trượt: đặt $I = kmR^2$">
            <T>{String.raw`Với $v = \omega R$: $W_đ = \frac{(1 + k)mv^2}{2}$. Lăn từ độ cao $h$ trên mặt nghiêng góc $\alpha$:`}</T>
            <MD>{String.raw`v = \sqrt{\frac{2gh}{1 + k}}, \qquad a = \frac{g\sin\alpha}{1 + k}, \qquad k_{\text{cầu đặc}} = \tfrac{2}{5},\ k_{\text{trụ đặc}} = \tfrac{1}{2},\ k_{\text{vành}} = 1`}</MD>
            <T>{String.raw`$k$ càng lớn thì càng nhiều năng lượng "kẹt" vào chuyển động quay, vật lăn càng chậm: quả cầu đặc về đích trước, vành tròn về sau cùng.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "va-cham",
      part: 1,
      kicker: "Mục 3.5 · Va chạm",
      title: "Va chạm đàn hồi và va chạm mềm",
      navTitle: "3.5 Va chạm",
      body: (
        <>
          <Box kind="formula" title="Va chạm đàn hồi (xuyên tâm)" source={S}>
            <T>{String.raw`Bảo toàn **cả động lượng lẫn động năng**:`}</T>
            <MD>{String.raw`v_1' = \frac{(m_1 - m_2)v_1 + 2m_2v_2}{m_1 + m_2}, \qquad v_2' = \frac{(m_2 - m_1)v_2 + 2m_1v_1}{m_1 + m_2}`}</MD>
            <T>{String.raw`Hai vật bằng khối lượng: **trao đổi vận tốc** ($v_1' = v_2$, $v_2' = v_1$), nên nếu một quả đứng yên thì sau va chạm quả kia đứng yên. Vật nhẹ đập vào tường nặng: bật ngược $v_1' \approx -v_1$.`}</T>
          </Box>
          <Box kind="formula" title="Va chạm mềm (dính vào nhau)" source={S}>
            <MD>{String.raw`v = \frac{m_1v_1 + m_2v_2}{m_1 + m_2}, \qquad -\Delta W_đ = \frac{1}{2}\cdot\frac{m_1m_2}{m_1 + m_2}(v_1 - v_2)^2`}</MD>
            <T>{String.raw`Chỉ bảo toàn động lượng; động năng mất đi biến thành nhiệt, biến dạng.`}</T>
          </Box>
          <Box kind="trap" title="Va chạm nào cũng bảo toàn động lượng">
            <T>{String.raw`Hệ kín thì **động lượng** luôn bảo toàn (lực va chạm là nội lực). **Động năng** chỉ bảo toàn trong va chạm đàn hồi. Nhớ vận tốc là véc tơ: chọn chiều dương, vật chạy ngược chiều mang dấu âm.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Ví dụ trên slide và ngân hàng",
      title: "Công, cơ năng, va chạm",
      navTitle: "Bài tập chương 3",
      body: (
        <>
          <Bai
            title="Ví dụ 1 · công của từng lực"
            source={S}
            problem={String.raw`Hộp $m = 2{,}5$ kg được đẩy trượt trên bàn ngang không ma sát một đoạn $d = 2{,}5$ m bởi lực $F = 12$ N hợp với phương ngang góc $30°$. Tính công của lực đẩy, phản lực, trọng lực và hợp lực.`}
            steps={[
              ["Lực đẩy", String.raw`$A_F = Fd\cos 30° = 12 \cdot 2{,}5 \cdot 0{,}866 \approx 26$ J.`],
              ["Phản lực và trọng lực", "Cả hai vuông góc với chuyển dời ngang nên công bằng $0$."],
              ["Hợp lực", String.raw`Tổng công $= 26$ J, bằng độ tăng động năng của hộp.`],
            ]}
            answer="26 J; 0; 0; 26 J"
          />
          <Bai
            title="Ví dụ 2 · công suất thang máy"
            source={S}
            problem={String.raw`Cáp kéo thang máy đi lên đều với $v = 0{,}75$ m/s, công suất $23$ kW. Tìm lực căng và công trong $4$ s.`}
            steps={[["$P = Fv$", String.raw`$T = \frac{P}{v} = \frac{23\,000}{0{,}75} \approx 3{,}07 \cdot 10^4$ N; $A = Pt = 23\,000 \cdot 4 = 9{,}2 \cdot 10^4$ J.`]]}
            answer="$T \approx 30{,}7$ kN; $A = 92$ kJ"
          />
          <Bai
            title="Ví dụ 3 · vật lăn xuống mặt nghiêng"
            source={S}
            problem={String.raw`Các vật lăn không trượt từ đỉnh mặt nghiêng cao $h = 5$ m, góc $\alpha = 10°$. Tìm gia tốc và vận tốc ở chân dốc với quả cầu đặc, trụ đặc, vành tròn ($g = 9{,}8$ m/s²).`}
            steps={[
              ["Công thức chung", String.raw`$v = \sqrt{\frac{2gh}{1 + k}}$, $a = \frac{g\sin\alpha}{1 + k}$, với $g\sin 10° \approx 1{,}70$ m/s² và $2gh = 98$ m²/s².`],
              ["Cầu đặc $k = \\frac{2}{5}$", String.raw`$a \approx 1{,}22$ m/s², $v = \sqrt{70} \approx 8{,}37$ m/s.`],
              ["Trụ đặc $k = \\frac{1}{2}$", String.raw`$a \approx 1{,}13$ m/s², $v = \sqrt{65{,}3} \approx 8{,}08$ m/s.`],
              ["Vành $k = 1$", String.raw`$a \approx 0{,}85$ m/s², $v = \sqrt{49} = 7$ m/s.`],
            ]}
            answer="Cầu nhanh nhất, vành chậm nhất; kết quả không phụ thuộc $m$ và $R$"
          />
          <Bai
            title="Ví dụ 4 · công của lực ma sát"
            source={S}
            problem={String.raw`Em bé $18$ kg trượt từ đỉnh cầu trượt cao $2$ m (vận tốc đầu bằng $0$), tới chân cầu đạt $4{,}2$ m/s. Tính công của lực ma sát ($g = 9{,}8$ m/s²).`}
            steps={[["Cơ năng không bảo toàn", String.raw`$A_{ms} = W_2 - W_1 = \frac{18 \cdot 4{,}2^2}{2} - 18 \cdot 9{,}8 \cdot 2 = 158{,}8 - 352{,}8 \approx -194$ J.`]]}
            answer="$A_{ms} \approx -194$ J (âm: lực cản)"
          />
          <Bai
            title="Ví dụ 5 · nhiệt tỏa ra trong va chạm mềm"
            source={S}
            problem={String.raw`Vật $m_1 = 3$ kg, $v_1 = 4$ m/s va chạm mềm xuyên tâm với vật $m_2 = m_1$ đang đứng yên. Tính nhiệt tỏa ra.`}
            steps={[
              ["Vận tốc chung", String.raw`$v = \frac{3 \cdot 4}{6} = 2$ m/s.`],
              ["Động năng mất đi", String.raw`$Q = \frac{1}{2}\cdot\frac{3 \cdot 3}{6}\cdot 4^2 = 12$ J (kiểm tra: $24 - 12 = 12$ J).`],
            ]}
            answer="$Q = 12$ J"
          />
          <Bai
            title="Câu 4.3.20 · động năng khi lăn"
            source={NH}
            problem={String.raw`Một đĩa và một quả cầu đặc đồng chất, cùng khối lượng $m$, bán kính khác nhau, cùng lăn không trượt với vận tốc tịnh tiến $v$. Động năng vật nào lớn hơn?`}
            opts={["$E_{đĩa} < E_{cầu}$", "$E_{đĩa} > E_{cầu}$", "$E_{đĩa} = E_{cầu}$", "Chưa khẳng định được"]}
            steps={[["$W_đ = (1 + k)\\frac{mv^2}{2}$", String.raw`Đĩa $k = \frac{1}{2}$: $0{,}75mv^2$; cầu $k = \frac{2}{5}$: $0{,}7mv^2$. Bán kính không ảnh hưởng.`]]}
            answer="Chọn B"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · ngân hàng trắc nghiệm",
      title: "Quiz Chương 3",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c3-q1", "Trong va chạm giữa hai quả cầu (hệ kín), đại lượng nào **luôn** được bảo toàn?",
              ["Động năng", "Vận tốc", "Động lượng", "Cơ năng"],
              2, "Động năng chỉ bảo toàn khi va chạm đàn hồi."),
            q("vl1-c3-q2", "Va chạm đàn hồi **xuyên tâm** giữa hai quả cầu giống hệt nhau, một quả ban đầu đứng yên. Ngay sau va chạm",
              ["Hai quả chuyển động ngược chiều", "Hai quả chuyển động cùng chiều", "Có một quả đứng yên", "Hai quả đi theo hai hướng vuông góc"],
              2, "Bằng khối lượng thì trao đổi vận tốc. (Không xuyên tâm thì hai quả đi theo hai hướng vuông góc.)"),
            q("vl1-c3-q3", "Khi vật chịu tác dụng của lực **không** phải lực thế thì",
              ["Cơ năng được bảo toàn", "Động năng được bảo toàn", "Thế năng được bảo toàn", "Năng lượng toàn phần được bảo toàn"],
              3, "Cơ năng có thể chuyển thành nhiệt, nhưng năng lượng toàn phần vẫn bảo toàn."),
            q("vl1-c3-q4", "Phát biểu nào **sai** về thế năng trọng trường?",
              ["Tỉ lệ với khối lượng của vật", "Với hai mốc khác nhau thì hơn kém nhau một hằng số", "Giá trị tùy mặt phẳng chọn làm mốc", "Luôn có giá trị dương"],
              3, "Vật ở dưới mốc thế năng có $W_t < 0$."),
            q("vl1-c3-q5", "Vật A ($1$ kg, $20$ m/s) va chạm mềm với vật B ($4$ kg) chạy ngược chiều $5$ m/s. Tốc độ sau va chạm là",
              ["0", "4 m/s", "1 m/s", "8 m/s"],
              0, "$1 \\cdot 20 + 4 \\cdot (-5) = 0$."),
            q("vl1-c3-q6", "Đầu máy $100$ tấn chạy $3$ m/s ghép vào đoàn $10$ toa, mỗi toa $20$ tấn, đang đứng yên. Vận tốc sau khi ghép là",
              ["0,5 m/s", "0,75 m/s", "1 m/s", "1,5 m/s"],
              2, "$100 \\cdot 3 = (100 + 200)v$, $v = 1$ m/s."),
          ]}
        />
      ),
    },
  ],
};
