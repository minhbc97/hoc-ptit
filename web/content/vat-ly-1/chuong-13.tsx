import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, SLIDE } from "./bai";

/** Chương 13 theo slide `Phys1-Ch13S.pdf` của cô Tô Thị Thảo. */
const S = SLIDE("Chương 13");

export const vl13: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-13",
  number: 13,
  title: "Trường điện từ",
  sections: [
    {
      id: "luan-diem-1",
      part: 1,
      kicker: "Mục 13.1 · Luận điểm thứ nhất của Maxwell",
      title: "Điện trường xoáy",
      navTitle: "13.1 Luận điểm thứ nhất",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương cuối gom toàn bộ phần Điện–Từ thành **4 phương trình**. Không có bài tính dài; đề hay hỏi: phát biểu hai luận điểm Maxwell, viết hệ phương trình và nêu ý nghĩa từng phương trình. Hãy học thuộc bảng ở mục 13.3.`}</T>
          </Box>
          <Box kind="theorem" title="Luận điểm thứ nhất" source={S}>
            <T>{String.raw`**Bất kỳ từ trường nào biến đổi theo thời gian cũng sinh ra một điện trường xoáy.** Điện trường này làm xuất hiện dòng cảm ứng ở chương 11, không phụ thuộc bản chất dây dẫn hay nhiệt độ: dây dẫn chỉ là "dụng cụ" để phát hiện nó.`}</T>
          </Box>
          <Box kind="formula" title="Tĩnh điện và điện trường xoáy" source={S}>
            <MD>{String.raw`\begin{array}{l|l}
\text{Điện trường tĩnh} & \text{Điện trường xoáy} \\ \hline
\text{Do điện tích đứng yên} & \text{Do từ trường biến thiên} \\
\text{Đường sức hở} & \text{Đường sức khép kín} \\
\oint\vec E\,d\vec l = 0 \text{ (trường thế)} & \oint\vec E\,d\vec l \neq 0
\end{array}`}</MD>
          </Box>
          <Box kind="theorem" title="Phương trình Maxwell–Faraday" source={S}>
            <MD>{String.raw`\oint_C\vec E\cdot d\vec l = -\frac{d}{dt}\int_S\vec B\cdot d\vec S \qquad \Longleftrightarrow \qquad \operatorname{rot}\vec E = -\frac{\partial\vec B}{\partial t}`}</MD>
            <T>{String.raw`Lấy từ $\xi_c = -\frac{d\Phi_m}{dt}$ và định nghĩa $\xi_c = \oint\vec E\,d\vec l$; chuyển sang dạng vi phân nhờ định lý Stokes $\oint\vec E\,d\vec l = \int\operatorname{rot}\vec E\,d\vec S$. Ý nghĩa: biết từ trường biến đổi thế nào thì tính được điện trường.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "luan-diem-2",
      part: 1,
      kicker: "Mục 13.2 · Luận điểm thứ hai của Maxwell",
      title: "Dòng điện dịch",
      navTitle: "13.2 Dòng điện dịch",
      body: (
        <>
          <Box kind="theorem" title="Luận điểm thứ hai" source={S}>
            <T>{String.raw`**Bất kỳ điện trường nào biến đổi theo thời gian cũng sinh ra từ trường.** Về phương diện sinh từ trường, điện trường biến đổi tương đương một dòng điện, gọi là **dòng điện dịch**.`}</T>
          </Box>
          <Box kind="def" title="Mật độ dòng điện dịch" source={S}>
            <MD>{String.raw`\vec J_d = \frac{\partial\vec D}{\partial t} = \varepsilon_0\frac{\partial\vec E}{\partial t} + \frac{\partial\vec P_e}{\partial t}`}</MD>
            <T>{String.raw`Ví dụ mạch $LC$: dòng dẫn trong dây "nối tiếp" bằng dòng dịch giữa hai bản tụ, cùng độ lớn. Tụ **nạp**: $\vec D$ tăng, $I_d$ cùng chiều $\vec D$ (từ bản $+$ sang bản $-$); tụ **phóng**: $\vec D$ giảm, $I_d$ ngược chiều $\vec D$. Trong điện môi còn thêm **dòng phân cực** $\frac{\partial\vec P_e}{\partial t}$.`}</T>
          </Box>
          <Box kind="theorem" title="Phương trình Maxwell–Ampère" source={S}>
            <MD>{String.raw`\oint\vec H\cdot d\vec l = \int_S\Big(\vec J + \frac{\partial\vec D}{\partial t}\Big)d\vec S \qquad \Longleftrightarrow \qquad \operatorname{rot}\vec H = \vec J + \frac{\partial\vec D}{\partial t}`}</MD>
            <T>{String.raw`Định lý Ampère (chương 10) với dòng toàn phần = dòng dẫn + dòng dịch.`}</T>
          </Box>
          <Box kind="trap" title="Dòng điện dịch không phải dòng điện tích">
            <T>{String.raw`Giữa hai bản tụ chân không không có điện tích nào chuyển động; dòng dịch chỉ "giống" dòng điện ở chỗ sinh ra từ trường. Nó **không** tỏa nhiệt Joule.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "he-maxwell",
      part: 1,
      kicker: "Mục 13.3 · Hệ phương trình Maxwell",
      title: "Trường điện từ và hệ phương trình Maxwell",
      navTitle: "13.3 Hệ phương trình Maxwell",
      body: (
        <>
          <Box kind="def" title="Trường điện từ" source={S}>
            <T>{String.raw`Điện trường và từ trường biến đổi sinh ra nhau, cùng tồn tại thành một trường thống nhất: **trường điện từ**, dạng vật chất đặc trưng cho tương tác giữa các hạt mang điện. Mật độ năng lượng:`}</T>
            <MD>{String.raw`w = \frac{1}{2}(\varepsilon_0\varepsilon E^2 + \mu_0\mu H^2) = \frac{1}{2}(ED + BH)`}</MD>
          </Box>
          <Box kind="formula" title="Bốn phương trình Maxwell" source={S}>
            <MD>{String.raw`\begin{array}{l|l|l}
& \text{Tích phân} & \text{Vi phân} \\ \hline
\text{Maxwell–Faraday} & \oint\vec E\,d\vec l = -\frac{d}{dt}\int\vec B\,d\vec S & \operatorname{rot}\vec E = -\frac{\partial\vec B}{\partial t} \\[4pt]
\text{Maxwell–Ampère} & \oint\vec H\,d\vec l = \int(\vec J + \frac{\partial\vec D}{\partial t})d\vec S & \operatorname{rot}\vec H = \vec J + \frac{\partial\vec D}{\partial t} \\[4pt]
\text{O–G điện} & \oint\vec D\,d\vec S = \sum q & \operatorname{div}\vec D = \rho \\[4pt]
\text{O–G từ} & \oint\vec B\,d\vec S = 0 & \operatorname{div}\vec B = 0
\end{array}`}</MD>
            <T>{String.raw`Kèm các **phương trình liên hệ** của môi trường: $\vec D = \varepsilon_0\varepsilon\vec E$, $\vec B = \mu_0\mu\vec H$, $\vec J = \sigma\vec E$.`}</T>
          </Box>
          <Box kind="tip" title="Ý nghĩa từng phương trình">
            <UL
              ordered
              items={[
                "Từ trường biến thiên sinh điện trường xoáy (luận điểm 1).",
                "Dòng điện dẫn và điện trường biến thiên sinh từ trường (luận điểm 2).",
                "Điện tích là nguồn của điện trường; đường sức điện bắt đầu và kết thúc ở điện tích.",
                "Không có từ tích; đường sức từ khép kín.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Bài tập áp dụng",
      title: "Dòng điện dịch trong tụ",
      navTitle: "Bài tập chương 13",
      body: (
        <Bai
          title="Bài 1 · dòng dịch giữa hai bản tụ"
          source="Áp dụng công thức slide Chương 13"
          problem={String.raw`Tụ phẳng chân không, bản tròn bán kính $R = 5$ cm, điện trường giữa hai bản tăng đều với tốc độ $\frac{dE}{dt} = 10^{12}$ V/(m·s). Tính dòng điện dịch giữa hai bản và cảm ứng từ tại mép bản tụ.`}
          steps={[
            ["Mật độ dòng dịch", String.raw`$J_d = \varepsilon_0\frac{dE}{dt} = 8{,}86 \cdot 10^{-12} \cdot 10^{12} = 8{,}86$ A/m².`],
            ["Dòng dịch", String.raw`$I_d = J_d\pi R^2 = 8{,}86 \cdot \pi \cdot 0{,}0025 \approx 0{,}07$ A.`],
            ["Định lý Ampère tổng quát", String.raw`Đường tròn bán kính $R$ đồng trục: $H \cdot 2\pi R = I_d \Rightarrow B = \frac{\mu_0I_d}{2\pi R} = \frac{2 \cdot 10^{-7} \cdot 0{,}07}{0{,}05} \approx 2{,}8 \cdot 10^{-7}$ T.`],
          ]}
          answer="$I_d \approx 0{,}07$ A, $B \approx 2{,}8 \cdot 10^{-7}$ T"
        />
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 13",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c13-q1", "Luận điểm thứ nhất của Maxwell",
              ["Điện trường biến thiên sinh ra từ trường", "Từ trường biến thiên sinh ra điện trường xoáy", "Điện tích sinh ra điện trường", "Không có từ tích"],
              1, "Luận điểm hai là điện trường biến thiên sinh từ trường."),
            q("vl1-c13-q2", "Đường sức của điện trường xoáy",
              ["Bắt đầu ở điện tích dương", "Là đường cong kín", "Là đường thẳng song song", "Kết thúc ở điện tích âm"],
              1, "Lưu số $\\oint\\vec E\\,d\\vec l \\neq 0$, không phải trường thế."),
            q("vl1-c13-q3", "Mật độ dòng điện dịch bằng",
              ["$\\sigma\\vec E$", "$\\frac{\\partial\\vec D}{\\partial t}$", "$\\frac{\\partial\\vec B}{\\partial t}$", "$\\rho\\vec v$"],
              1, "$\\vec J_d = \\frac{\\partial\\vec D}{\\partial t}$."),
            q("vl1-c13-q4", "Phương trình $\\operatorname{div}\\vec B = 0$ diễn tả",
              ["Điện tích là nguồn của điện trường", "Đường sức từ khép kín, không có từ tích", "Từ trường biến thiên sinh điện trường", "Bảo toàn điện tích"],
              1, "Định lý O–G cho từ trường."),
            q("vl1-c13-q5", "Khi tụ đang **nạp** điện, dòng điện dịch giữa hai bản",
              ["Cùng chiều $\\vec D$", "Ngược chiều $\\vec D$", "Bằng 0", "Vuông góc $\\vec D$"],
              0, "$\\vec D$ tăng nên $\\frac{\\partial\\vec D}{\\partial t}$ cùng chiều $\\vec D$."),
          ]}
        />
      ),
    },
  ],
};
