import { Box } from "@/components/lecture/blocks";
import { MD, T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, NH, SLIDE } from "./bai";

/** Chương 11 theo slide `Phys1-Ch11S.pdf` của cô Tô Thị Thảo. */
const S = SLIDE("Chương 11");

export const vl11: LectureChapter = {
  subject: "vat-ly-1",
  slug: "chuong-11",
  number: 11,
  title: "Hiện tượng cảm ứng điện từ",
  sections: [
    {
      id: "faraday-lenz",
      part: 1,
      kicker: "Mục 11.1 · Các định luật về cảm ứng điện từ",
      title: "Faraday, Lenz và dòng Foucault",
      navTitle: "11.1 Faraday – Lenz",
      body: (
        <>
          <Box kind="teacher">
            <T>{String.raw`Cả chương xoay quanh **một** công thức $\xi = -\frac{d\Phi_m}{dt}$. Tự cảm và hỗ cảm chỉ là trường hợp từ thông do chính mạch đó hoặc mạch bên cạnh gây ra. Bài tập gần như luôn là: viết $\Phi_m = BS\cos\alpha$, xem đại lượng nào thay đổi, rồi chia cho $\Delta t$.`}</T>
          </Box>
          <Box kind="def" title="Thí nghiệm Faraday (1831)" source={S}>
            <UL
              items={[
                "Dòng cảm ứng xuất hiện trong mạch kín khi từ thông qua mạch **biến đổi**, và chỉ tồn tại trong thời gian đó.",
                "Cường độ dòng cảm ứng tỉ lệ với **tốc độ** biến đổi từ thông; chiều phụ thuộc từ thông tăng hay giảm.",
              ]}
            />
          </Box>
          <Box kind="theorem" title="Định luật Lenz" source={S}>
            <T>{String.raw`Dòng điện cảm ứng có chiều sao cho từ trường do nó gây ra **chống lại nguyên nhân** sinh ra nó. Từ thông tăng: $\vec B'$ ngược chiều $\vec B$; từ thông giảm: $\vec B'$ cùng chiều $\vec B$.`}</T>
          </Box>
          <Box kind="theorem" title="Định luật cơ bản (Faraday)" source={S}>
            <MD>{String.raw`\xi_c = -\frac{d\Phi_m}{dt}, \qquad \Phi_m = BS\cos\alpha,\ \ \alpha = (\vec B, \vec n)`}</MD>
            <T>{String.raw`Suy ra từ bảo toàn năng lượng: công cản $-I_c\,d\Phi_m$ chuyển thành năng lượng $\xi_cI_c\,dt$. Dấu "−" là định luật Lenz. Cuộn $N$ vòng: nhân thêm $N$. Thanh dài $l$ trượt với vận tốc $v$ vuông góc $\vec B$: $|\xi| = Blv$. Định nghĩa Wb: từ thông giảm đều về $0$ trong $1$ s sinh ra $1$ V.`}</T>
          </Box>
          <Box kind="def" title="Dòng điện xoáy (Foucault)" source={S}>
            <T>{String.raw`Khối vật dẫn trong từ trường biến thiên có dòng cảm ứng khép kín $I_F = \frac{\xi_F}{R}$, lớn vì $R$ nhỏ. Có hại: tỏa nhiệt, giảm hiệu suất động cơ và máy biến thế (khắc phục bằng lõi ghép lá thép mỏng cách điện). Có lợi: phanh điện từ, lò cảm ứng, máy dò kim loại.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "tu-cam",
      part: 1,
      kicker: "Mục 11.2–11.3 · Tự cảm, hỗ cảm",
      title: "Tự cảm và hỗ cảm",
      navTitle: "11.2–11.3 Tự cảm, hỗ cảm",
      body: (
        <>
          <Box kind="def" title="Tự cảm" source={S}>
            <MD>{String.raw`\Phi_m = LI, \qquad \xi_{tc} = -L\frac{dI}{dt}, \qquad L_{\text{ống dây}} = \mu_0\mu\frac{n^2}{l}S\ \ (\text{H})`}</MD>
            <T>{String.raw`Dòng trong mạch thay đổi làm từ thông **của chính nó** thay đổi. $L$ chỉ phụ thuộc hình dạng, kích thước mạch và môi trường; $L$ đo **quán tính** của mạch với sự biến đổi dòng điện (như khối lượng trong cơ học). Đóng mạch: dòng tăng chậm; ngắt mạch: dòng tự cảm cùng chiều dòng ban đầu, có thể gây tia lửa.`}</T>
          </Box>
          <Box kind="def" title="Hiệu ứng bề mặt" source={S}>
            <T>{String.raw`Dòng cao tần bị dòng tự cảm đẩy ra lớp bề mặt dây dẫn ($f = 10^3$ Hz: khoảng $2$ mm; $f = 10^5$ Hz: khoảng $0{,}2$ mm). Ứng dụng: dây rỗng tải cao tần, tôi bề mặt kim loại bằng dòng cao tần.`}</T>
          </Box>
          <Box kind="def" title="Hỗ cảm" source={S}>
            <MD>{String.raw`\Phi_{12} = MI_1,\ \ \Phi_{21} = MI_2\ \ (M_{12} = M_{21} = M), \qquad \xi_{hc2} = -M\frac{dI_1}{dt}`}</MD>
            <T>{String.raw`Dòng biến thiên trong mạch này sinh suất điện động trong mạch kia. Ứng dụng chính: **máy biến thế**.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "nang-luong",
      part: 1,
      kicker: "Mục 11.4 · Năng lượng từ trường",
      title: "Năng lượng từ trường",
      navTitle: "11.4 Năng lượng từ trường",
      body: (
        <>
          <Box kind="formula" title="Năng lượng ống dây" source={S}>
            <T>{String.raw`Định luật Ohm khi đóng mạch: $\xi = Ri + L\frac{di}{dt}$. Nhân với $i\,dt$: năng lượng nguồn = nhiệt + $Li\,di$. Tích phân phần sau:`}</T>
            <MD>{String.raw`W = \frac{1}{2}LI^2`}</MD>
          </Box>
          <Box kind="theorem" title="Mật độ năng lượng từ trường" source={S}>
            <MD>{String.raw`w_m = \frac{1}{2}\frac{B^2}{\mu_0\mu} = \frac{1}{2}BH, \qquad W_m = \frac{1}{2}\int_V BH\,dV`}</MD>
            <T>{String.raw`So sánh với điện trường: $w_e = \frac{1}{2}ED$, $W_e = \frac{1}{2}CU^2$. Cặp $C \leftrightarrow L$, $U \leftrightarrow I$, $E, D \leftrightarrow H, B$.`}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Ngân hàng trắc nghiệm · Cảm ứng điện từ",
      title: "Tính suất điện động cảm ứng",
      navTitle: "Bài tập ngân hàng",
      body: (
        <>
          <Box kind="formula" title="Ba cách làm từ thông thay đổi">
            <T>{String.raw`$\Phi_m = BS\cos\alpha$: thay đổi $B$ (câu 95, 97, 98), thay đổi $S$ (câu 93) hoặc thay đổi góc $\alpha$ (câu 94). Luôn tính $|\xi| = \frac{|\Delta\Phi_m|}{\Delta t}$.`}</T>
          </Box>
          <Bai
            title="Câu 93 · diện tích trong từ trường tăng"
            source={NH}
            problem={String.raw`Khung dây đi vào từ trường đều $B = 0{,}15$ T vuông góc mặt khung. Trong $\Delta t = 0{,}2$ s, phần diện tích trong từ trường tăng từ $100$ cm² lên $400$ cm². Suất điện động cảm ứng bằng`}
            opts={["22,5 mV", "7,5 mV", "15 mV", "45 mV"]}
            steps={[["$\\Delta\\Phi = B\\,\\Delta S$", String.raw`$|\xi| = \frac{0{,}15 \cdot 300 \cdot 10^{-4}}{0{,}2} = 0{,}0225$ V. Nhớ đổi cm² sang m² ($\times 10^{-4}$).`]]}
            answer="Chọn A"
          />
          <Bai
            title="Câu 94 · quay vòng dây"
            source={NH}
            problem={String.raw`Vòng tròn $r = 30$ cm trong từ trường đều $B = 0{,}25$ T. Trong $0{,}05$ s, vòng quay từ vị trí **vuông góc** với $\vec B$ đến vị trí **song song** với $\vec B$. Suất điện động trung bình xấp xỉ`}
            opts={["9,42 V", "0,45 V", "1,41 V", "6,00 V"]}
            steps={[
              ["Đọc đúng góc", String.raw`"Mặt vòng vuông góc $\vec B$" nghĩa là pháp tuyến song song $\vec B$: $\Phi_1 = BS$. Mặt vòng song song $\vec B$: $\Phi_2 = 0$.`],
              ["Thay số", String.raw`$|\xi| = \frac{B\pi r^2}{\Delta t} = \frac{0{,}25 \cdot \pi \cdot 0{,}09}{0{,}05} \approx 1{,}41$ V.`],
            ]}
            answer="Chọn C"
          />
          <Bai
            title="Câu 97 · tìm góc"
            source={NH}
            problem={String.raw`Vòng tròn $R = 10$ cm, $\vec B$ có hướng không đổi hợp với **mặt phẳng vòng** góc $\alpha$, $\frac{dB}{dt} = 0{,}25$ T/s. Suất điện động $3{,}92$ mV. Góc $\alpha$ bằng`}
            opts={["90°", "30°", "60°", "0"]}
            steps={[
              ["Góc với mặt phẳng, không phải với pháp tuyến", String.raw`Thành phần vuông góc mặt vòng là $B\sin\alpha$, nên $|\xi| = \frac{dB}{dt}\pi R^2\sin\alpha$.`],
              ["Giải", String.raw`$\sin\alpha = \frac{3{,}92 \cdot 10^{-3}}{0{,}25 \cdot \pi \cdot 0{,}01} \approx 0{,}5 \Rightarrow \alpha = 30°$.`],
            ]}
            answer="Chọn B"
          />
          <Bai
            title="Câu 98 · tìm tốc độ biến thiên"
            source={NH}
            problem={String.raw`Khung vuông cạnh $10$ cm, $\vec B$ hợp với mặt khung góc $30°$, suất điện động $3$ mV. $\frac{dB}{dt}$ bằng`}
            opts={["0,6 T/s", "0,3 T/s", "0,35 T/s", "1 T/s"]}
            steps={[["Cùng cách như câu 97", String.raw`$\frac{dB}{dt} = \frac{\xi}{a^2\sin 30°} = \frac{3 \cdot 10^{-3}}{0{,}01 \cdot 0{,}5} = 0{,}6$ T/s.`]]}
            answer="Chọn A"
          />
          <Bai
            title="Câu 95 · từ trường tăng"
            source={NH}
            problem={String.raw`Khung vuông cạnh $20$ cm nằm trong từ trường vuông góc mặt khung. Trong $0{,}25$ s, $B$ tăng từ $0{,}12$ T lên $0{,}36$ T. Tính suất điện động trung bình.`}
            steps={[["$\\Delta\\Phi = S\\,\\Delta B$", String.raw`$|\xi| = \frac{0{,}04 \cdot 0{,}24}{0{,}25} = 0{,}0384$ V.`]]}
            answer="$\xi \approx 38{,}4$ mV"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra · ngân hàng trắc nghiệm",
      title: "Quiz Chương 11",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("vl1-c11-q1", "Độ lớn suất điện động cảm ứng tỉ lệ thuận với (câu 44)",
              ["Tốc độ biến thiên của từ trường", "Tốc độ biến thiên của điện trường", "Tốc độ biến thiên của từ thông", "Tốc độ biến thiên của điện thông"],
              2, "$\\xi = -\\frac{d\\Phi_m}{dt}$: từ thông, không chỉ riêng $B$."),
            q("vl1-c11-q2", "Từ thông qua mạch đang **giảm** thì $\\vec B$ của dòng cảm ứng tại các điểm trong mạch (câu 43)",
              ["Vuông góc $\\vec B$ gốc", "Song song $\\vec B$ gốc", "Cùng hướng $\\vec B$ gốc", "Ngược hướng $\\vec B$ gốc"],
              2, "Lenz: chống lại sự giảm, tức bù thêm cùng chiều."),
            q("vl1-c11-q3", "Tốc độ biến thiên của từ trường tăng 4 lần thì suất điện động cảm ứng (câu 96)",
              ["Không đổi", "Tăng 16 lần", "Tăng 2 lần", "Tăng 4 lần"],
              3, "Tỉ lệ bậc nhất với $\\frac{d\\Phi}{dt}$."),
            q("vl1-c11-q4", "Ống dây có số vòng tăng gấp đôi (giữ nguyên chiều dài, tiết diện) thì hệ số tự cảm",
              ["Tăng 2 lần", "Tăng 4 lần", "Giảm 2 lần", "Không đổi"],
              1, "$L = \\mu_0\\mu\\frac{n^2}{l}S$."),
            q("vl1-c11-q5", "Dòng điện qua cuộn cảm $L = 0{,}2$ H tăng đều từ $0$ đến $5$ A trong $0{,}1$ s. Độ lớn suất điện động tự cảm",
              ["1 V", "10 V", "0,1 V", "2,5 V"],
              1, "$|\\xi| = L\\frac{\\Delta I}{\\Delta t} = 0{,}2 \\cdot 50$."),
            q("vl1-c11-q6", "Năng lượng từ trường của cuộn cảm $L$ có dòng $I$",
              ["$LI$", "$\\frac{1}{2}LI^2$", "$\\frac{1}{2}L^2I$", "$LI^2$"],
              1, "Tương tự $\\frac{1}{2}CU^2$ của tụ."),
          ]}
        />
      ),
    },
  ],
};
