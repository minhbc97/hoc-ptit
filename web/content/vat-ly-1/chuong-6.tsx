import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai } from "./bai";

/** Chương 6 là chương tự học (không có slide): nội dung theo giáo trình Vật lý 1 và TN, Chương 6. */
const GT = "Giáo trình Vật lý 1 và TN · Chương 6";

export const vl6: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-6",
  number: 6,
  title: "Nguyên lý II của nhiệt động học",
  sections: [
    {
      id: "phat-bieu",
      part: 1,
      kicker: "Mục 6.1 · Quá trình thuận nghịch, phát biểu nguyên lý II",
      title: "Nguyên lý II",
      navTitle: "6.1 Phát biểu nguyên lý II",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Nguyên lý I nói năng lượng **bảo toàn**; nguyên lý II nói quá trình diễn ra **theo chiều nào**. Nhiệt tự đi từ nóng sang lạnh, không tự đi ngược lại; vì thế không động cơ nào biến hết nhiệt thành công.`}</T>
          </Box>
          <Box kind="def" title="Quá trình thuận nghịch" source={GT}>
            <T>{String.raw`Quá trình thuận nghịch: hệ có thể đi ngược từ trạng thái 2 về 1 qua **đúng** các trạng thái trung gian của chiều thuận, và môi trường trở lại như cũ. Mọi quá trình thực (ma sát, truyền nhiệt qua chênh lệch nhiệt độ hữu hạn) đều **không thuận nghịch**.`}</T>
          </Box>
          <Box kind="theorem" title="Các cách phát biểu" source={GT}>
            <UL
              items={[
                "**Clausius**: nhiệt không thể tự động truyền từ vật lạnh sang vật nóng (muốn vậy phải tốn công bù trừ).",
                "**Thomson–Carnot**: không thể chế tạo động cơ hoạt động tuần hoàn, liên tục biến nhiệt thành công mà môi trường xung quanh không chịu biến đổi nào.",
                "**Kelvin**: hệ không thể sinh công nếu chỉ tiếp xúc với **một** nguồn nhiệt (không có động cơ vĩnh cửu loại 2).",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "carnot",
      part: 1,
      kicker: "Mục 6.2 · Động cơ nhiệt, máy lạnh, định lý Carnot",
      title: "Hiệu suất và định lý Carnot",
      navTitle: "6.2 Định lý Carnot",
      body: (
        <>
          <Box kind="formula" title="Động cơ nhiệt và máy lạnh" source={GT}>
            <MD>{String.raw`\eta = \frac{A'}{Q_1} = \frac{Q_1 - Q_2'}{Q_1} = 1 - \frac{Q_2'}{Q_1}, \qquad \varepsilon = \frac{Q_2}{A} = \frac{Q_2}{Q_1' - Q_2}`}</MD>
            <T>{String.raw`Động cơ: nhận $Q_1$ từ nguồn nóng $T_1$, thải $Q_2'$ cho nguồn lạnh $T_2$, sinh công $A'$. Máy lạnh: nhận công $A$, rút $Q_2$ từ nguồn lạnh, thải $Q_1' = A + Q_2$ cho nguồn nóng; hệ số làm lạnh $\varepsilon$ có thể lớn hơn $1$.`}</T>
          </Box>
          <Box kind="theorem" title="Định lý Carnot" source={GT}>
            <MD>{String.raw`\eta_{\text{Carnot}} = 1 - \frac{T_2}{T_1}, \qquad \varepsilon_{\text{Carnot}} = \frac{T_2}{T_1 - T_2}`}</MD>
            <UL
              items={[
                "Hiệu suất động cơ thuận nghịch (chu trình Carnot: hai đẳng nhiệt, hai đoạn nhiệt) không phụ thuộc tác nhân, chỉ phụ thuộc nhiệt độ hai nguồn.",
                "Động cơ không thuận nghịch luôn có hiệu suất **nhỏ hơn** động cơ thuận nghịch cùng hai nguồn.",
                String.raw`Muốn tăng hiệu suất: tăng $T_1$, giảm $T_2$. Nhiệt độ phải tính bằng **kelvin**.`,
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "entropy",
      part: 1,
      kicker: "Mục 6.3 · Entropy",
      title: "Bất đẳng thức Clausius và entropy",
      navTitle: "6.3 Entropy",
      body: (
        <>
          <Box kind="theorem" title="Bất đẳng thức Clausius" source={GT}>
            <MD>{String.raw`\oint\frac{\delta Q}{T} \le 0 \qquad (\text{dấu "=" với chu trình thuận nghịch})`}</MD>
          </Box>
          <Box kind="def" title="Entropy" source={GT}>
            <MD>{String.raw`dS = \frac{\delta Q}{T}\Big|_{\text{thuận nghịch}}, \qquad \Delta S = S_B - S_A = \int_A^B\frac{\delta Q}{T}\ \ (\text{J/K})`}</MD>
            <UL
              items={[
                "Entropy là **hàm trạng thái**: $\\Delta S$ không phụ thuộc đường đi, nên có thể tính qua một quá trình thuận nghịch tưởng tượng nối hai trạng thái.",
                "Có tính cộng được; xác định sai kém một hằng số (quy ước $S = 0$ tại $0$ K).",
                String.raw`Quá trình bất kỳ: $\Delta S \ge \int\frac{\delta Q}{T}$ (dạng thứ hai của nguyên lý II).`,
              ]}
            />
          </Box>
          <Box kind="theorem" title="Nguyên lý tăng entropy" source={GT}>
            <T>{String.raw`Hệ cô lập ($\delta Q = 0$): $\Delta S \ge 0$. Mọi quá trình tự nhiên trong hệ cô lập diễn ra theo chiều **tăng entropy**; đạt cân bằng khi entropy cực đại. Entropy đo mức độ **hỗn loạn** của hệ.`}</T>
          </Box>
          <Box kind="formula" title="Entropy của khí lý tưởng">
            <MD>{String.raw`\Delta S = nC_V\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1}`}</MD>
            <T>{String.raw`Đẳng nhiệt: $\Delta S = nR\ln\frac{V_2}{V_1}$; đoạn nhiệt thuận nghịch: $\Delta S = 0$ (đẳng entropy).`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Thí dụ trong giáo trình",
      title: "Động cơ nhiệt và máy lạnh",
      navTitle: "Thí dụ giáo trình",
      body: (
        <>
          <Bai
            title="Thí dụ 1 · động cơ ô tô"
            source={GT}
            problem={String.raw`Động cơ ô tô hiệu suất $22\%$, mỗi giây chạy $95$ chu trình, công suất $120$ mã lực ($1$ mã lực $= 736$ W). Trong một chu trình: công, nhiệt nhận từ nguồn nóng, nhiệt thải cho nguồn lạnh?`}
            steps={[
              ["Công mỗi chu trình", String.raw`$P = 120 \cdot 736 = 88\,320$ W; $A' = \frac{88\,320}{95} \approx 930$ J.`],
              ["Nhiệt nhận", String.raw`$Q_1 = \frac{A'}{\eta} = \frac{930}{0{,}22} \approx 4226$ J.`],
              ["Nhiệt thải", String.raw`$Q_2' = Q_1 - A' \approx 3296$ J.`],
            ]}
            answer="$A' \approx 930$ J, $Q_1 \approx 4{,}23$ kJ, $Q_2' \approx 3{,}30$ kJ"
          />
          <Bai
            title="Thí dụ 2 · động cơ Carnot"
            source={GT}
            problem={String.raw`Động cơ Carnot công suất $73\,600$ W, nguồn nóng $100°$C, nguồn lạnh $0°$C. Tính hiệu suất, nhiệt nhận và nhiệt thải trong $1$ phút.`}
            steps={[
              ["Hiệu suất (đổi sang K)", String.raw`$\eta = 1 - \frac{273}{373} \approx 26{,}8\%$.`],
              ["Trong 1 phút", String.raw`$A' = 73\,600 \cdot 60 = 4{,}416 \cdot 10^6$ J; $Q_1 = \frac{A'}{\eta} \approx 1{,}65 \cdot 10^7$ J; $Q_2' = Q_1 - A' \approx 1{,}21 \cdot 10^7$ J.`],
            ]}
            answer="$\eta \approx 26{,}8\%$; $Q_1 \approx 16{,}5$ MJ; $Q_2' \approx 12{,}1$ MJ"
          />
          <Bai
            title="Thí dụ 3 · tủ lạnh"
            source={GT}
            problem={String.raw`Tủ lạnh hệ số làm lạnh $4{,}7$ rút $250$ J từ buồng lạnh mỗi chu kỳ. Mỗi chu kỳ tủ nhận bao nhiêu công và nhả bao nhiêu nhiệt cho phòng?`}
            steps={[
              ["Công", String.raw`$A = \frac{Q_2}{\varepsilon} = \frac{250}{4{,}7} \approx 53{,}2$ J.`],
              ["Nhiệt nhả", String.raw`$Q_1' = Q_2 + A \approx 303$ J (lớn hơn nhiệt rút ra: mở cửa tủ lạnh không làm mát được phòng).`],
            ]}
            answer="$A \approx 53$ J, $Q_1' \approx 303$ J"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 6",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c6-q1", "Động cơ Carnot làm việc giữa $527°$C và $27°$C có hiệu suất",
              ["94,9%", "62,5%", "37,5%", "50%"],
              1, "$\\eta = 1 - \\frac{300}{800}$; phải đổi sang kelvin."),
            q("vl1-c6-q2", "Phát biểu Clausius của nguyên lý II",
              ["Năng lượng được bảo toàn", "Nhiệt không tự truyền từ vật lạnh sang vật nóng", "Entropy luôn giảm", "Hiệu suất có thể bằng 1"],
              1, "Muốn chuyển nhiệt ngược chiều phải tốn công (máy lạnh)."),
            q("vl1-c6-q3", "Trong hệ cô lập, quá trình không thuận nghịch làm entropy",
              ["Giảm", "Không đổi", "Tăng", "Bằng 0"],
              2, "Nguyên lý tăng entropy."),
            q("vl1-c6-q4", "Đơn vị của entropy",
              ["J", "J/K", "K/J", "W"],
              1, "$dS = \\delta Q/T$."),
            q("vl1-c6-q5", "Quá trình nào có $\\Delta S = 0$?",
              ["Đẳng nhiệt thuận nghịch", "Đoạn nhiệt thuận nghịch", "Đẳng áp", "Giãn nở tự do"],
              1, "$\\delta Q = 0$ trong toàn quá trình thuận nghịch."),
          ]}
        />
      ),
    },
  ],
};
