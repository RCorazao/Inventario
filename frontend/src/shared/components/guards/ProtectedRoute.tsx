import React from 'react';
import { useAppSelector } from '../../hooks/redux';
import AuthContainer from '../../../features/auth/components/AuthContainer';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <AuthContainer />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;