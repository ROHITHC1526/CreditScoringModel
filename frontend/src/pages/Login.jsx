import React, { useState, useContext } from 'react';
import { Card, Form, Input, Button, message } from 'antd';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { MailOutlined, LockOutlined } from '@ant-design/icons';

const Login = () => {
  const { login } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    try {
      setLoading(true);
      await login(values.email, values.password);
      message.success("Logged in successfully!");
    } catch (err) {
      message.error("Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
        <Card className="glass-card" style={{ width: 400, padding: '20px' }}>
          <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '24px', fontSize: '2rem' }}>Welcome Back</h2>
          <Form name="login" onFinish={onFinish} layout="vertical">
            <Form.Item name="email" rules={[{ required: true, message: 'Please input your Email!' }]}>
              <Input prefix={<MailOutlined />} placeholder="Email" size="large" />
            </Form.Item>
            <Form.Item name="password" rules={[{ required: true, message: 'Please input your Password!' }]}>
              <Input.Password prefix={<LockOutlined />} placeholder="Password" size="large" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" size="large" block loading={loading}>
                Log In
              </Button>
            </Form.Item>
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              Don't have an account? <Link to="/signup" style={{ color: 'var(--accent-light)' }}>Sign Up</Link>
            </div>
          </Form>
        </Card>
      </motion.div>
    </div>
  );
};

export default Login;
