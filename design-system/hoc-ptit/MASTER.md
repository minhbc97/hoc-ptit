# Học PTIT — Design System v1.0 (đã chốt 22/12/2026: phong cách Clay)

Đây là nguồn chuẩn duy nhất cho giao diện. Mỗi trang đọc file này trước. Nếu có `pages/<trang>.md` thì quy tắc trong đó được ưu tiên.
Token nằm ở [`tokens.css`](tokens.css), bản xem trước tương tác ở [`preview.html`](preview.html).

Soạn bằng: `ui-ux-pro-max` (quy tắc UX, tiếp cận, biểu đồ, kiểm tra font tiếng Việt) và `unslop` (hướng thiết kế, token, danh sách dấu hiệu AI-slop). Câu chữ được rà theo tinh thần `humanizer`.

## 0. Hướng thiết kế

| | |
|---|---|
| **Sản phẩm** | Trang học riêng của một người đi làm, tự học hệ từ xa CNTT PTIT: đọc bài giảng theo slide, giải đề mẫu từng bước, ôn nhanh bằng mini-game, thi thử 40 câu trong 80 phút |
| **Tính cách** | chính xác, điềm tĩnh, có chút tinh nghịch ở phần trò chơi |
| **Thế giới** | vở ô li, bút bi xanh của học trò, bút đỏ chấm bài của thầy, phiếu tô trắc nghiệm trong phòng thi |
| **Điểm nhấn** | (1) chính công thức và đồ thị tương tác trong bài giảng; (2) phiếu trả lời 40 ô và biểu đồ điểm yếu theo chương sau khi thi thử |
| **Chữ ký** | ô tròn trắc nghiệm A/B/C/D, tô kín như bút chì khi chọn. Dùng thống nhất cho mọi câu hỏi: quiz, ôn chương, thi thử, mini-game |

### Vì sao không theo gợi ý tự động của ui-ux-pro-max

Lệnh `--design-system` gợi ý Claymorphism, màu tím `#7C3AED` và font Baloo 2 / Comic Neue. Bộ này nhắm tới trẻ em, trong khi unslop xếp tông tím–xanh vào dấu hiệu AI-slop. Phần được giữ lại từ skill: quy tắc tương phản 4.5:1, focus nhìn thấy được, vùng chạm tối thiểu 44px, `prefers-reduced-motion`, không dùng emoji làm icon, biểu đồ có nhãn chữ thay vì chỉ dựa vào màu.

### v0.2: phong cách Clay theo demo người dùng chọn

