export interface MealApiResponse {
  meals: MealApiItem[] | null;
}

export interface MealApiItem {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strInstructions: string;
  strArea: string;
  strCategory: string;
  [key: `strIngredient${number}`]: string | undefined;
  [key: `strMeasure${number}`]: string | undefined;
}

export interface IngredientItem {
  name: string;
  measure: string;
}

export interface Meal {
  id: string;
  name: string;
  image: string;
  instructions: string;
  area: string;
  category: string;
  ingredients: IngredientItem[];
}
