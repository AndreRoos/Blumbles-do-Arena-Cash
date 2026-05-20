# Blumbles-do-Arena-Cash

Arena Cash — **onboarding prototype** (React / Vite). Navigable MVP for the **Free plan · first 30 days** flow (Product Arena case). UI copy is **pt-BR**; this README is **English**.

## Design system

CSS tokens align with the Arena Cash dashboard reference (`arena-dashboard.css`: Inter + Archivo, brand red/black, cards, header). The canonical repo for that CSS may live alongside your `cursor-para-pms` workspace; paths in “Product reference” below are relative to that monorepo layout when present.

## Run locally (development)

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Local production build (static `dist/`)

```bash
npm install
npm run local
```

Runs `vite build` then `vite preview`. Output: **`dist/`** (gitignored). `vite.config.js` uses `base: './'` for portable assets.

## Routes

| Path            | Screen                          |
|-----------------|---------------------------------|
| `/`             | Hub — checklist + primary CTA   |
| `/verificacao`  | Identity (simulated KYC)        |
| `/pagamento`    | Payment method (simulated)      |
| `/aplicacao`    | First application (simulated)   |

State is **in-memory** (React context); refresh resets progress.

## Email automation prototype

The hub includes an in-memory email sequence for the onboarding funnel:

- welcome email when the account enters the flow;
- KYC reminder while identity is pending;
- payment reminder after KYC;
- first application reminder after payment;
- activation confirmation when all steps are complete.

Emails are previewed and marked as "sent" locally only. The prototype does
not connect to a real email provider or store user data.

## Product reference

- PRD (sibling repo path when available): `repos/cursor-para-pms/case arenacash/create-prd.md`
- ASCII wireframe: [`docs/wireframe-ascii.md`](docs/wireframe-ascii.md)

## Build

```bash
npm run build
npm run preview
```
