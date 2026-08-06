import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ConfigProvider, theme } from 'antd';
import './styles/index.css';

function App() {
  return (
    <BrowserRouter>
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          token: {
            colorPrimary: '#2563eb',
            colorBgContainer: 'rgba(17, 34, 64, 0.7)',
            colorBgElevated: 'rgba(10, 25, 47, 0.95)',
          },
        }}
      >
        <AuthProvider>
          <NotificationProvider>
            <AppRoutes />
          </NotificationProvider>
        </AuthProvider>
      </ConfigProvider>
    </BrowserRouter>
  );
}

export default App;
