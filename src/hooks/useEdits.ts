import { useEffect, useState } from "react";

type EditMap<T> = Record<string, Partial<T>>;
const KEY = "table-edits-v1";

export function useEdits<T extends { id: string }>() {
  const [edits, setEdits] = useState<EditMap<T>>(() => {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as EditMap<T>) : {};
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(edits));
  }, [edits]);

  const upsert = (id: string, patch: Partial<T>) =>
    setEdits((prev) => ({ ...prev, [id]: { ...(prev[id] ?? {}), ...patch } }));

  const remove = (id: string) =>
    setEdits((prev) => {
      const next = { ...prev };
      Reflect.deleteProperty(next, id);
      return next;
    });

  const clearAll = () => setEdits({});

  const overlay = (rows: T[] | undefined) => {
    if (!rows) return [];
    return rows.map((r) => ({ ...r, ...(edits[r.id] ?? {}) }));
  };

  return { edits, upsert, remove, clearAll, overlay };
}
