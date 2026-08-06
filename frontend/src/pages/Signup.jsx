import React, { useState, useContext } from 'react';
import { Card, Form, Input, Button, message, Select } from 'antd';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';

const { Option } = Select;

const Signup = () => {
  const { register } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    try {
      setLoading(true);
      await register(values.name, values.email, values.password, "customer");
      message.success("Account created successfully!");
    } catch (err) {
      message.error("Failed to create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
        <Card className="glass-card" style={{ width: 450, padding: '20px' }}>
          <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '24px', fontSize: '2rem' }}>Create Account</h2>
          <Form name="signup" onFinish={onFinish} layout="vertical">
            <Form.Item name="name" rules={[{ required: true, message: 'Please input your Name!' }]}>
              <Input prefix={<UserOutlined />} placeholder="Full Name" size="large" />
            </Form.Item>
            <Form.Item name="email" rules={[{ required: true, message: 'Please input your Email!' }]}>
              <Input prefix={<MailOutlined />} placeholder="Email" size="large" />
            </Form.Item>
            <Form.Item name="password" rules={[{ required: true, message: 'Please input your Password!' }]}>
              <Input.Password prefix={<LockOutlined />} placeholder="Password" size="large" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" size="large" block loading={loading}>
                Sign Up
              </Button>
            </Form.Item>
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              Already have an account? <Link to="/login" style={{ color: 'var(--accent-light)' }}>Log In</Link>
            </div>
          </Form>
        </Card>
      </motion.div>
    </div>
  );
};

export default Signup;
