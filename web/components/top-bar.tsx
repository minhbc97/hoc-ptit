"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MoonIcon, ReaderIcon, SunIcon } from "@radix-ui/react-icons";
import { SCALES, applyScale, applyTheme, readScale, type Theme } from "@/lib/prefs";

const NAV = [{ href: "/", label: "Thư viện" }] as const;

export function TopBar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme | null>(null);
  const [scale, setScale] = useState<number | null>(null);

  // Đọc giá trị script trong <head> đã áp, chỉ có ở trình duyệt.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đồng bộ một lần từ DOM sau khi hydrate
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    setScale(readScale());
  }, []);

  const step = (dir: 1 | -1) => {
    const cur = scale ?? readScale();
    const idx = SCALES.findIndex((s) => s >= cur);
    const next = SCALES[Math.min(SCALES.length - 1, Math.max(0, (idx < 0 ? 1 : idx) + dir))];
    applyScale(next);
    setScale(next);
  };

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
  };

  return (
    <header className="topbar">
      <Link href="/" className="brand" aria-label="Học PTIT, về Thư viện">
        <span className="brand-mark" aria-hidden="true"><ReaderIcon /></span>
        <b>Học PTIT</b>
      </Link>

      <nav aria-label="Khu vực" className="topnav">
        {NAV.map((n) => {
          const active = n.href === "/" ? pathname === "/" || pathname.startsWith("/mon") : pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}>
              {n.label}
            </Link>
          );
        })}
      </nav>

      <div className="tools">
        <button type="button" className="btn btn-sm btn-icon" onClick={() => step(-1)} aria-label="Giảm cỡ chữ"
          disabled={scale !== null && scale <= SCALES[0]}>A−</button>
        <span className="mono muted scale" aria-live="polite">{scale === null ? "" : `${scale}%`}</span>
        <button type="button" className="btn btn-sm btn-icon" onClick={() => step(1)} aria-label="Tăng cỡ chữ"
          disabled={scale !== null && scale >= SCALES[SCALES.length - 1]}>A+</button>
        <button type="button" className="btn btn-sm" onClick={toggleTheme}
          aria-label={theme === "dark" ? "Chuyển sang nền sáng" : "Chuyển sang nền tối"}>
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          <span className="theme-label">{theme === "dark" ? "Nền sáng" : "Nền tối"}</span>
        </button>
      </div>
    </header>
  );
}
