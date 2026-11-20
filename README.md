# Connor McGraw's personal website

A calm, single-page personal site built with React, TypeScript, and Vite.
Fully static (no server, no data calls) and ready to deploy on Vercel.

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

The "Week 11" flex call under Projects is a small deterministic
recommendation (`src/demo/recommend.ts`) that mirrors the shape of the
fantasy-football agent's lineup reasoning. Players and numbers are invented;
no league data, credentials, or model calls are involved.
