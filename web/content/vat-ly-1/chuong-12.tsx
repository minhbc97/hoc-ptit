import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";

/** Chương 12 là chương tự học (không có slide): nội dung theo giáo trình Vật lý 1 và TN, Chương 12. */
const GT = "Giáo trình Vật lý 1 và TN · Chương 12";

export const vl12: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-12",
  number: 12,
  title: "Vật liệu từ",
  sections: [
    {
      id: "phan-loai",
      part: 1,
      kicker: "Mục 12.1 · Phân loại vật liệu từ",
      title: "Sắt từ, thuận từ, nghịch từ",
      navTitle: "12.1 Phân loại",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương tự học, thuần lý thuyết, đối xứng với chương 9 (Điện môi): điện môi bị **phân cực** trong điện trường, vật liệu từ bị **từ hóa** trong từ trường. Đề hay hỏi phân loại và đặc điểm của sắt từ.`}</T>
          </Box>
          <Box kind="def" title="Ba loại vật liệu" source={GT}>
            <T>{String.raw`Mọi chất đặt trong từ trường ngoài $\vec B_0$ đều xuất hiện từ trường phụ $\vec B'$; $\vec B = \vec B_0 + \vec B'$.`}</T>
            <MD>{String.raw`\begin{array}{l|l|l|l}
& \vec B' \text{ so với } \vec B_0 & \text{Độ lớn } B' & \mu \\ \hline
\text{Nghịch từ} & \text{ngược chiều} & \text{rất nhỏ} & \text{hơi nhỏ hơn } 1 \\
\text{Thuận từ} & \text{cùng chiều} & \text{nhỏ} & \text{hơi lớn hơn } 1 \\
\text{Sắt từ} & \text{cùng chiều} & \text{rất lớn} & 10^2 \text{ đến } 10^5
\end{array}`}</MD>
            <T>{String.raw`Ví dụ ở slide chương 10: nước $\mu = 1 - 0{,}72 \cdot 10^{-6}$ (nghịch từ), không khí $\mu = 1 + 0{,}033 \cdot 10^{-6}$ (thuận từ). Sắt từ: Fe, Co, Ni và hợp kim.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "giai-thich",
      part: 1,
      kicker: "Mục 12.2 · Từ tính của nguyên tử",
      title: "Hiệu ứng nghịch từ và sự định hướng của mômen từ",
      navTitle: "12.2 Giải thích vi mô",
      body: (
        <>
          <Box kind="def" title="Mômen từ của nguyên tử" source={GT}>
            <T>{String.raw`Electron quay quanh hạt nhân tương đương một dòng điện tròn (ngược chiều quay), có **mômen từ quỹ đạo** $\vec p_m$ và mômen động lượng $\vec L$, tỉ lệ với nhau: $\vec p_m = -g\vec L$ (tỉ số từ–cơ). Mômen từ nguyên tử là tổng mômen từ các electron.`}</T>
          </Box>
          <Box kind="theorem" title="Hiệu ứng nghịch từ" source={GT}>
            <T>{String.raw`Trong $\vec B_0$, electron chịu thêm lực Lorentz; vận tốc góc biến thiên $\Delta\vec\omega$ luôn **cùng chiều** $\vec B_0$, nên mômen từ phụ $\Delta\vec p_m$ luôn **ngược chiều** $\vec B_0$. Đây là tính chất của **mọi** nguyên tử.`}</T>
          </Box>
          <Box kind="theorem" title="Giải thích thuận từ và nghịch từ" source={GT}>
            <UL
              items={[
                String.raw`**Nghịch từ**: nguyên tử có $\vec p_m = 0$ (cấu tạo đối xứng); chỉ còn hiệu ứng nghịch từ, $\vec B'$ ngược $\vec B_0$, rất yếu.`,
                String.raw`**Thuận từ**: nguyên tử có $\vec p_m \neq 0$, bình thường định hướng hỗn loạn nên tổng bằng $0$; trong $\vec B_0$ chúng xoay theo từ trường, $\vec B'$ cùng chiều $\vec B_0$. Hiệu ứng nghịch từ vẫn có nhưng nhỏ hơn nhiều nên bỏ qua. Chuyển động nhiệt cản trở sự định hướng: độ từ hóa giảm khi nhiệt độ tăng.`,
              ]}
            />
          </Box>
          <Box kind="formula" title="Véc tơ từ hóa (tương tự véc tơ phân cực)">
            <MD>{String.raw`\vec J = \frac{\sum\vec p_m}{\Delta V} = \chi_m\vec H, \qquad \vec B = \mu_0(\vec H + \vec J) = \mu_0\mu\vec H, \qquad \mu = 1 + \chi_m`}</MD>
            <T>{String.raw`So với chương 9: $\vec P_e = \varepsilon_0\chi_e\vec E$, $\vec D = \varepsilon_0\vec E + \vec P_e$, $\varepsilon = 1 + \chi_e$. Nghịch từ $\chi_m < 0$, thuận từ $\chi_m > 0$ nhỏ.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "sat-tu",
      part: 1,
      kicker: "Mục 12.3 · Sắt từ",
      title: "Chất sắt từ",
      navTitle: "12.3 Sắt từ",
      body: (
        <>
          <Box kind="theorem" title="Đặc điểm của sắt từ" source={GT}>
            <UL
              items={[
                String.raw`$\mu$ rất lớn và **phụ thuộc** $H$: đường $B(H)$ không tuyến tính, có **từ hóa bão hòa**.`,
                String.raw`**Từ trễ**: khi giảm $H$ về $0$ vẫn còn **từ dư** $B_r$; muốn khử phải đặt từ trường ngược bằng **lực kháng từ** $H_c$. Đồ thị là chu trình từ trễ; diện tích chu trình tỉ lệ năng lượng tiêu hao mỗi lần từ hóa.`,
                String.raw`Chỉ là sắt từ dưới **nhiệt độ Curie** $T_C$ (sắt khoảng $770°$C); trên $T_C$ thành thuận từ.`,
                "Nguyên nhân: các **miền từ hóa tự nhiên** (đômen), trong mỗi miền các mômen từ spin đã song song nhau. Từ trường ngoài làm các miền cùng hướng lớn lên và xoay theo.",
              ]}
            />
          </Box>
          <Box kind="tip" title="Sắt từ mềm và sắt từ cứng">
            <T>{String.raw`**Mềm** ($H_c$ nhỏ, chu trình hẹp, ít tổn hao): lõi máy biến thế, nam châm điện, rơ le. **Cứng** ($H_c$, $B_r$ lớn): nam châm vĩnh cửu, băng từ, ổ cứng.`}</T>
          </Box>
          <Box kind="trap" title="Đừng nhầm với điện môi Sécnhét">
            <T>{String.raw`Sắt từ và Sécnhét (chương 9) giống nhau ở bốn điểm: hệ số ($\mu$ hoặc $\varepsilon$) rất lớn và phụ thuộc trường, có hiện tượng trễ, có nhiệt độ Curie, có đômen. Đề trắc nghiệm hay đảo tên hai loại này.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 12",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c12-q1", "Chất có từ trường phụ $\\vec B'$ ngược chiều từ trường ngoài là",
              ["Sắt từ", "Thuận từ", "Nghịch từ", "Mọi chất"],
              2, "Nghịch từ: chỉ có hiệu ứng nghịch từ."),
            q("vl1-c12-q2", "Hiệu ứng nghịch từ xảy ra ở",
              ["Chỉ chất nghịch từ", "Chỉ chất thuận từ", "Mọi nguyên tử", "Chỉ sắt từ"],
              2, "Là tính chất của mọi nguyên tử; ở thuận từ nó bị hiệu ứng định hướng lấn át."),
            q("vl1-c12-q3", "Trên nhiệt độ Curie, chất sắt từ trở thành",
              ["Nghịch từ", "Thuận từ", "Siêu dẫn", "Vẫn là sắt từ"],
              1, "Chuyển động nhiệt phá vỡ các đômen."),
            q("vl1-c12-q4", "Lõi máy biến thế nên làm bằng",
              ["Sắt từ cứng", "Sắt từ mềm", "Chất thuận từ", "Chất nghịch từ"],
              1, "Chu trình từ trễ hẹp, tổn hao ít."),
            q("vl1-c12-q5", "Đặc điểm **không** phải của sắt từ",
              ["$\\mu$ rất lớn", "$\\mu$ không phụ thuộc $H$", "Có từ trễ", "Có nhiệt độ Curie"],
              1, "$\\mu$ của sắt từ phụ thuộc mạnh vào $H$."),
          ]}
        />
      ),
    },
  ],
};
