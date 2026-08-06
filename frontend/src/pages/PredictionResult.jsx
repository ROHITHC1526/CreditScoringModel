import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, Row, Col, Progress, Button, Alert } from 'antd';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion } from 'framer-motion';

const PredictionResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { result } = location.state || {};

  if (!result) return <div>No prediction data found. Please apply for a loan first.</div>;

  const isApproved = result.prediction === 0;
  const prob = result.risk_percentage || (result.default_probability * 100).toFixed(2);
  const color = isApproved ? 'var(--success)' : 'var(--danger)';

  // Process SHAP values for chart (mock values from LoanApplication)
  const shapData = Object.entries(result.shap_values || {
    "Income to Loan Ratio": -0.15,
    "Employment Years": -0.1,
    "Age": -0.05,
    "Credit Amount": 0.2,
    "Goods Price": 0.1
  })
    .map(([key, val]) => ({ feature: key, impact: val }))
    .sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact))
    .slice(0, 10);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '24px', fontSize: '2rem' }}>
        AI Analysis Complete
      </h2>
      
      <Row gutter={[24, 24]}>
        <Col xs={24} md={10}>
          <Card className="glass-card" style={{ textAlign: 'center', height: '100%' }}>
            <h3 style={{ color: 'var(--text-main)' }}>Risk Gauge</h3>
            <div style={{ margin: '32px 0' }}>
              <Progress 
                type="dashboard" 
                percent={prob} 
                strokeColor={color} 
                trailColor="var(--glass-border)"
                format={percent => <span style={{ color: '#fff', fontSize: '24px' }}>{percent}%</span>}
              />
            </div>
            <h2 style={{ color, marginBottom: '8px' }}>
              {isApproved ? 'Low Risk' : 'High Risk'}
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Probability of Default: {prob}%
            </p>
            
            <Alert
              message={isApproved ? "Preliminary Approval Recommended" : "Manual Review Required"}
              description={isApproved ? "Your application shows a strong financial profile." : "The risk exceeds our automated approval threshold."}
              type={isApproved ? "success" : "warning"}
              showIcon
              style={{ marginTop: '24px', background: 'var(--glass-bg)', border: `1px solid ${color}`, color: '#fff' }}
            />
            
            <Button type="primary" size="large" onClick={() => navigate('/dashboard')} style={{ marginTop: '24px' }}>
              Go to Dashboard
            </Button>
          </Card>
        </Col>

        <Col xs={24} md={14}>
          <Card className="glass-card" title={<span style={{ color: 'var(--text-main)' }}>SHAP Feature Explanations</span>} style={{ height: '100%' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>
              Understanding what drove the AI decision (Top 10 features). 
              <span style={{ color: 'var(--danger)' }}> Red</span> increases risk, 
              <span style={{ color: 'var(--success)' }}> Green</span> decreases risk.
            </p>
            <div style={{ height: '400px', width: '100%' }}>
              <ResponsiveContainer>
                <BarChart data={shapData} layout="vertical" margin={{ top: 0, right: 0, left: 40, bottom: 0 }}>
                  <XAxis type="number" stroke="var(--text-muted)" />
                  <YAxis dataKey="feature" type="category" stroke="var(--text-muted)" width={120} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                  <Tooltip cursor={{ fill: 'var(--glass-border)' }} contentStyle={{ background: 'var(--secondary-dark)', border: 'none', color: '#fff', borderRadius: '8px' }} />
                  <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
                    {shapData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.impact > 0 ? 'var(--danger)' : 'var(--success)'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>
    </motion.div>
  );
};

export default PredictionResult;
