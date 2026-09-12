# Publishing Guide

How to develop, ship changes, and deploy this portfolio to GitHub Pages.

---

## One-time setup (do this once per machine)

Install Node.js (CI uses Node 22) and pnpm using the [current installation guide](https://pnpm.io/installation). pnpm's standalone installer is the recommended path here; Corepack is not required. The npm-based installer requires Node.js 22.13 or newer.

```bash
git clone https://github.com/tsatsarisg/my-portfolio.git
cd my-portfolio
pnpm --version # should match the packageManager pin: 12.4.1
pnpm install --frozen-lockfile
```

**GitHub Pages source** — set this once in the repo settings or the deploy workflow will 403:

> GitHub → Repository → Settings → Pages → Build and deployment → Source → **GitHub Actions**

---

## Day-to-day workflow

### 1. Make your changes locally

```bash
pnpm dev
# edit files, preview at http://localhost:3000/my-portfolio
```

### 2. Run pre-checks before pushing

```bash
pnpm predeploy
# runs: vulnerability audit → registry signatures → lint → type-check → build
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

- GitHub Actions runs `ci.yml` automatically (audits + lint + type-check + build)
- PR is safe to merge only after the CI check goes green

### 5. Merge the PR

- Merging to `main` triggers `deploy.yml` automatically
- GitHub Actions builds the static export and publishes it to GitHub Pages
- Live URL updates in ~1–2 minutes: https://tsatsarisg.github.io/my-portfolio

---

## Checking deployment status

- **GitHub Actions tab** → "Deploy to GitHub Pages" workflow → see live logs
- **Repository → Deployments** (right sidebar) → shows latest deployment URL and history

---

## Updating content

| What to update | Where |
|----------------|-------|
| Skills, experience, projects | `src/sections/` |
| Books / courses data | `src/data/data.ts` |
| Book notes | `content/books/<book-slug>.md` — see below |
| SEO metadata | `src/app/layout.tsx` |
| Structured data (JSON-LD) | `src/app/page.tsx` |
| Articles | `content/posts/*.md` — see below |
| Sitemap | `src/app/sitemap.ts` — published articles are included automatically |
| Favicon | `public/favicon.svg` |
| OG social image | `public/og-image.png` (1200×630 px) |

---

## Writing articles

1. Copy `content/posts/my-first-article.md` to a new `.md` file in the same folder. Use lowercase words separated by hyphens, such as `learning-to-slow-down.md`. The filename becomes `/my-portfolio/writing/learning-to-slow-down`.
2. Set the header fields and write the article below the closing `---`:

```md
---
title: "Learning to slow down"
date: "2026-09-12"
description: "A short summary for the article list and social previews."
draft: true
---

Your opening paragraph.

## A heading

More thoughts, with **bold**, *italics*, and [links](https://example.com).
```

3. Run `pnpm dev` and visit `http://localhost:3000/my-portfolio/writing`. Drafts appear here with a preview label. Markdown supports headings, lists, quotes, fenced code blocks, and images. Raw HTML and MDX/JSX are not rendered.
4. For an image, place it in `public/images/` and write `![Descriptive alt text](/images/photo.jpg)`. Root-relative links and images get the `/my-portfolio` prefix automatically. Link to another post with `[Title](/writing/other-post)`; do not link to its `.md` source file.
5. Set `draft: false`, run `pnpm predeploy`, then use the branch/PR workflow above. Production builds exclude drafts from article pages, the homepage, and the sitemap. The date controls ordering; future dates do not schedule publication.

The title, date, and description are required. Reading time is estimated automatically. Published posts appear newest first, with the latest three on the homepage. You can rename or delete the starter draft; the site also builds with no published articles. Draft files committed to a public repository are still visible on GitHub.

## Keeping a reading notebook

Each book has a notebook at `/my-portfolio/books/<slug>`. Its stable `slug` is listed alongside the title in `src/data/data.ts`. The Books page searches book titles, authors, descriptions, categories, and the full text of visible notes. Use **With notes** to narrow the shelf and **Recently noted** to revisit updated notebooks.

Create one Markdown file per book in `content/books/`, matching its slug. For example, notes for The Pragmatic Programmer go in `content/books/the-pragmatic-programmer.md`. Copy the `content/books/clean-code.md` template and replace its prompts with your own notes:

```md
---
updated: "2026-09-12"
draft: true
---

## My takeaways

- An idea to remember, written in your own words.

## Passages worth remembering

### A memorable idea

> A short passage you selected from the book.

Chapter and page number, including the edition if useful.

**Why it stayed with me:** Your own reflection.

## Ideas to try

- Something to apply in your work or everyday life.

## Revisiting the book

### 2026-09-12

What you think about the idea now.
```

Preview with `pnpm dev`, then set `draft: false` to make the notes public on the next deployment. Omitting `draft` also publishes the notes; the starter template explicitly uses `true` so its prompts do not appear on the live site. Update the `updated` date whenever you add a passage or revisit a thought. The book title, author, rating, and other details come from the existing book data, so you only maintain the notes here.

Draft notes are visible in local development and excluded from production pages, search data, and the sitemap. A book without published notes still has its book details and an empty notebook page. Drafts committed to a public repository remain visible on GitHub. This is a Markdown publishing workflow: edit files and deploy to save changes to the public notebook; there is no browser editor.

## Dependency security

The project pins pnpm **12.4.1** with an integrity hash in `package.json`. pnpm can manage the project's pinned version itself, and the GitHub Actions setup step also reads that pin. Follow the [pnpm installation guide](https://pnpm.io/installation) and check `pnpm --version` before installing.

Install policy lives in `pnpm-workspace.yaml`; pnpm 11+ only reads registry/auth settings from `.npmrc`. The policy blocks lifecycle scripts and cached build side effects, pins newly added dependencies exactly, enforces peer compatibility, delays new releases for seven days, rejects missing release dates and untrusted transitive sources, and verifies lockfile entries and stored content. `trustPolicy: no-downgrade` retains the existing one-year exception for legacy releases such as `semver@6.3.1`; age alone is not proof of safety.

Use these checks after dependency changes:

```bash
pnpm install --frozen-lockfile
pnpm audit
pnpm audit signatures
pnpm predeploy
```

The audits include development and optional dependencies. CI and deployment stop on reported vulnerabilities, invalid/missing registry signatures, or registry errors. These checks reduce risk; they cannot detect every malicious package or unknown vulnerability.

For a reported vulnerability, update the affected direct dependency to a compatible patched version, then use `pnpm audit --fix=update` for transitive fixes. Review the manifest, lockfile, and workspace configuration changes before committing. This command can add exact-version release-age exceptions for security fixes; inspect and remove them when no longer needed. Avoid broad exceptions, disabling the policy, or blindly accepting major-version overrides. No advisory exclusions, version overrides, or release-age exceptions were required for the current clean audit.

To upgrade the project's pnpm pin with a standalone pnpm installation, first verify the latest stable release, then run `pnpm self-update <version>` from the project directory. Review and commit the updated package-manager pin and any lockfile changes. An existing Corepack-managed installation may instead require `corepack use pnpm@<version>` until it is migrated; this is a compatibility path, not the recommended fresh setup. Running project scripts deliberately fails when dependencies are out of sync; run an explicit install to resolve it.

## Troubleshooting

**Deploy workflow fails with 403**
→ Go to Settings → Pages → Source → set to **GitHub Actions** (not a branch)

**Build fails locally but not in the last deploy**
→ Run `pnpm install --frozen-lockfile` to ensure lockfile is in sync

**Changes merged but site not updated**
→ Check the Actions tab for a failed run; re-run it manually if needed

**`pnpm predeploy` fails on type-check**
→ Run `pnpm type-check` to see the full error output, fix TypeScript errors
