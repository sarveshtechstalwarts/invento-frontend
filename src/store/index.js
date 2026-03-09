import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from '../api/apiSlice';
import authReducer from '../slices/authSlice';
// import inventoryReducer from '../slices/inventorySlice';
// import orderReducer from '../slices/orderSlice';

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    // inventory: inventoryReducer, // Removed
    // orders: orderReducer, // Removed
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: true,
});

