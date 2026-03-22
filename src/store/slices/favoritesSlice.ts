import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Meal } from '../../types/meal';

const FAVORITES_STORAGE_KEY = 'favoriteMeals';

const readFavoritesFromStorage = (): Meal[] => {
  const savedValue = localStorage.getItem(FAVORITES_STORAGE_KEY);

  if (!savedValue) {
    return [];
  }

  try {
    const parsedValue = JSON.parse(savedValue) as Meal[];
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch {
    return [];
  }
};

const writeFavoritesToStorage = (favorites: Meal[]): void => {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
};

interface FavoritesState {
  items: Meal[];
}

const initialState: FavoritesState = {
  items: readFavoritesFromStorage(),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<Meal>) => {
      const meal = action.payload;
      const exists = state.items.some((item) => item.id === meal.id);

      if (exists) {
        state.items = state.items.filter((item) => item.id !== meal.id);
      } else {
        state.items.push(meal);
      }

      writeFavoritesToStorage(state.items);
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      writeFavoritesToStorage(state.items);
    },
    clearFavorites: (state) => {
      state.items = [];
      writeFavoritesToStorage(state.items);
    },
  },
});

export const { toggleFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;
