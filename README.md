# Weather App

Current weather for one or more comma-separated cities (OpenWeatherMap API). Home variant of the assignment —
see `todo-home.md`.

## Run

Add your OpenWeatherMap key to `.env`:

```
REACT_APP_OPENWEATHER_KEY=your-key
```

Then `npm ci --ignore-scripts` and `npm start`.

Tests: `npm test`

## Assignment

- Multiple cities, comma-separated — trimmed, empty entries and duplicates dropped, input order kept.
- `CityWeather` implemented — pure component, renders one city from props.
- Redux Toolkit — state and the API call moved out of components; components get data via hooks and selectors.

Extras: React Hook Form + Zod form, API key in `.env`, unit tests, feature folder, dependency refresh (axios removed).

## Structure

```
src/app/                  store, typed hooks
src/features/weather/
  api/                    RTK Query endpoint, response type
  components/             Weather, CityResult, CityWeather, Loader, ErrorMessage
  hooks/                  useCitySearchForm, useCityWeather
  schemas/                Zod form schema, parseCities
  types/                  CityWeather props
  utils/                  response mapper, date formatting
  cities-slice.ts         searched cities
```

## Decisions

- **RTK Query, one request per city** — independent loading/error per city; `Praha, xyzabc` shows Praha and
  "not found" for xyzabc.
- **Slice stores just the searched cities** — loading, errors and data live in RTK Query, per city.
- **Zod for the form only** — the API response is the prepared plain type, no runtime validation.
- **`fetchBaseQuery`** — no need for axios.
- **Zod 3, `@hookform/resolvers` 5.0.1** — CRA pins TypeScript 4; Zod 4 needs TS 5.5+, resolvers ≥ 5.1.0 pull in
  Zod 4 types that break `tsc` on TS 4.9.
- **kebab-case file names** — one convention, no case-only mismatches between Windows/macOS and Linux/CI.
  `setupTests.ts` keeps its name (required by CRA).

## Notes

- **API key is public in the bundle** — CRA inlines `REACT_APP_*` values; `.env` only keeps it out of git.
  Proper fix: a backend endpoint that holds the key, calls OpenWeatherMap and returns exactly the data the
  frontend displays, so the frontend needs no transformation.
- **CRA is deprecated** (Feb 2025) — `npm audit` findings are in its dev/build tooling only. Next step: Vite
  (also unlocks TypeScript 5 and Zod 4).
- **Tests cover logic only** (parsing, schema, mapper, slice). Next: component tests with React Testing Library
  (type cities, submit, check results against a mocked API) and an E2E test with Playwright.
