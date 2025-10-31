import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../shared/hooks/redux';
import LoginForm from '../features/auth/components/LoginForm';

const LoginPage: React.FC = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <LoginForm />;
};

export default LoginPage;