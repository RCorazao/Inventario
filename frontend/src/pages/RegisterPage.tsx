import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../shared/hooks/redux';
import RegisterForm from '../features/auth/components/RegisterForm';

const RegisterPage: React.FC = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <RegisterForm />;
};

export default RegisterPage;