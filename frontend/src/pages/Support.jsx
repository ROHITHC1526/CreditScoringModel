import React, { useState, useRef, useEffect } from 'react';
import { Card, Input, Button, Avatar } from 'antd';
import { SendOutlined, RobotOutlined, UserOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';

const Support = () => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am CreditVision AI. How can I assist you with your financial goals today?' }
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { sender: 'user', text: input }]);
    const userInput = input.toLowerCase();
    setInput('');
    
    // Mock bot response
    setTimeout(() => {
      let botResponse = "I'm sorry, I didn't quite catch that. Could you please rephrase?";
      if (userInput.includes('loan') || userInput.includes('apply')) {
        botResponse = "You can apply for a loan easily by navigating to the 'Apply for Loan' section in your sidebar. We offer Home, Personal, Vehicle, and Business loans with instant AI-driven approvals!";
      } else if (userInput.includes('rate') || userInput.includes('interest')) {
        botResponse = "Our interest rates are highly competitive, starting from 4.99% for Personal Loans and 6.5% for Home Loans, depending on your AI credit assessment.";
      } else if (userInput.includes('score') || userInput.includes('kyc')) {
        botResponse = "Your credit score and KYC status can be found in the 'My Profile' section.";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 1000);
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', justifyContent: 'center' }}>
      <Card 
        className="glass-card" 
        style={{ width: '100%', maxWidth: '800px', height: '70vh', display: 'flex', flexDirection: 'column' }}
        bodyStyle={{ display: 'flex', flexDirection: 'column', height: '100%', padding: 0 }}
      >
        <div style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Avatar size={48} icon={<RobotOutlined />} style={{ backgroundColor: 'var(--accent-blue)' }} />
          <div>
            <h3 style={{ color: 'var(--text-main)', margin: 0, fontSize: '1.2rem' }}>CreditVision Support AI</h3>
            <span style={{ color: 'var(--success)', fontSize: '0.9rem' }}>● Online</span>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: 'flex',
                gap: '12px',
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
                maxWidth: '80%'
              }}
            >
              <Avatar icon={msg.sender === 'user' ? <UserOutlined /> : <RobotOutlined />} style={{ backgroundColor: msg.sender === 'user' ? 'var(--accent-light)' : 'var(--accent-blue)' }} />
              <div style={{
                background: msg.sender === 'user' ? 'var(--accent-blue)' : 'rgba(255,255,255,0.05)',
                color: 'var(--text-main)',
                padding: '12px 16px',
                borderRadius: '12px',
                borderTopRightRadius: msg.sender === 'user' ? 0 : '12px',
                borderTopLeftRadius: msg.sender === 'bot' ? 0 : '12px',
              }}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          <div ref={endRef} />
        </div>

        <div style={{ padding: '20px', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '12px' }}>
          <Input 
            size="large"
            placeholder="Type your message..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onPressEnter={handleSend}
            style={{ borderRadius: '24px' }}
          />
          <Button 
            type="primary" 
            size="large" 
            shape="circle" 
            icon={<SendOutlined />} 
            onClick={handleSend} 
            style={{ width: '48px', height: '48px' }}
          />
        </div>
      </Card>
    </motion.div>
  );
};

export default Support;
