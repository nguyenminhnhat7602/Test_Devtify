import { Input } from "antd";
import { useEffect, useState } from "react";
import { notEmpty } from "@/utils/validate";

export default function VersionCell({
  value,
  onCommit,
  bg,
}: {
  value: number | string;
  onCommit: (next: number | string) => void;
  bg: string;
}) {
  const str = typeof value === "number" ? String(value) : value ?? "";
  const [local, setLocal] = useState<string>(str);
  useEffect(() => setLocal(str), [str]);

  const commit = () => {
    const trimmed = local.trim();
    if (!notEmpty(trimmed)) {
      onCommit("");
      return;
    }
    const asNum = Number(trimmed);
    if (!Number.isNaN(asNum) && Number.isFinite(asNum)) onCommit(asNum);
    else onCommit(trimmed);
  };

  return (
    <Input
      value={local}
      onChange={(e) => setLocal(e.target.value)}
      onPressEnter={(e) => {
        e.preventDefault();
        (e.currentTarget as HTMLInputElement).blur();
      }}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setLocal(str);
          (e.target as HTMLInputElement).blur();
        }
      }}
      style={{ background: bg }}
      status={!notEmpty(local) ? "error" : undefined}
    />
  );
}
