import { Box } from "@/components/lecture/blocks";
import { T, UL } from "@/components/lecture/math";
import { q } from "@/components/lecture/q";
import { Quiz } from "@/components/lecture/quiz";
import type { LectureChapter } from "../types";
import { Bai, SLIDE, TH } from "./bai";

/** Chương 2 theo slide "Chương 2 – Hệ điều hành Windows" của ThS. Trương Thị Tú Oanh. */
const S = SLIDE("Chương 2");

export const th2: LectureChapter = {
  subject: "tin-hoc-co-so-1",
  slug: "chuong-2",
  number: 2,
  title: "Hệ điều hành Windows",
  sections: [
    {
      id: "he-dieu-hanh",
      part: 1,
      kicker: "Mục 1 · Khái niệm và phân loại",
      title: "Hệ điều hành là gì",
      navTitle: "1. Hệ điều hành",
      body: (
        <>
          <Box kind="teacher">
            <T>{"Chương này có hai phần lý thuyết hay bị hỏi: **phân loại hệ điều hành** và **quy tắc tên tệp, đường dẫn**. Các thao tác còn lại (sao chép, xóa, ghim...) bạn đã dùng hằng ngày; chỉ cần nhớ đúng phím tắt."}</T>
          </Box>
          <Box kind="def" title="Định nghĩa" source={S}>
            <T>{"Hệ điều hành (OS) là **phần mềm hệ thống** điều hành, quản lý toàn bộ phần cứng và phần mềm của máy tính, đồng thời giao tiếp với người dùng: quản lý thiết bị nhập, xuất, lưu trữ; quản lý tập tin và nhận biết loại tập tin."}</T>
          </Box>
          <Box kind="def" title="Ba thành phần" source={S}>
            <UL
              items={[
                "**Kernel** (nhân): điều khiển mức thấp mọi phần cứng: đọc/ghi bộ nhớ, xử lý lệnh, dữ liệu vào ra với màn hình, bàn phím, chuột, mạng.",
                "**User Interface**: giao diện đồ họa (biểu tượng, desktop) hoặc dòng lệnh.",
                "**API** (giao diện lập trình ứng dụng): cho nhà phát triển viết chương trình chạy trên hệ điều hành.",
              ]}
            />
          </Box>
          <Box kind="formula" title="Phân loại" source={S}>
            <UL
              items={[
                "**Theo thiết bị**: máy tính (Windows, Linux, macOS, DOS), di động (Android, iOS), thiết bị nhúng (RTOS).",
                "**Theo khả năng hoạt động**: đơn nhiệm (DOS); đa nhiệm (Windows, Linux, UNIX).",
                "**Theo khả năng quản lý**: máy đơn lẻ (DOS, Windows 3.1); hệ điều hành mạng (UNIX, Linux, Windows Server).",
              ]}
            />
            <T>{"Windows: phổ biến, dễ dùng nhưng phải mua bản quyền. macOS: cho máy Apple, nền Unix, ổn định nhưng kén thiết bị. Linux: **mã nguồn mở**, nền Unix, bảo mật cao, phổ biến trên máy chủ."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "desktop",
      part: 1,
      kicker: "Mục 2–3 · Desktop, chạy ứng dụng",
      title: "Màn hình Windows và chạy chương trình",
      navTitle: "2–3. Desktop, ứng dụng",
      body: (
        <>
          <Box kind="def" title="Thành phần màn hình Desktop" source={S}>
            <T>{"Biểu tượng (icon), con trỏ chuột, nút **Start**, thanh **Taskbar**, vùng thông báo (Notification Area), Action Center. Menu Start chứa danh mục chương trình và các mục Shutdown, Settings, Documents, Pictures..."}</T>
          </Box>
          <Box kind="formula" title="Khởi động, đóng, chuyển ứng dụng" source={S}>
            <UL
              items={[
                "**Mở**: Start → chương trình; gõ tên vào ô tìm kiếm; nhấp biểu tượng trên Desktop hoặc Taskbar.",
                "**Đóng**: File → Close; nút × góc trên bên phải; phím `Alt + F4`.",
                "**Chuyển giữa các ứng dụng**: `Alt + Tab` hoặc nhấp trên Taskbar.",
              ]}
            />
          </Box>
          <Box kind="def" title="Shortcut và ghim" source={S}>
            <T>{"**Shortcut** là \"đường tắt\" mở nhanh tệp, thư mục, ứng dụng. Tạo: nhấp phải tệp → `Send to` → `Desktop (create shortcut)`, hoặc nhấp phải chỗ trống → `New` → `Shortcut`. Ứng dụng dùng thường xuyên có thể **ghim** lên Desktop, Taskbar hoặc Start Menu (nhấp phải → Pin)."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "tap-tin",
      part: 1,
      kicker: "Mục 4 · Quản lý tập tin và thư mục",
      title: "Tập tin, thư mục, đường dẫn",
      navTitle: "4. Tập tin, thư mục",
      body: (
        <>
          <Box kind="def" title="Tập tin (file)" source={S}>
            <T>{"Tập hợp thông tin có liên quan, lưu trên **bộ nhớ ngoài**, phân biệt bằng tên. Tên có dạng `Tên chính.Phần mở rộng`: tên chính bắt buộc, phần mở rộng (cho biết loại tệp) có thể có hoặc không, ngăn cách bằng dấu chấm. Ví dụ `Hoso.doc`, `Diem.xls`."}</T>
          </Box>
          <Box kind="formula" title="Quy tắc và loại tệp" source={S}>
            <UL
              items={[
                "Ký tự **không** được dùng trong tên: `/ \\ * ? < > ;` (Windows cấm thêm `: \" |`).",
                "Tệp chương trình: `EXE`, `COM`, `BAT`. Tệp hệ thống: `SYS`, `DLL`. Văn bản, dữ liệu: `DOC`, `TXT`, `HTM`. Mã nguồn: `PAS`, `C`, `CPP`.",
                "Ký tự đại diện: `*` thay cho **một nhóm** ký tự bất kỳ; `?` thay cho **đúng một** ký tự. Ví dụ `*.doc` là mọi tệp Word đời cũ; `bai?.txt` khớp `bai1.txt` nhưng không khớp `bai10.txt`.",
              ]}
            />
          </Box>
          <Box kind="def" title="Thư mục, cây thư mục, đường dẫn" source={S}>
            <T>{"Mỗi ổ đĩa có một **thư mục gốc** (như `C:\\`), chứa tệp và thư mục con; các thư mục lồng nhau tạo thành **cây thư mục**. **Đường dẫn** là dãy tên thư mục cách nhau bởi `\\`, kết thúc bằng thư mục hoặc tệp cần chỉ tới, ví dụ `D:\\Data\\Bai tap\\thc1.doc`. Nhờ đường dẫn, hai tệp trùng tên ở hai thư mục khác nhau vẫn phân biệt được."}</T>
          </Box>
          <Box kind="formula" title="Thao tác trong File Explorer" source={S}>
            <UL
              items={[
                "Mở File Explorer: `Windows + E`, hoặc nhấp phải nút Start.",
                "Chọn nhiều: `Shift` + nhấp (chọn liên tiếp), `Ctrl` + nhấp (chọn rời rạc).",
                "Sao chép `Ctrl + C`, cắt `Ctrl + X`, dán `Ctrl + V`, đổi tên `F2`, hoàn tác `Ctrl + Z`.",
                "Xóa tạm vào **Recycle Bin**: `Delete` (khôi phục: mở Recycle Bin → Restore). Xóa **vĩnh viễn**: `Shift + Delete`.",
              ]}
            />
          </Box>
        </>
      ),
    },
    {
      id: "cai-dat",
      part: 1,
      kicker: "Mục 5–6 · Tài nguyên, thiết bị, cài đặt",
      title: "Control Panel và Settings",
      navTitle: "5–6. Control Panel, Settings",
      body: (
        <>
          <Box kind="def" title="Control Panel" source={S}>
            <T>{"Thành phần của Windows để xem và thay đổi thiết lập hệ thống: thêm/gỡ phần cứng, phần mềm, tài khoản người dùng, mạng, âm thanh, chuột... Mở: gõ \"Control Panel\" vào ô tìm kiếm, hoặc `Windows + R` rồi gõ `control`."}</T>
          </Box>
          <Box kind="def" title="Settings (Windows 10)" source={S}>
            <T>{"Nơi cài đặt mới, nhiều tùy chỉnh hơn Control Panel. Nhanh nhất: `Windows + I`. Cũng mở được từ Start Menu, ô tìm kiếm, Action Center hoặc lệnh `start ms-settings:`."}</T>
          </Box>
          <Box kind="tip" title="Trong buổi thực hành" source={TH}>
            <T>{"Tài liệu thực hành yêu cầu: đổi theme và hình nền, xem thông tin hệ thống (phiên bản Windows, RAM, ổ đĩa), chỉnh ngày giờ, cài đặt chuột, xem cấu hình mạng (IP, DNS), gỡ phần mềm không dùng."}</T>
          </Box>
        </>
      ),
    },
    {
      id: "bai-tap",
      part: 2,
      kicker: "Bài tập thực hành I.1.4",
      title: "Thao tác tập tin, thư mục",
      navTitle: "Bài tập thực hành",
      body: (
        <>
          <Bai
            title="Bài I.1.4 · cây thư mục Data_2013"
            source={TH}
            problem="Sau khi tạo cây thư mục `Data_2013`, `Data_2014/Tuyen sinh` theo mẫu: (b) sao chép `tbts.doc` vào `Data_2014/Tuyen sinh` và đổi tên thành `tbts2014.doc`; (c) sao chép thư mục `Data_2014` thành `Data_2015`; (d) xóa tạm `TBTS.doc` trong `Data_2013` rồi khôi phục; (e) xóa hẳn `Gioithieu.ppt`; (f) tìm tệp `system.ini`."
            steps={[
              ["(b) Sao chép rồi đổi tên", "Chọn `tbts.doc` → `Ctrl + C` → mở `Data_2014\\Tuyen sinh` → `Ctrl + V` → chọn bản mới → `F2` → gõ `tbts2014.doc` → Enter."],
              ["(c) Sao chép cả thư mục", "Đứng ở thư mục cha, chọn `Data_2014` → `Ctrl + C` → `Ctrl + V` (Windows tạo \"Data_2014 - Copy\") → `F2` đổi tên thành `Data_2015`."],
              ["(d) Xóa tạm và khôi phục", "Chọn `TBTS.doc` → `Delete` (tệp vào Recycle Bin). Mở Recycle Bin → nhấp phải tệp → `Restore`: tệp trở về đúng vị trí cũ."],
              ["(e) Xóa vĩnh viễn", "Chọn `Gioithieu.ppt` → `Shift + Delete` → Yes. Tệp **không** vào Recycle Bin, không khôi phục bằng Restore được."],
              ["(f) Tìm kiếm", "Mở File Explorer ở ổ `C:` → gõ `system.ini` vào ô Search góc trên phải (thường nằm ở `C:\\Windows`)."],
            ]}
            answer="Nắm 4 phím: Ctrl+C/V, F2, Delete, Shift+Delete"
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
            q("th1-c2-q1", "Hệ điều hành nào là **đơn nhiệm**?",
              ["Windows 10", "Linux", "MS-DOS", "UNIX"],
              2, "DOS chỉ chạy một chương trình một lúc."),
            q("th1-c2-q2", "Tổ hợp phím xóa tệp **vĩnh viễn**, không qua Recycle Bin",
              ["`Delete`", "`Ctrl + Delete`", "`Shift + Delete`", "`Alt + Delete`"],
              2, "`Delete` chỉ đưa vào Recycle Bin."),
            q("th1-c2-q3", "Mẫu `bai?.txt` khớp với tệp nào?",
              ["`bai.txt`", "`bai12.txt`", "`bai5.txt`", "`baitap.txt`"],
              2, "`?` thay cho đúng một ký tự."),
            q("th1-c2-q4", "Ký tự nào **không** được dùng trong tên tệp?",
              ["`_`", "`-`", "`*`", "`(`"],
              2, "`*` là ký tự đại diện."),
            q("th1-c2-q5", "Đổi tên tệp đang chọn bằng phím",
              ["`F1`", "`F2`", "`F5`", "`F12`"],
              1, "F2 (Rename)."),
            q("th1-c2-q6", "Thành phần của hệ điều hành điều khiển trực tiếp phần cứng",
              ["User Interface", "Kernel", "API", "Shortcut"],
              1, "Kernel là nhân hệ điều hành."),
            q("th1-c2-q7", "Mở Settings của Windows 10 nhanh bằng",
              ["`Windows + I`", "`Windows + E`", "`Windows + R`", "`Alt + Tab`"],
              0, "`Windows + E` mở File Explorer, `Windows + R` mở Run."),
          ]}
        />
      ),
    },
  ],
};
