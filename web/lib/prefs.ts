/** Tuỳ chọn hiển thị lưu trên máy: cỡ chữ (A−/A+). Web chỉ dùng nền sáng. */

export const SCALE_KEY = "hp-scale";

/** Các nấc cỡ chữ, tính theo % cỡ gốc của trình duyệt. */
export const SCALES = [87.5, 100, 112.5, 125, 137.5] as const;
export const DEFAULT_SCALE = 100;

/** Chạy trong <head> trước khi trang hiện, để áp cỡ chữ đã lưu mà không bị nháy. */
export const PREFS_SCRIPT = `(function(){try{var s=parseFloat(localStorage.getItem("${SCALE_KEY}"));if(s>=80&&s<=150){document.documentElement.style.fontSize=s+"%"}}catch(e){}})();`;

export function applyScale(scale: number) {
  document.documentElement.style.fontSize = scale === DEFAULT_SCALE ? "" : `${scale}%`;
  try { localStorage.setItem(SCALE_KEY, String(scale)); } catch {}
}

export function readScale(): number {
  const v = parseFloat(document.documentElement.style.fontSize);
  return Number.isFinite(v) ? v : DEFAULT_SCALE;
}
