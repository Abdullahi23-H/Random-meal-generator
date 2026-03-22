import type { Meal } from '../../types/meal.ts';

interface FavoriteMealCardProps {
  meal: Meal;
  onRemove: () => void;
}

export const FavoriteMealCard = ({ meal, onRemove }: FavoriteMealCardProps) => {
  return (
    <li className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70">
      <div className="flex gap-4 p-4">
        <img
          src={meal.image}
          alt={meal.name}
          className="h-24 w-24 shrink-0 rounded-lg object-cover"
        />
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold leading-snug text-slate-100">{meal.name}</h3>
          <p className="mt-1 text-xs text-slate-400">
            {meal.category} - {meal.area}
          </p>
          <button
            type="button"
            onClick={onRemove}
            className="mt-3 text-sm font-medium text-red-300 underline-offset-2 hover:underline"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
};
