import Link from "next/link";
import { ChevronRightIcon } from "@radix-ui/react-icons";
import { STATUS_LABEL, curriculum, type Semester } from "@/content/curriculum";
import { lectureCount } from "@/content/lectures";
import { getDocsIndex, getSubjectDocs } from "@/lib/docs";

const PASTELS = ["var(--peach)", "var(--sky)", "var(--lavender)", "var(--mint)", "var(--pink)"];

export function semesterHref(year: number, term: number) {
  return `/thu-vien/nam-${year}/ky-${term}`;
}

export function Library({ semester }: { semester: Semester }) {
  const years = [1, 2, 3, 4] as const;
  const terms = curriculum.filter((s) => s.year === semester.year);
  const scanned = getDocsIndex() !== null;

  return (
    <div className="page">
      <header className="page-head">
        <p className="label">Thư viện</p>
        <h1>Năm {semester.year} · Kỳ {semester.term}</h1>
        <p className="soft">
          {semester.planned
            ? "Danh sách môn dự kiến, lấy theo lộ trình khoá trước trong kho DocsPTIT. Có thể lệch với lịch học thật của bạn."
            : "Tài liệu giảng viên trong lớp online và tài liệu sưu tầm, đếm từ kho trên máy."}
        </p>
      </header>

      <div className="lib-bar">
        <nav className="tabs" aria-label="Năm học">
          {years.map((y) => (
            <Link key={y} href={semesterHref(y, 1)} aria-current={y === semester.year ? "page" : undefined}>
              Năm {y}
            </Link>
          ))}
        </nav>
        <nav className="tabs" aria-label="Học kỳ">
          {terms.map((t) => (
            <Link key={t.term} href={semesterHref(t.year, t.term)} aria-current={t.term === semester.term ? "page" : undefined}>
              Kỳ {t.term}
            </Link>
          ))}
        </nav>
      </div>

      <div className="card subjects-card">
        <div className="table-wrap">
          <table className="subjects">
            <thead>
              <tr>
                <th scope="col">Môn học</th>
                <th scope="col">Bài giảng trên web</th>
                <th scope="col" className="num">Chính thức</th>
                <th scope="col" className="num">Tham khảo</th>
                <th scope="col"><span className="sr-only">Mở</span></th>
              </tr>
            </thead>
            <tbody>
              {semester.subjects.map((s, i) => {
                const docs = getSubjectDocs(s.slug);
                const total = s.chapters?.length ?? 0;
                const done = lectureCount(s.slug);
                return (
                  <tr key={s.slug}>
                    <td>
                      <Link href={`/mon/${s.slug}`} className="subj-link">
                        <span className="subj-ic" style={{ background: PASTELS[i % PASTELS.length] }} aria-hidden="true">
                          {s.name.charAt(0)}
                        </span>
                        <span className="dot" data-status={s.status} aria-hidden="true" />
                        <span className="sr-only">{STATUS_LABEL[s.status]}: </span>
                        {s.name}
                      </Link>
                    </td>
                    <td>
                      {total > 0 ? (
                        <span className="prog">
                          <span className="bar" aria-hidden="true"><i style={{ width: `${(done / total) * 100}%` }} /></span>
                          <span className="mono muted">{done}/{total} chương</span>
                        </span>
                      ) : (
                        <span className="muted">Chưa soạn</span>
                      )}
                    </td>
                    <td className="num mono">{scanned ? docs.official.length || "–" : "?"}</td>
                    <td className="num mono">{scanned ? docs.reference.length || "–" : "?"}</td>
                    <td className="go" aria-hidden="true"><ChevronRightIcon /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="legend muted">
        <span><span className="dot" data-status="da-xong" /> Đã xong</span>
        <span><span className="dot" data-status="dang-hoc" /> Đang học</span>
        <span><span className="dot" data-status="sap-hoc" /> Sắp học</span>
        {!scanned && <span>Chưa quét kho tài liệu: chạy <code className="mono">npm run scan</code> trên máy có kho.</span>}
      </p>
    </div>
  );
}
