import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Table, Tag } from 'antd';
import { motion } from 'framer-motion';
import api from '../api/axiosConfig';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const res = await api.get('/loans');
        setLoans(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLoans();
  }, []);

  const total = loans.length;
  const pending = loans.filter(l => l.status === 'Pending').length;
  const approved = loans.filter(l => l.status === 'Approved').length;
  const rejected = loans.filter(l => l.status === 'Rejected').length;

  const pieData = [
    { name: 'Approved', value: approved, color: '#10b981' },
    { name: 'Rejected', value: rejected, color: '#ef4444' },
    { name: 'Pending', value: pending, color: '#f59e0b' },
  ];

  const columns = [
    { title: 'Customer', dataIndex: ['user', 'name'], key: 'name' },
    { title: 'Amount', dataIndex: ['loanDetails', 'credit_amount'], key: 'amount', render: amt => `$${amt?.toLocaleString() || 0}` },
    { title: 'Probability', dataIndex: ['predictionResult', 'probability'], key: 'prob', render: p => `${(p * 100).toFixed(1)}%` },
    { title: 'Status', dataIndex: 'status', key: 'status', render: s => <Tag color={s === 'Approved' ? 'green' : s === 'Rejected' ? 'red' : 'gold'}>{s}</Tag> }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-gradient" style={{ marginBottom: '24px', fontSize: '2rem' }}>Admin Analytics</h2>
      
      <Row gutter={[16, 16]}>
        <Col xs={12} md={6}><Card className="glass-card"><Statistic title="Total Loans" value={total} /></Card></Col>
        <Col xs={12} md={6}><Card className="glass-card"><Statistic title="Pending" value={pending} valueStyle={{ color: 'var(--warning)' }} /></Card></Col>
        <Col xs={12} md={6}><Card className="glass-card"><Statistic title="Approved" value={approved} valueStyle={{ color: 'var(--success)' }} /></Card></Col>
        <Col xs={12} md={6}><Card className="glass-card"><Statistic title="Rejected" value={rejected} valueStyle={{ color: 'var(--danger)' }} /></Card></Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col xs={24} md={8}>
          <Card className="glass-card" title="Approval Distribution" style={{ height: '100%' }}>
            <div style={{ height: '250px' }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--secondary-dark)', border: 'none', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={16}>
          <Card className="glass-card" title="Recent Applications">
            <Table 
              dataSource={loans.slice(0, 5)} 
              columns={columns} 
              pagination={false} 
              rowKey="_id" 
              size="small" 
            />
          </Card>
        </Col>
      </Row>
    </motion.div>
  );
};

export default AdminDashboard;
