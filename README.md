# boilerplate-next-tailwind-vitest-oxlint

A Next.js boilerplate based on [create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app) with TypeScript and Tailwind CSS, plus:

- [oxlint](https://oxc.rs/docs/guide/usage/linter) — fast JavaScript/TypeScript linter
- [oxfmt](https://github.com/nicolo-ribaudo/oxfmt) — formatter
- [vitest](https://vitest.dev) — unit testing

## Scripts

| Command          | Description                  |
| ---------------- | ---------------------------- |
| `npm run dev`    | Start the development server |
| `npm run build`  | Build for production         |
| `npm run start`  | Start the production server  |
| `npm run lint`   | Run oxlint                   |
| `npm run format` | Lint and format all files    |
| `npm run test`   | Run tests                    |

## Git hooks

- **pre-commit** — formats staged files via lint-staged
- **pre-push** — runs the test suite
