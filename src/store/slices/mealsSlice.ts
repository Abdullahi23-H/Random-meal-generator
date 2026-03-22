import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Meal } from '../../types/meal';
import { fetchRandomMeal } from '../../services/mealApi';

interface MealsState {
  currentMeal: Meal | null;
  loading: boolean;
  error: string | null;
}

const initialState: MealsState = {
  currentMeal: null,
  loading: false,
  error: null,
};

export const getRandomMeal = createAsyncThunk<Meal, void, { rejectValue: string }>(
  'meals/getRandomMeal',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchRandomMeal();
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }

      return rejectWithValue('Something went wrong while fetching a meal.');
    }
  },
);

const mealsSlice = createSlice({
  name: 'meals',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getRandomMeal.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getRandomMeal.fulfilled, (state, action) => {
        state.loading = false;
        state.currentMeal = action.payload;
      })
      .addCase(getRandomMeal.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Could not load a random meal.';
      });
  },
});

export const mealsReducer = mealsSlice.reducer;
