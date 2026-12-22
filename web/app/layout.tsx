import type { Metadata, Viewport } from "next";
import { TopBar } from "@/components/top-bar";
import { PREFS_SCRIPT } from "@/lib/prefs";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Học PTIT", template: "%s · Học PTIT" },
  description: "Trang học riêng: thư viện tài liệu, bài giảng tương tác, mini-game và thi thử theo chương trình CNTT PTIT hệ từ xa.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF8F1" },
    { media: "(prefers-color-scheme: dark)", color: "#141821" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" data-theme="light" suppressHydrationWarning>
      <head>
        {/* Áp sáng/tối và cỡ chữ đã lưu trước khi vẽ trang, tránh nháy màu */}
        <script dangerouslySetInnerHTML={{ __html: PREFS_SCRIPT }} />
      </head>
      <body>
        <a className="btn btn-sm skip-link" href="#noi-dung">Bỏ qua tới nội dung</a>
        <TopBar />
        <main id="noi-dung">{children}</main>
      </body>
    </html>
  );
}
