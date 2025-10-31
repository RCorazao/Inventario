import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '../../../shared/hooks/redux';
import { createMovement, clearError } from '../store/movementsSlice';
import { fetchProducts, fetchMoreProducts } from '../../products/store/productsSlice';
import { useFormErrors } from '../../../shared/hooks/useFormErrors';
import ErrorDisplay from '../../../shared/components/ui/ErrorDisplay';
import InfiniteSelect from '../../../shared/components/ui/InfiniteSelect';

interface MovementFormData {
  tipo: 'entrada' | 'salida';
  producto_id: number;
  cantidad: number;
  motivo: string;
}

interface MovementFormProps {
  onSuccess: () => void;
}

const MovementForm: React.FC<MovementFormProps> = ({ onSuccess }) => {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.movements);
  const { allProducts, allProductsPagination, isLoadingMore, isLoading: isLoadingProducts } = useAppSelector((state) => state.products);
  const [selectedProductId, setSelectedProductId] = useState<number | ''>('');

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    reset,
    setValue,
    formState: { errors }
  } = useForm<MovementFormData>();

  useFormErrors(error, setError);

  useEffect(() => {
    if (allProducts.length === 0 && !isLoadingProducts) {
      dispatch(fetchProducts({ page: 1, perPage: 10 }));
    }
  }, [dispatch, allProducts.length]);

  const handleLoadMoreProducts = () => {
    if (allProductsPagination && allProductsPagination.current_page < allProductsPagination.last_page) {
      dispatch(fetchMoreProducts({
        page: allProductsPagination.current_page + 1,
        perPage: 10
      }));
    }
  };

  const handleProductChange = (value: string | number) => {
    const productId = Number(value);
    setSelectedProductId(productId);
    setValue('producto_id', productId);
  };

  const onSubmit = async (data: MovementFormData) => {
    dispatch(clearError());
    clearErrors();

    try {
      const movementData = {
        ...data,
        producto_id: selectedProductId || Number(data.producto_id),
        cantidad: Number(data.cantidad),
        motivo: data.motivo.trim() || undefined,
      };

      await dispatch(createMovement(movementData)).unwrap();
      reset();
      setSelectedProductId('');
      onSuccess();
    } catch (error) {
      // Error is handled by Redux and useFormErrors
    }
  };

  const handleInputFocus = () => {
    if (error) {
      dispatch(clearError());
    }
  };

  const productOptions = allProducts.map(product => ({
    value: product.id,
    label: `${product.nombre} - ${product.sku} (Stock: ${product.stock_actual})`
  }));

  const hasMoreProducts = allProductsPagination ?
    allProductsPagination.current_page < allProductsPagination.last_page : false;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ErrorDisplay error={error} />

      <div className="space-y-2">
        <label htmlFor="tipo" className="block text-sm font-medium text-gray-700">
          Tipo de Movimiento
        </label>
        <select
          id="tipo"
          onFocus={handleInputFocus}
          className={`w-full px-3 py-2 border-2 rounded-lg text-base transition-colors focus:outline-none ${errors.tipo
            ? 'border-red-500 focus:border-red-500'
            : 'border-gray-300 focus:border-indigo-500'
            }`}
          {...register('tipo', {
            required: 'El tipo de movimiento es requerido'
          })}
        >
          <option value="">Selecciona un tipo</option>
          <option value="entrada">Entrada</option>
          <option value="salida">Salida</option>
        </select>
        {errors.tipo && (
          <span className="text-red-500 text-sm">{errors.tipo.message}</span>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="producto_id" className="block text-sm font-medium text-gray-700">
          Producto
        </label>
        <InfiniteSelect
          id="producto_id"
          options={productOptions}
          value={selectedProductId}
          onChange={handleProductChange}
          onLoadMore={handleLoadMoreProducts}
          hasMore={hasMoreProducts}
          isLoading={isLoadingMore}
          placeholder="Selecciona un producto"
          error={!!errors.producto_id}
        />
        <input
          type="hidden"
          {...register('producto_id', {
            required: 'El producto es requerido'
          })}
        />
        {errors.producto_id && (
          <span className="text-red-500 text-sm">{errors.producto_id.message}</span>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="cantidad" className="block text-sm font-medium text-gray-700">
          Cantidad
        </label>
        <input
          id="cantidad"
          type="number"
          min="1"
          placeholder="Cantidad"
          onFocus={handleInputFocus}
          className={`w-full px-3 py-2 border-2 rounded-lg text-base transition-colors focus:outline-none ${errors.cantidad
            ? 'border-red-500 focus:border-red-500'
            : 'border-gray-300 focus:border-indigo-500'
            }`}
          {...register('cantidad', {
            required: 'La cantidad es requerida',
            min: {
              value: 1,
              message: 'La cantidad debe ser mayor a 0'
            }
          })}
        />
        {errors.cantidad && (
          <span className="text-red-500 text-sm">{errors.cantidad.message}</span>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="motivo" className="block text-sm font-medium text-gray-700">
          Motivo (Opcional)
        </label>
        <textarea
          id="motivo"
          rows={3}
          placeholder="Describe el motivo del movimiento..."
          onFocus={handleInputFocus}
          className={`w-full px-3 py-2 border-2 rounded-lg text-base transition-colors focus:outline-none resize-none ${errors.motivo
            ? 'border-red-500 focus:border-red-500'
            : 'border-gray-300 focus:border-indigo-500'
            }`}
          {...register('motivo')}
        />
        {errors.motivo && (
          <span className="text-red-500 text-sm">{errors.motivo.message}</span>
        )}
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium transition-colors hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {isLoading && (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2 inline-block"></div>
          )}
          Registrar Movimiento
        </button>
      </div>
    </form>
  );
};

export default MovementForm;