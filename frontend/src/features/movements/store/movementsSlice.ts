import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { movementsAPI } from '../services/movementsAPI';
import type { Movement, CreateMovementData, MovementFilters } from '../types/movement';

interface MovementsState {
  movements: Movement[];
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
  } | null;
  isLoading: boolean;
  isExporting: boolean;
  error: unknown;
}

const initialState: MovementsState = {
  movements: [],
  pagination: null,
  isLoading: false,
  isExporting: false,
  error: null,
};

export const fetchMovements = createAsyncThunk(
  'movements/fetchAll',
  async ({ page = 1, filters }: { page?: number; filters?: MovementFilters }, { rejectWithValue }) => {
    try {
      return await movementsAPI.getAll(page, filters);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createMovement = createAsyncThunk(
  'movements/create',
  async (movementData: CreateMovementData, { rejectWithValue }) => {
    try {
      return await movementsAPI.create(movementData);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const exportMovements = createAsyncThunk(
  'movements/export',
  async (filters: MovementFilters | undefined, { rejectWithValue }) => {
    try {
      const blob = await movementsAPI.exportToExcel(filters);
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      const now = new Date();
      const dateStr = now.toISOString().split('T')[0];
      link.download = `movimientos_${dateStr}.xlsx`;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      return { success: true, message: 'Archivo exportado correctamente' };
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const movementsSlice = createSlice({
  name: 'movements',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovements.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMovements.fulfilled, (state, action) => {
        state.isLoading = false;
        state.movements = action.payload.data;
        state.pagination = {
          current_page: action.payload.current_page,
          last_page: action.payload.last_page,
          per_page: action.payload.per_page,
          total: action.payload.total,
          from: action.payload.from,
          to: action.payload.to,
        };
        state.error = null;
      })
      .addCase(fetchMovements.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(createMovement.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createMovement.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(createMovement.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(exportMovements.pending, (state) => {
        state.isExporting = true;
        state.error = null;
      })
      .addCase(exportMovements.fulfilled, (state) => {
        state.isExporting = false;
        state.error = null;
      })
      .addCase(exportMovements.rejected, (state, action) => {
        state.isExporting = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = movementsSlice.actions;
export default movementsSlice.reducer;