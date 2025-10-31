import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/store/authSlice';
import productsReducer from '../features/products/store/productsSlice';
import movementsReducer from '../features/movements/store/movementsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    movements: movementsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;