import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

import MainLayout from '../layouts/MainLayout';
import LandingPage from '../pages/LandingPage';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Dashboard from '../pages/Dashboard';
import LoanApplication from '../pages/LoanApplication';
import PredictionResult from '../pages/PredictionResult';
import LoanHistory from '../pages/LoanHistory';
import AdminDashboard from '../pages/AdminDashboard';
import AdminReview from '../pages/AdminReview';
import AdminUsers from '../pages/AdminUsers';
import LoanEnquiry from '../pages/LoanEnquiry';
import EMICalculator from '../pages/EMICalculator';
import Profile from '../pages/Profile';
import Support from '../pages/Support';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" />;

  return children;
};

const AppRoutes = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return null; // wait for auth load

  const getDashboardPath = () => user?.role === 'admin' ? '/admin' : '/dashboard';

  return (
    <Routes>
      <Route path="/" element={<MainLayout><LandingPage /></MainLayout>} />
      <Route path="/login" element={user ? <Navigate to={getDashboardPath()} /> : <MainLayout><Login /></MainLayout>} />
      <Route path="/signup" element={user ? <Navigate to={getDashboardPath()} /> : <MainLayout><Signup /></MainLayout>} />
      <Route path="/loan-enquiry" element={<MainLayout><LoanEnquiry /></MainLayout>} />
      <Route path="/calculator" element={<MainLayout><EMICalculator /></MainLayout>} />
      
      {/* Customer Routes */}
      <Route path="/dashboard" element={<ProtectedRoute roles={['customer']}><MainLayout><Dashboard /></MainLayout></ProtectedRoute>} />
      <Route path="/loan-application" element={<ProtectedRoute roles={['customer']}><MainLayout><LoanApplication /></MainLayout></ProtectedRoute>} />
      <Route path="/prediction-result" element={<ProtectedRoute roles={['customer']}><MainLayout><PredictionResult /></MainLayout></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute roles={['customer']}><MainLayout><LoanHistory /></MainLayout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute roles={['customer']}><MainLayout><Profile /></MainLayout></ProtectedRoute>} />
      <Route path="/support" element={<ProtectedRoute roles={['customer']}><MainLayout><Support /></MainLayout></ProtectedRoute>} />

      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute roles={['admin']}><MainLayout><AdminDashboard /></MainLayout></ProtectedRoute>} />
      <Route path="/admin/review" element={<ProtectedRoute roles={['admin']}><MainLayout><AdminReview /></MainLayout></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><MainLayout><AdminUsers /></MainLayout></ProtectedRoute>} />
    </Routes>
  );
};

export default AppRoutes;
