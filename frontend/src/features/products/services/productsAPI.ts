import { apiRequest } from '../../../shared/services/api';
import type { Product, CreateProductData, UpdateProductData, PaginatedProductsResponse } from '../types/product';

export const productsAPI = {
  getAll: (page: number = 1, perPage?: number): Promise<PaginatedProductsResponse> => {
    const params = new URLSearchParams({ page: page.toString() });
    if (perPage) {
      params.append('per_page', perPage.toString());
    }
    return apiRequest(`/products?${params.toString()}`, {
      method: 'GET',
    });
  },

  create: (productData: CreateProductData): Promise<Product> =>
    apiRequest('/products', {
      method: 'POST',
      data: productData,
    }),

  update: (id: number, productData: UpdateProductData): Promise<Product> =>
    apiRequest(`/products/${id}`, {
      method: 'PUT',
      data: productData,
    }),

  delete: (id: number): Promise<void> =>
    apiRequest(`/products/${id}`, {
      method: 'DELETE',
    }),
};