Người dùng chọn phong cách của demo [uupm.cc/demo/educational-platform](https://www.uupm.cc/demo/educational-platform). Người dùng đã chốt Clay. **Mọi giá trị ở bảng dưới thắng các giá trị Tối giản ở mục 1–3** (các mục đó giữ lại làm lịch sử). Trong app, token Clay là mặc định ở `web/app/tokens.css`, không cần `data-style`. Các phần chữ ký (ô tròn A/B/C/D), bố cục 4 khu vực và quy tắc tiếp cận không đổi.

| | Demo | Học PTIT (Clay) |
|---|---|---|
| Khối | viền 3px `#2D3748`, bo 24px, bóng cứng `6px 6px 0` + bóng trong | giống demo. Nút, ô, tag dùng viền 2px và bóng `3px 3px 0`; bấm thì khối lún xuống |
| Nền | kem đào, các mảng pastel | `#FFF8F1` và 5 pastel: đào, trời, tím nhạt, bạc hà, hồng. Chữ chính trên mọi pastel ≥ 12:1 |
| Nút chính | xanh lá `#22C55E`, **chữ trắng 2.2:1** (trượt chuẩn) | xanh lá `#22C55E`, **chữ tối 7.2:1** |
| Tiêu đề | Fredoka 700 | **Baloo 2** 700, vì Fredoka không có dấu tiếng Việt (xem mục 2) |
| Nội dung | DM Sans; nút và menu dùng Nunito | **Nunito** cho toàn bộ, vì DM Sans không có dấu tiếng Việt |
| Màu ý nghĩa | | đúng = bạc hà, sai/bẫy thi = hồng, mục đang chọn = trời, bước hiện tại = vàng nhạt, chương yếu = đỏ kèm chữ "cần ôn" |
| Nền tối | không có | có: nền `#141821`, viền sáng `#8D99AE` để còn thấy khối, nút xanh lá chữ tối 10.2:1 |

## 1. Màu

- Mặt nền, thẻ, viền, chữ đều trung tính. Màu đến từ nội dung.
- **Mực xanh** (`--ink`) là màu nhấn duy nhất: nút chính, mục đang chọn, bước giải hiện tại, link, vòng focus.
- **Bút đỏ** (`--pen`) chỉ mang nghĩa: sai, bẫy thi, chương yếu nhất.
- **Xanh lá** (`--ok`) chỉ mang nghĩa: đúng, đã xong.
- **Vàng đất** (`--flag`) chỉ mang nghĩa: câu đánh dấu xem lại.
- Chữ thân bài đạt AAA (≥ 7:1) ở cả hai nền. Màu nhấn và màu trạng thái đạt AA (≥ 4.5:1) trên mọi mặt nền.
- Không gradient đổi sắc, không chữ gradient, không glow, không bóng có màu.

## 2. Chữ

| Vai trò | Font | Ghi chú |
|---|---|---|
| Giao diện + bài giảng | **Be Vietnam Pro** 400/500/600 | Thiết kế cho tiếng Việt, dấu chồng không dính dòng |
| Tiêu đề chương, trang lớn | **Literata** 400/500 | Chỉ dùng ở cỡ ≥ 32px, hợp với font KaTeX |
| Số liệu, đồng hồ, code, keycap | **JetBrains Mono** 400/500 | Số `tabular-nums` |

- Cả 3 font đều có subset `vietnamese`, đã đối chiếu trong `google-fonts.csv` của ui-ux-pro-max.
- Font tự host qua `@fontsource/be-vietnam-pro`, `@fontsource-variable/literata`, `@fontsource-variable/jetbrains-mono` (đã cài trong `web/`). Không dùng `next/font/google` vì cách đó cần mạng lúc build.
- Thang chữ: 12 · 13 · 15 · 17 · 20 · 24 · 32 · 44. Chữ bài giảng 17px, cao dòng 1.7.
- Phân cấp bằng cỡ chữ và màu, không bằng độ đậm. Không dùng 700–900. Viết hoa kiểu câu, không có nhãn VIẾT HOA giãn chữ.
- Số thập phân dùng dấu phẩy kiểu Việt: `7,25 / 10`.

### Font ở phong cách Clay (kiểm tra 22/12/2026)

Đã cài và render thử chữ Việt (file thử đã xoá sau khi chốt):

- **Fredoka:** gói chỉ có `latin`, `latin-ext`, `hebrew`. Chữ "ỳ" rơi sang font khác nét mảnh, "Ô" hiện lệch dấu. Không dùng.
- **DM Sans:** gói chỉ có `latin`, `latin-ext`. Chữ "ỉ", "ử" rơi font. Không dùng.
- **Baloo 2** (thay Fredoka) và **Nunito** đều có bộ `vietnamese`, hiển thị đủ dấu. Cả hai đều tròn, đậm, cùng tinh thần với demo.

## 3. Khoảng cách, bo góc, chuyển động

- Lưới 4px: 4 8 12 16 20 24 32 40 48 64.
- Bo góc: keycap 4 · nút 10 · thẻ 14 · panel 18. Bo trong = bo ngoài − padding.
- Một đường cong `cubic-bezier(0.22, 1, 0.36, 1)`. Thời lượng 150 / 200 / 360ms. Chỉ animate `transform`, `opacity`, `color`, `background`, `border`.
- Không lặp vô cớ, không nảy, không `hover:scale`. Tắt toàn bộ khi người dùng bật `prefers-reduced-motion`.

## 4. Thành phần chung

- **Nút:** chính (nền mực), phụ (nền raised + viền mảnh), chữ (ghost). Cao 40, cỡ lớn 44.
- **Keycap:** phím tắt hiển thị dạng `Space`, `←`, `→`, `1`–`4`, `/`.
- **Ô trắc nghiệm (chữ ký):** tròn 32px, viền `--fg-2`. Khi tô thì nền `--pencil`, chữ đảo màu. Khi chấm: đúng có viền xanh + dấu ✓ vẽ bằng SVG, sai có gạch đỏ.
- **Chấm trạng thái môn:** đã xong (xanh lá, đặc), đang học (mực, đặc), sắp học (rỗng).
- **Icon:** [Radix Icons](https://www.radix-ui.com/icons) qua gói `@radix-ui/react-icons` (đã cài trong `web/`).
  - Giữ cỡ gốc **15px**, được vẽ trên lưới 15×15. Không phóng lên 16/18px vì nét sẽ bị nhòe; nếu cần to hơn thì nhân đúng 2 lần (30px).
  - Màu lấy theo vai trò chữ (`currentColor`), thường là `--fg-2` hoặc `--fg-3`. Icon không có màu riêng.
  - Khoảng cách tới nhãn 8px, mọi icon trong một danh sách thẳng một cột.
  - Bảng tra cố định cho app:

    | Việc | Icon |
    |---|---|
    | Tìm | `MagnifyingGlassIcon` |
    | Điều hướng | `ChevronLeftIcon`, `ChevronRightIcon` |
    | Đã xong, đúng | `CheckIcon` |
    | Đồng hồ thi | `CountdownTimerIcon` |
    | Đánh dấu xem lại (Radix không có lá cờ) | `BookmarkIcon` / `BookmarkFilledIcon` |
    | Sáng / tối | `SunIcon`, `MoonIcon` |
    | Tài liệu PDF, video | `FileTextIcon`, `VideoIcon` |
    | Bài giảng | `ReaderIcon` |
    | Flashcard, ghép cặp, tốc độ | `CardStackIcon`, `ShuffleIcon`, `LightningBoltIcon` |
    | Thi thử | `TargetIcon` |
    | Làm lại | `ResetIcon` |

## 5. Bốn khu vực

### 5.1 Thư viện tài liệu
- Năm → Kỳ dạng tab. Mỗi môn là một hàng (không phải lưới thẻ giống nhau): chấm trạng thái, tên môn, tiến độ chương (thanh mảnh + số), số tài liệu.
- Trang môn: tài liệu gom theo loại (Slide giảng viên, Giáo trình, Đề thi, Tham khảo). Tên file dùng mono. Nhãn "Chỉ trên máy" cho file chưa đưa lên web.
- Tìm kiếm: phím `/`, gõ không dấu vẫn ra kết quả.

### 5.2 Bài giảng tương tác
- Bố cục: sidebar mục lục chia Phần I / Phần II + cột đọc 46rem.
- Thanh trên: tiến độ, A−/A+, sáng/tối. Phím tắt `←` `→` `Space`.
- Khung nội dung: **Định nghĩa/Định lý** (viền trái đậm), **Công thức cần nhớ** (khung viền rõ), **Lời thầy** (nền mực nhạt), **Bẫy thi** (bút đỏ), **Ví dụ** (mỗi ví dụ một khung, có nguồn "Slide tr. 41").
- Bước giải: dải số thứ tự bên trái, nút "Bước tiếp" + `Space`, "Hiện hết", "Ẩn lại". Bước cuối gắn nhãn "Kết luận".
- Đồ thị: SVG/Mafs, có tham số kéo được (ví dụ dải ε quanh giới hạn).
- Trên điện thoại: khung "Công thức cần nhớ" xếp mỗi công thức một dòng; công thức quá dài thì cuộn ngang trong khung, không làm tràn trang.
- Nguồn ghi trong khung (định nghĩa, ví dụ, số trang) phải lấy đúng theo slide, không ghi số trang ước chừng.

### 5.3 Mini-games
- **Flashcard:** thẻ tỉ lệ 3:2, `Space` để lật, chấm 3 mức `1` Chưa nhớ / `2` Hơi nhớ / `3` Nhớ chắc (lịch ôn tính bằng FSRS).
- **Ghép cặp:** hai cột, chọn trái rồi phải. Cặp đúng mờ đi, cặp sai viền đỏ 300ms.
- **Thử thách tốc độ:** thanh thời gian 60 giây co dần, chuỗi đúng liên tiếp hiển thị `×3`.
- **Điểm & chuỗi ngày:** điểm mono, chuỗi ngày là hàng 14 ô vuông (đã học / chưa học). Không dùng emoji lửa.

### 5.4 Ôn thi & Thi thử
- **Ôn theo chương:** trả lời xong hiện ngay lời giải từng bước. Câu sai tự vào "Sổ câu sai".
- **Thi thử:** đúng chuẩn PTIT, 40 câu trong 80 phút, đề lấy ngẫu nhiên theo ma trận chương. Đồng hồ mono, bảng 40 ô điều hướng (đã làm / đánh dấu / đang xem / chưa làm), nộp bài có bước xác nhận.
- **Kết quả:** điểm `7,25 / 10`, số câu đúng, thời gian. Biểu đồ thanh ngang theo chương, xếp từ yếu đến mạnh. Chỉ chương yếu nhất mang màu bút đỏ, còn lại trung tính, mỗi thanh có nhãn số.

## 6. Câu chữ
- Không chào kiểu "Chào mừng trở lại 👋", không dấu chấm than, không từ cường điệu.
- Nút và nhãn ngắn, không có dấu chấm cuối: "Bước tiếp", "Nộp bài", "Tìm".
- Thay đổi luôn nói so với cái gì: "+0,75 so với lần thi trước".

## 7. Kiểm tra trước khi giao
- [ ] Chữ thân bài ≥ 7:1, màu trạng thái ≥ 4.5:1 ở cả hai nền
- [ ] Focus ring thấy rõ trên mọi điều khiển; vùng chạm ≥ 44px trên mobile
- [ ] Không emoji, không gradient đổi sắc, không glow, không chữ đậm 700+
- [ ] Mỗi ví dụ là một khung riêng; công thức đều là KaTeX
- [ ] `prefers-reduced-motion` tắt chuyển động
- [ ] Phép thử template: đổi tên sản phẩm mà giao diện vẫn hợp thì phải chỉnh tiếp

---
Một phần quy tắc phỏng theo unslop của Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.
