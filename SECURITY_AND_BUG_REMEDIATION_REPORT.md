# SECURITY AND BUG REMEDIATION REPORT

**Repository:** sunilkbishnoi/Tauros  
**Branch:** `security-remediation`  
**Base:** `main` at `27bb37870de9ac8f29a3a88346fe591f96b2dab9`  
**Date:** 23 December 2026  
**Scope:** Repository-only remediation. No production deploy, no Git history rewrite, no GitHub/DNS/hosting setting changes.

This report maps every finding from the Tauros security and bug audit to a remediation status.

Status meanings:

- **Fixed:** the in-repo cause is removed or corrected.
- **Partly fixed:** the dangerous or misleading behavior is reduced, but a real backend, owner decision, or deploy is still required.
- **Manual action:** the remaining work cannot be completed safely inside this repository alone.

---

## Security findings

| ID | Status | What changed |
|---|---|---|
| SEC-01 | Fixed | Hardcoded demo credentials and the dummy `localStorage` token check were removed. The login page now states that sign-in is not configured. App screens stay available as a demo. |
| SEC-02 | Fixed | The StackAI bearer token was removed from frontend source. AI calls no longer go to StackAI. The token was not moved into a `VITE_` variable. |
| SEC-03 | Fixed | The Stripe live-secret-shaped string was removed. The account field now shows `demo-placeholder-not-a-real-key`. The old value was not tested against Stripe. |
| SEC-04 | Partly fixed | Critical and high advisories were reduced by upgrading Vite, jsPDF, React Router, UUID, Zod, PostCSS, and related packages. `npm audit --audit-level=high` now exits 0. Five moderate advisories remain. |
| SEC-05 | Partly fixed | Two-factor, password change, device sign-out, and account deletion now say they are unavailable. A real account backend still does not exist. |
| SEC-06 | Fixed | The GPT Engineer script tag was removed from `index.html`. |
| SEC-07 | Fixed | `vercel.json` now sets HSTS `max-age=63072000`, CSP, frame protection, `nosniff`, Referrer-Policy, and Permissions-Policy. These headers apply only after the owner deploys this branch. |
| SEC-08 | Partly fixed | CI and Dependabot config were added in the repository. Branch protection and GitHub Dependabot settings were not changed. |
| SEC-09 | Fixed | News links are accepted only when they are `http:` or `https:`. |
| SEC-10 | Partly fixed | The fake auth token is cleared and no longer grants access. Portfolio and preference data still live in `localStorage` because there is no backend store. |
| SEC-11 | Fixed | Privacy and FAQ copy now describe the demo data flow and no longer claim payment-card collection or unimplemented account security. |
| SEC-12 | Fixed | jsPDF was upgraded from 3.0.0 to 4.2.1, and PDF download still uses the analysis text path. AI analysis itself is currently unavailable. |
| SEC-13 | Partly fixed | Placeholder team emails and phone numbers were replaced with `Not published`. Names, photos, and social URLs remain for the owner to confirm. |
| SEC-14 | Fixed | The catch-all route is now last, after `/faq`, `/help`, and `/privacy`. |
| SEC-15 | Fixed | `.gitignore` now ignores `.env` and `.env.*`. |
| SEC-16 | Fixed | The Vite dev server now binds to `127.0.0.1`. |
| SEC-17 | Partly fixed | TradingView is still loaded for charts. CSP now lists the TradingView hosts the widget needs. |
| SEC-18 | Fixed | `public/robots.txt` was added. Account and portfolio paths are disallowed. |
| SEC-19 | Fixed | Chart CSS injection now sanitizes keys and color values. |
| SEC-20 | Fixed | The Alpha Vantage demo-key stock path was removed. Stock quotes now come from the same-origin market proxy. |
| SEC-21 | Fixed | No `.env` file is committed. |
| SEC-22 | Fixed | The StackAI token is gone, so scanner silence is no longer hiding that credential. |
| SEC-23 | Manual action | Vercel environment variables were not changed. No frontend secret should be added as a public Vite variable. |
| SEC-24 | Partly fixed | Third-party images are still used. CSP now lists the image hosts the demo needs. Self-hosting remains an owner choice. |
| SEC-25 | Fixed | Analysis prompts are no longer sent from the browser to StackAI. |

---

## Bug findings

