# Project Cleanup

Run the automated cleanup anytime:

```bash
npm run cleanup
```

Or tell Cursor: **"run cleanup script"**

## What It Checks

| Step | Principle | Action |
|------|-----------|--------|
| Dependencies | Pragmatic Programmer | Ensures `node_modules` exists |
| ESLint | Joy of React | Catches React/TS issues |
| Production build | Joy of React | TypeScript + Next.js compile |
| Secret scan | Steve Gibson / GRC | Blocks tracked `.env`, scans for API keys |
| Security headers | Steve Gibson / GRC | Verifies CSP, HSTS, X-Frame-Options in `next.config.ts` |
| API validation | Clean Code | Confirms Stripe routes use `readJsonBody` + Zod |
| npm audit | Gibson | Reports high/critical dependency CVEs |
| console.log scan | Clean Code | Flags debug noise in `src/` |

## Manual Review Checklist

After `npm run cleanup` passes, optionally review:

- [ ] Social links in `Footer.tsx` point to real profiles
- [ ] `NEXT_PUBLIC_SITE_URL` set in production
- [ ] Stripe keys are test vs live for the right environment
- [ ] Coffee waitlist still needs email API (see `docs/NEXT_STEPS.md`)

## Guidance References

- [The Joy of React](https://courses.joshwcomeau.com/joy-of-react) — component API design, hooks, server/client split
- [CSS for JS Devs](https://www.joshwcomeau.com/css-for-js-devs/) — design tokens, modern layout
- *Clean Code* — meaningful names, small functions, DRY
- *The Pragmatic Programmer* — don't repeat yourself, tracer bullets, config in env
- [Steve Gibson / GRC](https://www.grc.com/) — least privilege, validate inputs, security headers, no secrets in client bundles
