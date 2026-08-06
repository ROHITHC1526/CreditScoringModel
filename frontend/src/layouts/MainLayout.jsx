import React, { useContext, useState } from 'react';
import { Layout, Menu, Button, Badge, Popover, List, Typography } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { NotificationContext } from '../context/NotificationContext';
import { 
  HomeOutlined, 
  DashboardOutlined, 
  FileAddOutlined, 
  HistoryOutlined, 
  BellOutlined, 
  BarChartOutlined,
  LogoutOutlined,
  UserOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  TeamOutlined,
  CalculatorOutlined,
  CompassOutlined,
  CustomerServiceOutlined,
  LoginOutlined,
  UserAddOutlined
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

const MainLayout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const { notifications } = useContext(NotificationContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const publicItems = [
    { key: '/', icon: <HomeOutlined />, label: 'Home' },
    { key: '/loan-enquiry', icon: <CompassOutlined />, label: 'Loan Enquiry' },
    { key: '/calculator', icon: <CalculatorOutlined />, label: 'EMI Calculator' },
    { key: '/login', icon: <LoginOutlined />, label: 'Login' },
    { key: '/signup', icon: <UserAddOutlined />, label: 'Sign Up' },
  ];

  const customerItems = [
    { key: '/dashboard', icon: <BarChartOutlined />, label: 'Dashboard' },
    { key: '/loan-application', icon: <FileAddOutlined />, label: 'Apply for Loan' },
    { key: '/history', icon: <HistoryOutlined />, label: 'Loan History' },
    { key: '/profile', icon: <UserOutlined />, label: 'My Profile' },
    { key: '/support', icon: <CustomerServiceOutlined />, label: 'Help & Support' },
  ];

  const adminItems = [
    { key: '/admin', icon: <BarChartOutlined />, label: 'Analytics' },
    { key: '/admin/review', icon: <FileAddOutlined />, label: 'Review Loans' },
    { key: '/admin/users', icon: <TeamOutlined />, label: 'User Management' },
  ];

  let menuItems = publicItems;
  if (user) {
    menuItems = user.role === 'admin' ? adminItems : customerItems;
  }

  return (
    <Layout style={{ minHeight: '100vh', background: 'transparent' }}>
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        className="glass-panel"
        width={260}
      >
        <div style={{ height: '64px', margin: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <h2 className="text-gradient" style={{ margin: 0, fontSize: collapsed ? '1.2rem' : '1.5rem', fontWeight: 800 }}>
            {collapsed ? 'CV' : 'CreditVision AI'}
          </h2>
        </div>
        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ background: 'transparent', border: 'none' }}
        />
      </Sider>
      
      <Layout style={{ background: 'transparent' }}>
        <Header className="glass-card" style={{ padding: '0 24px', margin: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '12px' }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: '16px', color: 'var(--text-main)' }}
          />
          
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {user && (
              <>
                <Popover
                  placement="bottomRight"
                  title="Notifications"
                  trigger="click"
                  content={
                    <List
                      itemLayout="horizontal"
                      dataSource={notifications}
                      style={{ width: '300px', maxHeight: '400px', overflowY: 'auto' }}
                      renderItem={item => (
                        <List.Item style={{ opacity: item.read ? 0.6 : 1 }}>
                          <List.Item.Meta
                            title={item.title}
                            description={item.message}
                          />
                        </List.Item>
                      )}
                    />
                  }
                >
                  <Badge count={unreadCount} style={{ backgroundColor: '#2563eb' }}>
                    <Button type="text" icon={<BellOutlined style={{ fontSize: '20px', color: 'var(--text-main)' }} />} />
                  </Badge>
                </Popover>
                <div style={{ color: 'var(--text-main)' }}>
                  <span style={{ marginRight: '16px' }}>{user.name} ({user.role})</span>
                  <Button type="primary" danger icon={<LogoutOutlined />} onClick={logout}>
                    Logout
                  </Button>
                </div>
              </>
            )}
          </div>
        </Header>
        
        <Content style={{ margin: '0 16px', padding: '24px', minHeight: 280 }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
