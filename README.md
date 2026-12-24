# George Tsatsaris: portfolio

Personal site built with Astro and deployed to GitHub Pages: https://tsatsarisg.github.io/my-portfolio

## Run it

Needs Node 26 (`.nvmrc`) and pnpm 12, which switches itself to the version pinned in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:4321/my-portfolio/.

| Command          | What it does                                |
| ---------------- | ------------------------------------------- |
| `pnpm build`     | Builds the static site into `apps/web/dist` |
| `pnpm preview`   | Serves the built site                       |
| `pnpm check`     | Build, typecheck, lint and format check     |
| `pnpm format`    | Formats everything Oxfmt supports           |
| `pnpm predeploy` | Dependency audits, then `pnpm check`        |

## Layout

- `apps/web/src/pages`: the pages
- `apps/web/src/data/data.ts`: projects, roles and books
- `apps/web/src/styles/global.css`: design tokens and styles
- `apps/web/content/posts`: articles in Markdown

See [PUBLISHING.md](./PUBLISHING.md) for writing articles and deploying.
