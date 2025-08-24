# Dummy BI Cross-Filter Dashboard (React + TypeScript)

- Strict TypeScript, Vite
- Redux Toolkit for global state
- Searchable Multi-Select dropdown per column
- Cross-filtering: each dropdown domain is computed from data filtered by **other** filters
- Table: 100 rows/page, internal scroll shows ~20 rows (fixed height container)
- Error boundaries isolate failures of table/filters
- Unit tests (Jest + RTL) for core filter logic

## Run locally
```bash
npm i
npm run dev
npm test
```

## Data
Place a CSV in `/public` named `dataset_small (1).csv` (provided) or update the URL in `App.tsx`.
CSV must be numeric columns. Example header: `number,mod20002,mod350,mod8000`

## Deploy
- **Vercel**: New Project → Import repo → Framework = Vite → Build Command `npm run build` → Output `. /dist`.
- **Netlify**: New site from Git → Build command `npm run build` → Publish directory `dist`.

## Notes
- Domains are memoized selectors (`reselect`) tied to a column for performance.
- Current column always shows full domain; other columns show constrained domain.
