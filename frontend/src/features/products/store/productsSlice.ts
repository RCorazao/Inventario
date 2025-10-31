import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productsAPI } from '../services/productsAPI';
import type { Product, CreateProductData, UpdateProductData } from '../types/product';

interface SerializedError {
  message: string;
  errors?: any;
  statusCode?: number;
}

interface ProductsState {
  products: Product[];
  allProducts: Product[];
  allProductsPagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
  } | null;
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
  } | null;
  isLoading: boolean;
  isLoadingMore: boolean;
  error: SerializedError | null;
}

const initialState: ProductsState = {
  products: [],
  allProducts: [],
  allProductsPagination: null,
  pagination: null,
  isLoading: false,
  isLoadingMore: false,
  error: null,
};

export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async ({ page = 1, perPage }: { page?: number; perPage?: number } = {}, { rejectWithValue }) => {
    try {
      return await productsAPI.getAll(page, perPage);
    } catch (error: any) {
      const serializedError = {
        message: error.message || 'Failed to fetch products',
        errors: error.errors,
        statusCode: error.statusCode,
      };
      return rejectWithValue(serializedError);
    }
  }
);

export const fetchMoreProducts = createAsyncThunk(
  'products/fetchMore',
  async ({ page, perPage }: { page: number; perPage?: number }, { rejectWithValue }) => {
    try {
      return await productsAPI.getAll(page, perPage);
    } catch (error: any) {
      const serializedError = {
        message: error.message || 'Failed to fetch more products',
        errors: error.errors,
        statusCode: error.statusCode,
      };
      return rejectWithValue(serializedError);
    }
  }
);

export const createProduct = createAsyncThunk(
  'products/create',
  async (productData: CreateProductData, { rejectWithValue }) => {
    try {
      return await productsAPI.create(productData);
    } catch (error: any) {
      const serializedError = {
        message: error.message || 'Failed to create product',
        errors: error.errors,
        statusCode: error.statusCode,
      };
      return rejectWithValue(serializedError);
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/update',
  async ({ id, data }: { id: number; data: UpdateProductData }, { rejectWithValue }) => {
    try {
      return await productsAPI.update(id, data);
    } catch (error: any) {
      const serializedError = {
        message: error.message || 'Failed to update product',
        errors: error.errors,
        statusCode: error.statusCode,
      };
      return rejectWithValue(serializedError);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await productsAPI.delete(id);
      return id;
    } catch (error: any) {
      const serializedError = {
        message: error.message || 'Failed to delete product',
        errors: error.errors,
        statusCode: error.statusCode,
      };
      return rejectWithValue(serializedError);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.data;
        state.pagination = {
          current_page: action.payload.current_page,
          last_page: action.payload.last_page,
          per_page: action.payload.per_page,
          total: action.payload.total,
          from: action.payload.from,
          to: action.payload.to,
        };
        
        // If this is the first page with per_page specified, initialize allProducts
        if (action.meta.arg?.perPage && action.payload.current_page === 1) {
          state.allProducts = action.payload.data;
          state.allProductsPagination = {
            current_page: action.payload.current_page,
            last_page: action.payload.last_page,
            per_page: action.payload.per_page,
            total: action.payload.total,
            from: action.payload.from,
            to: action.payload.to,
          };
        }
        
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as SerializedError;
      })
      .addCase(createProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.isLoading = false;
        // state.products.push(action.payload);
        state.error = null;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as SerializedError;
      })
      .addCase(updateProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.products.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.products[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as SerializedError;
      })
      .addCase(deleteProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state) => {
        state.isLoading = false;
        // state.products = state.products.filter(p => p.id !== action.payload);
        state.error = null;
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as SerializedError;
      })
      .addCase(fetchMoreProducts.pending, (state) => {
        state.isLoadingMore = true;
        state.error = null;
      })
      .addCase(fetchMoreProducts.fulfilled, (state, action) => {
        state.isLoadingMore = false;
        state.allProducts = [...state.allProducts, ...action.payload.data];
        state.allProductsPagination = {
          current_page: action.payload.current_page,
          last_page: action.payload.last_page,
          per_page: action.payload.per_page,
          total: action.payload.total,
          from: action.payload.from,
          to: action.payload.to,
        };
        state.error = null;
      })
      .addCase(fetchMoreProducts.rejected, (state, action) => {
        state.isLoadingMore = false;
        state.error = action.payload as SerializedError;
      });
  },
});

export const { clearError } = productsSlice.actions;
export default productsSlice.reducer;