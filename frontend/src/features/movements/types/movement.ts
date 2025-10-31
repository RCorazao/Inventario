import type { Product } from '../../products/types/product';

export interface Movement {
  id: number;
  tipo: 'entrada' | 'salida';
  producto_id: number;
  cantidad: number;
  motivo: string | null;
  usuario_id: number;
  fecha: string;
  created_at: string;
  updated_at: string;
  product: Product;
}

export interface CreateMovementData {
  tipo: 'entrada' | 'salida';
  producto_id: number;
  cantidad: number;
  motivo?: string;
}

export interface MovementFilters {
  tipo?: 'entrada' | 'salida';
  date_from?: string;
  date_to?: string;
}

export interface PaginatedMovementsResponse {
  current_page: number;
  data: Movement[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    page: number | null;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}