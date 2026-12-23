/**
 * Link tải tài liệu cho từng môn, theo slug môn (xem curriculum.ts).
 *
 * official: thư mục môn trong 01_Chuong_Trinh_Chinh_Thuc trên Drive.
 * reference: thư mục 02_Suu_Tam_Nhom_SV của môn nếu có, không thì thư mục môn trong bản sao DocsPTIT.
 * Môn chưa có link thì nút trỏ về DRIVE_ROOT.
 */
const D = (id: string) => `https://drive.google.com/drive/folders/${id}`;

export const DRIVE: Record<string, { official?: string; reference?: string }> = {
  "nhap-mon-elearning": { official: D("1ykJEen-kwRIjkJVGuzlrtlXdddVXvXlN") },
  "tin-hoc-co-so-1": { official: D("1KZwL0ojWSVCcWcb8aJyaIucW64p4BmmA") },
  "vat-ly-1": { official: D("1PiCaLokyAbMzogFKcUGFHBgHRtV67LrI"), reference: D("1top57sKqCcCUjcjIcqIypeliQ2F7jkfH") },
  "dai-so": { official: D("1_7lCbWeCw9pYot1fZcczyUWiHUctk6vl"), reference: D("1ddtn1qpfx-TIoJ34dgwAHGUKefYhlVGK") },
  "giai-tich-1": { official: D("1fQcX54oU2gSymJdK5vYdW-xJblE8dp3b"), reference: D("1PGNeRkksLiFS65CZulC4RiZx_6vyL6CZ") },
  "ky-nang-thuyet-trinh": { official: D("1XFChTBt4lj3rUVi_zf8Q0iwP2xinIczf") },
  "triet-hoc-mac-lenin": { official: D("1pkx17Wt048AgEwvgaD302mudyEHQfs9W"), reference: D("1RIKzk3asubDm987UTkR87_H_ChxxG_nj") },
  "kinh-te-chinh-tri": { reference: D("1fDxR0G4wLMgjov2NbJqzK0JfA3oyEQsU") },
  "ky-thuat-so": { reference: D("1zLFMrnmrsp1ZerDPxgeaYrXZO81ZssQ9") },
  "vat-ly-3": { reference: D("10Ts_7Rr97xTMGj047FQeJXKZz8aJCvnb") },
  "toan-roi-rac-1": { reference: D("1PczJREYR6XtOgiQOls3h8-pv0BbXl4GU") },
  "chu-nghia-xa-hoi-khoa-hoc": { reference: D("1SXYKnSoc7wiOPa6t1_qnsK5nI3R-ji7x") },
  "xu-ly-tin-hieu-so": { reference: D("1o1Ykv3c8C409Tz_VS1MqLFLwIrnaZcmP") },
  "dsa": { reference: D("18xylNT9TmnudqsO7cnn2reB2by5Nw4Y5") },
  "kien-truc-may-tinh": { reference: D("1ZlWI8SFjdgTGTbOGeIkLJEKLoMdbOqwt") },
  "ly-thuyet-thong-tin": { reference: D("1v4JRHjtgwIFlm-UC-t1Z-MBZPtHkA4e0") },
  "phap-luat-dai-cuong": { reference: D("1irTTiBChyeh4E87QvoomOKJLwoUZkvoD") },
  "toan-roi-rac-2": { reference: D("10g2552_NYFE6KDfUbfU9pm-p8AkUmr3Z") },
  "tu-tuong-ho-chi-minh": { reference: D("10tULk4wlQ16kEblME2EpCFihtGaaQ8nv") },
  "co-so-du-lieu": { reference: D("1ECZm5fkpnGQigwOo227p7wv_NYcGRCQx") },
  "he-dieu-hanh": { reference: D("1cRj_b3xv3vZSBndjBQA3BtK7JNE1wF6O") },
  "lap-trinh-huong-doi-tuong-java": { reference: D("13r2zkvNGSWguPsgDMZtK5iZI_n6cy_bL") },
  "lich-su-dang": { reference: D("1ZUCOs2m0Tj2Cg57n-mDQcXIYf2d7OjMX") },
  "mang-may-tinh": { reference: D("1ZmU2VIr_pQ-xDxbjuCHDVnFt7YWubgb7") },
  "python": { reference: D("1s89eOL8tU07WP_0d7RH-3DKynyfzNbwp") },
  "an-toan-va-bao-mat-httt": { reference: D("1Z8IpUmdUkrMrNMpXURW0n0OELeU9t2wR") },
  "csdl-phan-tan": { reference: D("1yufcF3pB3G_7GPBJ3lH2Bvg2swz-_InL") },
  "lap-trinh-web": { reference: D("1iIw6SVBni0zP76g6Qtyp_vdfclfTYrc-") },
  "nhap-mon-ai": { reference: D("1Pk3n0Ggv0E0q8uF66pgXeaAzh0-2HS4R") },
  "nhap-mon-cnpm": { reference: D("1TcL0bCwp8uKltUOJLVilpPZ21ECVsjCB") },
  "iot": { reference: D("1Mc6cRkY0L2UrmOVhqFB5yjUug_IDgy-V") },
  "lap-trinh-mang": { reference: D("1HggEiwwGvMAiAwOUcy1OJiB-cqFOyHFY") },
  "pplnckh": { reference: D("1SRqxTIMiR9Myib1_YG6Gc_YPABTkU58B") },
  "phat-trien-he-thong-thong-minh": { reference: D("10Sam07vKYiPTjca3HH7i3yX8pk9VAa23") },
  "phan-tich-thiet-ke-he-thong": { reference: D("1NhybAS-El6-vBISOSTSbnrMI-v6W1Xsy") },
  "quan-ly-du-an": { reference: D("1vFcfwK4tPeT5BLMCPBLkHZcoGPAX_146") },
  "xu-li-anh": { reference: D("1L4YcNvaLt0mHSIzJWHj9bTRvrdIGsVej") },
  "chuyen-de-cnpm": { reference: D("1zG5F28eRBa6blEYPPYX8VN0g2pGKbDXV") },
  "kien-truc-va-thiet-ke-phan-mem": { reference: D("1LYg3wUFE-RKOpTKdkrnFDlah5L5cqmsb") },
  "phat-trien-ung-dung-cho-thiet-bi-di-dong": { reference: D("1iIe6HIA1TNqsJt3IyhLvIcbYV1w2HUcS") },
  "xay-dung-he-thong-nhung": { reference: D("13ue8vGNjtlqsX3l5QzNZHWbPSU8Q22QE") },
  "dam-bao-chat-luong-phan-mem": { reference: D("1wODF5C8aoRO6DnvmrGwKg7RnZzGJoFaI") },
};

/** Thư mục gốc trên Drive chứa tài liệu mọi môn. Môn chưa có link riêng ở DRIVE thì nút tải trỏ về đây. */
export const DRIVE_ROOT = "https://drive.google.com/drive/folders/1843sup01u-EWLx8kLg5S5_SwMagwQbTp";

/** Kho DocsPTIT là repo công khai: trỏ về bản gốc, không cần tải lại lên Drive. */
export const DOCSPTIT_URL = "https://github.com/khoivux/DocsPTIT";
export const DOCSPTIT_DIR = "01_Github_DocsPTIT";
