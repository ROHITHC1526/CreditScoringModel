import React, { useState } from 'react';
import { Card, Form, Input, Button, Select, message } from 'antd';
import { motion } from 'framer-motion';
import api from '../api/axiosConfig';

const { Option } = Select;

const AdminUsers = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    try {
      setLoading(true);
      await api.post('/auth/register', values);
      message.success(`${values.role} created successfully!`);
      form.resetFields();
    } catch (err) {
      message.error("Failed to create user.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-gradient" style={{ marginBottom: '24px', fontSize: '2rem' }}>User Management</h2>
      <Card className="glass-card" style={{ maxWidth: 600 }}>
        <h3>Create New User (Admin/Customer)</h3>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
            <Input size="large" />
          </Form.Item>
          <Form.Item name="email" label="Email Address" rules={[{ required: true, type: 'email' }]}>
            <Input size="large" />
          </Form.Item>
          <Form.Item name="password" label="Password" rules={[{ required: true }]}>
            <Input.Password size="large" />
          </Form.Item>
          <Form.Item name="role" label="Role" initialValue="admin" rules={[{ required: true }]}>
            <Select size="large">
              <Option value="admin">Admin</Option>
              <Option value="customer">Customer</Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" size="large" loading={loading} block>
              Create User
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </motion.div>
  );
};

export default AdminUsers;
