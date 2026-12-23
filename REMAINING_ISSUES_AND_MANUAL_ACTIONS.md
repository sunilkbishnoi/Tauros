# REMAINING ISSUES AND MANUAL ACTIONS

These items were not fully closed by the repository changes. They need an owner decision, an external service, or a later deploy.

## Owner decisions

1. **Identity provider.** This repository still has no authentication backend. The demo stays usable without a login. If the owner wants real accounts, they need to choose and configure an identity provider. Do not restore default passwords or a `localStorage` flag.
2. **StackAI.** AI analysis is disabled. To restore it, the owner must provide a server-side proxy and a new secret that is not shipped to the browser. The previously committed token should be revoked in the StackAI account.
3. **Stripe-looking string.** The string was removed from source. The owner should confirm whether it was ever a real key. It was not tested against Stripe.
4. **Payments.** Checkout is unavailable. A real payment processor was not added.
5. **Contact and support.** The contact form does not send messages. A support mailbox and contact backend were not invented.
6. **Team profile consent.** Names, photos, and social URLs remain in `teamData.ts`. Placeholder emails and phones were removed. The owner should confirm what may stay public.
7. **Privacy contact.** The privacy page no longer lists a placeholder address. The owner should add a real contact if one exists.
8. **bun.lockb.** npm is the lockfile used by CI. The owner can delete or regenerate `bun.lockb`.

## External or hosting actions

1. **Deploy this branch** before production gets the SPA rewrite, security headers, and secret removal. This remediation did not deploy.
2. **Revoke the exposed StackAI token** in the StackAI account. The token is gone from this branch, but it remains in public git history on `main`.
3. **Treat the old Stripe-looking string as exposed** until the owner confirms it was never real.
4. **GitHub settings.** Branch protection, required reviews, and Dependabot alerts/settings were not changed. CI and Dependabot config files were added only.
5. **Vercel project settings.** Environment variables, `live` flag, domains, and production deployment were not changed.
6. **Git history.** The original secrets remain in earlier commits on `main`. History was not rewritten.

## Remaining technical debt

1. `npm audit` still reports 5 moderate advisories, mostly in ESLint/tooling and `@tailwindcss/typography`.
2. The production JavaScript chunk is still larger than 500 kB.
3. Lint still reports 15 warnings.
4. There is no unit-test suite.
5. Portfolio and preference data remain in `localStorage`.
6. Unused scaffold modules remain in the tree.
7. TypeScript `strict` mode is still off.
8. TradingView and some demo images still load from third-party hosts, now listed in CSP.

## What this branch does not do

- It does not create accounts, passwords, or a fake auth backend.
- It does not add a payment service or contact-form backend.
- It does not put the old StackAI token into any environment variable.
- It does not deploy, merge, or change production hosting.
