import { Box } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, GT, TL } from "./bai";

export const kt3: LectureChapter = {
  subject: "ky-nang-thuyet-trinh",
  slug: "chuong-3",
  number: 3,
  title: "Thực hiện bài thuyết trình",
  sections: [
    {
      id: "phuong-phap",
      part: 1,
      kicker: "Mục 3.1.1 · Phương pháp trình bày",
      title: "Năm phương pháp trình bày",
      navTitle: "3.1.1. Phương pháp trình bày",
      body: (
        <>
          <Box kind="teacher">
            <T>{"Chương 3 là phần \"đứng trên sân khấu\". Câu hỏi tự luận của chương hầu hết là **tình huống** (quên số liệu, hỏng máy chiếu, khán giả thờ ơ, bị cắt thời gian). Công thức trả lời chung: **giữ bình tĩnh → xử lý ngay → phương án dự phòng → bài học rút ra**."}</T>
          </Box>
          <Box kind="formula" title="Ưu và nhược của từng cách" source={GT("3.1.1")}>
            <UL
              ordered
              items={[
                "**Đọc thuộc lòng**: không cần bản thảo; nhưng đòi trí nhớ tốt, quên một đoạn là mất bình tĩnh. Nay ít dùng.",
                "**Nói tùy hứng**: không chuẩn bị, dựa vào ứng biến (họp, thảo luận); tự nhiên nhưng dễ lan man.",
                "**Đọc từ bản thảo**: chính xác (diễn văn, bài khoa học); nhưng thiếu tự nhiên, khó linh hoạt.",
                "**Nói ứng biến**: có chuẩn bị trước nhưng không dùng bản thảo; tự nhiên, linh hoạt, tạo tương tác; cần kiến thức sâu, tư duy nhanh.",
                "**Kết hợp bản thảo và ứng biến**: bản thảo cho phần quan trọng, ứng biến để giải thích, ví dụ. Vừa chính xác vừa hấp dẫn.",
              ]}
            />
          </Box>
          <Box kind="trap" title="Phân biệt hai cách dễ nhầm">
            <T>{"**Tùy hứng** = không chuẩn bị. **Ứng biến** = có chuẩn bị kỹ, chỉ không đọc bản thảo. Bài thuyết trình nhóm ở lớp nên dùng ứng biến hoặc kết hợp, cầm thẻ gợi ý từ khóa."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "ba-phan",
      part: 1,
      kicker: "Mục 3.1.2–3.1.4 · Mở, thân, kết",
      title: "Trình bày ba phần",
      navTitle: "3.1.2–3.1.4. Mở, thân, kết",
      body: (
        <>
          <Box kind="formula" title="Tám cách mở bài" source={GT("3.1.2")}>
            <T>{"Kể câu chuyện · đặt câu hỏi mở · hình ảnh ẩn dụ, video · trích dẫn câu nói nổi tiếng · hài hước khéo léo · minh họa cụ thể · thông tin gây sốc (ví dụ \"chỉ 20% sinh viên biết cách học hiệu quả\") · kết hợp chào hỏi, giới thiệu và tóm tắt các ý chính."}</T>
          </Box>
          <Box kind="trap" title="Những điều tránh ở mở bài" source={GT("3.1.2")}>
            <UL
              items={[
                "Mở bài lạc đề; âm thanh gây khó chịu (lật giấy, ho).",
                "Câu hỏi **đóng** chỉ trả lời có/không (\"Các bạn có thấy tự học là quan trọng không?\").",
                "Chuyện hài không gây cười; câu hỏi quá hóc búa hoặc quá chung chung.",
                "**Mở đầu bằng lời xin lỗi** (\"bài của tôi chưa chuẩn bị tốt\") làm mất tự tin.",
                "Dài dòng: mở bài **không quá 10%** thời lượng.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Thân bài và kết luận" source={GT("3.1.3–3.1.4")}>
            <UL
              items={[
                "**Thân bài**: cấu trúc rõ, chia nhỏ ý; **từ nối** (thứ nhất, thứ hai, tuy nhiên...); ví dụ thực tế; ngôn ngữ dễ hiểu; phương tiện hỗ trợ; tương tác.",
                "**Kết luận**: báo trước sắp kết thúc → tóm tắt ý chính → kêu gọi hành động → câu hỏi mở → câu kết ấn tượng. Ngắn gọn, không lặp lại quá nhiều, **nối lại với mở bài** tạo vòng tròn.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "phi-ngon-ngu",
      part: 1,
      kicker: "Mục 3.2.1 · Phi ngôn ngữ",
      title: "Ngôn ngữ cơ thể và giọng nói",
      navTitle: "3.2.1. Phi ngôn ngữ",
      body: (
        <>
          <Box kind="def" title="Quy luật 7% – 38% – 55%" source={GT("3.2.1")}>
            <T>{"Theo Albert Mehrabian (UCLA), như giáo trình dẫn: **7% từ ngữ**, **38% ngữ điệu**, **55% ngôn ngữ cơ thể**."}</T>
          </Box>
          <Box kind="trap" title="Đừng hiểu quá rộng con số này">
            <T>{"Nghiên cứu gốc của Mehrabian đo cách người nghe đoán **cảm xúc, thái độ** của người nói khi lời nói và giọng, nét mặt **mâu thuẫn** nhau; chính ông lưu ý không áp dụng cho mọi kiểu giao tiếp. Khi làm bài, cứ ghi đúng 7–38–55 như giáo trình; ý nên rút ra là: khi lời và cử chỉ lệch nhau, người nghe tin cử chỉ."}</T>
          </Box>
          <Box kind="formula" title="Bảy yếu tố phi ngôn ngữ" source={GT("3.2.1")}>
            <UL
              items={[
                "**Tư thế**: đứng thẳng, vai thả lỏng, hơi ngả về khán giả. Nam đứng hai chân rộng khoảng 30 cm, nữ khép chân hình chữ V. Không tựa bàn, khoanh tay, đút tay túi quần; không quay lưng hay đứng chắn đèn chiếu; đứng **nghiêng 45°** với màn chiếu.",
                "**Di chuyển**: chỉ khi cần nhấn ý hoặc chuyển phần; đổi vị trí để bao quát mọi nhóm; cách khán giả khoảng **1 mét**.",
                "**Cử chỉ tay**: trong khoảng **từ cằm đến thắt lưng**; tránh vặn tay, đưa tay lên mặt, khoanh tay, chỉ tay vào khán giả.",
                "**Nét mặt**: tươi tắn, phù hợp nội dung.",
                "**Ánh mắt**: nhìn theo hình chữ **M, W hoặc Z**, mỗi điểm khoảng **3 giây**; không nhìn chằm chằm hay đảo mắt liên tục.",
                "**Giọng nói**: âm lượng hợp phòng, tốc độ thay đổi, nhấn ý chính, có ngắt nghỉ.",
                "**Trang phục**: gọn gàng, lịch sự, hợp chủ đề và đối tượng.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "tinh-huong",
      part: 1,
      kicker: "Mục 3.2.2–3.2.5 · Kỹ năng nâng cao",
      title: "Thời gian, tình huống, thuyết phục, sợ sân khấu",
      navTitle: "3.2.2–3.2.5. Kỹ năng nâng cao",
      body: (
        <>
          <Box kind="formula" title="Quản lý thời gian" source={GT("3.2.2")}>
            <T>{"Lập kế hoạch chi tiết (chia phần, gán phút cho từng phần), dùng đồng hồ, tập luyện bấm giờ, nói ngắn gọn. Đúng giờ thể hiện **tôn trọng khán giả** và sự chuyên nghiệp."}</T>
          </Box>
          <Box kind="formula" title="Xử lý tình huống" source={GT("3.2.3")}>
            <UL
              items={[
                "**Giữ bình tĩnh** trước tiên: hít thở sâu.",
                "**Quên bài**: dừng một chút, xem slide hoặc ghi chú (\"Để tôi xem lại slide này một chút nhé\"); diễn đạt ý theo cách khác.",
                "**Câu hỏi khó**: nghe kỹ; biết thì trả lời ngắn, thẳng; không biết thì **thành thật thừa nhận và hứa tìm hiểu thêm**.",
                "**Thiết bị hỏng**: thông báo, tương tác bằng câu hỏi hoặc câu chuyện trong lúc chờ; chuyển sang tài liệu in, bảng trắng.",
                "**Khán giả gây rối**: lịch sự, nhìn thẳng, nhắc giữ trật tự, gọi tên nếu biết; nghiêm trọng thì tạm dừng.",
                "**Mất điện**: tận dụng để tương tác, thảo luận, tiếp tục bằng giọng nói.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Năm cách thuyết phục" source={GT("3.2.4")}>
            <T>{"Bằng **sự thông cảm, thấu hiểu** (nhập vai người nghe) · bằng **sự tin tưởng** (bắt đầu từ điểm chung để câu trả lời đầu tiên là \"đồng ý\"; nêu cả ưu và khuyết) · bằng **sự lôi cuốn** (khen thật lòng, không xu nịnh) · bằng **uy tín** · tạo **sự khan hiếm, duy nhất**."}</T>
          </Box>
          <Box kind="def" title="Nỗi sợ sân khấu (Glossophobia)" source={GT("3.2.5")}>
            <T>{"Khoảng 75% mọi người từng trải qua ở mức nào đó, nên là bình thường. Khắc phục: chuẩn bị kỹ, luyện tập trước gương hoặc bạn bè, dùng ghi chú; **đổi suy nghĩ** từ \"mình sẽ làm mọi người thất vọng\" sang tập trung truyền đạt; rèn giao tiếp; hít thở, ngủ đủ; tìm người cố vấn."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "danh-gia",
      part: 1,
      kicker: "Mục 3.3 · Đánh giá",
      title: "Đánh giá hiệu quả bài thuyết trình",
      navTitle: "3.3. Đánh giá",
      body: (
        <>
          <Box kind="formula" title="Mục tiêu và yêu cầu" source={GT("3.3.1–3.3.2")}>
            <UL
              items={[
                "**Mục tiêu**: đo mức đạt mục tiêu; nhận ra điểm mạnh, điểm cần cải thiện; đưa gợi ý cụ thể; giúp tự tin hơn ở lần sau.",
                "**Yêu cầu**: dựa trên tiêu chí và bằng chứng, không cảm tính; chỉ rõ điểm mạnh, yếu kèm ví dụ; góp ý tích cực, không chỉ trích gay gắt; đánh giá **ngay sau** khi kết thúc.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Bốn nhóm tiêu chí" source={GT("3.3.3")}>
            <UL
              ordered
              items={[
                "**Nội dung**: mục đích rõ, bố cục logic, lập luận chặt chẽ, trình bày hấp dẫn.",
                "**Phi ngôn ngữ**: tư thế, di chuyển, cử chỉ, nét mặt, ánh mắt, giọng, trang phục.",
                "**Slide**: 6x6, nhất quán, mỗi slide một ý, chữ dễ đọc, tương phản, hình rõ nét, hiệu ứng đơn giản, không lỗi chính tả.",
                "**Tương tác**: câu hỏi mở, lắng nghe và tôn trọng ý kiến, không khí thoải mái, quan sát phản ứng.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Phương pháp đánh giá" source={GT("3.3.4")}>
            <T>{"**Tự đánh giá** (bước đầu tiên, quan trọng nhất; xem lại video; bảng tự chấm: không bao giờ 1 điểm, thỉnh thoảng 2, thường xuyên 3, luôn luôn 4) · từ **người thân, bạn bè** · từ **chuyên gia** · từ **khán giả** qua phiếu đánh giá, phỏng vấn ngắn."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Câu hỏi tự luận chương 3",
      title: "Xử lý tình huống",
      navTitle: "Câu hỏi tự luận",
      body: (
        <>
          <Bai
            title="Câu 7 · Quên số liệu giữa chừng"
            source={TL(3)}
            problem="Đang trình bày phần thực trạng của bài tập lớn, bạn đột nhiên không nhớ con số cần minh họa. Bạn làm gì, lấy lại bình tĩnh thế nào, có thể nhờ khán giả khéo léo không, rút ra bài học gì?"
            steps={[
              ["Bình tĩnh", "Dừng 2–3 giây, hít thở; khán giả thường không nhận ra một khoảng dừng ngắn."],
              ["Xử lý", "Xem slide hoặc thẻ gợi ý (\"Để tôi xem lại slide này một chút nhé\"). Nếu không có, diễn đạt bằng xu hướng (\"hơn một nửa\", \"tăng gần gấp đôi\") rồi hứa gửi số chính xác sau."],
              ["Nhờ khán giả khéo léo", "Biến thành câu hỏi tương tác: \"Theo các bạn, tỷ lệ này khoảng bao nhiêu?\", hoặc nhờ thành viên nhóm phụ trách số liệu bổ sung."],
              ["Bài học", "Đưa số liệu quan trọng lên slide; ghi thẻ gợi ý; luyện tập có bấm giờ; phân công người giữ số liệu trong nhóm."],
            ]}
            answer="Bình tĩnh → tra slide/ghi chú → nói xu hướng hoặc hỏi khán giả → bài học"
          />
          <Bai
            title="Câu 8 · Máy chiếu tắt"
            source={TL(3)}
            problem="Máy chiếu đột ngột tắt và không khởi động lại được. Làm sao giữ bình tĩnh, tiếp tục không cần máy chiếu, và chuẩn bị dự phòng thế nào?"
            steps={[
              ["Thông báo, giữ nhịp", "\"Xin mọi người thông cảm, chúng ta gặp chút trục trặc kỹ thuật. Trong lúc chờ, mình cùng thảo luận một câu hỏi nhé.\""],
              ["Tiếp tục", "Nói theo dàn ý trên thẻ gợi ý; vẽ sơ đồ, viết số liệu chính lên bảng trắng; phát tài liệu in nếu có; tăng giọng nói và cử chỉ."],
              ["Dự phòng", "Đến sớm kiểm tra thiết bị; mang bản PDF trong USB và trên mạng; in vài trang tóm tắt; thuộc dàn ý không phụ thuộc slide."],
            ]}
            answer="Thông báo → tương tác → bảng trắng/tài liệu in; dự phòng từ trước"
          />
          <Bai
            title="Câu 10 · Chuẩn bị 20 phút, chỉ còn 15 phút"
            source={TL(3)}
            problem="Bạn chuẩn bị bài 20 phút nhưng chỉ còn 15 phút. Rút gọn thế nào, ưu tiên nội dung nào, và báo khán giả ra sao?"
            steps={[
              ["Báo lịch sự", "\"Do thời gian có hạn, tôi sẽ tập trung vào những điểm quan trọng nhất; phần chi tiết tôi sẽ gửi tài liệu sau.\""],
              ["Giữ khung, cắt chi tiết", "Giữ mở bài ngắn (không quá 10% = 1,5 phút), giữ **thông điệp chính và kết luận**. Ở thân bài giữ mỗi ý chính một câu chủ đề và **một** ví dụ mạnh nhất; bỏ ví dụ phụ, video dài, phần lịch sử."],
              ["Ưu tiên", "Ý gắn trực tiếp với mục tiêu (2W1H) trước; ý \"hay nhưng không cần\" sau."],
              ["Bài học", "Soạn kịch bản có đánh dấu sẵn phần có thể cắt."],
            ]}
            answer="Giữ mở – thông điệp – kết, cắt ví dụ phụ, báo trước và gửi tài liệu"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 3",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("kt-c3-q1", "Theo quy luật Mehrabian trong giáo trình, ngôn ngữ cơ thể chiếm",
              ["7%", "38%", "55%", "75%"],
              2, "7% từ ngữ, 38% ngữ điệu, 55% ngôn ngữ cơ thể."),
            q("kt-c3-q2", "Cử chỉ tay nên nằm trong khoảng",
              ["Trên đầu", "Từ cằm đến thắt lưng", "Dưới thắt lưng", "Trong túi quần"],
              1, "Tạo cảm giác tự tin, chuyên nghiệp."),
            q("kt-c3-q3", "Cách mở bài nào giáo trình khuyên **tránh**?",
              ["Đặt câu hỏi mở", "Kể câu chuyện liên quan", "Xin lỗi vì chuẩn bị chưa tốt", "Trích dẫn câu nói nổi tiếng"],
              2, "Lời xin lỗi làm giảm sự tự tin và uy tín."),
            q("kt-c3-q4", "Phần mở bài nên chiếm không quá",
              ["5% thời lượng", "10% thời lượng", "25% thời lượng", "50% thời lượng"],
              1, "Mục 3.1.2."),
            q("kt-c3-q5", "Khán giả hỏi câu bạn không biết, nên",
              ["Trả lời đại cho xong", "Lờ đi", "Thành thật thừa nhận và hứa tìm hiểu thêm", "Hỏi ngược lại để làm khó"],
              2, "Tạo thiện cảm và thể hiện sự trung thực."),
            q("kt-c3-q6", "Phương pháp có chuẩn bị kỹ nhưng không dùng bản thảo khi nói là",
              ["Đọc thuộc lòng", "Nói tùy hứng", "Nói ứng biến", "Đọc từ bản thảo"],
              2, "Tùy hứng là không chuẩn bị."),
            q("kt-c3-q7", "Để bao quát khán giả, ánh mắt nên di chuyển theo",
              ["Một điểm cố định", "Hình chữ M, W hoặc Z, mỗi điểm khoảng 3 giây", "Trần nhà", "Màn chiếu"],
              1, "Mục 3.2.1."),
          ]}
        />
      ),
    },
  ],
};
