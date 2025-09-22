import { Input } from "antd";
import { notEmpty } from "@/utils/validate";

export default function DraftVersionCell({
  value,
  onChange,
  onTrySaveRow,
  bg,
}: {
  value: string;
  onChange: (next: string) => void;
  onTrySaveRow: () => void;
  bg: string;
}) {
  return (
    <Input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onPressEnter={(e) => {
        e.preventDefault();
        onTrySaveRow();
      }}
      onBlur={() => void 0}
      onKeyDown={(e) => {
        if (e.key === "Escape") (e.target as HTMLInputElement).blur();
      }}
      style={{ background: bg }}
      status={!notEmpty(value) ? "error" : undefined}
    />
  );
}
