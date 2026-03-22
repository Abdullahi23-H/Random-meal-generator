import { NavLink, Route, Routes } from 'react-router-dom';
import { useAppSelector } from './app/hooks.ts';
import { FavoritesPage } from './pages/FavoritesPage.tsx';
import { HomePage } from './pages/HomePage.tsx';

function App() {
  const favoriteCount = useAppSelector((state) => state.favorites.items.length);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-lg font-bold tracking-tight">Random Meal Generator</h1>
            <p className="text-sm text-slate-300">Surprise recipes built with React and Redux Toolkit</p>
          </div>
          <nav className="flex gap-2">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-100 hover:bg-slate-700'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-100 hover:bg-slate-700'
                }`
              }
            >
              Favorites
              {favoriteCount > 0 ? (
                <span
                  className="min-w-[1.25rem] rounded-full bg-slate-950/30 px-1.5 py-0.5 text-center text-xs font-bold [.bg-amber-400_&]:bg-slate-950/15"
                  aria-label={`${favoriteCount} saved favorites`}
                >
                  {favoriteCount}
                </span>
              ) : null}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
