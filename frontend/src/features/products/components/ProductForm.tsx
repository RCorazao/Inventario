import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '../../../shared/hooks/redux';
import { createProduct, updateProduct, clearError } from '../store/productsSlice';
import { useFormErrors } from '../../../shared/hooks/useFormErrors';
import ErrorDisplay from '../../../shared/components/ui/ErrorDisplay';
import type { Product } from '../types/product';

interface ProductFormData {
    nombre: string;
    sku: string;
}

interface ProductFormProps {
    product?: Product;
    onSuccess: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSuccess }) => {
    const dispatch = useAppDispatch();
    const { isLoading, error } = useAppSelector((state) => state.products);

    const {
        register,
        handleSubmit,
        setError,
        clearErrors,
        reset,
        formState: { errors }
    } = useForm<ProductFormData>({
        defaultValues: {
            nombre: product?.nombre || '',
            sku: product?.sku || '',
        }
    });

    useFormErrors(error, setError);

    useEffect(() => {
        if (product) {
            reset({
                nombre: product.nombre,
                sku: product.sku,
            });
        }
    }, [product, reset]);

    const onSubmit = async (data: ProductFormData) => {
        dispatch(clearError());
        clearErrors();

        try {
            if (product) {
                await dispatch(updateProduct({ id: product.id, data })).unwrap();
            } else {
                await dispatch(createProduct(data)).unwrap();
            }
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

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <ErrorDisplay error={error} />

            <div className="space-y-2">
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">
                    Nombre
                </label>
                <input
                    id="nombre"
                    type="text"
                    placeholder="Nombre del producto"
                    onFocus={handleInputFocus}
                    className={`w-full px-3 py-2 border-2 rounded-lg text-base transition-colors focus:outline-none ${errors.nombre
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-gray-300 focus:border-indigo-500'
                        }`}
                    {...register('nombre', {
                        required: 'El nombre es requerido',
                        minLength: {
                            value: 2,
                            message: 'El nombre debe tener al menos 2 caracteres'
                        }
                    })}
                />
                {errors.nombre && (
                    <span className="text-red-500 text-sm">{errors.nombre.message}</span>
                )}
            </div>

            <div className="space-y-2">
                <label htmlFor="sku" className="block text-sm font-medium text-gray-700">
                    SKU
                </label>
                <input
                    id="sku"
                    type="text"
                    placeholder="SKU del producto"
                    onFocus={handleInputFocus}
                    className={`w-full px-3 py-2 border-2 rounded-lg text-base transition-colors focus:outline-none ${errors.sku
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-gray-300 focus:border-indigo-500'
                        }`}
                    {...register('sku', {
                        required: 'El SKU es requerido',
                        minLength: {
                            value: 2,
                            message: 'El SKU debe tener al menos 2 caracteres'
                        }
                    })}
                />
                {errors.sku && (
                    <span className="text-red-500 text-sm">{errors.sku.message}</span>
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
                    {product ? 'Actualizar' : 'Crear'} Producto
                </button>
            </div>
        </form>
    );
};

export default ProductForm;