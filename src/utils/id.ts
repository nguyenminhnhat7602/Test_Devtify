export function genId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return "tmp-" + Math.random().toString(36).slice(2, 10);
}
