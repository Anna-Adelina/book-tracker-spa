# Movie Explorer

SPA для пошуку фільмів: каталог із пошуком, жанрами й сортуванням, сторінка деталей, персональний watchlist і власні оцінки. Фінальний проєкт курсу React (лабораторна №12).

🔗 **Deployed version:** https://<твій-проєкт>.vercel.app

## Предметна область

Movie Explorer (тема №2): каталог фільмів, жанри, пошук, деталі, watchlist та власні оцінки. Дані беруться з публічного API [TMDB](https://www.themoviedb.org/).

## Стек

React 19, TypeScript, Vite, React Router, TanStack Query, Zustand, React Hook Form + Zod, SCSS + BEM.

## Запуск

Потрібен Node.js 22.22 або новіший.

```bash
git clone [https://github.com/<логін>/<репозиторій>.git](https://github.com/Anna-Adelina/movie-explorer.git)
cd \Users\Adelina\movie-explorer
npm install
cp .env.example .env   # Windows PowerShell: Copy-Item .env.example .env
npm run dev
```

У `.env` вкажіть власні ключі TMDB:

| Змінна | Призначення |
|---|---|
| `VITE_TMDB_URL` | базова адреса API (`https://api.themoviedb.org/3`) |
| `VITE_TMDB_TOKEN` | API Read Access Token (читання каталогу) |
| `VITE_TMDB_API_KEY` | короткий API Key (оцінки через guest session) |

Інші команди: `npm run lint`, `npm run build`, `npm run preview`.

## Маршрути

| Маршрут | Сторінка |
|---|---|
| `/movies?query=&genre=&sort=&page=` | каталог (фільтри зберігаються в URL) |
| `/movies/:movieId` | деталі фільму, watchlist, форма оцінки |
| `/watchlist` | мій watchlist |
| `/ratings` | мої оцінки |

## Архітектура

Організація **feature-first**: код згруповано за функціональністю, спільне лежить у `shared`.

```
src/
├── app/        # App, провайдери, QueryClient, layout
├── shared/     # httpClient, reusable-компоненти, UI-store, стилі
└── features/
    ├── movies/     # api (repository + mapper), hooks, components, pages
    ├── genres/     # api, hooks
    ├── watchlist/  # store, components, pages
    └── ratings/    # api, store, hooks, schema, components, pages
```

Напрямок залежностей: `pages → hooks → repository → httpClient`. UI не робить HTTP-запитів напряму.

**Repository** (`movieRepository`, `genreRepository`, `ratingRepository`) ховає від UI деталі TMDB: ендпоінти, параметри, авторизацію. Різницю між форматом API (`poster_path`, `release_date`) і моделлю UI (`posterUrl`, `year`) ізольовано в `movieMapper`.

## Server state та client state

| Тип | Що | Де |
|---|---|---|
| Server state | фільми, жанри, деталі | TanStack Query (кеш, повтор, loading/error) |
| Server mutation | оцінка фільму (TMDB guest session) | `useMutation` + Repository |
| Client state | watchlist, мої оцінки з коментарями, guest session id | Zustand + `persist` (localStorage) |
| UI state | тема (світла/темна) | Zustand + `persist` |
| State в URL | пошук, жанр, сортування, сторінка | React Router search params |

У store лежать лише id фільмів і власні дані користувача. Назви й постери беруться з кешу Query, тому server state не дублюється.

## Додаткові можливості

- **Lazy routes:** сторінки деталей, watchlist і оцінок завантажуються окремими чанками.
- **Темна тема з persistence.**

## Атрибуція

This product uses the TMDB API but is not endorsed or certified by TMDB.
