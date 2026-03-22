import type { IngredientItem } from '../../types/meal.ts';

interface IngredientListProps {
  ingredients: IngredientItem[];
}

export const IngredientList = ({ ingredients }: IngredientListProps) => {
  return (
    <section>
      <h4 className="mb-3 text-lg font-semibold text-amber-300">Ingredients</h4>
      <ul className="grid gap-2 sm:grid-cols-2">
        {ingredients.map((ingredient) => (
          <li
            key={`${ingredient.name}-${ingredient.measure}`}
            className="rounded-md border border-slate-800 bg-slate-900 p-3 text-sm"
          >
            <span className="font-medium">{ingredient.name}</span> -{' '}
            <span className="text-slate-300">{ingredient.measure}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
