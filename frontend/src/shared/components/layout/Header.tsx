import React from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { logout } from '../../../features/auth/store/authSlice';

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="bg-white px-8 py-4 rounded-xl shadow-sm mb-8 flex flex-col lg:flex-row justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">
        Sistema de Inventario
      </h1>
      <div className="flex flex-col lg:flex-row items-center gap-4">
        <span className="text-gray-600 font-medium">
          Bienvenido, {user?.name}
        </span>
        <button 
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-red-600 cursor-pointer"
        >
          Cerrar Sesión
        </button>
      </div>
    </header>
  );
};

export default Header;