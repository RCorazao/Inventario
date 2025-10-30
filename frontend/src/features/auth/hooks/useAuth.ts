import { useAppDispatch, useAppSelector } from '../../../shared/hooks/redux';
import { loginUser, registerUser, logout, clearError } from '../store/authSlice';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);

  const login = (credentials: { email: string; password: string }) => {
    dispatch(clearError());
    return dispatch(loginUser(credentials));
  };

  const register = (userData: { name: string; email: string; password: string; password_confirmation: string }) => {
    dispatch(clearError());
    return dispatch(registerUser(userData));
  };

  const signOut = () => {
    dispatch(logout());
  };

  const clearAuthError = () => {
    dispatch(clearError());
  };

  return {
    ...authState,
    login,
    register,
    signOut,
    clearAuthError,
  };
};