import { App as AntdApp, Layout } from "antd";
import SimpleInfiniteTable from "@/components/table/SimpleInfiniteTable";

const { Content } = Layout;

export default function App() {
  return (
    <AntdApp>
      <Layout style={{ height: "100%" }}>
        <Content>
          <SimpleInfiniteTable />
        </Content>
      </Layout>
    </AntdApp>
  );
}
