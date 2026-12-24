# George Tsatsaris portfolio

A static Astro 7 site in a pnpm workspace, deployed to GitHub Pages under `/my-portfolio`.

- `apps/web/src/data/data.ts` holds projects, roles and books. Before adding a project link, check that its repository is public.
- `apps/web/src/styles/global.css` holds the design tokens and all styles. The design uses neutral greys, the system font, and glass only on what floats (the header and the phone tab bar). Content sits on solid cards.
- Browser code goes in `apps/web/src/scripts/*.ts`, because type-aware lint does not read `.astro` files. The pages must still make sense without it.
- Astro 7 changed Markdown processing and whitespace handling. Check https://docs.astro.build before relying on older patterns.
- `apps/web` stays on TypeScript 6 until `@astrojs/check` supports 7.
- Run `pnpm check` before finishing. Keep dependencies pinned to exact versions.
