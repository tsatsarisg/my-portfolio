# George Tsatsaris portfolio

A static Astro 7 site in a pnpm workspace, deployed to GitHub Pages at https://tsatsarisg.github.io.

- Code is sliced by feature in `apps/web/src/features/*`: content, components, styles, browser code and unit tests sit together. `pages` only puts features together, and `shared` holds what several features use.
- Projects are in `features/projects/projects.ts`, roles in `features/experience/roles.ts` and books in `features/books/books.ts`. Before adding a project link, check that its repository is public.
- Style a component in its own `<style>`. `shared/styles` is only for tokens, element defaults and classes that several features use; those sit in cascade layers, so component styles win. The design uses neutral greys, the system font, and glass only on what floats (the header and the phone tab bar). Content sits on solid cards.
- Browser code goes in `.ts` files next to the component, because type-aware lint does not read `.astro` files. The pages must still make sense without it.
- Keep logic in pure functions that take what they need, so `node --test` can run them without Astro. Test files import with the `.ts` extension.
- Lists without bullets need `role="list"`, or VoiceOver in Safari stops announcing them as lists.
- Astro 7 changed Markdown processing and whitespace handling. Check https://docs.astro.build before relying on older patterns.
- `apps/web` stays on TypeScript 6 until `@astrojs/check` supports 7.
- Run `pnpm check` and `pnpm test:e2e` before finishing. Keep dependencies pinned to exact versions.
