export interface Product {
  id: number;
  nombre: string;
  sku: string;
  stock_actual: number;
  usuario_id: number;
  created_at: string;
  updated_at: string;
}

export interface CreateProductData {
  nombre: string;
  sku: string;
}

export interface UpdateProductData {
  nombre: string;
  sku: string;
}

export interface PaginatedProductsResponse {
  current_page: number;
  data: Product[];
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