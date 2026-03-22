import { FavoriteMealCard } from '../components/meal/FavoriteMealCard.tsx';
import { useAppDispatch, useAppSelector } from '../app/hooks.ts';
import { clearFavorites, removeFavorite } from '../store/slices/favoritesSlice.ts';

export const FavoritesPage = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.favorites.items);

  const handleRemove = (mealId: string) => {
    dispatch(removeFavorite(mealId));
  };

  const handleClearAll = () => {
    dispatch(clearFavorites());
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Your favorite meals</h2>
          <p className="mt-1 text-slate-300">
            Stored in your browser (localStorage). They persist after refresh.
          </p>
        </div>

        {items.length > 0 ? (
          <button
            type="button"
            onClick={handleClearAll}
            className="shrink-0 rounded-md border border-red-400/50 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/20"
          >
            Clear all
          </button>
        ) : null}
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-300">
          <p className="text-lg">No favorites yet.</p>
          <p className="mt-2 text-sm">
            Go to <span className="font-semibold text-amber-300">Home</span>, surprise yourself with a meal, then tap{' '}
            <span className="font-semibold text-amber-300">Save Favorite</span>.
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((meal) => (
            <FavoriteMealCard
              key={meal.id}
              meal={meal}
              onRemove={() => handleRemove(meal.id)}
            />
          ))}
        </ul>
      )}
    </section>
  );
};
