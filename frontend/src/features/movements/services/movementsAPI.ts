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
};