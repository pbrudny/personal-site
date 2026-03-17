# Project Rules

## Technical Design

### Static Website Requirement

This website must be **static**. All pages must be pre-rendered at build time and served as plain HTML, CSS, and JavaScript files.

- No server-side rendering at request time
- No backend server or runtime (e.g., no Node.js/Python/PHP process serving pages)
- No databases or server-side APIs
- All content must be generated at build time
- Deployable to any static hosting provider (e.g., GitHub Pages, Netlify, Cloudflare Pages, S3)

## Active Technologies
- TypeScript / Node.js 18+ + Astro (latest stable), Tailwind CSS v4 (001-personal-website)
- N/A — static content only; data lives in `src/data/resume.ts` (001-personal-website)

## Recent Changes
- 001-personal-website: Added TypeScript / Node.js 18+ + Astro (latest stable), Tailwind CSS v4
