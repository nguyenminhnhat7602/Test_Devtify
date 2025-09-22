import { Button, Dropdown, Input, MenuProps, Space, Tooltip } from "antd";
import {
  PlusOutlined,
  FilterOutlined,
  SortAscendingOutlined,
  SearchOutlined,
  AppstoreOutlined,
  DownOutlined,
  ShareAltOutlined,
  MoreOutlined,
} from "@ant-design/icons";

export default function Toolbar({
  searchDraft,
  setSearchDraft,
  onSearchEnter,
  onAdd,
}: {
  searchDraft: string;
  setSearchDraft: (s: string) => void;
  onSearchEnter: () => void;
  onAdd: () => void;
}) {
  const fieldsMenu: MenuProps["items"] = [
    { key: "1", label: "Toggle columns (stub)" },
    { key: "2", label: "Manage fields (stub)" },
  ];

  return (
    <div className="table-toolbar">
      <Space wrap>
        <Button type="primary" onClick={onAdd} icon={<PlusOutlined />}>
          Add row
        </Button>
        <Button icon={<FilterOutlined />}>Filter</Button>
        <Button icon={<SortAscendingOutlined />}>Sort</Button>

        <Input
          allowClear
          placeholder="Search id, name, language, bio, version"
          prefix={<SearchOutlined />}
          style={{ width: 280 }}
          value={searchDraft}
          onChange={(e) => setSearchDraft(e.target.value)}
          onPressEnter={onSearchEnter}
        />

        <Dropdown menu={{ items: fieldsMenu }}>
          <Button icon={<AppstoreOutlined />}>
            Fields <DownOutlined />
          </Button>
        </Dropdown>
      </Space>

      <Space>
        <Tooltip title="Share (stub)">
          <Button icon={<ShareAltOutlined />} />
        </Tooltip>
        <Tooltip title="Action (stub)">
          <Button icon={<MoreOutlined />} />
        </Tooltip>
      </Space>
    </div>
  );
}
