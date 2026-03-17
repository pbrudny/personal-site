# Research: Personal Website

**Branch**: `001-personal-website` | **Date**: 2026-03-17

## Decision 1: Static Site Generator

**Decision**: Astro (static output mode)

**Rationale**:
- Emits pure HTML/CSS with zero JavaScript overhead for content-only pages — satisfies the "purely static" constraint completely.
- `.astro` component syntax is immediately approachable for a JS-native developer.
- First-class Tailwind CSS integration via one CLI command (`npx astro add tailwind`).
- Data separation: resume content in `src/data/resume.ts`, rendered via `.astro` components — clean and easy to update.
- Best portfolio/CV theme ecosystem of any option.
- Deploys without adapters to GitHub Pages, Netlify, and Cloudflare Pages.

**Alternatives considered**:

| Option | Reason Not Chosen |
|---|---|
| Next.js static export | 70-200 KB React runtime overhead; config complexity for GitHub Pages; overkill for no dynamic features |
| Hugo | Go template syntax friction for JS developer; Tailwind setup re-introduces Node.js anyway |
| Eleventy | Solid, but no component model; more manual Tailwind wiring; weaker portfolio ecosystem |
| Plain HTML/CSS/JS | No data/template separation; every resume update requires editing raw HTML |

## Decision 2: CSS Approach

**Decision**: Tailwind CSS v4

**Rationale**:
- Sub-10 KB production CSS bundle for a single-page site (JIT tree-shaking).
- Responsive layout with `sm:`/`md:`/`lg:` prefixes is trivial.
- One-command Astro integration (`npx astro add tailwind`).
- `dark:` variant enables dark mode support for free.
- No custom CSS architecture to maintain for a solo project.

**Alternatives considered**: Plain CSS (too much manual work for responsive layouts), CSS Modules (component-level but more boilerplate), Sass (unnecessary complexity for one page).

## Decision 3: GitHub Profile Image

**Decision**: Reference `https://github.com/pbrudny.png?size=400` directly in the `<img>` tag.

**Rationale**:
- GitHub's `avatars.githubusercontent.com` URLs are maintained long-term.
- The short form `https://github.com/pbrudny.png` redirects reliably to the avatar CDN.
- Automatically reflects any future profile photo update.
- `?size=400` requests an appropriately sized image for display at 128-160px.

**Alternatives considered**: Self-hosting a downloaded copy (loses auto-update benefit; requires manual refresh when photo changes), Astro `getImage()` build-time fetch (adds build complexity; only worth it for offline-first scenarios).

## Decision 4: Content Architecture

**Decision**: JSON Resume schema-compatible TypeScript data file at `src/data/resume.ts`.

**Rationale**:
- All professional data (bio, experience, education, skills, social links) lives in one file.
- Updating the resume means editing one structured file, not touching HTML.
- JSON Resume is an open standard — data is portable and well-documented.
- TypeScript provides type safety for the data structure.

**Alternatives considered**: Markdown frontmatter (good for content-heavy pages but awkward for structured lists), headless CMS (unnecessary complexity for a static personal site), hardcoded HTML (no separation of data and presentation).

## Decision 5: Page Architecture

**Decision**: Single `index.astro` page with named section anchors.

**Rationale**:
- Satisfies the "single-page layout" requirement from the spec.
- Section anchors (`#experience`, `#education`, etc.) enable direct linking.
- No client-side routing needed; smooth scroll via CSS `scroll-behavior: smooth`.

## Decision 6: Deployment Target

**Decision**: Cloudflare Pages (recommended) or any static host.

**Rationale**:
- Astro static output is compatible with any static host with zero configuration.
- Cloudflare Pages offers free tier, global CDN, and automatic deploys from git.
- GitHub Pages and Netlify are equally valid alternatives.
- No server-side dependencies means no host lock-in.
