export const CATEGORY = {
  traffic: { label: "交通安全", color: "#EE0B0F" },
  suspicious: { label: "不審者", color: "#02FF1F" },
  other: { label: "その他", color: "#E9E032" },
};

//数字が大きいほど危険（３が一番危険）
export const SEVERITY_LEVEL = {
  low: 1,
  medium: 2,
  high: 3,
};

export function formatDate(iso) {
  return new Date(iso).toLocaleString("ja-JP", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
