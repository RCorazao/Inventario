import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/hooks/redux';
import { fetchMovements, clearError, exportMovements } from '../store/movementsSlice';
import Modal from '../../../shared/components/ui/Modal';
import Pagination from '../../../shared/components/ui/Pagination';
import MovementForm from './MovementForm';
import MovementFilters from './MovementFilters';
import type { Movement, MovementFilters as MovementFiltersType } from '../types/movement';

const MovementList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { movements, pagination, isLoading, isExporting } = useAppSelector((state) => state.movements);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<MovementFiltersType>({});

  useEffect(() => {
    dispatch(fetchMovements({ page: currentPage, filters }));
  }, [dispatch, currentPage, filters]);

  const handleCreate = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    dispatch(clearError());
  };

  const handleFormSuccess = () => {
    handleModalClose();
    dispatch(fetchMovements({ page: currentPage, filters }));
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleFiltersChange = (newFilters: MovementFiltersType) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({});
    setCurrentPage(1);
  };

  const handleExport = async () => {
    try {
      const blob = await dispatch(exportMovements(filters)).unwrap();

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      // Generate filename with current date
      const now = new Date();
      const dateStr = now.toISOString().split('T')[0];
      link.download = `movimientos_${dateStr}.xlsx`;

      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      // Error is handled by Redux
      console.error('Error exporting movements:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading && movements.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex items-center justify-center py-8">
          <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="ml-2 text-gray-600">Cargando movimientos...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Movimientos ({pagination?.total || 0})
          </h2>
          <div className="flex gap-3">
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer flex items-center"
            >
              {isExporting && (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              )}
              {isExporting ? 'Exportando...' : 'Exportar Excel'}
            </button>
            <button
              onClick={handleCreate}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-indigo-700 cursor-pointer"
            >
              Nuevo Movimiento
            </button>
          </div>
        </div>

        <MovementFilters
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
        />

        {movements.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No hay movimientos registrados
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Fecha</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Producto</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-700">Tipo</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-700">Cantidad</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Motivo</th>
                </tr>
              </thead>
              <tbody>
                {movements.map((movement: Movement) => (
                  <tr key={movement.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-900 text-sm">
                      {formatDate(movement.fecha)}
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <div className="text-gray-900 font-medium">{movement.product.nombre}</div>
                        <div className="text-gray-500 text-sm">{movement.product.sku}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-sm font-medium ${movement.tipo === 'entrada'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                        }`}>
                        {movement.tipo === 'entrada' ? 'Entrada' : 'Salida'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-medium">
                      <span className={movement.tipo === 'entrada' ? 'text-green-600' : 'text-red-600'}>
                        {movement.tipo === 'entrada' ? '+' : '-'}{movement.cantidad}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600 text-sm">
                      {movement.motivo || '-'}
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
        title="Nuevo Movimiento"
      >
        <MovementForm onSuccess={handleFormSuccess} />
      </Modal>
    </>
  );
};

export default MovementList;