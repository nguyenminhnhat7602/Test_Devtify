import { Input } from "antd";
import { useEffect, useState } from "react";
import { notEmpty } from "@/utils/validate";

export default function TextCell({
  value,
  onCommit,
  maxLength,
}: {
  value: string;
  onCommit: (next: string) => void;
  maxLength?: number;
}) {
  const [local, setLocal] = useState<string>(value);
  useEffect(() => setLocal(value), [value]);

  return (
    <Input
      value={local}
      maxLength={maxLength}
      onChange={(e) => setLocal(e.target.value)}
      onPressEnter={(e) => {
        e.preventDefault();
        (e.currentTarget as HTMLInputElement).blur();
      }}
      onBlur={() => onCommit(local.trim())}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setLocal(value);
          (e.target as HTMLInputElement).blur();
        }
      }}
      status={!notEmpty(local) ? "error" : undefined}
    />
  );
}
