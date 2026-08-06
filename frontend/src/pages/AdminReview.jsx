import React, { useEffect, useState } from 'react';
import { Table, Card, Button, Modal, Tag, message, Descriptions, Divider, Input, Form } from 'antd';
import { motion } from 'framer-motion';
import { EyeOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import api from '../api/axiosConfig';

const { TextArea } = Input;

const AdminReview = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [isReviewModalVisible, setIsReviewModalVisible] = useState(false);
  const [isRejectModalVisible, setIsRejectModalVisible] = useState(false);
  
  const [rejectForm] = Form.useForm();

  const fetchLoans = async () => {
    try {
      const res = await api.get('/loans');
      setLoans(res.data.filter(l => l.status === 'Pending' || l.status === 'Under Review'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const openReviewModal = (record) => {
    setSelectedLoan(record);
    setIsReviewModalVisible(true);
    // Mark as under review if pending
    if (record.status === 'Pending') {
      api.put(`/loans/${record._id}/decision`, { status: 'Under Review' }).then(() => fetchLoans());
    }
  };

  const handleApprove = async () => {
    try {
      // Build approval details
      const approvalDetails = {
        sanctionedAmount: selectedLoan.loanDetails?.credit_amount,
        interestRate: 6.5,
        tenureMonths: 24,
        emi: selectedLoan.loanDetails?.annuity || 0
      };

      await api.put(`/loans/${selectedLoan._id}/decision`, { 
        status: 'Approved',
        message: 'Congratulations! Your loan has been approved by our risk management team.',
        approvalDetails 
      });
      message.success(`Loan Approved!`);
      setIsReviewModalVisible(false);
      fetchLoans();
    } catch (err) {
      message.error("Failed to approve loan");
    }
  };

  const handleReject = async (values) => {
    try {
      await api.put(`/loans/${selectedLoan._id}/decision`, { 
        status: 'Rejected',
        rejectionReason: values.reason,
        message: values.message
      });
      message.success(`Loan Rejected.`);
      setIsRejectModalVisible(false);
      setIsReviewModalVisible(false);
      rejectForm.resetFields();
      fetchLoans();
    } catch (err) {
      message.error("Failed to reject loan");
    }
  };

  const columns = [
    { title: 'Customer', dataIndex: ['user', 'name'], key: 'name' },
    { title: 'Email', dataIndex: ['user', 'email'], key: 'email' },
    { title: 'Amount', dataIndex: ['loanDetails', 'credit_amount'], key: 'amount', render: amt => `$${amt?.toLocaleString() || 0}` },
    { title: 'Status', dataIndex: 'status', key: 'status', render: s => <Tag color={s === 'Pending' ? 'orange' : 'blue'}>{s}</Tag> },
    { title: 'Risk Probability', dataIndex: ['predictionResult', 'probability'], key: 'prob', render: p => `${(p * 100).toFixed(1)}%` },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button type="primary" icon={<EyeOutlined />} onClick={() => openReviewModal(record)}>
          Review Details
        </Button>
      )
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card className="glass-card" title="Loan Applications Review Queue">
        <Table 
          columns={columns} 
          dataSource={loans} 
          rowKey="_id" 
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* Review Modal */}
      <Modal
        title={<span style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>Comprehensive Application Review</span>}
        open={isReviewModalVisible}
        onCancel={() => setIsReviewModalVisible(false)}
        width={900}
        footer={[
          <Button key="back" onClick={() => setIsReviewModalVisible(false)}>
            Close
          </Button>,
          <Button key="reject" danger icon={<CloseCircleOutlined />} onClick={() => setIsRejectModalVisible(true)}>
            Reject Application
          </Button>,
          <Button key="approve" type="primary" style={{ background: 'var(--success)' }} icon={<CheckCircleOutlined />} onClick={handleApprove}>
            Approve Loan
          </Button>,
        ]}
      >
        {selectedLoan && (
          <div style={{ marginTop: '24px' }}>
            <Descriptions title="1. Personal Details" bordered size="small" column={2}>
              <Descriptions.Item label="Name">{selectedLoan.user?.name}</Descriptions.Item>
              <Descriptions.Item label="Email">{selectedLoan.user?.email}</Descriptions.Item>
              <Descriptions.Item label="Gender">{selectedLoan.personalDetails?.gender === 'M' ? 'Male' : 'Female'}</Descriptions.Item>
              <Descriptions.Item label="Age">{selectedLoan.personalDetails?.age}</Descriptions.Item>
              <Descriptions.Item label="Family Status">{selectedLoan.personalDetails?.family_status}</Descriptions.Item>
              <Descriptions.Item label="Children">{selectedLoan.personalDetails?.children}</Descriptions.Item>
              <Descriptions.Item label="Education">{selectedLoan.personalDetails?.education}</Descriptions.Item>
            </Descriptions>
            
            <Divider />
            
            <Descriptions title="2. Employment & Income" bordered size="small" column={2}>
              <Descriptions.Item label="Employer Name">{selectedLoan.employmentDetails?.employerName}</Descriptions.Item>
              <Descriptions.Item label="Occupation">{selectedLoan.employmentDetails?.occupation}</Descriptions.Item>
              <Descriptions.Item label="Employment Years">{selectedLoan.employmentDetails?.employment_years}</Descriptions.Item>
              <Descriptions.Item label="Annual Income">${selectedLoan.incomeDetails?.income?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="Income Type">{selectedLoan.incomeDetails?.income_type}</Descriptions.Item>
            </Descriptions>
            
            <Divider />
            
            <Descriptions title="3. Loan & Property Request" bordered size="small" column={2}>
              <Descriptions.Item label="Requested Amount">${selectedLoan.loanDetails?.credit_amount?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="Annuity">${selectedLoan.loanDetails?.annuity?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="Goods Price">${selectedLoan.loanDetails?.goods_price?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="Loan Purpose">{selectedLoan.loanDetails?.loanPurpose}</Descriptions.Item>
              <Descriptions.Item label="Housing Type">{selectedLoan.propertyDetails?.housing_type}</Descriptions.Item>
              <Descriptions.Item label="Owns Car">{selectedLoan.propertyDetails?.own_car === 'Y' ? 'Yes' : 'No'}</Descriptions.Item>
              <Descriptions.Item label="Owns House">{selectedLoan.propertyDetails?.own_house === 'Y' ? 'Yes' : 'No'}</Descriptions.Item>
            </Descriptions>

            <Divider />

            <Descriptions title="4. AI Risk Analysis" bordered size="small" column={2}>
              <Descriptions.Item label="Default Probability">
                <strong style={{ color: selectedLoan.predictionResult?.prediction === 0 ? 'var(--success)' : 'var(--danger)' }}>
                  {(selectedLoan.predictionResult?.probability * 100).toFixed(2)}%
                </strong>
              </Descriptions.Item>
              <Descriptions.Item label="AI Recommendation">
                <Tag color={selectedLoan.predictionResult?.prediction === 0 ? 'green' : 'red'}>
                  {selectedLoan.predictionResult?.prediction === 0 ? 'Approve' : 'Reject'}
                </Tag>
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>

      {/* Reject Modal */}
      <Modal
        title="Reject Application"
        open={isRejectModalVisible}
        onCancel={() => setIsRejectModalVisible(false)}
        footer={null}
      >
        <Form form={rejectForm} layout="vertical" onFinish={handleReject}>
          <Form.Item name="reason" label="Internal Rejection Reason (Required)" rules={[{ required: true }]}>
            <Input placeholder="E.g. High DTI Ratio, AI flagged high risk" />
          </Form.Item>
          <Form.Item name="message" label="Message to Customer" rules={[{ required: true }]}>
            <TextArea rows={4} placeholder="We regret to inform you..." />
          </Form.Item>
          <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
            <Button onClick={() => setIsRejectModalVisible(false)} style={{ marginRight: 8 }}>Cancel</Button>
            <Button type="primary" danger htmlType="submit">Confirm Rejection</Button>
          </Form.Item>
        </Form>
      </Modal>

    </motion.div>
  );
};

export default AdminReview;