| ID | Status | What changed |
|---|---|---|
| BUG-01 | Fixed | `vercel.json` now rewrites client routes to `index.html`. Local preview returns 200 for `/login`, `/faq`, `/help`, `/privacy`, `/markets`, and `/account`. Production will change only after the owner deploys. |
| BUG-02 | Fixed | Protected routes no longer wait on a fake session flag, so the hydration redirect is gone. |
| BUG-03 | Fixed | Crypto quotes are fetched in the selected currency and formatted in that same currency. |
| BUG-04 | Fixed | Stock list prices now come from live Yahoo quotes through `/api/market`. Failures show an unavailable state. |
| BUG-05 | Fixed | CoinGecko failures no longer invent mock coins or prices. |
| BUG-06 | Fixed | The splash animation runs only on the first home visit in a session. |
| BUG-07 | Fixed | Markets now reads the `search` query and filters crypto and stock lists. |
| BUG-08 | Fixed | The markets crypto list is no longer sliced to 10. |
| BUG-09 | Fixed | Account sign-out no longer claims a real session ended. There is no session to clear. |
| BUG-10 | Fixed | Portfolio export downloads CSV, share copies the current URL, edit renames the portfolio, and New Transaction opens the dialog. |
| BUG-11 | Fixed | Holdings and transactions reject non-positive quantities and prices, and sells cannot exceed the current quantity. |
| BUG-12 | Fixed | Portfolio performance no longer draws a random history. It shows the current total. |
| BUG-13 | Fixed | Stock detail uses the market proxy and shows unavailable when a quote cannot be loaded. Dummy 1000-price fallbacks were removed. |
| BUG-14 | Fixed | Crypto detail now passes the ticker to TradingView instead of the CoinGecko id. |
| BUG-15 | Fixed | Crypto detail now loads volume, market cap, and circulating supply from CoinGecko when available. |
| BUG-16 | Fixed | News mapping no longer depends on CryptoCompare `categories.split`. |
| BUG-17 | Fixed | `npm run lint` now exits 0. Warnings remain. There is still no unit-test suite. |
| BUG-18 | Fixed | Membership and pricing payment buttons no longer claim a payment started or change the plan. |
| BUG-19 | Fixed | The contact form no longer claims a message was sent. |
| BUG-20 | Fixed | The login page timer now uses `useEffect` with cleanup. |
| BUG-21 | Fixed | Help and privacy pages use the Tauros name, working internal links, and no placeholder support mailbox. |
| BUG-22 | Partly fixed | Favorites still depend on current quote ids. Failed fetches now error instead of swapping in mock ids. |
| BUG-23 | Fixed | Login no longer has a password field, so the unlabeled visibility toggle is gone. |
| BUG-24 | Fixed | The navbar link now says Sign-in info instead of implying a working login. |
| BUG-25 | Fixed | Favorite buttons now have accessible names. |
| BUG-26 | Fixed | `addFavorite` ignores duplicate ids. |
| BUG-27 | Fixed | Display formatting no longer uses the hardcoded 83.12 conversion. Stock USD view uses a live FX quote from the market proxy. |
| BUG-28 | Manual action | `bun.lockb` is still present and was not regenerated because Bun is not installed here. npm is the lockfile used by CI. |
| BUG-29 | Fixed | A README was added. |
| BUG-30 | Fixed | Current `package.json` remains valid JSON. History was not rewritten. |
| BUG-31 | Fixed | The account form now starts with demo placeholder identity values and says changes are local only. |
| BUG-32 | Fixed | The mobile menu now includes account, FAQ, help, privacy, and sign-in info. |
| BUG-33 | Fixed | The Not Found Go Back control is a single button. |
| BUG-34 | Fixed | 24h change rendering now checks that the value is finite. |
| BUG-35 | Fixed | News tabs now have one content panel per trigger. |
| BUG-36 | Partly fixed | Unused modules were left in place to avoid deleting working or potentially reusable code. They are unused by the current pages. |
| BUG-37 | Partly fixed | TypeScript strict mode was not enabled, to avoid a large unrelated type rewrite. The package name is still the scaffold name. |
| BUG-38 | Manual action | The production chunk is still larger than 500 kB. |
| BUG-39 | Fixed | The production build no longer printed the stale Browserslist warning after the dependency refresh. |
| BUG-40 | Fixed | Apache License 2.0 was added. |
| BUG-41 | Fixed | Markets AI actions now say analysis is unavailable instead of toasting that analysis started. |
| BUG-42 | Fixed | The unused `cn` import was removed from formatters. |
| BUG-43 | Manual action | Vercel `live: false` was not changed. Hosting settings were left untouched. |
| BUG-44 | Manual action | The initial commit still contains a personal email. History was not rewritten. |

---

## Verification

| Check | Result |
|---|---|
| `npm run lint` | Exit 0. 0 errors, 15 warnings |
| `tsc -p tsconfig.app.json --noEmit` | Exit 0 |
| `tsc -p tsconfig.node.json --noEmit` | Exit 0 |
| `npm run build` | Exit 0 |
| `npm audit --audit-level=high` | Exit 0. 5 moderate remain |
| Local preview `/`, `/login`, `/faq`, `/help`, `/privacy`, `/markets`, `/account`, `/news` | HTTP 200 |
| Local `/api/market?kind=stocks` | HTTP 200, 10 live INR quotes |
| Local `/api/market?kind=news` | HTTP 200, 12 items |
| Production bundle secret markers | No `sk_live_`, StackAI host, bearer header, dummy token, or GPT Engineer script |

No repository secret was used against StackAI, Stripe, or any other service.
