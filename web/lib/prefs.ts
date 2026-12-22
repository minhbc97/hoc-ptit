/** Tuỳ chọn hiển thị lưu trên máy: sáng/tối và cỡ chữ (A−/A+). */

export const THEME_KEY = "hp-theme";
export const SCALE_KEY = "hp-scale";

/** Các nấc cỡ chữ, tính theo % cỡ gốc của trình duyệt. */
export const SCALES = [87.5, 100, 112.5, 125, 137.5] as const;
export const DEFAULT_SCALE = 100;

export type Theme = "light" | "dark";

/**
 * Chạy trong <head> trước khi trang hiện. Không có tuỳ chọn đã lưu thì theo
 * cài đặt sáng/tối của hệ điều hành.
 */
export const PREFS_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.dataset.theme=t;var s=parseFloat(localStorage.getItem("${SCALE_KEY}"));if(s>=80&&s<=150){d.style.fontSize=s+"%"}}catch(e){}})();`;

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(THEME_KEY, theme); } catch {}
}

export function applyScale(scale: number) {
  document.documentElement.style.fontSize = scale === DEFAULT_SCALE ? "" : `${scale}%`;
  try { localStorage.setItem(SCALE_KEY, String(scale)); } catch {}
}

export function readScale(): number {
  const v = parseFloat(document.documentElement.style.fontSize);
  return Number.isFinite(v) ? v : DEFAULT_SCALE;
}
