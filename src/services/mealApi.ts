import type { Meal, MealApiResponse } from '../types/meal';
import { mapMealApiItemToMeal } from '../utils/mealMapper';

const RANDOM_MEAL_ENDPOINT = 'https://www.themealdb.com/api/json/v1/1/random.php';

export const fetchRandomMeal = async (): Promise<Meal> => {
  const response = await fetch(RANDOM_MEAL_ENDPOINT);

  if (!response.ok) {
    throw new Error('Failed to fetch random meal. Please try again.');
  }

  const data = (await response.json()) as MealApiResponse;
  const firstMeal = data.meals?.[0];

  if (!firstMeal) {
    throw new Error('No meal returned by the API.');
  }

  return mapMealApiItemToMeal(firstMeal);
};
