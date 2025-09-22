import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { App, Spin, Table } from "antd";
import type { TableProps } from "antd/es/table";
import Toolbar from "./Toolbar";
import { buildColumns, type DraftRow } from "./columns";
import { useDataset } from "@/hooks/useDataset";
import { useEdits } from "@/hooks/useEdits";
import type { DatasetRow } from "@/types/row";
import { PAGE_SIZE, ADDED_KEY } from "@/utils/constants";
import { genId } from "@/utils/id";
import { validateField, validateFullRow } from "@/utils/validate";
import "@/components/styles/toolbar.css";

function blurActiveInput() {
  const el = document.activeElement as HTMLElement | null;
  if (el && typeof el.blur === "function") el.blur();
}

export default function InfiniteEditableTable() {
  const { message } = App.useApp();
  const { data, isLoading, isError } = useDataset();
  const { overlay, upsert } = useEdits<DatasetRow>();

  const baseRows: DatasetRow[] = useMemo(() => overlay(data), [data, overlay]);

  const [extras, setExtras] = useState<DatasetRow[]>(() => {
    const raw = localStorage.getItem(ADDED_KEY);
    return raw ? (JSON.parse(raw) as DatasetRow[]) : [];
  });
  useEffect(() => {
    localStorage.setItem(ADDED_KEY, JSON.stringify(extras));
  }, [extras]);

  const [drafts, setDrafts] = useState<DraftRow[]>([]);

  const merged: (DatasetRow | DraftRow)[] = useMemo(
    () => [...drafts, ...extras, ...baseRows],
    [drafts, extras, baseRows]
  );

  const [searchDraft, setSearchDraft] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  const applySearch = () => {
    setSearch(searchDraft.trim());
    setCount(PAGE_SIZE);
  };

  const processed: (DatasetRow | DraftRow)[] = useMemo(() => {
    let arr = [...merged];

    if (search) {
      const q = search.toLowerCase();
      arr = arr.filter((r) => {
        const id = r.id?.toLowerCase() ?? "";
        const name =
          (r as DatasetRow).name?.toLowerCase?.() ??
          (r as DraftRow).name?.toLowerCase?.() ??
          "";
        const language =
          (r as DatasetRow).language?.toLowerCase?.() ??
          (r as DraftRow).language?.toLowerCase?.() ??
          "";
        const bio =
          (r as DatasetRow).bio?.toLowerCase?.() ??
          (r as DraftRow).bio?.toLowerCase?.() ??
          "";
        const version = String(
          (r as DatasetRow).version ?? (r as DraftRow).version ?? ""
        ).toLowerCase();
        return (
          id.includes(q) ||
          name.includes(q) ||
          language.includes(q) ||
          bio.includes(q) ||
          version.includes(q)
        );
      });
    }

    return arr;
  }, [merged, search]);

  const [count, setCount] = useState<number>(PAGE_SIZE);
  useEffect(() => setCount(PAGE_SIZE), [processed.length]);
  const visible = useMemo(
    () => processed.slice(0, Math.min(count, processed.length)),
    [processed, count]
  );

  const [isAppending, setIsAppending] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const canLoadMore = visible.length < processed.length;
  const append = useCallback(() => {
    if (!canLoadMore || isAppending) return;
    setIsAppending(true);
    setTimeout(() => {
      setCount((c) => Math.min(c + PAGE_SIZE, processed.length));
      setIsAppending(false);
    }, 200);
  }, [canLoadMore, isAppending, processed.length]);
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && append()),
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [append]);

  type EditableKey = "name" | "language" | "bio" | "version";
  const commitField = useCallback(
    (id: string, key: EditableKey, next: string | number) => {
      if (drafts.some((d) => d.id === id)) return;

      const cur = [...extras, ...baseRows].find((r) => r.id === id);
      if (!cur) return;

      const prevVal = cur[key] as string | number;
      const same =
        typeof prevVal === "number" && typeof next === "number"
          ? Object.is(prevVal, next)
          : String(prevVal) === String(next);
      if (same) return;

      const v = validateField(key, next);
      if (!v.ok) {
        message.error(v.msg ?? "Validation failed");
        return;
      }

      const isExtra = extras.some((r) => r.id === id);
      if (isExtra) {
        setExtras((prev) =>
          prev.map((r) => (r.id === id ? { ...r, [key]: next } : r))
        );
      } else {
        upsert(id, { [key]: next } as Partial<DatasetRow>);
      }

      message.success("Saved", 1);
      blurActiveInput();
    },
    [drafts, extras, baseRows, upsert, message]
  );

  const onAdd = useCallback(() => {
    setDrafts((prev) => [
      { id: genId(), name: "", language: "", bio: "", version: "" },
      ...prev,
    ]);
    setCount((c) => Math.max(c, 1));
    requestAnimationFrame(() => {
      const firstInput = document.querySelector<HTMLInputElement>(
        "td:nth-child(2) input"
      );
      firstInput?.focus();
    });
  }, []);

  const patchDraft = useCallback((id: string, patch: Partial<DraftRow>) => {
    setDrafts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...patch } : d))
    );
  }, []);

  const trySaveDraftRow = useCallback(
    (id: string) => {
      const row = drafts.find((d) => d.id === id);
      if (!row) return;

      const v = validateFullRow(row);
      if (!v.ok) {
        message.error(v.msg ?? "Validation failed");
        return;
      }

      const toSave: DatasetRow = {
        id: row.id,
        name: row.name.trim(),
        language: row.language.trim(),
        bio: row.bio.trim(),
        version: Number.isFinite(Number(row.version))
          ? Number(row.version)
          : row.version.trim(),
      };

      setExtras((prev) => [toSave, ...prev]);
      setDrafts((prev) => prev.filter((d) => d.id !== id));
      message.success("Saved", 1);
      blurActiveInput();
    },
    [drafts, message]
  );

  const columns = useMemo(
    () =>
      buildColumns({
        drafts,
        patchDraft,
        trySaveDraftRow,
        commitField,
      }),
    [drafts, patchDraft, trySaveDraftRow, commitField]
  );

  const tableProps: TableProps<DatasetRow | DraftRow> = {
    rowKey: "id",
    dataSource: isError ? [] : visible,
    columns,
    pagination: false,
    size: "middle",
    sticky: true,
    scroll: { x: 1200 },
    loading: isLoading,
    locale: { emptyText: isError ? "⚠️ Failed to load data" : "No data" },
  };

  return (
    <div
      style={{
        height: "100vh",
        padding: 16,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Toolbar
        searchDraft={searchDraft}
        setSearchDraft={setSearchDraft}
        onSearchEnter={applySearch}
        onAdd={onAdd}
      />

      <div style={{ marginBottom: 8, fontSize: 12, opacity: 0.75 }}>
        Showing {visible.length} / {processed.length} rows
      </div>

      <div style={{ flex: 1, overflow: "auto" }}>
        <Table {...tableProps} />
        {(isAppending || canLoadMore) && (
          <div
            ref={sentinelRef}
            style={{
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {isAppending ? (
              <Spin size="small" />
            ) : (
              <span style={{ opacity: 0.6 }}>Scroll to load more…</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
