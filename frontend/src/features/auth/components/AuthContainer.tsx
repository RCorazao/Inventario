import React, { useState } from 'react';
import { useAppDispatch } from '../../../shared/hooks/redux';
import { clearError } from '../store/authSlice';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

const AuthContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const [isLogin, setIsLogin] = useState(true);

  const switchToRegister = () => {
    dispatch(clearError());
    setIsLogin(false);
  };
  
  const switchToLogin = () => {
    dispatch(clearError());
    setIsLogin(true);
  };

  return (
    <>
      {isLogin ? (
        <LoginForm onSwitchToRegister={switchToRegister} />
      ) : (
        <RegisterForm onSwitchToLogin={switchToLogin} />
      )}
    </>
  );
};

export default AuthContainer;