const COLORS = ["#ffd6e7", "#e6f7ff", "#f6ffed", "#fff7e6", "#f9f0ff"];

export function pickColorById(id: string) {
  const idx =
    id.split("").reduce((s, c) => s + c.charCodeAt(0), 0) % COLORS.length;
  return COLORS[idx];
}
