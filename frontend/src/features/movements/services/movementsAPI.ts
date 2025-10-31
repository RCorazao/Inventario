import { apiRequest } from '../../../shared/services/api';
import type { Movement, CreateMovementData, PaginatedMovementsResponse, MovementFilters } from '../types/movement';

export const movementsAPI = {
  getAll: (page: number = 1, filters?: MovementFilters): Promise<PaginatedMovementsResponse> => {
    const params = new URLSearchParams({ page: page.toString() });
    
    if (filters?.tipo) {
      params.append('tipo', filters.tipo);
    }
    if (filters?.date_from) {
      params.append('date_from', filters.date_from);
    }
    if (filters?.date_to) {
      params.append('date_to', filters.date_to);
    }

    return apiRequest(`/movements?${params.toString()}`, {
      method: 'GET',
    });
  },

  create: (movementData: CreateMovementData): Promise<Movement> =>
    apiRequest('/movements', {
      method: 'POST',
      data: movementData,
    }),

  exportToExcel: async (filters?: MovementFilters): Promise<Blob> => {
    const params = new URLSearchParams();
    
    if (filters?.tipo) {
      params.append('tipo', filters.tipo);
    }
    if (filters?.date_from) {
      params.append('date_from', filters.date_from);
    }
    if (filters?.date_to) {
      params.append('date_to', filters.date_to);
    }

    const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/movements/export?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });

    if (!response.ok) {
      throw new Error('Error al exportar los datos');
    }

    return response.blob();
  },
};