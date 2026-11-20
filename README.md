# Connor McGraw's personal website

A calm personal site built with React, TypeScript, and Vite. Fully static
(no server, no data calls), deployed on Vercel.

Two pages: `/` (home: intro, education, experience, contact) and `/projects`
(project writeups plus a small interactive lineup demo). Direct refreshes on
`/projects` work via `vercel.json` clean URLs.

## Develop

```bash
npm install
npm run dev
```

## Test & build

```bash
npm run lint     # oxlint
npx vitest run   # unit + component tests
npm run build    # type-check + production build to dist/
```

## The demo

The "Week 11" flex call on `/projects` is a small deterministic
recommendation (`src/demo/recommend.ts`) that mirrors the shape of the
fantasy-football agent's lineup reasoning. Players and numbers are invented;
no league data, credentials, or model calls are involved.
