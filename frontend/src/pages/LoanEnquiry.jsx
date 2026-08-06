import React from 'react';
import { Card, Row, Col, Button, Tag } from 'antd';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { HomeOutlined, CarOutlined, BookOutlined, BankOutlined, ShopOutlined, GoldOutlined } from '@ant-design/icons';

const loanProducts = [
  {
    title: "Home Loan",
    icon: <HomeOutlined style={{ fontSize: '32px', color: '#60a5fa' }} />,
    rate: "6.5% p.a.",
    tenure: "Up to 30 Years",
    amount: "Up to $2,000,000",
    features: ["Zero prepayment charges", "AI-powered property valuation", "Instant sanction letter"],
    color: "#1e3a8a"
  },
  {
    title: "Personal Loan",
    icon: <BankOutlined style={{ fontSize: '32px', color: '#f59e0b' }} />,
    rate: "10.99% p.a.",
    tenure: "Up to 5 Years",
    amount: "Up to $50,000",
    features: ["No collateral required", "Disbursal in 2 hours", "Flexible EMIs"],
    color: "#78350f"
  },
  {
    title: "Vehicle Loan",
    icon: <CarOutlined style={{ fontSize: '32px', color: '#10b981' }} />,
    rate: "8.5% p.a.",
    tenure: "Up to 7 Years",
    amount: "100% On-Road Price",
    features: ["Special rates for EVs", "Zero processing fee", "Tie-ups with top dealers"],
    color: "#064e3b"
  },
  {
    title: "Education Loan",
    icon: <BookOutlined style={{ fontSize: '32px', color: '#8b5cf6' }} />,
    rate: "7.5% p.a.",
    tenure: "Up to 15 Years",
    amount: "Up to $100,000",
    features: ["Covers tuition and living", "Moratorium period available", "Fast track for top universities"],
    color: "#4c1d95"
  },
  {
    title: "Business Loan",
    icon: <ShopOutlined style={{ fontSize: '32px', color: '#ec4899' }} />,
    rate: "11.5% p.a.",
    tenure: "Up to 10 Years",
    amount: "Up to $500,000",
    features: ["Working capital support", "Overdraft facility", "Minimal documentation"],
    color: "#831843"
  },
  {
    title: "Gold Loan",
    icon: <GoldOutlined style={{ fontSize: '32px', color: '#fbbf24' }} />,
    rate: "9.0% p.a.",
    tenure: "Up to 3 Years",
    amount: "Based on Valuation",
    features: ["Pay interest only", "Highest per gram rate", "Vault security guarantee"],
    color: "#b45309"
  }
];

const LoanEnquiry = () => {
  const navigate = useNavigate();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h2 className="text-gradient" style={{ fontSize: '3rem', margin: 0, fontWeight: 800 }}>Explore Our Loan Products</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '16px auto' }}>
          Find the perfect financing solution powered by AI. Compare rates and apply in minutes.
        </p>
      </div>

      <Row gutter={[24, 24]}>
        {loanProducts.map((product, idx) => (
          <Col xs={24} md={12} lg={8} key={idx}>
            <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }}>
              <Card className="glass-card" bordered={false} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ padding: '16px', borderRadius: '16px', background: product.color }}>
                    {product.icon}
                  </div>
                  <h3 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-main)' }}>{product.title}</h3>
                </div>

                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
                  <Row gutter={[16, 16]}>
                    <Col span={12}>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Interest Rate</span>
                      <div style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '1.1rem' }}>{product.rate}</div>
                    </Col>
                    <Col span={12}>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Tenure</span>
                      <div style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '1.1rem' }}>{product.tenure}</div>
                    </Col>
                    <Col span={24}>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Max Amount</span>
                      <div style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '1.1rem' }}>{product.amount}</div>
                    </Col>
                  </Row>
                </div>

                <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', marginBottom: '32px', flex: 1 }}>
                  {product.features.map((feature, i) => (
                    <li key={i} style={{ marginBottom: '8px' }}>{feature}</li>
                  ))}
                </ul>

                <Button type="primary" block size="large" onClick={() => navigate('/loan-application')} style={{ marginTop: 'auto' }}>
                  Apply Now
                </Button>
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>
    </motion.div>
  );
};

export default LoanEnquiry;
