import React from 'react';
import { useForm } from 'react-hook-form';
import type { MovementFilters } from '../types/movement';

interface MovementFiltersProps {
  onFiltersChange: (filters: MovementFilters) => void;
  onClearFilters: () => void;
}

const MovementFiltersComponent: React.FC<MovementFiltersProps> = ({ onFiltersChange, onClearFilters }) => {
  
  const { register, handleSubmit, reset, watch } = useForm<MovementFilters>();

  const onSubmit = (data: MovementFilters) => {
    const filters: MovementFilters = {};
    
    if (data.tipo) filters.tipo = data.tipo;
    if (data.date_from) filters.date_from = data.date_from;
    if (data.date_to) filters.date_to = data.date_to;
    
    onFiltersChange(filters);
  };

  const handleClearFilters = () => {
    reset();
    onClearFilters();
  };

  const watchedFields = watch();
  const hasFilters = Object.values(watchedFields).some(value => value && value !== '');

  return (
    <div className="bg-gray-50 p-4 rounded-lg mb-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="tipo" className="block text-sm font-medium text-gray-700 mb-1">
              Tipo
            </label>
            <select
              id="tipo"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
              {...register('tipo')}
            >
              <option value="">Todos</option>
              <option value="entrada">Entrada</option>
              <option value="salida">Salida</option>
            </select>
          </div>

          <div>
            <label htmlFor="date_from" className="block text-sm font-medium text-gray-700 mb-1">
              Fecha desde
            </label>
            <input
              id="date_from"
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
              {...register('date_from')}
            />
          </div>

          <div>
            <label htmlFor="date_to" className="block text-sm font-medium text-gray-700 mb-1">
              Fecha hasta
            </label>
            <input
              id="date_to"
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
              {...register('date_to')}
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-indigo-700 cursor-pointer text-sm"
          >
            Aplicar Filtros
          </button>
          {hasFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-gray-600 cursor-pointer text-sm"
            >
              Limpiar Filtros
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default MovementFiltersComponent;