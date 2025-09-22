import type { DatasetRow } from "@/types/row";

export const DATA_URL =
  "https://microsoftedge.github.io/Demos/json-dummy-data/5MB.json";

export async function fetchAll(): Promise<DatasetRow[]> {
  const res = await fetch(DATA_URL);
  if (!res.ok) throw new Error("Failed to fetch dataset");
  const data = (await res.json()) as Array<Record<string, unknown>>;

  return data.map((r, i) => ({
    id: String(r.id ?? `row-${i}`),
    name: String(r.name ?? r.first_name ?? ""),
    language: String(r.language ?? r.city ?? ""),
    bio: String(r.bio ?? r.address ?? ""),
    version:
      typeof r.version === "number"
        ? r.version
        : typeof r.version === "string"
        ? r.version
        : typeof r.status === "string"
        ? r.status
        : "",
  }));
}
