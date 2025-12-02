import React from 'react';
import { Tabbar } from 'react-vant';
import { WapHome, Scan, Manager, UserO } from '@react-vant/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const MobileLayout: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <div style={{ paddingBottom: 50, minHeight: '100vh', background: '#f7f8fa' }}>
            <Outlet />
            <Tabbar
                value={location.pathname}
                onChange={(v) => navigate(v as string)}
                fixed
                placeholder
                safeAreaInsetBottom
            >
                <Tabbar.Item name="/home" icon={<WapHome />}>首页</Tabbar.Item>
                <Tabbar.Item name="/scan" icon={<Scan />}>扫码</Tabbar.Item>
                <Tabbar.Item name="/my-assets" icon={<Manager />}>资产</Tabbar.Item>
                <Tabbar.Item name="/profile" icon={<UserO />}>我的</Tabbar.Item>
            </Tabbar>
        </div>
    );
};

export default MobileLayout;
