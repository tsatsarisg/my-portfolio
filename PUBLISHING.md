# Publishing Guide

How to develop, ship changes, and deploy this portfolio to GitHub Pages.

---

## One-time setup (do this once per machine)

Install Node.js 26 (the version in `.nvmrc`) and pnpm using the [current installation guide](https://pnpm.io/installation).

```bash
git clone https://github.com/tsatsarisg/tsatsarisg.github.io.git
cd tsatsarisg.github.io
pnpm --version # should match the packageManager pin in package.json
pnpm install --frozen-lockfile
```

**GitHub Pages source** — set this once in the repo settings or the deploy workflow will 403:

> GitHub → Repository → Settings → Pages → Build and deployment → Source → **GitHub Actions**

---

## Day-to-day workflow

### 1. Make your changes locally

```bash
pnpm dev
# edit files, preview at http://localhost:4321/
```

### 2. Run pre-checks before pushing

```bash
pnpm predeploy
# runs: vulnerability audit → registry signatures → build → typecheck → lint → format check
# if anything fails, fix it before continuing
```

### 3. Commit and push to a branch

```bash
git checkout -b your-feature-branch
git add .
git commit -m "feat: describe your change"
git push origin your-feature-branch
```

### 4. Open a pull request → main

- GitHub Actions runs `ci.yml` automatically (audits + build + typecheck + lint + format)
- PR is safe to merge only after the CI check goes green

### 5. Merge the PR

- Merging to `main` triggers `deploy.yml` automatically
- GitHub Actions builds the static export and publishes it to GitHub Pages
- Live URL updates in ~1–2 minutes: https://tsatsarisg.github.io

---

## Checking deployment status

- **GitHub Actions tab** → "Deploy to GitHub Pages" workflow → see live logs
- **Repository → Deployments** (right sidebar) → shows latest deployment URL and history

---

## Updating content

| What to update            | Where                                                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Experience                | `apps/web/src/features/experience/roles.ts`                                                                                     |
| Projects                  | `apps/web/src/features/projects/projects.ts`                                                                                    |
| Books                     | `apps/web/src/features/books/books.ts`                                                                                          |
| Email and profile links   | `apps/web/src/shared/profile.ts`                                                                                                |
| Headline and intro        | `apps/web/src/features/hero/Hero.astro`                                                                                         |
| Design tokens             | `apps/web/src/shared/styles/tokens.css`; each component holds its own styles                                                    |
| SEO metadata              | `apps/web/src/features/seo/Seo.astro`; titles and descriptions are in `apps/web/src/pages/`                                     |
| Structured data (JSON-LD) | `apps/web/src/features/seo/structured-data.ts`                                                                                  |
| Articles                  | `apps/web/content/posts/*.md`, see below                                                                                        |
| Sitemap                   | `apps/web/src/pages/sitemap.xml.ts`; published articles are included automatically                                              |
| Logo                      | Edit `apps/web/public/favicon.svg`, then run `pnpm --filter @portfolio/web assets` to redraw the PNG icons and the social image |
| Social image text         | `apps/web/scripts/generate-images.mjs`, then run the same command                                                               |

---

## Writing articles

1. Copy `apps/web/content/posts/my-first-article.md` to a new `.md` file in the same folder. Use lowercase words separated by hyphens, such as `learning-to-slow-down.md`. The filename becomes `/writing/learning-to-slow-down`.
2. Set the header fields and write the article below the closing `---`:

```md
---
title: 'Learning to slow down'
date: '2026-09-12'
description: 'A short summary for the article list and social previews.'
draft: true
---

Your opening paragraph.

## A heading

More thoughts, with **bold**, _italics_, and [links](https://example.com).
```

3. Run `pnpm dev` and visit `http://localhost:4321/writing`. Drafts appear here with a preview label. Markdown supports headings, lists, quotes, fenced code blocks, and images. MDX/JSX is not rendered.
4. For an image, place it in `apps/web/public/images/` and write `![Descriptive alt text](/images/photo.jpg)`. Link to another post with `[Title](/writing/other-post)`; do not link to its `.md` source file.
5. Set `draft: false`, run `pnpm predeploy`, then use the branch/PR workflow above. Production builds exclude drafts from article pages, the homepage, and the sitemap. The date controls ordering; future dates do not schedule publication.

The title, date, and description are required. Reading time is estimated automatically. Published posts appear newest first, with the latest three on the homepage. You can rename or delete the starter draft; the site also builds with no published articles. Draft files committed to a public repository are still visible on GitHub.

## Bookshelf

Manage book titles, authors, and descriptions in `apps/web/src/features/books/books.ts`. The home page shows the first three, and the Books page lists them all.

## Dependency security

The project pins pnpm with an integrity hash in `package.json`. pnpm can manage the project's pinned version itself, and the GitHub Actions setup step also reads that pin. Follow the [pnpm installation guide](https://pnpm.io/installation) and check `pnpm --version` before installing.

Install policy lives in `pnpm-workspace.yaml`; pnpm 11+ only reads registry/auth settings from `.npmrc`. The policy blocks lifecycle scripts and cached build side effects, pins newly added dependencies exactly, enforces peer compatibility, delays new releases for seven days, rejects missing release dates and untrusted transitive sources, and verifies lockfile entries and stored content. `trustPolicy: no-downgrade` retains the existing one-year exception for legacy releases such as `semver@6.3.1`; age alone is not proof of safety.

Use these checks after dependency changes:

```bash
pnpm install --frozen-lockfile
pnpm audit
pnpm audit signatures
pnpm predeploy
```

The audits include development and optional dependencies. CI and deployment stop on reported vulnerabilities, invalid/missing registry signatures, or registry errors. These checks reduce risk; they cannot detect every malicious package or unknown vulnerability.

For a reported vulnerability, update the affected direct dependency to a compatible patched version, then use `pnpm audit --fix=update` for transitive fixes. Review the manifest, lockfile, and workspace configuration changes before committing. This command can add exact-version release-age exceptions for security fixes; inspect and remove them when no longer needed. Avoid broad exceptions, disabling the policy, or blindly accepting major-version overrides. The current clean audit needs two overrides for SVGO's selector libraries, explained in `pnpm-workspace.yaml`; it needs no advisory exclusions or release-age exceptions.

To upgrade the project's pnpm pin with a standalone pnpm installation, first verify the latest stable release, then run `pnpm self-update <version>` from the project directory. Review and commit the updated package-manager pin and any lockfile changes. An existing Corepack-managed installation may instead require `corepack use pnpm@<version>` until it is migrated; this is a compatibility path, not the recommended fresh setup. Running project scripts deliberately fails when dependencies are out of sync; run an explicit install to resolve it.

## Troubleshooting

**Deploy workflow fails with 403**
→ Go to Settings → Pages → Source → set to **GitHub Actions** (not a branch)

**Build fails locally but not in the last deploy**
→ Run `pnpm install --frozen-lockfile` to ensure lockfile is in sync

**Changes merged but site not updated**
→ Check the Actions tab for a failed run; re-run it manually if needed

**`pnpm predeploy` fails on typecheck**
→ Run `pnpm typecheck` to see the full error output, fix TypeScript errors
