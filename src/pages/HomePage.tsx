import { useMemo } from 'react';
import { MealDetailCard } from '../components/meal/MealDetailCard.tsx';
import { useAppDispatch, useAppSelector } from '../app/hooks.ts';
import { toggleFavorite } from '../store/slices/favoritesSlice.ts';
import { getRandomMeal } from '../store/slices/mealsSlice.ts';

export const HomePage = () => {
  const dispatch = useAppDispatch();
  const { currentMeal, loading, error } = useAppSelector((state) => state.meals);
  const favoriteItems = useAppSelector((state) => state.favorites.items);

  const isFavorite = useMemo(() => {
    if (!currentMeal) {
      return false;
    }

    return favoriteItems.some((item) => item.id === currentMeal.id);
  }, [currentMeal, favoriteItems]);

  const handleSurpriseMe = () => {
    dispatch(getRandomMeal());
  };

  const handleToggleFavorite = () => {
    if (!currentMeal) {
      return;
    }

    dispatch(toggleFavorite(currentMeal));
  };

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">
        <h2 className="text-2xl font-semibold tracking-tight">Discover a random meal</h2>
        <p className="mt-2 text-slate-300">
          Click the button to fetch a random recipe with ingredients and instructions.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleSurpriseMe}
            disabled={loading}
            className="rounded-md bg-amber-400 px-4 py-2 font-semibold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Loading...' : 'Surprise Me'}
          </button>

          <button
            type="button"
            onClick={handleToggleFavorite}
            disabled={!currentMeal}
            className="rounded-md border border-slate-600 px-4 py-2 font-semibold text-slate-100 transition hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isFavorite ? 'Remove Favorite' : 'Save Favorite'}
          </button>
        </div>
      </div>

      {error ? (
        <div className="rounded-md border border-red-400/40 bg-red-500/10 p-4 text-red-200">
          {error}
        </div>
      ) : null}

      {!currentMeal && !loading ? (
        <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center text-slate-300">
          No meal selected yet. Press <span className="font-semibold text-amber-300">Surprise Me</span>.
        </div>
      ) : null}

      {currentMeal ? <MealDetailCard meal={currentMeal} /> : null}
    </section>
  );
};
