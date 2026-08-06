import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Slider, InputNumber, Table } from 'antd';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const EMICalculator = () => {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(10.5);
  const [tenure, setTenure] = useState(24);

  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    calculateEMI();
  }, [principal, rate, tenure]);

  const calculateEMI = () => {
    if (!principal || !rate || !tenure) return;
    
    const r = rate / 12 / 100; // Monthly interest rate
    const n = tenure; // Tenure in months
    
    // EMI Formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
    const emiValue = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emiValue * n;
    const totalInt = totalPayment - principal;

    setEmi(emiValue);
    setTotalAmount(totalPayment);
    setTotalInterest(totalInt);

    // Amortization Schedule
    let bal = principal;
    const sched = [];
    for (let i = 1; i <= n; i++) {
      const int = bal * r;
      const prin = emiValue - int;
      bal = bal - prin;
      
      sched.push({
        key: i,
        month: i,
        principal: prin,
        interest: int,
        balance: bal > 0 ? bal : 0
      });
    }
    setSchedule(sched);
  };

  const chartData = [
    { name: 'Principal Amount', value: principal, color: 'var(--accent-blue)' },
    { name: 'Total Interest', value: totalInterest, color: 'var(--warning)' }
  ];

  const columns = [
    { title: 'Month', dataIndex: 'month', key: 'month' },
    { title: 'Principal Paid', dataIndex: 'principal', key: 'principal', render: v => `$${v.toFixed(2)}` },
    { title: 'Interest Paid', dataIndex: 'interest', key: 'interest', render: v => `$${v.toFixed(2)}` },
    { title: 'Balance', dataIndex: 'balance', key: 'balance', render: v => `$${v.toFixed(2)}` },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div style={{ marginBottom: '32px' }}>
        <h2 className="text-gradient" style={{ fontSize: '2.5rem', margin: 0, fontWeight: 800 }}>EMI Calculator</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Plan your finances with our smart calculator.</p>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card className="glass-card" bordered={false}>
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Loan Amount ($)</span>
                <span style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '1.2rem' }}>${principal.toLocaleString()}</span>
              </div>
              <Slider min={1000} max={1000000} step={1000} value={principal} onChange={setPrincipal} tooltip={{ formatter: null }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                <InputNumber min={1000} max={1000000} value={principal} onChange={setPrincipal} style={{ width: '100%' }} />
              </div>
            </div>

            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Interest Rate (% p.a.)</span>
                <span style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '1.2rem' }}>{rate}%</span>
              </div>
              <Slider min={1} max={30} step={0.1} value={rate} onChange={setRate} tooltip={{ formatter: null }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                <InputNumber min={1} max={30} step={0.1} value={rate} onChange={setRate} style={{ width: '100%' }} />
              </div>
            </div>

            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Loan Tenure (Months)</span>
                <span style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '1.2rem' }}>{tenure} Months</span>
              </div>
              <Slider min={6} max={360} step={6} value={tenure} onChange={setTenure} tooltip={{ formatter: null }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                <InputNumber min={6} max={360} value={tenure} onChange={setTenure} style={{ width: '100%' }} />
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card className="glass-card" bordered={false} style={{ height: '100%' }}>
            <Row gutter={[16, 16]} style={{ textAlign: 'center', marginBottom: '24px' }}>
              <Col span={24}>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>Monthly EMI</p>
                <h3 className="text-gradient" style={{ fontSize: '3rem', margin: 0 }}>${emi.toFixed(2)}</h3>
              </Col>
              <Col span={12}>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>Total Interest</p>
                <h4 style={{ color: 'var(--warning)', fontSize: '1.5rem', margin: 0 }}>${totalInterest.toFixed(2)}</h4>
              </Col>
              <Col span={12}>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>Total Amount</p>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1.5rem', margin: 0 }}>${totalAmount.toFixed(2)}</h4>
              </Col>
            </Row>

            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={chartData} innerRadius={80} outerRadius={120} paddingAngle={5} dataKey="value">
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value.toFixed(2)}`} contentStyle={{ backgroundColor: 'var(--secondary-dark)', border: 'none', borderRadius: '8px' }} />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>

      <Card className="glass-card" bordered={false} style={{ marginTop: '24px' }} title="Amortization Schedule">
        <Table 
          columns={columns} 
          dataSource={schedule} 
          pagination={{ pageSize: 12 }} 
          size="small"
        />
      </Card>
    </motion.div>
  );
};

export default EMICalculator;
