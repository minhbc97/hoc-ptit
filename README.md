# Kho Học Tập Toàn Khóa — PTIT (Hệ Từ Xa — Ngành CNTT)

> **Nguyên tắc tổ chức cho lộ trình 4 năm (~40+ môn học):**
> 1. **Tách bạch nguồn:** Tài liệu chính thức lớp online (`01_Chuong_Trinh_Chinh_Thuc`) tách riêng với kho sưu tầm bên ngoài (`02_Kho_Tai_Lieu_Tham_Khao`).
> 2. **Cố định theo Năm học → Học kỳ:** Đường dẫn môn học không bao giờ phải di chuyển qua lại giữa "đang học" và "đã xong". Trạng thái môn học được theo dõi tập trung ngay tại bảng tiến độ bên dưới.
> 3. **Đồng nhất nội bộ từng môn:** Mỗi môn có đúng 4 thư mục con chuẩn (Giáo trình/Đề cương → Slide/Video → Bài tập/Đề thi → Ghi chú/Bài nộp).

---

## 1. Cấu trúc thư mục toàn khóa

```text
C:\My Folder\HỌC TẬP\
├── README.md                              # Bản đồ thư mục & Bảng tiến độ toàn khóa
├── 01_Chuong_Trinh_Chinh_Thuc\            # Tài liệu giảng viên lớp online chia sẻ & bài làm cá nhân
│   ├── Nam_1\
│   │   ├── Ky_1\
│   │   │   ├── 01_Nhap_Mon_ELearning\     (Đã hoàn thành)
│   │   │   ├── 02_Tin_Hoc_Co_So_1\        (Đã hoàn thành)
│   │   │   ├── 03_Vat_Ly_1\               (Đã hoàn thành)
│   │   │   ├── 04_Dai_So\                 (Đang học)
│   │   │   └── 05_Giai_Tich_1\            (Đang học)
│   │   └── Ky_2\                          (Sẵn sàng cho các môn Kỳ 2: Giải tích 2, XSTK, Tin học CS2...)
│   ├── Nam_2\
│   │   ├── Ky_1\                          (Toán rời rạc 1, KTS, Xử lý tín hiệu số...)
│   │   └── Ky_2\                          (Toán rời rạc 2, DSA, Kiến trúc máy tính...)
│   ├── Nam_3\
│   │   ├── Ky_1\                          (CSDL, Hệ điều hành, OOP Java, Mạng máy tính, Python...)
│   │   └── Ky_2\                          (Lập trình Web, Nhập môn AI, Nhập môn CNPM, ATTT...)
│   └── Nam_4\
│       ├── Ky_1\                          (IoT, Lập trình mạng, Phân tích TKHT, QLDA, Xử lý ảnh...)
│       └── Ky_2\                          (Chuyên đề, Thực tập & Đồ án tốt nghiệp)
└── 02_Kho_Tai_Lieu_Tham_Khao\             # Tài liệu hỗ trợ, sưu tầm từ nhóm SV & GitHub
    ├── 01_Github_DocsPTIT\                # Repo Git toàn bộ 4 năm (giữ nguyên .git để git pull)
    └── 02_Suu_Tam_Nhom_SV\
        └── Nam_1_Ky_1\                    # Bộ sưu tầm Kỳ 1 (Ngân hàng đề, slide nhiều giảng viên)
```

---

## 2. Bảng theo dõi tiến độ học tập

### Năm 1 — Học kỳ 1

| STT | Môn học | Thư mục chính thức | Trạng thái | Nguồn hỗ trợ đi kèm (`02_Kho_Tai_Lieu_Tham_Khao`) |
| :-: | :--- | :--- | :---: | :--- |
| 01 | Nhập môn E-learning | `Nam_1/Ky_1/01_Nhap_Mon_ELearning` | ✅ Đã xong | — |
| 02 | Tin học cơ sở 1 | `Nam_1/Ky_1/02_Tin_Hoc_Co_So_1` | ✅ Đã xong | — |
| 03 | Vật lý 1 | `Nam_1/Ky_1/03_Vat_Ly_1` | ✅ Đã xong | `01_Github_DocsPTIT/Năm 1/Vật lý 1` |
| 04 | **Đại số** | `Nam_1/Ky_1/04_Dai_So` | 🟡 Đang học | `02_Suu_Tam_Nhom_SV/Nam_1_Ky_1/Đại số` (Ngân hàng đề + Giải + Ma trận đề)<br>`01_Github_DocsPTIT/Năm 1/Đại số` |
| 05 | **Giải tích 1** | `Nam_1/Ky_1/05_Giai_Tich_1` | 🟡 Đang học | `02_Suu_Tam_Nhom_SV/Nam_1_Ky_1/Giải tích 1` (Ngân hàng GT1 + Đề GK + Full slide thầy Dương)<br>`01_Github_DocsPTIT/Năm 1/Giải tích 1` |

---

## 3. Khuôn chuẩn khi mở môn học mới

Khi bắt đầu bất kỳ môn mới nào ở các kỳ sau, tạo thư mục đúng năm/kỳ tương ứng (`Nam_X\Ky_Y\NN_Ten_Mon\`) với 4 thư mục con chuẩn:

1. `01_Giao_Trinh_De_Cuong` — Giáo trình chính, đề cương chi tiết, tài liệu đọc thêm của giảng viên.
2. `02_Slide_Bai_Giang` — Slide bài giảng, video record buổi học online.
3. `03_Bai_Tap_De_Thi` — Bài tập về nhà, đề kiểm tra giữa kỳ, đề mẫu cuối kỳ.
4. `04_Bai_Hoc_Cung_Thay` *(hoặc `04_Bai_Nop`)* — Ghi chú tóm tắt, bài tập tự luyện, file bài tập lớn/bài nộp cá nhân.

Tài liệu sưu tầm mới từ các nhóm sinh viên cho kỳ mới cứ cho vào `02_Kho_Tai_Lieu_Tham_Khao\02_Suu_Tam_Nhom_SV\Nam_X_Ky_Y\`.
