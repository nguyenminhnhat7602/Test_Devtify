import type { ColumnsType } from "antd/es/table";
import type { DatasetRow } from "@/types/row";
import DraftTextCell from "./cells/DraftTextCell";
import DraftVersionCell from "./cells/DraftVersionCell";
import TextCell from "./cells/TextCell";
import VersionCell from "./cells/VersionCell";
import { pickColorById } from "@/utils/colors";
import { pickById } from "@/utils/pick";

const STATE_POOL = [
  "LA",
  "MN",
  "KS",
  "MO",
  "PA",
  "SD",
  "CT",
  "CA",
  "MS",
  "TN",
  "ND",
  "WA",
  "KY",
  "CO",
  "OR",
  "FL",
  "RI",
];
const CREATED_POOL = [
  "2020-05-04 09:18:16",
  "2020-05-03 08:14:01",
  "2020-05-06 11:24:08",
  "2020-05-01 06:05:46",
  "2020-05-02 07:10:15",
  "2020-05-05 10:21:13",
];

export type DraftRow = {
  id: string;
  name: string;
  language: string;
  bio: string;
  version: string;
};

export function buildColumns(params: {
  drafts: DraftRow[];
  patchDraft: (id: string, patch: Partial<DraftRow>) => void;
  trySaveDraftRow: (id: string) => void;
  commitField: (
    id: string,
    key: "name" | "language" | "bio" | "version",
    next: string | number
  ) => void;
}): ColumnsType<DatasetRow | DraftRow> {
  const { drafts, patchDraft, trySaveDraftRow, commitField } = params;

  return [
    { title: "id", dataIndex: "id", width: 150, fixed: "left" },
    {
      title: "bio",
      dataIndex: "bio",
      ellipsis: true,
      render: (_: unknown, r: DatasetRow | DraftRow) =>
        drafts.some((d) => d.id === r.id) ? (
          <DraftTextCell
            value={(r as DraftRow).bio}
            maxLength={500}
            onChange={(v) => patchDraft(r.id, { bio: v })}
            onTrySaveRow={() => trySaveDraftRow(r.id)}
          />
        ) : (
          <TextCell
            value={(r as DatasetRow).bio}
            maxLength={500}
            onCommit={(v) => commitField(r.id, "bio", v)}
          />
        ),
    },
    {
      title: "name",
      dataIndex: "name",
      width: 200,
      render: (_: unknown, r: DatasetRow | DraftRow) =>
        drafts.some((d) => d.id === r.id) ? (
          <DraftTextCell
            value={(r as DraftRow).name}
            maxLength={100}
            onChange={(v) => patchDraft(r.id, { name: v })}
            onTrySaveRow={() => trySaveDraftRow(r.id)}
          />
        ) : (
          <TextCell
            value={(r as DatasetRow).name}
            maxLength={100}
            onCommit={(v) => commitField(r.id, "name", v)}
          />
        ),
    },
    {
      title: "language",
      dataIndex: "language",
      width: 160,
      render: (_: unknown, r: DatasetRow | DraftRow) =>
        drafts.some((d) => d.id === r.id) ? (
          <DraftTextCell
            value={(r as DraftRow).language}
            onChange={(v) => patchDraft(r.id, { language: v })}
            onTrySaveRow={() => trySaveDraftRow(r.id)}
          />
        ) : (
          <TextCell
            value={(r as DatasetRow).language}
            onCommit={(v) => commitField(r.id, "language", v)}
          />
        ),
    },
    {
      title: "version",
      dataIndex: "version",
      width: 160,
      render: (_: unknown, r: DatasetRow | DraftRow) => {
        const bg = pickColorById(r.id);
        return drafts.some((d) => d.id === r.id) ? (
          <DraftVersionCell
            value={(r as DraftRow).version}
            bg={bg}
            onChange={(v) => patchDraft(r.id, { version: v })}
            onTrySaveRow={() => trySaveDraftRow(r.id)}
          />
        ) : (
          <VersionCell
            value={(r as DatasetRow).version}
            bg={bg}
            onCommit={(v) => commitField(r.id, "version", v)}
          />
        );
      },
    },
    {
      title: "State",
      dataIndex: "state",
      width: 80,
      render: (_: unknown, r: DatasetRow | DraftRow) =>
        pickById(r.id, STATE_POOL),
    },
    {
      title: "Created Date",
      dataIndex: "created",
      width: 160,
      render: (_: unknown, r: DatasetRow | DraftRow) =>
        pickById(r.id, CREATED_POOL),
    },
  ];
}
