import type { Meal } from '../../types/meal.ts';
import { IngredientList } from './IngredientList.tsx';

interface MealDetailCardProps {
  meal: Meal;
}

export const MealDetailCard = ({ meal }: MealDetailCardProps) => {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70">
      <img src={meal.image} alt={meal.name} className="h-64 w-full object-cover" />

      <div className="space-y-6 p-5">
        <header className="space-y-2">
          <h3 className="text-2xl font-bold">{meal.name}</h3>
          <p className="text-sm text-slate-300">
            {meal.category} - {meal.area}
          </p>
        </header>

        <IngredientList ingredients={meal.ingredients} />

        <section>
          <h4 className="mb-3 text-lg font-semibold text-amber-300">Cooking instructions</h4>
          <p className="whitespace-pre-line text-slate-200">{meal.instructions}</p>
        </section>
      </div>
    </article>
  );
};
