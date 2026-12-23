import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, SLIDE } from "./bai";

/** Chương 9 theo slide `Phys1-Ch9S.pdf` của cô Tô Thị Thảo; mục 9.3–9.4 bổ sung theo giáo trình Vật lý 1 và TN. */
const S = SLIDE("Chương 9");
const GT = "Giáo trình Vật lý 1 và TN · Chương 9";

export const vl9: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-9",
  number: 9,
  title: "Điện môi",
  sections: [
    {
      id: "phan-cuc",
      part: 1,
      kicker: "Mục 9.1 · Sự phân cực điện môi",
      title: "Hiện tượng phân cực và ba cơ chế phân cực",
      navTitle: "9.1 Phân cực điện môi",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Chương ngắn, thiên về lý thuyết. Ý chính: điện môi **không có điện tích tự do**, nên trong điện trường nó chỉ "phân cực" tạo ra điện tích **liên kết**, làm điện trường bên trong yếu đi $\varepsilon$ lần. Đây là lý do hằng số $\varepsilon$ xuất hiện trong mọi công thức của chương 7–8.`}</T>
          </Box>
          <Box kind="def" title="Hiện tượng phân cực" source={S}>
            <T>{String.raw`Đặt thanh điện môi vào điện trường: trên các mặt giới hạn xuất hiện điện tích trái dấu (mặt gần vật mang điện tích trái dấu với nó). Điện môi đồng chất, đẳng hướng thì trong lòng không xuất hiện điện tích.`}</T>
          </Box>
          <Box kind="formula" title="So sánh với vật dẫn" source={S}>
            <MD>{String.raw`\begin{array}{l|l}
\text{Vật dẫn (điện hưởng)} & \text{Điện môi (phân cực)} \\ \hline
\text{Điện tích tự do, mật độ } \sigma & \text{Điện tích liên kết, mật độ } \sigma' \\
\vec E \text{ không xuyên qua (màn chắn tĩnh điện)} & \vec E' \text{ ngược chiều } \vec E_0,\ \vec E = \vec E_0 + \vec E' \\
\text{Trung hòa lại khi bỏ } \vec E_0 & \text{Có thể còn phân cực khi bỏ } \vec E_0
\end{array}`}</MD>
          </Box>
          <Box kind="def" title="Ba cơ chế phân cực" source={S}>
            <UL
              items={[
                String.raw`**Phân cực định hướng**: phân tử **tự phân cực** ($\vec p_e \neq 0$ sẵn, ví dụ H₂O, NH₃, NaCl) bị điện trường xoay cho cùng hướng.`,
                String.raw`**Phân cực điện tử**: phân tử **không phân cực** (H₂, N₂, Cl₂) bị biến dạng lớp vỏ electron, $\vec p_e = \varepsilon_0\alpha\vec E$ ($\alpha$: độ phân cực phân tử).`,
                "**Phân cực ion**: trong tinh thể, mạng ion dương dịch theo chiều điện trường, mạng ion âm dịch ngược chiều.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "vec-to-phan-cuc",
      part: 1,
      kicker: "Mục 9.2–9.3 · Véc tơ phân cực, điện trường tổng hợp",
      title: "Véc tơ phân cực và điện trường trong điện môi",
      navTitle: "9.2–9.3 Véc tơ phân cực",
      body: (
        <>
          <Box kind="def" title="Véc tơ phân cực điện môi" source={S}>
            <MD>{String.raw`\vec P_e = \frac{\sum\vec p_{ei}}{\Delta V} = \varepsilon_0\chi_e\vec E\ \ (\text{C/m}^2), \qquad \chi_e = n_0\alpha \ \text{(độ cảm điện môi)}`}</MD>
            <T>{String.raw`Với điện môi tự phân cực ở điện trường yếu $\chi_e = \frac{n_0p_e^2}{3\varepsilon_0kT}$ (giảm khi nhiệt độ tăng); điện trường mạnh thì $P_e$ bão hòa.`}</T>
          </Box>
          <Box kind="theorem" title="Liên hệ với điện tích liên kết" source={S}>
            <MD>{String.raw`\sigma' = P_e\cos\alpha = P_{en}`}</MD>
            <T>{String.raw`Mật độ điện tích liên kết trên mặt giới hạn bằng hình chiếu của $\vec P_e$ lên pháp tuyến mặt đó.`}</T>
          </Box>
          <Box kind="theorem" title="Điện trường tổng hợp trong điện môi" source={GT}>
            <T>{String.raw`Xét điện môi lấp đầy tụ phẳng: điện tích liên kết tạo $E' = \frac{\sigma'}{\varepsilon_0} = \chi_eE$, ngược chiều $E_0$:`}</T>
            <MD>{String.raw`E = E_0 - E' = E_0 - \chi_eE \ \Rightarrow\ E = \frac{E_0}{1 + \chi_e} = \frac{E_0}{\varepsilon}, \qquad \varepsilon = 1 + \chi_e`}</MD>
            <MD>{String.raw`\vec D = \varepsilon_0\vec E + \vec P_e = \varepsilon_0(1 + \chi_e)\vec E = \varepsilon_0\varepsilon\vec E`}</MD>
            <T>{String.raw`Đây chính là nguồn gốc của $\varepsilon$ trong định luật Coulomb và trong $C = \frac{\varepsilon_0\varepsilon S}{d}$: lấp điện môi vào tụ làm $E$ giảm $\varepsilon$ lần, $U$ giảm, nên $C$ tăng $\varepsilon$ lần.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "dac-biet",
      part: 1,
      kicker: "Mục 9.4 · Điện môi đặc biệt",
      title: "Sécnhét và hiệu ứng áp điện",
      navTitle: "9.4 Điện môi đặc biệt",
      body: (
        <>
          <Box kind="def" title="Điện môi Sécnhét (xecnhet)" source={GT}>
            <UL
              items={[
                String.raw`Hằng số điện môi **rất lớn** (hàng nghìn) và **phụ thuộc** điện trường: quan hệ $P_e$ theo $E$ không tuyến tính.`,
                String.raw`Có **hiện tượng điện trễ**: khi bỏ điện trường vẫn còn phân cực dư (giống từ trễ của sắt từ ở chương 12).`,
                String.raw`Chỉ có tính chất này dưới một nhiệt độ gọi là **nhiệt độ Curie**; trên nhiệt độ đó trở thành điện môi thường.`,
                "Nguyên nhân: điện môi gồm nhiều miền phân cực tự nhiên (đômen).",
              ]}
            />
          </Box>
          <Box kind="def" title="Hiệu ứng áp điện" source={GT}>
            <T>{String.raw`Nén hoặc kéo một số tinh thể (thạch anh, muối Sécnhét...) theo phương nhất định thì trên mặt tinh thể xuất hiện điện tích trái dấu: **hiệu ứng áp điện thuận**. Ngược lại, đặt điện trường vào thì tinh thể biến dạng: **hiệu ứng áp điện nghịch**. Ứng dụng: micro, loa áp điện, bộ tạo dao động thạch anh trong đồng hồ và máy tính, cảm biến áp suất.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Bài luyện tập (tự soạn)",
      title: "Tụ phẳng có điện môi",
      navTitle: "Bài tập chương 9",
      body: (
        <>
          <Bai
            title="Bài 1 · điện tích liên kết trong tụ phẳng"
            source="Bài luyện tập tự soạn theo công thức chương 9"
            problem={String.raw`Tụ phẳng có mật độ điện tích tự do $\sigma = 4 \cdot 10^{-6}$ C/m², lấp đầy điện môi $\varepsilon = 4$. Tính $E_0$, $E$ trong điện môi, $P_e$ và mật độ điện tích liên kết $\sigma'$.`}
            steps={[
              ["Khi chưa có điện môi", String.raw`$E_0 = \frac{\sigma}{\varepsilon_0} = \frac{4 \cdot 10^{-6}}{8{,}86 \cdot 10^{-12}} \approx 4{,}5 \cdot 10^5$ V/m.`],
              ["Trong điện môi", String.raw`$E = \frac{E_0}{\varepsilon} \approx 1{,}13 \cdot 10^5$ V/m.`],
              ["Véc tơ phân cực", String.raw`$P_e = \varepsilon_0(\varepsilon - 1)E = \sigma\frac{\varepsilon - 1}{\varepsilon} = 3 \cdot 10^{-6}$ C/m², và $\sigma' = P_e = 3 \cdot 10^{-6}$ C/m².`],
              ["Kiểm tra", String.raw`$E = \frac{\sigma - \sigma'}{\varepsilon_0} = \frac{10^{-6}}{8{,}86 \cdot 10^{-12}} \approx 1{,}13 \cdot 10^5$ V/m. Khớp.`],
            ]}
            answer="$\sigma' = \sigma(\varepsilon - 1)/\varepsilon = 3 \cdot 10^{-6}$ C/m²"
          />
          <Bai
            title="Bài 2 · lấp điện môi vào tụ"
            source="Bài luyện tập tự soạn theo công thức chương 9"
            problem={String.raw`Tụ phẳng không khí được nạp đến $U$ rồi ngắt khỏi nguồn. Lấp đầy điện môi $\varepsilon$ vào giữa hai bản. $C$, $Q$, $U$, $E$, $W$ thay đổi thế nào? Nếu vẫn nối với nguồn thì sao?`}
            steps={[
              ["Ngắt nguồn: $Q$ giữ nguyên", String.raw`$C' = \varepsilon C$; $U' = \frac{Q}{C'} = \frac{U}{\varepsilon}$; $E' = \frac{E}{\varepsilon}$; $W' = \frac{Q^2}{2C'} = \frac{W}{\varepsilon}$.`],
              ["Nối nguồn: $U$ giữ nguyên", String.raw`$C' = \varepsilon C$; $Q' = \varepsilon Q$ (nguồn nạp thêm); $E$ không đổi ($= U/d$); $W' = \frac{1}{2}C'U^2 = \varepsilon W$.`],
            ]}
            answer="Mấu chốt: xác định đại lượng nào được giữ không đổi"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 9",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c9-q1", "Điện tích xuất hiện trên mặt điện môi khi phân cực là",
              ["Điện tích tự do", "Điện tích liên kết", "Electron dẫn", "Ion tự do"],
              1, "Điện môi không có điện tích tự do; điện tích liên kết chỉ dịch chuyển rất nhỏ quanh vị trí cân bằng."),
            q("vl1-c9-q2", "Phân tử H₂, N₂ trong điện trường phân cực theo cơ chế",
              ["Định hướng", "Điện tử", "Ion", "Không phân cực"],
              1, "Phân tử không phân cực: lớp vỏ electron biến dạng."),
            q("vl1-c9-q3", "Điện môi lấp đầy khoảng không gian có điện trường $E_0$ thì điện trường trong điện môi bằng",
              ["$\\varepsilon E_0$", "$E_0/\\varepsilon$", "$E_0$", "$E_0 - \\varepsilon$"],
              1, "$E = E_0 - E' = E_0/\\varepsilon$."),
            q("vl1-c9-q4", "Mật độ điện tích liên kết trên mặt điện môi bằng",
              ["Độ lớn $P_e$", "Hình chiếu của $\\vec P_e$ lên pháp tuyến mặt", "$\\varepsilon_0E$", "$D$"],
              1, "$\\sigma' = P_{en} = P_e\\cos\\alpha$."),
            q("vl1-c9-q5", "Đặc điểm **không** phải của điện môi Sécnhét",
              ["$\\varepsilon$ rất lớn", "$\\varepsilon$ phụ thuộc điện trường", "Có hiện tượng điện trễ", "Giữ tính chất ở mọi nhiệt độ"],
              3, "Trên nhiệt độ Curie trở thành điện môi thường."),
          ]}
        />
      ),
    },
  ],
};
