import React, { useContext, useState } from 'react';
import { Card, Row, Col, Avatar, Tag, Button, Form, Input, Divider, message } from 'antd';
import { UserOutlined, EditOutlined, SaveOutlined, SafetyCertificateOutlined, DownloadOutlined } from '@ant-design/icons';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [editing, setEditing] = useState(false);
  const [form] = Form.useForm();

  if (!user) return null;

  const handleSave = () => {
    message.success("Profile updated successfully!");
    setEditing(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="text-gradient" style={{ fontSize: '2.5rem', margin: 0, fontWeight: 800 }}>My Profile</h2>
          <p style={{ color: 'var(--text-muted)' }}>Manage your personal details and account settings.</p>
        </div>
        <Button 
          type={editing ? "primary" : "default"} 
          icon={editing ? <SaveOutlined /> : <EditOutlined />} 
          onClick={() => editing ? handleSave() : setEditing(true)}
        >
          {editing ? 'Save Changes' : 'Edit Profile'}
        </Button>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card className="glass-card" bordered={false} style={{ textAlign: 'center' }}>
            <Avatar size={120} icon={<UserOutlined />} style={{ backgroundColor: 'var(--accent-blue)', marginBottom: '16px' }} />
            <h3 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--text-main)' }}>{user.name}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>{user.email}</p>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
              <Tag color="blue" icon={<SafetyCertificateOutlined />}>KYC Approved</Tag>
              <Tag color="purple">Premium Member</Tag>
            </div>

            <Divider style={{ borderColor: 'var(--glass-border)' }} />
            
            <div style={{ textAlign: 'left' }}>
              <p style={{ color: 'var(--text-muted)', margin: '0 0 8px 0' }}>Customer ID</p>
              <p style={{ color: 'var(--text-main)', fontWeight: 600, margin: '0 0 16px 0', fontFamily: 'monospace' }}>CV-2026-{user._id.substring(0, 8).toUpperCase()}</p>
              
              <p style={{ color: 'var(--text-muted)', margin: '0 0 8px 0' }}>Credit Score</p>
              <p style={{ color: 'var(--success)', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 16px 0' }}>785 <span style={{fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400}}>/ 850</span></p>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={16}>
          <Card className="glass-card" bordered={false} title="Personal Information">
            <Form form={form} layout="vertical" disabled={!editing} initialValues={{ phone: '+1 555-0198', address: '123 Silicon Valley Blvd', city: 'San Francisco', state: 'CA', zip: '94105' }}>
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item label="Phone Number" name="phone">
                    <Input size="large" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item label="Date of Birth" name="dob">
                    <Input size="large" placeholder="MM/DD/YYYY" />
                  </Form.Item>
                </Col>
                <Col xs={24}>
                  <Form.Item label="Street Address" name="address">
                    <Input size="large" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={8}>
                  <Form.Item label="City" name="city">
                    <Input size="large" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={8}>
                  <Form.Item label="State" name="state">
                    <Input size="large" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={8}>
                  <Form.Item label="ZIP Code" name="zip">
                    <Input size="large" />
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </Card>

          <Card className="glass-card" bordered={false} style={{ marginTop: '24px' }} title="Documents & Statements">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginBottom: '12px' }}>
              <div>
                <strong style={{ color: 'var(--text-main)' }}>Latest Bank Statement</strong>
                <p style={{ margin: 0, color: 'var(--text-muted)' }}>August 2026</p>
              </div>
              <Button type="primary" icon={<DownloadOutlined />}>Download PDF</Button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <div>
                <strong style={{ color: 'var(--text-main)' }}>Tax Return (W-2)</strong>
                <p style={{ margin: 0, color: 'var(--text-muted)' }}>Year 2025</p>
              </div>
              <Button type="primary" icon={<DownloadOutlined />}>Download PDF</Button>
            </div>
          </Card>
        </Col>
      </Row>
    </motion.div>
  );
};

export default Profile;
