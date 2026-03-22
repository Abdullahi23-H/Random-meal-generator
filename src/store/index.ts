import { configureStore } from '@reduxjs/toolkit';
import { mealsReducer } from './slices/mealsSlice';
import { favoritesReducer } from './slices/favoritesSlice';

export const store = configureStore({
  reducer: {
    meals: mealsReducer,
    favorites: favoritesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
