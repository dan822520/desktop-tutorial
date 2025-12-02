import React, { useState } from 'react';
import { Layout, Menu, Button, Avatar, Dropdown, Space, Breadcrumb, theme as antTheme } from 'antd';
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    DashboardOutlined,
    BarcodeOutlined,
    SwapOutlined,
    ToolOutlined,
    CheckSquareOutlined,
    UserOutlined,
    LogoutOutlined,
    SafetyCertificateOutlined
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import HelpSystem from '../components/HelpSystem';

const { Header, Sider, Content } = Layout;

const MainLayout: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);
    const { token: { colorBgContainer, borderRadiusLG } } = antTheme.useToken();
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();

    const handleMenuClick = (key: string) => {
        navigate(key);
    };

    const userMenu = [
        {
            key: 'profile',
            label: '个人中心',
            icon: <UserOutlined />,
        },
        {
            type: 'divider',
        },
        {
            key: 'logout',
            label: '退出登录',
            icon: <LogoutOutlined />,
            danger: true,
            onClick: logout,
        },
    ];

    const menuItems = [
        {
            key: '/dashboard',
            icon: <DashboardOutlined />,
            label: '仪表盘',
        },
        {
            key: '/assets',
            icon: <BarcodeOutlined />,
            label: '资产管理',
        },
        {
            key: '/transfers',
            icon: <SwapOutlined />,
            label: '调拨管理',
        },
        {
            key: '/repairs',
            icon: <ToolOutlined />,
            label: '维修管理',
        },
        {
            key: '/inventory',
            icon: <CheckSquareOutlined />,
            label: '盘点管理',
        },
        {
            key: '/audit-logs',
            icon: <SafetyCertificateOutlined />,
            label: '审计日志',
        },
    ];

    // Generate breadcrumb items based on current path
    const getBreadcrumbItems = () => {
        const pathSnippets = location.pathname.split('/').filter((i) => i);
        const breadcrumbNameMap: Record<string, string> = {
            dashboard: '仪表盘',
            assets: '资产管理',
            transfers: '调拨管理',
            repairs: '维修管理',
            inventory: '盘点管理',
            'audit-logs': '审计日志',
        };

        const extraBreadcrumbItems = pathSnippets.map((_, index) => {
            const url = `/${pathSnippets.slice(0, index + 1).join('/')}`;
            const title = breadcrumbNameMap[pathSnippets[index]] || pathSnippets[index];
            return {
                key: url,
                title: title,
            };
        });

        return [
            {
                key: '/',
                title: '首页',
            },
        ].concat(extraBreadcrumbItems);
    };

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider trigger={null} collapsible collapsed={collapsed} width={220} style={{
                boxShadow: '2px 0 8px 0 rgba(29,35,41,.05)',
                zIndex: 10
            }}>
                <div style={{
                    height: 64,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: 18,
                    fontWeight: 'bold',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap'
                }}>
                    {collapsed ? 'AM' : 'Asset Manager'}
                </div>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    onClick={({ key }) => handleMenuClick(key)}
                    style={{ borderRight: 0 }}
                />
            </Sider>
            <Layout>
                <Header style={{
                    padding: '0 24px',
                    background: colorBgContainer,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 1px 4px rgba(0,21,41,.08)',
                    zIndex: 9
                }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <Button
                            type="text"
                            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                            onClick={() => setCollapsed(!collapsed)}
                            style={{
                                fontSize: '16px',
                                width: 64,
                                height: 64,
                                marginRight: 16
                            }}
                        />
                        <Breadcrumb items={getBreadcrumbItems()} />
                    </div>

                    <Dropdown menu={{ items: userMenu as any }} placement="bottomRight">
                        <Space style={{ cursor: 'pointer' }}>
                            <Avatar style={{ backgroundColor: '#1677ff' }} icon={<UserOutlined />} />
                            <span style={{ fontWeight: 500 }}>{user?.real_name || user?.username || 'Admin'}</span>
                        </Space>
                    </Dropdown>
                </Header>
                <Content
                    style={{
                        margin: '24px 16px',
                        padding: 24,
                        minHeight: 280,
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                        overflow: 'initial'
                    }}
                >
                    <Outlet />
                </Content>
            </Layout>
            <HelpSystem />
        </Layout>
    );
};

export default MainLayout;
