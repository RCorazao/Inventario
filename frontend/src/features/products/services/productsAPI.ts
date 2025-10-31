import { apiRequest } from '../../../shared/services/api';
import type { Product, CreateProductData, UpdateProductData, PaginatedProductsResponse } from '../types/product';

export const productsAPI = {
  getAll: (page: number = 1): Promise<PaginatedProductsResponse> =>
    apiRequest(`/products?page=${page}`, {
      method: 'GET',
    }),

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