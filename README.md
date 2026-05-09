# Arena Cash — onboarding prototype (React)

Navigable MVP prototype for the **Free plan · first 30 days** onboarding flow (Product Arena case). UI copy is **pt-BR**; this README is **English** per project conventions.

## Design system

CSS custom properties and patterns match [`repos/cursor-para-pms/dashboard-arenacash/css/arena-dashboard.css`](../../../repos/cursor-para-pms/dashboard-arenacash/css/arena-dashboard.css) (Inter + Archivo, brand red/black, cards, header).

## Run locally (development)

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Local production build (static `dist/`)

Generates an optimized build and serves it (same behaviour as production, including client-side routes):

```bash
npm install
npm run local
```

This runs `vite build` then `vite preview`. The output folder is **`dist/`** (gitignored). You can also run `npm run build` and then `npm run preview` separately.

`vite.config.js` uses `base: './'` so assets resolve correctly when the app is served from a subpath or a simple static file server.

## Routes

| Path            | Screen                          |
|-----------------|---------------------------------|
| `/`             | Hub — checklist + primary CTA   |
| `/verificacao`  | Identity (simulated KYC)        |
| `/pagamento`    | Payment method (simulated)      |
| `/aplicacao`    | First application (simulated)   |

State is **in-memory** (React context); refresh resets progress.

## Product reference

- PRD: `repos/cursor-para-pms/case arenacash/create-prd.md`
- Validated ASCII wireframe: [`docs/wireframe-ascii.md`](docs/wireframe-ascii.md)

## Build

```bash
npm run build
npm run preview
```
