import { Menu } from 'antd';
import type { MenuProps } from 'antd';
import {
  HomeOutlined,
  DashboardOutlined,
  TableOutlined,
  ContactsOutlined,
  FileTextOutlined,
  IdcardOutlined,
  ReadOutlined,
  AppstoreAddOutlined,
  DollarCircleOutlined,
  GlobalOutlined,
  TagsOutlined,
  RadarChartOutlined,
} from '@ant-design/icons';
import svgPaths from "../../imports/svg-ieq2vtgkg8";

interface SideMenuProps {
  activeItem?: string;
}

export default function SideMenu({ activeItem = "Finance" }: SideMenuProps) {
  type MenuItem = Required<MenuProps>['items'][number];

  const items: MenuItem[] = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: 'Home',
    },
    {
      key: 'analytics',
      icon: <DashboardOutlined />,
      label: 'Analytics',
    },
    { type: 'divider', key: 'divider-1' },
    {
      key: 'bookings',
      icon: <TableOutlined />,
      label: 'Bookings',
    },
    {
      key: 'customers',
      icon: <ContactsOutlined />,
      label: 'Customers',
    },
    {
      key: 'reviews',
      icon: <FileTextOutlined />,
      label: 'Reviews',
    },
    { type: 'divider', key: 'divider-2' },
    {
      key: 'providers',
      icon: <IdcardOutlined />,
      label: 'Providers',
    },
    {
      key: 'products',
      icon: <ReadOutlined />,
      label: 'Products',
    },
    {
      key: 'ext-products',
      icon: <AppstoreAddOutlined />,
      label: 'Ext. Products',
    },
    { type: 'divider', key: 'divider-3' },
    {
      key: 'finance',
      icon: <DollarCircleOutlined />,
      label: 'Finance',
    },
    {
      key: 'promos',
      icon: <DollarCircleOutlined />,
      label: 'Promos',
    },
    { type: 'divider', key: 'divider-4' },
    {
      key: 'countries',
      icon: <GlobalOutlined />,
      label: 'Countries',
    },
    {
      key: 'destinations',
      icon: <TagsOutlined />,
      label: 'Destinations',
    },
    {
      key: 'components',
      icon: <TableOutlined />,
      label: 'Components',
    },
    { type: 'divider', key: 'divider-5' },
    {
      key: 'sem',
      icon: <RadarChartOutlined />,
      label: 'SEM Campaign',
    },
  ];

  return (
    <div className="bg-[#333] h-full w-[216px] flex flex-col">
      {/* Header */}
      <div className="bg-[#333] h-[68px] w-full flex items-center">
        <div className="flex items-center gap-[8.667px] ml-[8px]">
          <div className="size-[20.8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5714 16.3429">
              <path d={svgPaths.p26de3e00} fill="#C4C4C4" />
            </svg>
          </div>
        </div>
        <div className="ml-[26px] h-[44px] w-[111px] relative">
          <div className="absolute inset-[18.18%_7.21%]">
            <div className="absolute inset-[18.18%_75.96%_18.18%_7.21%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.6839 28">
                <path d={svgPaths.p2ce1b500} fill="#E5FB70" />
                <path d={svgPaths.p10507f80} fill="#E5FB70" />
                <path d={svgPaths.p32189e00} fill="#E5FB70" />
                <path d={svgPaths.p1c3beb80} fill="#E5FB70" />
              </svg>
            </div>
            <div className="absolute inset-[24.42%_7.21%_24.42%_28.74%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 71.0975 22.5116">
                <path d={svgPaths.p3a61d840} fill="white" />
                <path d={svgPaths.p193a3b00} fill="white" />
                <path d={svgPaths.p3fac3500} fill="white" />
                <path d={svgPaths.p2a90c100} fill="white" />
                <path d={svgPaths.p1b367500} fill="white" />
                <path d={svgPaths.pd12e680} fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <Menu
        mode="inline"
        selectedKeys={[activeItem.toLowerCase()]}
        items={items}
        style={{
          background: '#333',
          border: 'none',
          color: 'white',
        }}
        theme="dark"
      />
    </div>
  );
}