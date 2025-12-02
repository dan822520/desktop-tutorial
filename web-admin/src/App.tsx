import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { AuthProvider, useAuth } from './features/auth/AuthContext';
import LoginPage from './features/auth/LoginPage';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/dashboard/DashboardPage';
import AssetListPage from './pages/assets/AssetListPage';
import TransferPage from './pages/transfers/TransferPage';
import RepairPage from './pages/repairs/RepairPage';
import InventoryPage from './pages/inventory/InventoryPage';
import AuditLogPage from './pages/system/AuditLogPage';
import { theme } from './theme';

// 保护路由组件
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <ConfigProvider theme={theme}>
      <Router>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route path="/" element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="assets" element={<AssetListPage />} />
              <Route path="transfers" element={<TransferPage />} />
              <Route path="repairs" element={<RepairPage />} />
              <Route path="inventory" element={<InventoryPage />} />
              <Route path="audit-logs" element={<AuditLogPage />} />
            </Route>
          </Routes>
        </AuthProvider>
      </Router>
    </ConfigProvider>
  );
};

export default App;
