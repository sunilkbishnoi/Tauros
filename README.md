# Tauros

Tauros is a Vite + React market dashboard demo.

## Current limits

- There is no identity provider. Sign-in is not configured, and the app does not ship default passwords.
- Portfolio, favorites, and theme data stay in the browser.
- AI analysis is disabled until a server-side StackAI proxy is configured. Do not put a StackAI token in frontend source or in a `VITE_` variable.
- Payments, contact delivery, and account security controls are unavailable because there is no backend.
- Cryptocurrency quotes come from CoinGecko. Stock quotes and news are loaded through `/api/market`.

## Local development

```bash
npm ci
npm run dev
```

## Verification

```bash
npm run lint
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.node.json --noEmit
npm run build
npm audit
```
