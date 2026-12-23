import katex from "katex";
import type { ReactNode } from "react";

/**
 * Công thức dựng sẵn bằng KaTeX trên server (lúc build). throwOnError để một
 * công thức gõ sai làm hỏng build ngay, không lọt ra trang dưới dạng chữ đỏ.
 */
function tex(src: string, displayMode: boolean) {
  return katex.renderToString(src, { displayMode, throwOnError: true, strict: "ignore" });
}

export function M({ children }: { children: string }) {
  return <span dangerouslySetInnerHTML={{ __html: tex(children, false) }} />;
}

export function MD({ children }: { children: string }) {
  return <div className="math-block" dangerouslySetInnerHTML={{ __html: tex(children, true) }} />;
}

/**
 * Chữ có công thức xen giữa: `$...$` là công thức trong dòng, `$$...$$` là công thức
 * riêng dòng, `**...**` là chữ đậm, `` `...` `` là code (công thức Excel, phím tắt).
 * Code được khớp trước nên dấu $ bên trong (như $C$3) không bị hiểu là công thức. Viết nội dung bằng String.raw để giữ dấu \.
 */
export function rich(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /`([^`]+)`|\$\$([\s\S]+?)\$\$|\$([^$]+?)\$|\*\*(.+?)\*\*/g;
  let last = 0;
  let k = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<code key={k++} className="ic">{m[1]}</code>);
    else if (m[2] !== undefined) out.push(<MD key={k++}>{m[2].trim()}</MD>);
    else if (m[3] !== undefined) out.push(<M key={k++}>{m[3]}</M>);
    else out.push(<strong key={k++}>{rich(m[4])}</strong>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Một đoạn văn. Đoạn chứa `$$…$$` được bọc bằng div vì công thức riêng dòng là khối. */
export function T({ children }: { children: string }) {
  const Tag = children.includes("$$") ? "div" : "p";
  return <Tag className="prose-p">{rich(children)}</Tag>;
}

export function UL({ items, ordered }: { items: string[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className="prose-list">
      {items.map((it, i) => (
        <li key={i}>{rich(it)}</li>
      ))}
    </Tag>
  );
}
