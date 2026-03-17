# Quickstart: Personal Website

**Branch**: `001-personal-website` | **Date**: 2026-03-17

## Prerequisites

- Node.js 18+ installed
- A package manager: `npm`, `pnpm`, or `bun`

---

## 1. Initialize the Astro project

```bash
npm create astro@latest . -- --template minimal --install --no-git
```

When prompted:
- Install dependencies? **Yes**
- Initialize git repo? **No** (already initialized)

---

## 2. Add Tailwind CSS

```bash
npx astro add tailwind
```

Accept all prompts. This installs Tailwind v4 and updates `astro.config.mjs` automatically.

---

## 3. Project structure after setup

```
src/
  data/
    resume.ts          ← all content data (fill with your info)
  components/
    Header.astro       ← photo, name, title, bio, social links
    Experience.astro   ← work history
    Education.astro    ← education entries
    Skills.astro       ← skills grid
  pages/
    index.astro        ← composes all components
  styles/
    global.css         ← Tailwind directives
public/
  favicon.svg
astro.config.mjs
package.json
```

---

## 4. Fill in your content

Edit `src/data/resume.ts` with your professional information. This is the only file you need to update when your CV changes.

```typescript
export const resume = {
  profile: {
    name: "Piotr Brudny",
    title: "Your Current Title",
    summary: "Your professional summary...",
    location: "Warsaw, Poland",
    photoUrl: "https://github.com/pbrudny.png?size=400",
    photoAlt: "Piotr Brudny profile photo",
  },
  socialLinks: [
    { platform: "LinkedIn", label: "linkedin.com/in/piotrbrudny", url: "https://www.linkedin.com/in/piotrbrudny/" },
    { platform: "GitHub", label: "github.com/pbrudny", url: "https://github.com/pbrudny" },
    { platform: "Medium", label: "medium.com/@pbrudny", url: "https://medium.com/@pbrudny" },
  ],
  experience: [
    // Most recent first
    {
      company: "Braintrust",
      title: "Your Title",
      startDate: "2023-01",
      endDate: null,       // null = current role
      location: "Remote",
      description: "Brief description of responsibilities or impact.",
    },
    // Add more entries...
  ],
  education: [
    {
      institution: "Politechnika Wrocławska",
      degree: "Engineering",
      startYear: 2003,
      endYear: 2009,
    },
  ],
  skills: [
    { name: "Ruby on Rails" },
    { name: "JavaScript" },
    // Add more...
  ],
}
```

---

## 5. Run development server

```bash
npm run dev
```

Open `http://localhost:4321` in your browser.

---

## 6. Build for production

```bash
npm run build
```

Output is in `dist/` — a directory of plain HTML, CSS, and static assets. No server required.

---

## 7. Preview production build locally

```bash
npm run preview
```

---

## 8. Deploy

The `dist/` directory can be deployed to any static host:

**Cloudflare Pages** (recommended):
1. Push the repository to GitHub
2. Connect the repo in Cloudflare Pages dashboard
3. Build command: `npm run build`
4. Output directory: `dist`

**Netlify**:
1. Drag and drop `dist/` to netlify.com/drop, OR
2. Connect the repo and set build command `npm run build`, publish directory `dist`

**GitHub Pages**:
1. Add a GitHub Actions workflow to build and publish to `gh-pages` branch
2. Set output directory to `dist`
