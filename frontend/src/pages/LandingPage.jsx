import React from 'react';
import { Button, Row, Col, Card } from 'antd';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ThunderboltOutlined, CheckCircleOutlined, SafetyCertificateOutlined, LineChartOutlined } from '@ant-design/icons';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '0 0', textAlign: 'center' }}>
      {/* Hero Section */}
      <div style={{ 
        minHeight: '85vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        padding: '20px',
        background: 'linear-gradient(rgba(10, 17, 40, 0.9), rgba(10, 17, 40, 0.7)), url("https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80") no-repeat center center/cover'
      }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-gradient" style={{ fontSize: '5.5rem', fontWeight: 900, marginBottom: '24px', textShadow: '0 4px 20px rgba(0,0,0,0.6)' }}>
            CreditVision AI
          </h1>
          <p style={{ fontSize: '1.6rem', color: 'var(--text-main)', maxWidth: '800px', margin: '0 auto 50px auto', textShadow: '0 2px 4px rgba(0,0,0,0.5)', lineHeight: 1.6 }}>
            Experience the future of digital banking. Next-generation AI credit decisions, zero hidden fees, and absolute transparency.
          </p>
          
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Button type="primary" size="large" onClick={() => navigate('/signup')} style={{ width: '200px', height: '56px', fontSize: '1.2rem', borderRadius: '30px' }}>
              Open an Account
            </Button>
            <Button size="large" ghost onClick={() => navigate('/login')} style={{ width: '200px', height: '56px', fontSize: '1.2rem', borderRadius: '30px', borderColor: 'var(--text-main)', color: 'var(--text-main)' }}>
              Sign In
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Features Section */}
      <div style={{ padding: '100px 20px', background: 'var(--primary-dark)' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '80px', fontWeight: 800 }}>The CreditVision Difference</h2>
        </motion.div>
        
        <Row gutter={[40, 40]} justify="center" style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {[
            { icon: <ThunderboltOutlined style={{fontSize:'48px', color:'var(--accent-blue)'}}/>, title: "Lightning Fast Approvals", desc: "Our advanced machine learning models process millions of data points to deliver instant credit decisions." },
            { icon: <LineChartOutlined style={{fontSize:'48px', color:'var(--accent-light)'}}/>, title: "Unbeatable Rates", desc: "AI-driven risk assessment allows us to offer the most competitive interest rates in the market." },
            { icon: <SafetyCertificateOutlined style={{fontSize:'48px', color:'var(--warning)'}}/>, title: "Explainable AI", desc: "Complete transparency. We use SHAP values to show you exactly why your application was approved." },
            { icon: <CheckCircleOutlined style={{fontSize:'48px', color:'var(--success)'}}/>, title: "Secure & Compliant", desc: "Bank-grade encryption and full regulatory compliance to keep your financial data strictly confidential." }
          ].map((feature, i) => (
            <Col xs={24} md={12} lg={6} key={i}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.6 }}
              >
                <Card className="glass-card" bordered={false} style={{ textAlign: 'center', padding: '40px 20px', height: '100%' }}>
                  <div style={{ marginBottom: '24px' }}>{feature.icon}</div>
                  <h3 style={{ color: 'var(--text-main)', fontSize: '1.6rem', marginBottom: '16px', fontWeight: 600 }}>{feature.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.6 }}>{feature.desc}</p>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </div>

      {/* About Bank Loans Section */}
      <div style={{ padding: '100px 20px', background: 'var(--secondary-dark)' }}>
        <Row gutter={[64, 64]} align="middle" justify="center" style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <Col xs={24} md={12}>
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', inset: -20, background: 'linear-gradient(45deg, var(--accent-blue), transparent)', filter: 'blur(40px)', zIndex: 0 }}></div>
                <img 
                  src="https://images.unsplash.com/photo-1616803140344-6682afb13cda?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Premium Banking" 
                  style={{ width: '100%', borderRadius: '24px', position: 'relative', zIndex: 1, boxShadow: 'var(--glass-shadow)' }} 
                />
              </div>
            </motion.div>
          </Col>
          <Col xs={24} md={12} style={{ textAlign: 'left' }}>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <h2 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '24px', fontWeight: 800 }}>Smart Wealth Management</h2>
              <p style={{ fontSize: '1.3rem', color: 'var(--text-muted)', marginBottom: '32px', lineHeight: '1.8' }}>
                At CreditVision AI, we believe in democratizing access to credit. Our state-of-the-art XGBoost algorithms look beyond traditional credit scores. We analyze your complete financial profile to offer you the most competitive rates possible.
              </p>
              <ul style={{ fontSize: '1.3rem', color: 'var(--text-main)', listStyle: 'none', padding: 0, lineHeight: '2.5' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircleOutlined style={{ color: 'var(--success)' }} /> Personal Loans starting at 4.99% APR</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircleOutlined style={{ color: 'var(--success)' }} /> Home Loans up to $2,000,000</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircleOutlined style={{ color: 'var(--success)' }} /> Flexible Repayment (12 to 360 months)</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircleOutlined style={{ color: 'var(--success)' }} /> Zero Impact on your Credit Score to Check</li>
              </ul>
              <Button type="primary" size="large" onClick={() => navigate('/loan-enquiry')} style={{ marginTop: '32px', width: '200px', height: '56px', fontSize: '1.2rem', borderRadius: '30px' }}>
                Compare Loans
              </Button>
            </motion.div>
          </Col>
        </Row>
      </div>
      
      {/* Footer */}
      <div style={{ padding: '60px 20px', background: 'var(--primary-dark)', borderTop: '1px solid var(--glass-border)' }}>
        <h3 style={{ color: 'var(--text-main)', fontSize: '1.8rem', fontWeight: 800, marginBottom: '16px' }}>CreditVision AI</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>© 2026 CreditVision AI Banking Platform. All rights reserved.</p>
      </div>
    </div>
  );
};

export default LandingPage;
