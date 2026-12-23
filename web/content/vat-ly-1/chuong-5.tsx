import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai } from "./bai";

/** Chương 5 là chương tự học (không có slide): nội dung theo giáo trình Vật lý 1 và TN, Chương 5. */
const GT = "Giáo trình Vật lý 1 và TN · Chương 5";

export const vl5: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-5",
  number: 5,
  title: "Nguyên lý I của nhiệt động học",
  sections: [
    {
      id: "khai-niem",
      part: 1,
      kicker: "Mục 5.1 · Khái niệm mở đầu",
      title: "Trạng thái, khí lý tưởng, nội năng",
      navTitle: "5.1 Khí lý tưởng, nội năng",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương 5, 6 và 12 được giảng viên giao **tự học**, không có slide; bài giảng này tóm theo giáo trình. Phần nhiệt chỉ cần nắm chắc ba thứ: phương trình $pV = nRT$, nguyên lý I $\Delta U = A + Q$ với **quy ước dấu**, và bảng bốn quá trình đẳng tích, đẳng áp, đẳng nhiệt, đoạn nhiệt.`}</T>
          </Box>
          <Box kind="def" title="Thông số và phương trình trạng thái" source={GT}>
            <UL
              items={[
                String.raw`Trạng thái khối khí mô tả bằng $p$, $V$, $T$; chỉ hai thông số độc lập, liên hệ bởi phương trình trạng thái $f(p, V, T) = 0$.`,
                String.raw`**Khí lý tưởng**: phân tử là chất điểm, không tương tác trừ khi va chạm, chuyển động hỗn loạn không ngừng.`,
                String.raw`**Phương trình Mendeleev–Clapeyron**: $pV = nRT = \frac{m}{\mu}RT$, $R = 8{,}31$ J/(mol·K). Đổi đơn vị: $1$ at $= 9{,}81 \cdot 10^4$ Pa, $1$ l $= 10^{-3}$ m³, $T(\text{K}) = t(°\text{C}) + 273$.`,
              ]}
            />
          </Box>
          <Box kind="def" title="Nội năng, công, nhiệt" source={GT}>
            <UL
              items={[
                String.raw`**Nội năng** khí lý tưởng là tổng năng lượng chuyển động nhiệt của các phân tử: $U = \frac{m}{\mu}\frac{i}{2}RT$, chỉ phụ thuộc $T$. Bậc tự do $i = 3$ (khí đơn nguyên tử), $5$ (lưỡng nguyên tử: O₂, N₂, H₂), $6$ (từ ba nguyên tử).`,
                "**Công**: truyền năng lượng làm tăng chuyển động có trật tự (tương tác giữa các vật vĩ mô).",
                "**Nhiệt**: năng lượng trao đổi trực tiếp giữa các phân tử chuyển động hỗn loạn.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "nguyen-ly-1",
      part: 1,
      kicker: "Mục 5.2 · Nguyên lý I",
      title: "Nguyên lý I của nhiệt động học",
      navTitle: "5.2 Nguyên lý I",
      body: (
        <>
          <Box kind="theorem" title="Phát biểu" source={GT}>
            <MD>{String.raw`\Delta U = A + Q \qquad \Longleftrightarrow \qquad Q = \Delta U + A'`}</MD>
            <T>{String.raw`$A$, $Q$ là công và nhiệt hệ **nhận**; $A' = -A$, $Q' = -Q$ là công và nhiệt hệ **sinh ra**. Cách đọc thứ hai: nhiệt cung cấp cho hệ dùng để tăng nội năng và sinh công.`}</T>
          </Box>
          <Box kind="theorem" title="Hệ quả" source={GT}>
            <UL
              items={[
                String.raw`Hệ cô lập: $A = Q = 0$ nên $U$ = const (bảo toàn nội năng).`,
                String.raw`Máy tuần hoàn sau một chu trình: $\Delta U = 0$ nên $A' = Q$. Không thể có **động cơ vĩnh cửu loại 1** (sinh công mà không nhận nhiệt).`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Công trong quá trình cân bằng" source={GT}>
            <MD>{String.raw`A' = \int_{V_1}^{V_2}p\,dV \quad (\text{diện tích dưới đường cong trên đồ thị } p\text{–}V)`}</MD>
          </Box>
          <Box kind="trap" title="Quy ước dấu">
            <T>{String.raw`Giáo trình dùng $A$ là công hệ **nhận**: khí giãn nở thì $A < 0$. Nhiều sách phổ thông dùng $\Delta U = Q - A$ với $A$ là công hệ **sinh**. Hai cách tương đương; đọc kỹ đề để không nhầm dấu.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "qua-trinh",
      part: 1,
      kicker: "Mục 5.3 · Các quá trình cân bằng của khí lý tưởng",
      title: "Bốn quá trình đặc biệt",
      navTitle: "5.3 Các quá trình",
      body: (
        <>
          <Box kind="formula" title="Bảng tổng hợp (n mol, i bậc tự do)" source={GT}>
            <MD>{String.raw`\begin{array}{l|l|l|l}
\text{Quá trình} & \text{Phương trình} & A'\ (\text{hệ sinh}) & Q\ (\text{hệ nhận}) \\ \hline
\text{Đẳng tích} & \frac{p}{T} = \text{const} & 0 & nC_V\Delta T \\[3pt]
\text{Đẳng áp} & \frac{V}{T} = \text{const} & p\Delta V = nR\Delta T & nC_p\Delta T \\[3pt]
\text{Đẳng nhiệt} & pV = \text{const} & nRT\ln\frac{V_2}{V_1} & = A' \\[3pt]
\text{Đoạn nhiệt} & pV^\gamma = \text{const} & -\Delta U = nC_V(T_1 - T_2) & 0
\end{array}`}</MD>
            <T>{String.raw`Nhiệt dung mol: $C_V = \frac{i}{2}R$, $C_p = \frac{i + 2}{2}R$, $C_p - C_V = R$ (Mayer), $\gamma = \frac{C_p}{C_V} = \frac{i + 2}{i}$ (khí lưỡng nguyên tử: $1{,}4$). Đoạn nhiệt còn viết $TV^{\gamma - 1} = \text{const}$.`}</T>
          </Box>
          <Box kind="tip" title="Mẹo nhớ">
            <T>{String.raw`Luôn có $\Delta U = nC_V\Delta T$ cho **mọi** quá trình của khí lý tưởng, kể cả đẳng áp. Đẳng nhiệt: $\Delta U = 0$, nhiệt nhận vào biến hết thành công. Đoạn nhiệt: $Q = 0$, khí sinh công bằng cách giảm nội năng (nên giãn đoạn nhiệt thì lạnh đi).`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Thí dụ trong giáo trình",
      title: "Khí lý tưởng và nguyên lý I",
      navTitle: "Thí dụ giáo trình",
      body: (
        <>
          <Bai
            title="Thí dụ 1 · hơ nóng đẳng áp"
            source={GT}
            problem={String.raw`$10$ g khí oxi ở áp suất $3$ at. Hơ nóng đẳng áp đến khi chiếm $10$ l. Tìm nhiệt độ sau khi hơ.`}
            steps={[
              ["Dùng phương trình trạng thái ở trạng thái sau", String.raw`$T_2 = \frac{pV_2\mu}{mR} = \frac{3 \cdot 9{,}81 \cdot 10^4 \cdot 10^{-2} \cdot 0{,}032}{0{,}01 \cdot 8{,}31}$.`],
              ["Tính", String.raw`$T_2 \approx 1133$ K (giáo trình làm tròn $\approx 1140$ K).`],
            ]}
            answer="$T_2 \approx 1133$ K"
          />
          <Bai
            title="Thí dụ 2 · khối lượng riêng, đẳng tích"
            source={GT}
            problem={String.raw`Khí oxi chiếm $3$ l, áp suất $10$ at, $19{,}5°$C. a) Tính khối lượng riêng. b) Hơ nóng đẳng tích đến $100°$C, tính áp suất.`}
            steps={[
              ["Khối lượng riêng", String.raw`$\rho = \frac{m}{V} = \frac{p\mu}{RT} = \frac{9{,}81 \cdot 10^5 \cdot 0{,}032}{8{,}31 \cdot 292{,}5} \approx 12{,}9$ kg/m³.`],
              ["Đẳng tích", String.raw`$p_2 = p_1\frac{T_2}{T_1} = 10 \cdot \frac{373}{292{,}5} \approx 12{,}75$ at.`],
            ]}
            answer="$\rho \approx 12{,}9$ kg/m³; $p_2 \approx 12{,}75$ at"
          />
          <Bai
            title="Thí dụ 3 · bình kín"
            source={GT}
            problem={String.raw`Bình kín chứa $14$ g nitơ ở $1$ at, $27°$C. Hơ nóng tới $5$ at. Tìm nhiệt độ sau và thể tích bình. (Thêm: nhiệt lượng đã cung cấp.)`}
            steps={[
              ["Đẳng tích", String.raw`$T_2 = T_1\frac{p_2}{p_1} = 300 \cdot 5 = 1500$ K.`],
              ["Thể tích", String.raw`$V = \frac{mRT_1}{\mu p_1} = \frac{0{,}5 \cdot 8{,}31 \cdot 300}{9{,}81 \cdot 10^4} \approx 1{,}27 \cdot 10^{-2}$ m³ $= 12{,}7$ l.`],
              ["Nhiệt lượng (bình kín nên $A = 0$)", String.raw`$Q = \Delta U = n\frac{5}{2}R\Delta T = 0{,}5 \cdot 2{,}5 \cdot 8{,}31 \cdot 1200 \approx 12{,}5$ kJ.`],
            ]}
            answer="$T_2 = 1500$ K, $V \approx 12{,}7$ l, $Q \approx 12{,}5$ kJ"
          />
          <Bai
            title="Thí dụ 4 · giãn đoạn nhiệt"
            source={GT}
            problem={String.raw`$1$ kmol nitơ ở điều kiện thường ($273$ K) giãn đoạn nhiệt từ $V_1$ đến $V_2 = 5V_1$. Tìm độ biến thiên nội năng và công khí sinh ra.`}
            steps={[
              ["Nhiệt độ cuối", String.raw`$TV^{\gamma - 1} = \text{const}$, $\gamma = 1{,}4$: $T_2 = 273 \cdot 5^{-0{,}4} \approx 143$ K.`],
              ["Nội năng", String.raw`$\Delta U = n\frac{5}{2}R(T_2 - T_1) = 1000 \cdot 2{,}5 \cdot 8{,}31 \cdot (-129{,}6) \approx -2{,}69 \cdot 10^6$ J.`],
              ["Công", String.raw`$Q = 0$ nên $A' = -\Delta U \approx 2{,}69$ MJ.`],
            ]}
            answer="$\Delta U \approx -2{,}69$ MJ; $A' \approx 2{,}69$ MJ"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 5",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c5-q1", "Nội năng của một lượng khí lý tưởng xác định chỉ phụ thuộc",
              ["Áp suất", "Thể tích", "Nhiệt độ", "Cả $p$ và $V$"],
              2, "$U = \\frac{m}{\\mu}\\frac{i}{2}RT$."),
            q("vl1-c5-q2", "Trong quá trình đẳng nhiệt của khí lý tưởng",
              ["$Q = 0$", "$\\Delta U = 0$", "$A = 0$", "$p$ không đổi"],
              1, "Nhiệt nhận vào biến hết thành công."),
            q("vl1-c5-q3", "Khí lưỡng nguyên tử có $\\gamma$ bằng",
              ["1,67", "1,4", "1,33", "1"],
              1, "$\\gamma = \\frac{i + 2}{i} = \\frac{7}{5}$."),
            q("vl1-c5-q4", "Khí giãn đoạn nhiệt thì",
              ["Nhiệt độ tăng", "Nhiệt độ giảm", "Nhiệt độ không đổi", "Nội năng tăng"],
              1, "$Q = 0$, khí sinh công bằng nội năng của nó."),
            q("vl1-c5-q5", "Sau một chu trình, máy nhiệt nhận nhiệt $Q$ thì công sinh ra bằng",
              ["$0$", "$Q$", "$-Q$", "$2Q$"],
              1, "$\\Delta U = 0$ nên $A' = Q$."),
            q("vl1-c5-q6", "$2$ mol khí lý tưởng giãn đẳng áp, nhiệt độ tăng $50$ K. Công khí sinh ra",
              ["831 J", "415,5 J", "1662 J", "2077,5 J"],
              0, "$A' = nR\\Delta T = 2 \\cdot 8{,}31 \\cdot 50$."),
          ]}
        />
      ),
    },
  ],
};
