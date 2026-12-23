import { Box } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, GT, TL } from "./bai";

export const kt1: LectureChapter = {
  subject: "ky-nang-thuyet-trinh",
  slug: "chuong-1",
  number: 1,
  title: "Tổng quan về thuyết trình",
  sections: [
    {
      id: "khai-niem",
      part: 1,
      kicker: "Mục 1.1–1.2 · Khái niệm, vai trò",
      title: "Thuyết trình là gì, sinh viên được gì",
      navTitle: "1.1–1.2. Khái niệm, vai trò",
      body: (
        <>
          <Box kind="teacher">
            <T>{"Môn kỹ năng nên không có công thức; câu hỏi tự luận thường hỏi **liệt kê và giải thích** (các loại hình, các yếu tố) hoặc **phân biệt** hai loại hình. Mẹo học: mỗi danh sách nhớ bằng **tên mục + một ví dụ**. Câu trả lời có ví dụ cụ thể luôn được điểm cao hơn câu trả lời chỉ có định nghĩa."}</T>
          </Box>
          <Box kind="def" title="Khái niệm" source={GT("1.1")}>
            <T>{"Thuyết trình là **quá trình trình bày thông tin, ý tưởng hoặc quan điểm trước một đối tượng nhất định** với mục đích **truyền đạt, thuyết phục hoặc giải thích**."}</T>
            <T>{"Không chỉ là nói: người thuyết trình phối hợp ngôn ngữ, giọng điệu, cử chỉ, hình ảnh và phương tiện trình bày. Giáo trình dẫn câu của Dale Carnegie: thuyết trình hiệu quả là khả năng khiến người khác làm điều bạn muốn họ làm."}</T>
          </Box>
          <Box kind="formula" title="Năm vai trò với sinh viên" source={GT("1.2")}>
            <UL
              ordered
              items={[
                "**Xây dựng hình ảnh cá nhân**: thể hiện năng lực, sự tự tin trước giảng viên và bạn bè.",
                "**Thúc đẩy sự nghiệp**: phỏng vấn xin việc, thuyết phục đồng nghiệp, cấp trên.",
                "**Cải thiện kỹ năng giao tiếp**: chuẩn bị, trình bày, trả lời câu hỏi giúp nói lưu loát hơn.",
                "**Tăng cường làm việc nhóm**: phân công, hợp tác trong bài thuyết trình nhóm.",
                "**Phát triển tư duy sáng tạo**: tìm tòi, tổng hợp thông tin từ nhiều nguồn.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "loai-hinh",
      part: 1,
      kicker: "Mục 1.3 · Các loại hình",
      title: "Năm loại hình thuyết trình",
      navTitle: "1.3. Loại hình",
      body: (
        <>
          <Box kind="teacher">
            <T>{"Phân loại theo **mục tiêu**: muốn người nghe **hiểu** (cung cấp thông tin), **đồng ý/hành động** (thuyết phục), **có động lực** (truyền cảm hứng), **vui** (giải trí), hay pha trộn (kết hợp). Hỏi \"bài này muốn người nghe làm gì sau khi nghe?\" là phân loại được."}</T>
          </Box>
          <Box kind="def" title="1. Cung cấp thông tin" source={GT("1.3.1")}>
            <T>{"Mục tiêu: giúp người nghe **hiểu rõ, nắm vững** một vấn đề, khái niệm. Ví dụ: giáo viên giảng bài mới, nhà khoa học báo cáo kết quả, nhân viên hướng dẫn dùng phần mềm. Hiệu quả khi: cấu trúc logic từ khái quát đến chi tiết, ngôn ngữ đơn giản, có phương tiện trực quan, có tương tác."}</T>
          </Box>
          <Box kind="def" title="2. Thuyết phục" source={GT("1.3.2")}>
            <T>{"Mục tiêu cao hơn: **thay đổi suy nghĩ, quan điểm, hành động** của người nghe. Ví dụ: chào hàng, gọi vốn, luật sư bào chữa, vận động cử tri. Cần lập luận chặt chẽ, số liệu, dẫn chứng; khơi gợi cảm xúc; dự đoán trước câu hỏi và phản đối; lặp lại ý chính. Kết hợp **lý trí và cảm xúc**."}</T>
          </Box>
          <Box kind="def" title="3. Truyền cảm hứng" source={GT("1.3.3")}>
            <T>{"Đi xa hơn thuyết phục: **chạm đến trái tim**, khơi dậy niềm tin, hy vọng, đam mê và **thôi thúc hành động**. Ví dụ: Nick Vujicic, TED/TEDx, CEO khích lệ nhân viên. Công cụ: câu chuyện cá nhân chân thật, ngôn ngữ giàu cảm xúc, con số ấn tượng, và **lời kêu gọi hành động** rõ ràng."}</T>
          </Box>
          <Box kind="def" title="4. Giải trí · 5. Kết hợp" source={GT("1.3.4–1.3.5")}>
            <UL
              items={[
                "**Giải trí**: mang lại tiếng cười, thư giãn (diễn viên hài, MC). Cần chủ đề gần gũi, ngôn ngữ dí dỏm, điều khiển giọng, cử chỉ, biểu cảm.",
                "**Kết hợp**: pha trộn các loại trên trong một bài, ví dụ nhân viên bán hàng vừa giới thiệu sản phẩm (thông tin), vừa kể chuyện khách hàng thành công (thuyết phục, cảm hứng). Giúp bài đa dạng, tránh nhàm chán, người nghe nhớ lâu.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Bảng phân biệt nhanh">
            <UL
              items={[
                "Thông tin → người nghe **biết, hiểu**. Thước đo: họ giải thích lại được.",
                "Thuyết phục → người nghe **đồng ý, chọn, làm**. Thước đo: họ đổi quan điểm hoặc hành động.",
                "Truyền cảm hứng → người nghe **muốn thay đổi bản thân**. Thước đo: động lực, cam kết hành động.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "yeu-to",
      part: 1,
      kicker: "Mục 1.4 · Bốn yếu tố",
      title: "Bốn yếu tố cấu thành bài thuyết trình hiệu quả",
      navTitle: "1.4. Bốn yếu tố",
      body: (
        <>
          <Box kind="formula" title="Người thuyết trình · Nội dung · Phương tiện · Khán giả" source={GT("1.4")}>
            <UL
              ordered
              items={[
                "**Người thuyết trình** (\"linh hồn\"): phong thái tự tin (đứng thẳng, giao tiếp bằng mắt, giọng rõ), am hiểu sâu chủ đề, diễn đạt mạch lạc, ngoại hình chỉn chu, kiểm soát thời gian.",
                "**Nội dung** (\"cốt lõi\"): cấu trúc mở bài – thân bài – kết luận; bằng chứng, số liệu, ví dụ thực tế; phù hợp trình độ khán giả; có yếu tố sáng tạo (câu chuyện, hình ảnh, video).",
                "**Phương tiện hỗ trợ**: slide đơn giản, ít chữ, dùng từ khóa; video ngắn, liên quan, âm thanh rõ; biểu đồ chọn đúng loại, ít màu.",
                "**Khán giả**: phân tích tâm lý và mong đợi; điều chỉnh ngôn ngữ, tránh thuật ngữ quá chuyên môn; tạo cơ hội hỏi, góp ý.",
              ]}
            />
          </Box>
          <Box kind="tip" title="Ví dụ trong giáo trình" source={GT("1.4.4")}>
            <T>{"Cùng một nhóm sinh viên: trước **nhà đầu tư** thì tập trung số liệu, lợi nhuận tiềm năng, kế hoạch phát triển; trước **bạn cùng lớp** về vấn đề xã hội thì dùng câu chuyện cảm động, hình ảnh sinh động. Khán giả quyết định cách trình bày."}</T>
          </Box>
          <Box kind="trap" title="Lỗi đánh máy trong phụ lục giáo trình">
            <T>{"Phụ lục ghi bài diễn văn Gettysburg của Abraham Lincoln năm 1963; đúng là **1863** (năm 1963 là bài \"Tôi có một giấc mơ\" của Martin Luther King). Tên cũng bị gõ thành \"Linconln\"."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Câu hỏi tự luận chương 1",
      title: "Dàn ý trả lời",
      navTitle: "Câu hỏi tự luận",
      body: (
        <>
          <Bai
            title="Câu 1 · Liệt kê và giải thích các loại hình thuyết trình"
            source={TL(1)}
            problem="Liệt kê và giải thích các loại hình thuyết trình phổ biến?"
            steps={[
              ["Mở", "Thuyết trình chia theo mục tiêu người nói muốn đạt; giáo trình nêu 5 loại."],
              ["Thân: mỗi loại 3 ý", "Với từng loại (thông tin, thuyết phục, truyền cảm hứng, giải trí, kết hợp): **mục tiêu**, **một ví dụ**, **điều kiện hiệu quả**. Ví dụ thuyết phục: gọi vốn; cần lập luận, số liệu, khơi gợi cảm xúc."],
              ["Kết", "Mỗi loại có yêu cầu riêng; hiểu rõ giúp chọn cách trình bày phù hợp; điểm chung là tự tin, nhiệt huyết, thông điệp rõ."],
            ]}
            answer="5 loại × (mục tiêu + ví dụ + điều kiện hiệu quả)"
          />
          <Bai
            title="Câu 4 · Phân biệt thông tin và thuyết phục"
            source={TL(1)}
            problem="Phân tích sự khác biệt giữa thuyết trình cung cấp thông tin và thuyết trình thuyết phục. Lấy ví dụ minh họa cho từng loại."
            steps={[
              ["Tiêu chí 1: mục tiêu", "Thông tin: người nghe hiểu, nắm vững. Thuyết phục: người nghe thay đổi quan điểm, đồng ý hoặc hành động."],
              ["Tiêu chí 2: cách xây dựng", "Thông tin: cấu trúc logic khái quát → chi tiết, ngôn ngữ dễ hiểu, trực quan. Thuyết phục: lập luận chặt chẽ, số liệu, dẫn chứng, cảm xúc, lường trước phản đối."],
              ["Tiêu chí 3: kết cấu thân bài hay dùng (chương 2)", "Thông tin: trật tự tuyến tính. Thuyết phục: vấn đề – giải pháp."],
              ["Ví dụ", "Thông tin: \"Hướng dẫn dùng hệ thống LMS cho tân sinh viên\". Thuyết phục: \"Vì sao lớp nên chuyển sang làm bài tập nhóm trên GitHub\"."],
            ]}
            answer="So sánh theo tiêu chí, không viết hai đoạn tách rời"
          />
          <Bai
            title="Câu 2 · Yếu tố nào quan trọng nhất?"
            source={TL(1)}
            problem="Theo bạn, yếu tố nào là quan trọng nhất trong một bài thuyết trình thành công? Vì sao?"
            steps={[
              ["Nêu đủ 4 yếu tố", "Người thuyết trình, nội dung, phương tiện hỗ trợ, khán giả."],
              ["Chọn một và bảo vệ", "Câu hỏi mở nên chọn yếu tố nào cũng được nếu lập luận tốt. Ví dụ chọn **khán giả**: mục tiêu, nội dung, phương tiện, cách nói đều phải điều chỉnh theo khán giả (ví dụ nhà đầu tư và bạn cùng lớp)."],
              ["Kết", "Khẳng định bài thành công là sự kết hợp hài hòa cả bốn; yếu tố đã chọn là điểm xuất phát."],
            ]}
            answer="Nêu đủ 4 yếu tố, chọn 1, lập luận bằng ví dụ"
          />
        </>
      ),
    },
    {
      id: "quiz",
      part: 2,
      kicker: "Tự kiểm tra",
      title: "Quiz Chương 1",
      navTitle: "Quiz cuối chương",
      body: (
        <Quiz
          items={[
            q("kt-c1-q1", "Một nhóm startup trình bày ý tưởng để nhà đầu tư rót vốn. Mục tiêu chính thuộc loại",
              ["Cung cấp thông tin", "Thuyết phục", "Giải trí", "Không thuộc loại nào"],
              1, "Muốn người nghe hành động (rót vốn). Nếu kèm tầm nhìn truyền cảm hứng thì là kết hợp."),
            q("kt-c1-q2", "Loại hình hướng tới chạm đến cảm xúc và thôi thúc người nghe thay đổi bản thân",
              ["Cung cấp thông tin", "Thuyết phục", "Truyền cảm hứng", "Giải trí"],
              2, "Ví dụ TED Talk, Nick Vujicic."),
            q("kt-c1-q3", "Giáo trình gọi yếu tố nào là \"linh hồn\" của bài thuyết trình?",
              ["Nội dung", "Người thuyết trình", "Khán giả", "Phương tiện hỗ trợ"],
              1, "Nội dung được gọi là \"cốt lõi\"."),
            q("kt-c1-q4", "Điều nào **không** nằm trong 5 vai trò của thuyết trình với sinh viên theo giáo trình?",
              ["Xây dựng hình ảnh cá nhân", "Tăng cường làm việc nhóm", "Thay thế kiến thức chuyên môn", "Phát triển tư duy sáng tạo"],
              2, "Kỹ năng thuyết trình bổ trợ, không thay thế chuyên môn."),
            q("kt-c1-q5", "Thuyết trình trước người ngoài ngành, nên",
              ["Dùng nhiều thuật ngữ để thể hiện chuyên môn", "Giải thích đơn giản, dùng ví dụ thực tế", "Bỏ phần ví dụ cho ngắn", "Đọc nguyên văn tài liệu"],
              1, "Điều chỉnh ngôn ngữ theo khán giả (1.4.4)."),
          ]}
        />
      ),
    },
  ],
};
