import { ConfigProvider } from "antd";
import SideMenu from "./components/SideMenu";
import FinanceOperations from "./components/FinanceOperations";

export default function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#d2ea56",
          colorInfo: "#d2ea56",
          borderRadius: 4,
        },
        components: {
          Menu: {
            darkItemSelectedBg: "#d2ea56",
            darkItemSelectedColor: "#333",
          },
        },
      }}
    >
      <div className="flex h-screen bg-gray-50">
        <SideMenu activeItem="Finance" />
        <main className="flex-1 overflow-auto">
          <FinanceOperations />
        </main>
      </div>
    </ConfigProvider>
  );
}