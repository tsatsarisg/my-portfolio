# George Tsatsaris: portfolio

Personal site built with Astro and deployed to GitHub Pages: https://tsatsarisg.github.io/my-portfolio

## Run it

Needs Node 26 (`.nvmrc`) and pnpm 12, which switches itself to the version pinned in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:4321/my-portfolio/.

| Command          | What it does                                     |
| ---------------- | ------------------------------------------------ |
| `pnpm build`     | Builds the static site into `apps/web/dist`      |
| `pnpm preview`   | Serves the built site                            |
| `pnpm check`     | Build, typecheck, lint, format check, unit tests |
| `pnpm test:e2e`  | Browser and accessibility tests on Apple sizes   |
| `pnpm format`    | Formats everything Oxfmt supports                |
| `pnpm predeploy` | Dependency audits, then `pnpm check`             |

The browser tests need their browsers once: `pnpm --filter @portfolio/web exec playwright install --only-shell webkit chromium`.

## Layout

Each feature keeps its content, components, styles, browser code and unit tests together.

- `apps/web/src/features/*`: one folder per feature, such as `projects` or `navigation`
- `apps/web/src/shared`: what several features use, including the layout and design tokens
- `apps/web/src/pages`: routes that only put features together
- `apps/web/content/posts`: articles in Markdown
- `apps/web/e2e`: browser tests

See [PUBLISHING.md](./PUBLISHING.md) for writing articles and deploying.

## License

All rights reserved. This repository is public so that people can read it. Employers and clients may run it locally to evaluate my work; any other use or copying needs my permission. See [LICENSE](./LICENSE).
