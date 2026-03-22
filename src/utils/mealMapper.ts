import type { IngredientItem, Meal, MealApiItem } from '../types/meal';

const MAX_INGREDIENTS = 20;

const normalizeText = (value: string | undefined): string => value?.trim() ?? '';

export const extractIngredients = (meal: MealApiItem): IngredientItem[] => {
  const ingredients: IngredientItem[] = [];

  for (let index = 1; index <= MAX_INGREDIENTS; index += 1) {
    const ingredientKey = `strIngredient${index}` as const;
    const measureKey = `strMeasure${index}` as const;

    const name = normalizeText(meal[ingredientKey]);
    const measure = normalizeText(meal[measureKey]);

    if (!name) {
      continue;
    }

    ingredients.push({
      name,
      measure: measure || 'To taste',
    });
  }

  return ingredients;
};

export const mapMealApiItemToMeal = (meal: MealApiItem): Meal => {
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    image: meal.strMealThumb,
    instructions: meal.strInstructions,
    area: meal.strArea,
    category: meal.strCategory,
    ingredients: extractIngredients(meal),
  };
};
