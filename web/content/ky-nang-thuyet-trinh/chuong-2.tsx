import { Box } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, GT, TL } from "./bai";

export const kt2: LectureChapter = {
  subject: "ky-nang-thuyet-trinh",
  slug: "chuong-2",
  number: 2,
  title: "Chuẩn bị bài thuyết trình",
  sections: [
    {
      id: "muc-tieu",
      part: 1,
      kicker: "Mục 2.1 · Mục tiêu và người nghe",
      title: "Xác định mục tiêu, tìm hiểu người nghe",
      navTitle: "2.1. Mục tiêu, người nghe",
      body: (
        <>
          <Box kind="teacher">
            <T>{"Chương dài nhất và \"thực dụng\" nhất: nó chính là quy trình làm bài thuyết trình nhóm của bạn. Thứ tự giáo trình: **mục tiêu → người nghe → chủ đề, thông tin → dàn ý, kịch bản → phương tiện → luyện tập**. Câu hỏi tự luận 8–10 yêu cầu bạn áp dụng đúng chuỗi này."}</T>
          </Box>
          <Box kind="theorem" title="Mục tiêu là bước đầu tiên và quan trọng nhất" source={GT("2.1.1")}>
            <T>{"Mục tiêu là **kết quả muốn đạt được sau bài nói**: người nghe hiểu, đồng ý, hoặc hành động. Có mục tiêu rõ thì: tập trung vào nội dung chính, loại bỏ thông tin thừa, chọn được hình thức trình bày và cách tương tác, và **đánh giá** được bài đã đạt hay chưa."}</T>
          </Box>
          <Box kind="formula" title="Phương pháp 2W1H, hai bước" source={GT("2.1.1")}>
            <UL
              items={[
                "**Why**: Tại sao tôi muốn truyền đạt điều này? Vì sao nó quan trọng với người nghe?",
                "**What**: Tôi muốn khán giả hiểu, nhớ điều gì?",
                "**How**: Tôi muốn khán giả cảm nhận và hành động như thế nào?",
              ]}
            />
            <T>{"Bước 1: đặt câu hỏi, liệt kê phương án trả lời cho từng yếu tố. Bước 2: chọn câu trả lời cụ thể, viết bằng **động từ hành động** đo được, ví dụ \"sinh viên liệt kê được ít nhất 3 lợi ích của tự học\", \"ít nhất 30% sinh viên đặt một mục tiêu tự học trong tuần tới\". Ưu điểm: toàn diện cả lý trí và cảm xúc. Nhược điểm: hơi trừu tượng, khó đo nếu không cụ thể hóa."}</T>
          </Box>
          <Box kind="formula" title="Ba cách phân loại người nghe" source={GT("2.1.2")}>
            <UL
              items={[
                "**Theo cách tiếp nhận**: thính giác (thích câu chuyện, giọng điệu), thị giác (thích hình ảnh, biểu đồ, số liệu), trực giác (thích cảm xúc, ý nghĩa, giá trị nhân văn).",
                "**Theo cách phản ứng**: thân thiện (cởi mở, hay hỏi), trung lập (cần bằng chứng, số liệu), thờ ơ (ngáp, xem đồng hồ), chống đối (bắt lỗi, hỏi khó).",
                "**Theo đặc điểm cá nhân**: tuổi tác, giới tính, trình độ, kinh nghiệm.",
              ]}
            />
            <T>{"Trước khi soạn, trả lời: người nghe là ai, họ đến để làm gì, họ đã biết gì, quy mô và không gian ra sao."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "chu-de",
      part: 1,
      kicker: "Mục 2.2 · Chủ đề, thông tin",
      title: "Chọn chủ đề và thu thập thông tin",
      navTitle: "2.2. Chủ đề, thông tin",
      body: (
        <>
          <Box kind="formula" title="Sáu tiêu chí chọn chủ đề" source={GT("2.2.1")}>
            <UL
              ordered
              items={[
                "Liên quan trực tiếp đến **mục tiêu**, thông điệp.",
                "Phù hợp **đối tượng nghe** (tuổi, trình độ, sở thích).",
                "Phù hợp **kiến thức, kinh nghiệm** của người nói.",
                "Có **tính thời sự**.",
                "Có **tính ứng dụng**, giá trị thực tế.",
                "**Gây tò mò**, hứng thú.",
              ]}
            />
            <T>{"Ví dụ giáo trình: \"Tương lai nghề nghiệp: những công việc nào sẽ biến mất và những công việc mới nào sẽ ra đời?\" (gây tò mò); \"Ứng dụng trí tuệ nhân tạo trong học tập\" (hợp với người nói đam mê công nghệ)."}</T>
          </Box>
          <Box kind="formula" title="Nguồn và quy trình thu thập" source={GT("2.2.2")}>
            <UL
              items={[
                "**Nguồn**: thư viện (tin cậy, chi tiết), Internet (nhiều, cập nhật nhưng phải kiểm chứng), thực tế (trải nghiệm, ví dụ sinh động), chuyên gia (góc nhìn sâu).",
                "**Quy trình**: xác định cần truyền đạt gì → lập kế hoạch nguồn và thời gian → ghi chép ý chính, số liệu, trích dẫn → **đánh giá** độ chính xác, tin cậy → sắp xếp logic (sơ đồ tư duy, bảng).",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "noi-dung",
      part: 1,
      kicker: "Mục 2.3 · Xây dựng nội dung",
      title: "Kết cấu, cấu trúc ba phần, kịch bản",
      navTitle: "2.3. Nội dung, kịch bản",
      body: (
        <>
          <Box kind="formula" title="Năm kiểu kết cấu thân bài (3–5 ý chính)" source={GT("2.3.1")}>
            <UL
              items={[
                "**Trình tự thời gian**: sự phát triển theo năm (lịch sử công nghệ thông tin).",
                "**Trật tự tuyến tính**: tổng quan → chi tiết, nguyên nhân → kết quả. Đơn giản nhất, hợp với bài **thông tin** và khán giả mới.",
                "**Vấn đề – giải pháp**: nêu vấn đề, phân tích nguyên nhân, đề xuất giải pháp. Hợp với bài **thuyết phục**.",
                "**So sánh – đối chiếu**: ưu, nhược của hai phương án. Hợp với khán giả đã có nền tảng.",
                "**Câu chuyện**: chuyện thật, ví dụ hoặc ẩn dụ dẫn dắt ý chính.",
              ]}
            />
          </Box>
          <Box kind="def" title="Cấu trúc ba phần" source={GT("2.3.2")}>
            <UL
              items={[
                "**Mở bài** (thu hút, giới thiệu): chào, giới thiệu bản thân và lý do chọn chủ đề; câu mở đầu ấn tượng; tóm tắt các điểm chính sẽ trình bày.",
                "**Thân bài** (làm rõ thông điệp): chia ý theo kết cấu đã chọn; mỗi ý một câu chủ đề; lập luận nhất quán; ví dụ, số liệu, hình ảnh; liên kết ý mạch lạc.",
                "**Kết luận** (đọng lại): báo trước sắp kết thúc; tóm tắt, nhấn ý quan trọng nhất; kêu gọi hành động (nếu có); câu kết ấn tượng hoặc câu hỏi mở và lời cảm ơn.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Mẫu kịch bản 10 phút" source={GT("2.3.3")}>
            <T>{"Kịch bản là \"xương sống\": bảng gồm các cột **Slide · Thời gian · Người thuyết trình · Nội dung · Lời nói**. Phân bổ mẫu: **mở bài 1 phút**, **thân bài 8,5 phút**, **kết luận 30 giây**. Cột người thuyết trình dùng khi nhóm có nhiều người nói."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "phuong-tien",
      part: 1,
      kicker: "Mục 2.4 · Phương tiện hỗ trợ",
      title: "Slide, video, âm thanh, mô hình, tương tác",
      navTitle: "2.4. Phương tiện hỗ trợ",
      body: (
        <>
          <Box kind="formula" title="Bốn nguyên tắc thiết kế slide" source={GT("2.4.1")}>
            <UL
              items={[
                "**KISS** (Keep It Simple, Stupid): tập trung ý chính, đơn giản.",
                "**6x6**: tối đa 6 dòng mỗi slide, mỗi dòng không quá 6 từ.",
                "**Tương phản**: màu chữ và nền tương phản, làm nổi phần quan trọng.",
                "**Nhất quán**: thống nhất phông, màu, bố cục, hiệu ứng toàn bài.",
              ]}
            />
            <T>{"Các loại slide: tiêu đề, nội dung, kết luận, cảm ơn. Công cụ: PowerPoint, Google Slides (làm nhóm), Canva (nhiều mẫu), Prezi (dạng zoom), Keynote, Sway, Beautiful.ai (AI tạo slide)."}</T>
          </Box>
          <Box kind="formula" title="Các phương tiện khác" source={GT("2.4.2–2.4.5")}>
            <UL
              items={[
                "**Video**: liên quan trực tiếp, ngắn, biên tập kỹ; kiểm tra âm thanh trước; có phương án dự phòng; chú ý **bản quyền**, dung lượng, mạng.",
                "**Âm thanh**: nhạc nền nhẹ, âm lượng vừa, chất lượng tốt; không lạm dụng; kiểm tra định dạng thiết bị hỗ trợ.",
                "**Đồ vật, mô hình**: liên quan, kích thước hợp phòng; sạch, an toàn, dùng thành thạo; cho khán giả quan sát, tương tác; có dự phòng khi hỏng.",
                "**Hoạt động tương tác** (câu hỏi, trò chơi): chuẩn bị kỹ, quan sát phản ứng, không chiếm quá nhiều thời gian.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "luyen-tap",
      part: 1,
      kicker: "Mục 2.5 · Luyện tập",
      title: "Luyện tập trước khi lên sân khấu",
      navTitle: "2.5. Luyện tập",
      body: (
        <>
          <Box kind="formula" title="Bốn phương pháp" source={GT("2.5.2")}>
            <UL
              ordered
              items={[
                "**Trước gương**: chỉnh dáng điệu, cử chỉ, nét mặt.",
                "**Trước nhóm nhỏ**: quen tương tác, nhận góp ý.",
                "**Ghi hình và xem lại**: nhìn khách quan giọng, tốc độ, biểu cảm.",
                "**Với công cụ hỗ trợ**: tập cùng slide để lời nói khớp hình ảnh.",
              ]}
            />
          </Box>
          <Box kind="tip" title="Lưu ý khi luyện tập" source={GT("2.5.3")}>
            <T>{"Nói to, truyền cảm như thật; bấm giờ để không quá dài, quá ngắn; thêm câu chuyển ý; dùng **thẻ gợi ý** ghi ý chính thay vì học thuộc từng chữ."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Câu hỏi tự luận chương 2",
      title: "Dàn ý trả lời",
      navTitle: "Câu hỏi tự luận",
      body: (
        <>
          <Bai
            title="Câu 1 · Vì sao xác định mục tiêu là bước đầu tiên, quan trọng nhất?"
            source={TL(2)}
            problem="Tại sao việc xác định mục tiêu của bài thuyết trình lại là bước đầu tiên và quan trọng nhất?"
            steps={[
              ["Định nghĩa", "Mục tiêu là kết quả muốn đạt sau bài nói: hiểu, đồng ý hoặc hành động."],
              ["Bốn lý do", "Mọi bước sau phụ thuộc mục tiêu: (1) chọn nội dung, bỏ thông tin thừa; (2) chọn kết cấu (thông tin → tuyến tính, thuyết phục → vấn đề – giải pháp); (3) chọn phương tiện và cách tương tác; (4) là thước đo để đánh giá bài."],
              ["Cách làm", "Nêu phương pháp 2W1H và yêu cầu viết mục tiêu bằng động từ hành động đo được."],
            ]}
            answer="Mục tiêu quyết định nội dung, kết cấu, phương tiện và là thước đo đánh giá"
          />
          <Bai
            title="Câu 5 · Nguyên tắc dùng slide"
            source={TL(2)}
            problem="Em hãy nêu một số nguyên tắc khi sử dụng slide trong bài thuyết trình?"
            steps={[
              ["Bốn nguyên tắc thiết kế", "KISS; 6x6 (6 dòng, 6 từ); tương phản; nhất quán."],
              ["Nguyên tắc dùng khi nói (chương 3)", "Mỗi slide một ý chính, tiêu đề là từ khóa; không đọc slide; đứng nghiêng 45° với màn chiếu, không quay lưng khán giả; không lỗi chính tả, hiệu ứng đơn giản."],
            ]}
            answer="KISS, 6x6, tương phản, nhất quán"
          />
          <Bai
            title="Câu 8 · Áp dụng cho bài thuyết trình nhóm"
            source={TL(2)}
            problem="Nhóm bạn được giao một dự án tự chọn. Hãy xác định mục tiêu, đối tượng nghe, xây dựng nội dung và chọn phương tiện hỗ trợ."
            steps={[
              ["Ví dụ chủ đề (tự chọn)", "\"Nhận diện lừa đảo trên không gian mạng\", nghe là sinh viên năm nhất, 10 phút."],
              ["Mục tiêu (2W1H)", "Why: sinh viên năm nhất hay bị lừa việc làm thêm, học bổng giả. What: nhận ra 3 dấu hiệu lừa đảo phổ biến. How: lo ngại vừa đủ, hành động: kiểm tra trước khi chuyển tiền. Mục tiêu đo được: sau bài, người nghe kể lại được 3 dấu hiệu."],
              ["Người nghe", "Thân thiện nhưng dễ thờ ơ, thiên về thị giác: dùng ảnh chụp tin nhắn mẫu, ít chữ."],
              ["Kết cấu và kịch bản", "Vấn đề – giải pháp: thực trạng → 3 thủ đoạn → cách nhận diện, xử lý. Mở bài 1 phút bằng câu hỏi \"Ai từng nhận tin nhắn trúng thưởng?\"; thân 8,5 phút; kết 30 giây kêu gọi hành động."],
              ["Phương tiện", "Slide theo 6x6, một video ngắn tình huống, một câu đố nhanh tương tác; có bản PDF dự phòng."],
            ]}
            answer="Đi đúng chuỗi: mục tiêu → người nghe → kết cấu → kịch bản → phương tiện"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 2",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("kt-c2-q1", "Trong 2W1H, câu \"Bạn muốn khán giả cảm nhận như thế nào?\" ứng với",
              ["Why", "What", "How", "Who"],
              2, "Why: vì sao; What: muốn khán giả hiểu gì."),
            q("kt-c2-q2", "Bài thuyết trình thuyết phục về ô nhiễm môi trường nên dùng kết cấu",
              ["Trình tự thời gian", "Vấn đề – giải pháp", "So sánh – đối chiếu", "Không cần kết cấu"],
              1, "Nêu vấn đề, nguyên nhân, giải pháp."),
            q("kt-c2-q3", "Quy tắc 6x6 nghĩa là",
              ["6 slide, mỗi slide 6 phút", "Tối đa 6 dòng mỗi slide, mỗi dòng không quá 6 từ", "6 màu, 6 phông chữ", "6 hình ảnh mỗi slide"],
              1, "Giúp slide gọn, khán giả nghe người nói."),
            q("kt-c2-q4", "Người nghe yêu cầu số liệu, bằng chứng trước khi đồng ý thuộc nhóm",
              ["Thân thiện", "Trung lập", "Thờ ơ", "Chống đối"],
              1, "Chống đối thì bắt lỗi, phản bác."),
            q("kt-c2-q5", "Trong kịch bản mẫu 10 phút của giáo trình, thân bài chiếm",
              ["5 phút", "7 phút", "8,5 phút", "9,5 phút"],
              2, "Mở 1 phút, thân 8,5 phút, kết 30 giây."),
            q("kt-c2-q6", "Mục tiêu nào viết đúng kiểu \"động từ hành động\" đo được?",
              ["Sinh viên thấy tự học là hay", "Sinh viên liệt kê được ít nhất 3 lợi ích của tự học", "Bài nói thật ấn tượng", "Nói hết nội dung đã chuẩn bị"],
              1, "Có hành vi cụ thể và con số để kiểm tra."),
          ]}
        />
      ),
    },
  ],
};
