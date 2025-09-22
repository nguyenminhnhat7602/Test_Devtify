export const notEmpty = (v: unknown) =>
  typeof v === "string"
    ? v.trim().length > 0
    : v !== null && v !== undefined && String(v).trim() !== "";

export function validateField(
  key: "name" | "language" | "bio" | "version",
  next: string | number
) {
  if (!notEmpty(next))
    return {
      ok: false as const,
      msg: `${key[0].toUpperCase() + key.slice(1)} is required.`,
    };

  if (key === "name" && String(next).length > 100)
    return { ok: false as const, msg: "Name is too long (max 100)." };

  if (key === "bio" && String(next).length > 500)
    return { ok: false as const, msg: "Bio is too long (max 500)." };

  if (key === "version" && typeof next === "number" && !Number.isFinite(next))
    return { ok: false as const, msg: "Version must be a finite number." };

  return { ok: true as const };
}

export function validateFullRow(row: {
  name: string;
  language: string;
  bio: string;
  version: string;
}) {
  if (!row.name.trim()) return { ok: false as const, msg: "Name is required." };
  if (row.name.length > 100)
    return { ok: false as const, msg: "Name is too long (max 100)." };
  if (!row.language.trim())
    return { ok: false as const, msg: "Language is required." };
  if (!row.bio.trim()) return { ok: false as const, msg: "Bio is required." };
  if (row.bio.length > 500)
    return { ok: false as const, msg: "Bio is too long (max 500)." };
  if (!row.version.trim())
    return { ok: false as const, msg: "Version is required." };
  return { ok: true as const };
}
