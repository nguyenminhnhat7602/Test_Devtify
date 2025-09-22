import { Input } from "antd";
import { notEmpty } from "@/utils/validate";

export default function DraftTextCell({
  value,
  onChange,
  onTrySaveRow,
  maxLength,
}: {
  value: string;
  onChange: (next: string) => void;
  onTrySaveRow: () => void;
  maxLength?: number;
}) {
  return (
    <Input
      value={value}
      maxLength={maxLength}
      onChange={(e) => onChange(e.target.value)}
      onPressEnter={(e) => {
        e.preventDefault();
        onTrySaveRow();
      }}
      onBlur={() => void 0}
      onKeyDown={(e) => {
        if (e.key === "Escape") (e.target as HTMLInputElement).blur();
      }}
      status={!notEmpty(value) ? "error" : undefined}
    />
  );
}
