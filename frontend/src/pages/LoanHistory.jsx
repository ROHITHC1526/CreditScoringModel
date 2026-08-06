import React, { useEffect, useState } from 'react';
import { Table, Card, Tag, Button } from 'antd';
import { motion } from 'framer-motion';
import api from '../api/axiosConfig';
import { DownloadOutlined } from '@ant-design/icons';

const LoanHistory = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const res = await api.get('/loans');
        setLoans(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLoans();
  }, []);

  const columns = [
    { title: 'Loan ID', dataIndex: '_id', key: 'id', render: id => id.substring(0, 8) },
    { title: 'Amount', dataIndex: ['loanDetails', 'credit_amount'], key: 'amount', render: amt => `$${amt?.toLocaleString() || 0}` },
    { title: 'Date', dataIndex: 'createdAt', key: 'date', render: d => new Date(d).toLocaleDateString() },
    { title: 'Risk Score', dataIndex: ['predictionResult', 'probability'], key: 'risk', render: r => `${(r * 100).toFixed(1)}%` },
    { 
      title: 'Status', 
      dataIndex: 'status', 
      key: 'status',
      render: status => {
        let color = status === 'Approved' ? 'green' : status === 'Rejected' ? 'red' : 'gold';
        return <Tag color={color}>{status}</Tag>;
      }
    }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="glass-card" title="Loan History" extra={<Button icon={<DownloadOutlined />}>Export CSV</Button>}>
        <Table 
          columns={columns} 
          dataSource={loans} 
          rowKey="_id" 
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </motion.div>
  );
};

export default LoanHistory;
