import axios from 'axios';
import type { AxiosRequestConfig, AxiosResponse } from 'axios';
import type { ApiResponse, ApiErrorResponse, ValidationErrors } from '../types/api';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export class ApiError extends Error {
  public success: false = false;
  public errors?: ValidationErrors | string[] | string;
  public statusCode?: number;

  constructor(message: string, errors?: ValidationErrors | string[] | string, statusCode?: number) {
    super(message);
    this.name = 'ApiError';
    this.errors = errors;
    this.statusCode = statusCode;
  }
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const data = response.data;

    if (!data.success) {
      const errorData = data as ApiErrorResponse;
      throw new ApiError(
        errorData.message || 'Request failed',
        errorData.errors,
        response.status
      );
    }

    return response;
  },
  (error) => {
    if (error.response?.data) {
      const errorData = error.response.data as ApiErrorResponse;
      throw new ApiError(
        errorData.message || 'Request failed',
        errorData.errors,
        error.response.status
      );
    }

    throw new ApiError(
      error.message || 'Network error occurred',
      undefined,
      error.response?.status
    );
  }
);

export const apiRequest = async <T = any>(endpoint: string, options: AxiosRequestConfig = {}): Promise<T> => {
  try {
    const response = await apiClient.request<ApiResponse<T>>({
      url: endpoint,
      ...options,
    });

    return (response.data as any).data;
  } catch (error) {
    throw error;
  }
};

export default apiClient;