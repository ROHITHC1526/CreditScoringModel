import React, { useEffect, useState, useContext } from 'react';
import { Card, Row, Col, Table, Tag, Progress, Button, Empty, Spin } from 'antd';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { ArrowUpOutlined, WalletOutlined, FileDoneOutlined, PlusOutlined, InfoCircleOutlined } from '@ant-design/icons';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const res = await api.get('/loans');
        setLoans(res.data);
      } catch (error) {
        console.error("Failed to fetch loans", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLoans();
  }, []);

  const totalCreditLimit = 500000;
  const utilizedCredit = loans.filter(l => l.status === "Approved" || l.status === "Pending")
                              .reduce((acc, l) => acc + (l.loanDetails?.credit_amount || 0), 0);
  const creditUtilization = Math.min((utilizedCredit / totalCreditLimit) * 100, 100);

  const activeLoans = loans.filter(l => l.status === 'Approved').length;
  const pendingLoans = loans.filter(l => l.status === 'Pending' || l.status === 'Under Review').length;

  const data = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 5000 },
    { name: 'Apr', value: 4500 },
    { name: 'May', value: 6000 },
    { name: 'Jun', value: 8000 },
  ];

  const columns = [
    {
      title: 'Application ID',
      dataIndex: '_id',
      key: 'id',
      render: (id) => <span style={{ fontFamily: 'monospace', color: 'var(--accent-light)' }}>{id.substring(0, 8).toUpperCase()}</span>,
    },
    {
      title: 'Amount',
      dataIndex: ['loanDetails', 'credit_amount'],
      key: 'amount',
      render: (amt) => `$${(amt || 0).toLocaleString()}`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'default';
        if (status === 'Approved') color = 'green';
        if (status === 'Rejected') color = 'red';
        if (status === 'Pending') color = 'orange';
        if (status === 'Under Review') color = 'blue';
        return <Tag color={color}>{status}</Tag>;
      }
    },
    {
      title: 'Applied On',
      dataIndex: 'createdAt',
      key: 'date',
      render: (date) => new Date(date).toLocaleDateString(),
    }
  ];

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '100px' }}><Spin size="large" /></div>;
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="text-gradient" style={{ fontSize: '2.5rem', margin: 0, fontWeight: 800 }}>Welcome back, {user?.name.split(' ')[0]}</h2>
          <p style={{ color: 'var(--text-muted)' }}>Here is your financial overview for today.</p>
        </div>
        <Button type="primary" size="large" icon={<PlusOutlined />} onClick={() => navigate('/loan-application')}>
          New Loan
        </Button>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card className="glass-card" bordered={false}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: 'var(--text-muted)', margin: '0 0 8px 0' }}>Total Available Credit</p>
                <h3 style={{ fontSize: '2rem', color: 'var(--text-main)', margin: 0 }}>${(totalCreditLimit - utilizedCredit).toLocaleString()}</h3>
              </div>
              <div style={{ padding: '12px', background: 'rgba(37, 99, 235, 0.2)', borderRadius: '12px' }}>
                <WalletOutlined style={{ fontSize: '24px', color: 'var(--accent-blue)' }} />
              </div>
            </div>
            <div style={{ marginTop: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Utilization</span>
                <span style={{ color: 'var(--text-main)' }}>{creditUtilization.toFixed(1)}%</span>
              </div>
              <Progress percent={creditUtilization} showInfo={false} strokeColor="var(--accent-blue)" trailColor="rgba(255,255,255,0.1)" />
            </div>
          </Card>
        </Col>

        <Col xs={24} md={8}>
          <Card className="glass-card" bordered={false}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: 'var(--text-muted)', margin: '0 0 8px 0' }}>Active Loans</p>
                <h3 style={{ fontSize: '2rem', color: 'var(--text-main)', margin: 0 }}>{activeLoans}</h3>
              </div>
              <div style={{ padding: '12px', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '12px' }}>
                <FileDoneOutlined style={{ fontSize: '24px', color: 'var(--success)' }} />
              </div>
            </div>
            <div style={{ marginTop: '24px', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ArrowUpOutlined /> <span>Up to date on all payments</span>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={8}>
          <Card className="glass-card" bordered={false} style={{ background: 'linear-gradient(135deg, var(--accent-blue), #1d4ed8)' }}>
            <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '8px' }}>Upcoming Payment</h3>
            {activeLoans > 0 ? (
              <>
                <h2 style={{ color: '#fff', fontSize: '2.5rem', margin: '0 0 16px 0' }}>$1,245.50</h2>
                <p style={{ color: 'rgba(255,255,255,0.8)', margin: '0 0 16px 0' }}>Due on 15th August, 2026</p>
                <Button ghost block>Pay Now</Button>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <InfoCircleOutlined style={{ fontSize: '32px', color: '#fff', marginBottom: '16px' }} />
                <p style={{ color: 'rgba(255,255,255,0.8)' }}>No upcoming payments.</p>
              </div>
            )}
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
        <Col xs={24} lg={16}>
          <Card className="glass-card" bordered={false} title="Recent Applications">
            {loans.length === 0 ? (
              <Empty description="No applications found" image={Empty.PRESENTED_IMAGE_SIMPLE} />
            ) : (
              <Table 
                columns={columns} 
                dataSource={loans.slice(0, 5)} 
                rowKey="_id" 
                pagination={false} 
              />
            )}
            {loans.length > 5 && (
              <Button type="link" onClick={() => navigate('/history')} style={{ marginTop: '16px', padding: 0 }}>
                View All Applications
              </Button>
            )}
          </Card>
        </Col>
        
        <Col xs={24} lg={8}>
          <Card className="glass-card" bordered={false} title="Credit Score History">
            <div style={{ height: '250px', width: '100%', marginTop: '16px' }}>
              <ResponsiveContainer>
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-muted)" tick={{fill: 'var(--text-muted)'}} />
                  <YAxis stroke="var(--text-muted)" tick={{fill: 'var(--text-muted)'}} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--secondary-dark)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} />
                  <Area type="monotone" dataKey="value" stroke="var(--accent-blue)" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>
    </motion.div>
  );
};

export default Dashboard;
