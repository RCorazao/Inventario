import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/hooks/redux';
import { fetchProducts, deleteProduct, clearError } from '../store/productsSlice';
import Modal from '../../../shared/components/ui/Modal';
import ConfirmModal from '../../../shared/components/ui/ConfirmModal';
import Pagination from '../../../shared/components/ui/Pagination';
import ProductForm from './ProductForm';
import ErrorDisplay from '../../../shared/components/ui/ErrorDisplay';
import type { Product } from '../types/product';

const ProductList: React.FC = () => {
    const dispatch = useAppDispatch();
    const { products, pagination, isLoading, error } = useAppSelector((state) => state.products);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | undefined>();
    const [currentPage, setCurrentPage] = useState(1);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState<Product | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        dispatch(fetchProducts({ page: currentPage }));
    }, [dispatch, currentPage]);

    const handleCreate = () => {
        setEditingProduct(undefined);
        setIsModalOpen(true);
    };

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleDelete = (product: Product) => {
        setProductToDelete(product);
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!productToDelete) return;
        
        setIsDeleting(true);
        try {
            await dispatch(deleteProduct(productToDelete.id)).unwrap();
            setIsDeleteModalOpen(false);
            setProductToDelete(null);
        } catch (error) {
            // Error is handled by Redux
        } finally {
            setIsDeleting(false);
        }
    };

    const handleCancelDelete = () => {
        setIsDeleteModalOpen(false);
        setProductToDelete(null);
        setIsDeleting(false);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
        setEditingProduct(undefined);
        dispatch(clearError());
    };

    const handleFormSuccess = () => {
        handleModalClose();
        dispatch(fetchProducts({ page: currentPage }));
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    if (isLoading && products.length === 0) {
        return (
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center justify-center py-8">
                    <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                    <span className="ml-2 text-gray-600">Cargando productos...</span>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Productos ({pagination?.total})
                    </h2>
                    <button
                        onClick={handleCreate}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-indigo-700 cursor-pointer"
                    >
                        Nuevo Producto
                    </button>
                </div>

                <ErrorDisplay error={error} />

                {products.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        No hay productos registrados
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 px-4 font-medium text-gray-700">Nombre</th>
                                    <th className="text-left py-3 px-4 font-medium text-gray-700">SKU</th>
                                    <th className="text-center py-3 px-4 font-medium text-gray-700">Stock</th>
                                    <th className="text-right py-3 px-4 font-medium text-gray-700">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3 px-4 text-gray-900">{product.nombre}</td>
                                        <td className="py-3 px-4 text-gray-600">{product.sku}</td>
                                        <td className="py-3 px-4 text-center">
                                            <span className={`px-2 py-1 rounded-full text-sm font-medium ${product.stock_actual > 10
                                                ? 'bg-green-100 text-green-800'
                                                : product.stock_actual > 0
                                                    ? 'bg-yellow-100 text-yellow-800'
                                                    : 'bg-red-100 text-red-800'
                                                }`}>
                                                {product.stock_actual ?? 0}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            <div className="flex justify-end gap-6">
                                                <button
                                                    onClick={() => handleEdit(product)}
                                                    className="text-indigo-600 hover:text-indigo-800 font-medium cursor-pointer"
                                                >
                                                    Editar
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(product)}
                                                    className="text-red-600 hover:text-red-800 font-medium cursor-pointer"
                                                >
                                                    Eliminar
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <Pagination
                    currentPage={pagination?.current_page || 1}
                    lastPage={pagination?.last_page || 1}
                    total={pagination?.total || 0}
                    from={pagination?.from || 0}
                    to={pagination?.to || 0}
                    onPageChange={handlePageChange}
                />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={handleModalClose}
                title={editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
            >
                <ProductForm
                    product={editingProduct}
                    onSuccess={handleFormSuccess}
                />
            </Modal>

            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={handleCancelDelete}
                onConfirm={handleConfirmDelete}
                title="Eliminar Producto"
                message={`¿Estás seguro de que quieres eliminar el producto "${productToDelete?.nombre}"? Esta acción no se puede deshacer.`}
                confirmText="Eliminar"
                cancelText="Cancelar"
                isLoading={isDeleting}
            />
        </>
    );
};

export default ProductList;