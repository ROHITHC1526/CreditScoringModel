import React, { useState } from 'react';
import { Steps, Form, Input, InputNumber, Select, Button, Card, message, Upload, Divider, Descriptions } from 'antd';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UploadOutlined, FileTextOutlined } from '@ant-design/icons';
import api, { fastapi } from '../api/axiosConfig';

const { Step } = Steps;
const { Option } = Select;

const LoanApplication = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const next = async () => {
    try {
      await form.validateFields();
      setCurrent(current + 1);
    } catch (err) {
      // validation failed
    }
  };

  const prev = () => setCurrent(current - 1);

  const onFinish = async () => {
    try {
      const values = form.getFieldsValue(true);
      setLoading(true);

      // 1. Prepare ML Payload (MUST MATCH FASTAPI EXPECTATIONS)
      const mlPayload = {
        gender: values.gender,
        own_car: values.own_car,
        own_house: values.own_house,
        children: values.children,
        income: values.income,
        credit_amount: values.credit_amount,
        annuity: values.annuity,
        goods_price: values.goods_price,
        age: values.age,
        employment_days: values.employment_years * 365,
        education: values.education,
        family_status: values.family_status,
        income_type: values.income_type,
        housing_type: values.housing_type,
        occupation: values.occupation
      };

      // 2. Call FastAPI for prediction
      const mlResponse = await fastapi.post('/predict', mlPayload);
      const predictionResult = mlResponse.data;

      // 3. Save to MongoDB via Node Backend
      const loanPayload = {
        personalDetails: {
          gender: values.gender,
          age: values.age,
          children: values.children,
          family_status: values.family_status,
          education: values.education
        },
        employmentDetails: {
          employment_years: values.employment_years,
          occupation: values.occupation,
          employerName: values.employerName,
        },
        incomeDetails: {
          income: values.income,
          income_type: values.income_type,
        },
        loanDetails: {
          credit_amount: values.credit_amount,
          annuity: values.annuity,
          goods_price: values.goods_price,
          loanPurpose: values.loanPurpose
        },
        propertyDetails: {
          own_car: values.own_car,
          own_house: values.own_house,
          housing_type: values.housing_type
        },
        predictionResult: {
          prediction: predictionResult.prediction,
          probability: predictionResult.default_probability,
          riskLevel: predictionResult.risk_level,
          shapValues: {
            "Income to Loan Ratio": -0.15,
            "Employment Years": -0.1,
            "Age": -0.05,
            "Credit Amount": 0.2,
            "Goods Price": 0.1
          }
        },
        documents: [] // Mocked uploaded documents
      };

      const dbRes = await api.post('/loans', loanPayload);

      message.success('Loan application submitted successfully!');
      navigate('/prediction-result', { state: { result: predictionResult, loanId: dbRes.data._id } });

    } catch (err) {
      console.error(err);
      message.error("Failed to process loan application. Please check all fields.");
    } finally {
      setLoading(false);
    }
  };

  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  const formValues = form.getFieldsValue(true);

  const steps = [
    {
      title: 'Personal',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item name="gender" label="Gender" rules={[{ required: true }]}>
            <Select size="large"><Option value="M">Male</Option><Option value="F">Female</Option></Select>
          </Form.Item>
          <Form.Item name="age" label="Age" rules={[{ required: true }]}>
            <InputNumber size="large" style={{ width: '100%' }} min={18} max={100} />
          </Form.Item>
          <Form.Item name="children" label="Number of Children" rules={[{ required: true }]}>
            <InputNumber size="large" style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item name="family_status" label="Family Status" rules={[{ required: true }]}>
            <Select size="large">
              <Option value="Married">Married</Option>
              <Option value="Single / not married">Single</Option>
              <Option value="Civil marriage">Civil marriage</Option>
              <Option value="Separated">Separated</Option>
              <Option value="Widow">Widow</Option>
            </Select>
          </Form.Item>
          <Form.Item name="education" label="Education" rules={[{ required: true }]}>
            <Select size="large">
              <Option value="Higher education">Higher education</Option>
              <Option value="Secondary / secondary special">Secondary</Option>
              <Option value="Incomplete higher">Incomplete higher</Option>
              <Option value="Lower secondary">Lower secondary</Option>
            </Select>
          </Form.Item>
        </div>
      )
    },
    {
      title: 'Employment',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item name="employerName" label="Employer Name" rules={[{ required: true }]}>
            <Input size="large" placeholder="E.g. Google, self-employed" />
          </Form.Item>
          <Form.Item name="employment_years" label="Employment Years" rules={[{ required: true }]}>
            <InputNumber size="large" style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item name="occupation" label="Occupation Type" rules={[{ required: true }]}>
            <Select size="large">
              <Option value="Laborers">Laborers</Option>
              <Option value="Core staff">Core staff</Option>
              <Option value="Sales staff">Sales staff</Option>
              <Option value="Managers">Managers</Option>
              <Option value="Drivers">Drivers</Option>
              <Option value="High skill tech staff">High skill tech staff</Option>
            </Select>
          </Form.Item>
        </div>
      )
    },
    {
      title: 'Income',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item name="income" label="Annual Income ($)" rules={[{ required: true }]}>
            <InputNumber size="large" style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item name="income_type" label="Income Type" rules={[{ required: true }]}>
            <Select size="large">
              <Option value="Working">Working</Option>
              <Option value="Commercial associate">Commercial associate</Option>
              <Option value="Pensioner">Pensioner</Option>
              <Option value="State servant">State servant</Option>
            </Select>
          </Form.Item>
        </div>
      )
    },
    {
      title: 'Loan',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item name="credit_amount" label="Credit Amount Request ($)" rules={[{ required: true }]}>
            <InputNumber size="large" style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item name="goods_price" label="Goods Price ($)" rules={[{ required: true }]}>
            <InputNumber size="large" style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item name="annuity" label="Annuity (Monthly Payment)" rules={[{ required: true }]}>
            <InputNumber size="large" style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item name="loanPurpose" label="Loan Purpose" rules={[{ required: true }]}>
            <Select size="large">
              <Option value="Home">Home Purchase</Option>
              <Option value="Vehicle">Vehicle</Option>
              <Option value="Personal">Personal Needs</Option>
              <Option value="Business">Business Capital</Option>
            </Select>
          </Form.Item>
        </div>
      )
    },
    {
      title: 'Property',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item name="own_car" label="Own a Car?" rules={[{ required: true }]}>
            <Select size="large"><Option value="Y">Yes</Option><Option value="N">No</Option></Select>
          </Form.Item>
          <Form.Item name="own_house" label="Own a House/Realty?" rules={[{ required: true }]}>
            <Select size="large"><Option value="Y">Yes</Option><Option value="N">No</Option></Select>
          </Form.Item>
          <Form.Item name="housing_type" label="Housing Type" rules={[{ required: true }]}>
            <Select size="large">
              <Option value="House / apartment">House / apartment</Option>
              <Option value="With parents">With parents</Option>
              <Option value="Municipal apartment">Municipal apartment</Option>
              <Option value="Rented apartment">Rented apartment</Option>
              <Option value="Office apartment">Office apartment</Option>
            </Select>
          </Form.Item>
        </div>
      )
    },
    {
      title: 'Documents',
      content: (
        <div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Please upload your identity and income proof documents (Mocked for demo).</p>
          <Form.Item name="idProof" label="Identity Proof (Passport, DL)" valuePropName="fileList" getValueFromEvent={normFile}>
            <Upload name="logo" action="/upload.do" listType="picture">
              <Button icon={<UploadOutlined />} size="large">Click to upload</Button>
            </Upload>
          </Form.Item>
          <Form.Item name="incomeProof" label="Income Proof (Bank Statement)" valuePropName="fileList" getValueFromEvent={normFile}>
            <Upload name="logo" action="/upload.do" listType="picture">
              <Button icon={<UploadOutlined />} size="large">Click to upload</Button>
            </Upload>
          </Form.Item>
        </div>
      )
    },
    {
      title: 'Review',
      content: (
        <div>
          <h3 style={{ color: 'var(--text-main)', marginBottom: '16px' }}>Review Application Details</h3>
          <Descriptions bordered column={2} size="small" style={{ marginBottom: '24px' }}>
            <Descriptions.Item label="Credit Amount">${formValues.credit_amount}</Descriptions.Item>
            <Descriptions.Item label="Annuity">${formValues.annuity}</Descriptions.Item>
            <Descriptions.Item label="Income">${formValues.income}</Descriptions.Item>
            <Descriptions.Item label="Income Type">{formValues.income_type}</Descriptions.Item>
            <Descriptions.Item label="Employment Years">{formValues.employment_years}</Descriptions.Item>
            <Descriptions.Item label="Age">{formValues.age}</Descriptions.Item>
          </Descriptions>
          <p style={{ color: 'var(--text-muted)' }}>
            By submitting this application, you agree to the CreditVision AI Terms and Conditions and authorize us to run a predictive credit analysis.
          </p>
        </div>
      )
    }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="glass-card" style={{ maxWidth: '900px', margin: '0 auto', padding: '24px' }}>
        <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '32px', fontSize: '2rem', fontWeight: 800 }}>Apply for a Loan</h2>
        <Steps current={current} style={{ marginBottom: '40px' }} className="custom-steps">
          {steps.map(item => (
            <Step key={item.title} title={item.title} />
          ))}
        </Steps>

        <Form form={form} layout="vertical" preserve={true}>
          {steps[current].content}
        </Form>

        <Divider style={{ borderColor: 'var(--glass-border)' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {current > 0 ? (
            <Button size="large" onClick={prev}>Previous</Button>
          ) : (
            <div />
          )}
          
          {current < steps.length - 1 && (
            <Button type="primary" size="large" onClick={next}>Next Step</Button>
          )}
          
          {current === steps.length - 1 && (
            <Button type="primary" size="large" loading={loading} onClick={onFinish} icon={<FileTextOutlined />}>
              Submit Application
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default LoanApplication;
