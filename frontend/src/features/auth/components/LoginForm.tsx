import React from 'react';
import { useForm } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '../../../shared/hooks/redux';
import { loginUser, clearError } from '../store/authSlice';
import { useFormErrors } from '../../../shared/hooks/useFormErrors';
import ErrorDisplay from '../../../shared/components/ui/ErrorDisplay';

interface LoginFormData {
  email: string;
  password: string;
}

interface LoginFormProps {
  onSwitchToRegister: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToRegister }) => {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<LoginFormData>();

  useFormErrors(error, setError);

  const onSubmit = (data: LoginFormData) => {
    // Clear both Redux errors and form errors
    dispatch(clearError());
    clearErrors();
    dispatch(loginUser(data));
  };

  const handleInputFocus = () => {
    // Clear errors when user starts typing again
    if (error) {
      dispatch(clearError());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-800 to-blue-600 p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Iniciar Sesión
        </h1>

        <ErrorDisplay error={error} className="mb-4" />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="tu@email.com"
              onFocus={handleInputFocus}
              className={`w-full px-3 py-2 border-2 rounded-lg text-base transition-colors focus:outline-none ${errors.email
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-300 focus:border-indigo-500'
                }`}
              {...register('email', {
                required: 'El email es requerido',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Email inválido'
                }
              })}
            />
            {errors.email && (
              <span className="text-red-500 text-sm">{errors.email.message}</span>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              onFocus={handleInputFocus}
              className={`w-full px-3 py-2 border-2 rounded-lg text-base transition-colors focus:outline-none ${errors.password
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-300 focus:border-indigo-500'
                }`}
              {...register('password', {
                required: 'La contraseña es requerida',
                minLength: {
                  value: 6,
                  message: 'La contraseña debe tener al menos 6 caracteres'
                }
              })}
            />
            {errors.password && (
              <span className="text-red-500 text-sm">{errors.password.message}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold text-base transition-colors hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer"
          >
            {isLoading && (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            )}
            {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="text-center mt-4">
          <button
            type="button"
            onClick={onSwitchToRegister}
            className="text-indigo-600 hover:text-indigo-800 text-sm underline cursor-pointer"
          >
            ¿No tienes cuenta? Regístrate aquí
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;