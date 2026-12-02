# Contributing

## Workflow

1. Branch off `main`: `feat/<short-name>`, `fix/<short-name>`, or `docs/<short-name>`.
2. Keep pull requests small and focused. Describe **what** changed and **why**.
3. Run lint and tests before opening a PR (once they're set up): `npm run lint && npm test`.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add commute-time scoring to matcher
fix: handle listings with no end date
docs: document PRICE_FAR_BELOW_MARKET threshold
```

## Guiding principle

Every feature should make **matching** better or **trust** stronger. If it does neither, open an issue to discuss it first.

## Secrets

Never commit `.env*` files with real values, API keys, or user data. Put new variables in `.env.example` with empty values.
