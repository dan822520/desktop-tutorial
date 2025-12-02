import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MobileLayout from './layouts/MobileLayout';
import Home from './pages/Home';
import ScanPage from './pages/ScanPage';
import MyAssets from './pages/MyAssets';
import LoginPage from './pages/LoginPage';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/" element={<MobileLayout />}>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="my-assets" element={<MyAssets />} />
          <Route path="profile" element={<div>个人中心 (开发中)</div>} />
        </Route>

        <Route path="/scan" element={<ScanPage />} />
      </Routes>
    </Router>
  );
};

export default App;
