# Random Meal Generator

A small **React + TypeScript** app that fetches a random meal recipe (name, image, ingredients, instructions), lets you save favorites, and persists them in **localStorage**. Built to practice **Redux Toolkit**, **React Router**, and **Tailwind CSS**.

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)

## Features

- **Surprise Me** — loads a random meal from [TheMealDB](https://www.themealdb.com/api.php)
- Displays **meal name**, **image**, **ingredients**, and **cooking instructions**
- **Save / remove favorites** with a count badge in the nav
- **Favorites page** — list saved meals; **Clear all**; data survives refresh (browser **localStorage**)
- **Loading** and **error** states for the API call

## Tech stack

| Area        | Choice                          |
| ----------- | ------------------------------- |
| UI          | React 19                        |
| Language    | TypeScript                      |
| Build       | Vite                            |
| Styling     | Tailwind CSS v4 (`@tailwindcss/vite`) |
| State       | Redux Toolkit + React Redux     |
| Routing     | React Router                    |
| HTTP        | `fetch` (TheMealDB)             |

## Project structure

```
src/
├── app/hooks.ts              # Typed useDispatch / useSelector
├── components/meal/          # Presentational meal UI
├── pages/                    # Home + Favorites (data + actions)
├── services/mealApi.ts       # External API call
├── store/                    # Redux store + slices
├── types/meal.ts             # API + domain types
└── utils/mealMapper.ts       # API → app model mapping
```

## Getting started

### Prerequisites

- **Node.js** 20+ (recommended)

### Install & run

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Scripts

| Command       | Description        |
| ------------- | ------------------ |
| `npm run dev` | Dev server + HMR   |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | ESLint             |

## API

- Random meal: `GET https://www.themealdb.com/api/json/v1/1/random.php`
- Logic lives in `src/services/mealApi.ts` and is mapped in `src/utils/mealMapper.ts`.

## Roadmap (Phase 2)

Backend with **Express** (or similar), **Sequelize**, and a **local database** (e.g. SQLite/Postgres), then point the frontend at your own API instead of TheMealDB directly.

## License

MIT
