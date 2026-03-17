# Tasks: Personal Website

**Input**: Design documents from `/specs/001-personal-website/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to ([US1]–[US4])
- Exact file paths included in all descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the Astro project with Tailwind CSS and establish the source directory structure.

- [x] T001 Initialize Astro project in repo root with minimal template: `npm create astro@latest . -- --template minimal --install --no-git`
- [x] T002 Add Tailwind CSS v4 integration: `npx astro add tailwind` (accept all prompts; updates `astro.config.mjs`)
- [x] T003 [P] Create source directory structure: `src/data/`, `src/components/`, `src/pages/`, `src/styles/`
- [x] T004 [P] Add `public/favicon.svg` (simple SVG placeholder with initials "PB")

**Checkpoint**: `npm run dev` starts without errors and serves a blank page at `http://localhost:4321`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Define the TypeScript content schema and populate it with Piotr's professional data. All components depend on this data file.

**⚠️ CRITICAL**: No component work can begin until this phase is complete.

- [x] T005 Define TypeScript interfaces for all entities in `src/data/resume.ts` — `Profile`, `SocialLink`, `WorkExperience`, `Education`, `Skill`, `ResumeData` per `contracts/content-schema.md`
- [x] T006 Populate `src/data/resume.ts` with Piotr's content: profile (name, title, bio, location, photoUrl `https://github.com/pbrudny.png?size=400`, photoAlt), socialLinks (LinkedIn, GitHub, Medium), experience (Braintrust as current + past roles in reverse-chronological order), education (Politechnika Wrocławska 2003–2009), skills
- [x] T007 Add `src/styles/global.css` with Tailwind v4 `@import "tailwindcss"` directive and `html { scroll-behavior: smooth; }`

**Checkpoint**: `resume` export from `src/data/resume.ts` is importable and TypeScript reports no type errors (`npx astro check`)

---

## Phase 3: User Story 1 — First Impression & Professional Overview (Priority: P1) 🎯 MVP

**Goal**: Visitor sees Piotr's photo, name, current title, and bio immediately on page load.

**Independent Test**: Open `http://localhost:4321` — profile photo, full name, current job title, and summary text are all visible without scrolling on desktop. Photo renders from the GitHub URL. Works on mobile (≤768px) and desktop (>1024px).

### Implementation for User Story 1

- [x] T008 [US1] Create `src/components/Header.astro` — renders hero section with: circular profile photo (`<img src={profile.photoUrl} alt={profile.photoAlt} ...>`), name as `<h1>`, title as `<p>`, summary as `<p>`, location badge; apply Tailwind responsive layout (column on mobile, row on desktop via `md:flex`)
- [x] T009 [US1] Create `src/pages/index.astro` — HTML shell with `<head>` (charset, viewport, title), import and render `<Header />` component, link `global.css`

**Checkpoint**: `npm run build && npm run preview` — homepage displays photo, name, title, and bio. `npm run build` completes with zero errors and emits `dist/index.html`.

---

## Phase 4: User Story 2 — Work Experience Timeline (Priority: P2)

**Goal**: Visitor reads Piotr's career history in reverse-chronological order with company, title, and dates for each role.

**Independent Test**: Scroll to the experience section — entries appear in reverse-chronological order (Braintrust listed first). Each entry shows company name, job title, start/end dates. Section is readable on mobile.

### Implementation for User Story 2

- [x] T010 [US2] Create `src/components/Experience.astro` — accepts `experience: WorkExperience[]` prop; renders `<section id="experience">` with a `<ul>` of entries; each `<li>` shows company, title, date range (formats `endDate: null` as "Present"), optional location and description; Tailwind spacing and typography
- [x] T011 [US2] Import `resume.experience` and render `<Experience experience={resume.experience} />` in `src/pages/index.astro`

**Checkpoint**: Experience section visible on page. Entries ordered newest-first. Braintrust entry shows "Present" as end date.

---

## Phase 5: User Story 3 — Education & Skills (Priority: P3)

**Goal**: Visitor reviews Piotr's educational background and professional skills.

**Independent Test**: Scroll to education section — Politechnika Wrocławska with 2003–2009 is visible. Scroll to skills section — list of skill names is visible. Both sections are readable on mobile.

### Implementation for User Story 3

- [x] T012 [P] [US3] Create `src/components/Education.astro` — accepts `education: Education[]` prop; renders `<section id="education">` with entries showing institution, degree, and year range (e.g., "2003 – 2009")
- [x] T013 [P] [US3] Create `src/components/Skills.astro` — accepts `skills: Skill[]` prop; renders `<section id="skills">` with a wrapping flex/grid of skill tags; optional grouping by `category` if present
- [x] T014 [US3] Import and render `<Education />` and `<Skills />` components in `src/pages/index.astro`

**Checkpoint**: Education and skills sections visible on page. Politechnika Wrocławska entry shows correct years. All skills render as readable tags.

---

## Phase 6: User Story 4 — Contact & Social Links (Priority: P4)

**Goal**: Visitor can find and click links to Piotr's LinkedIn, GitHub, and Medium profiles — all opening in new tabs.

**Independent Test**: Social links are visible in the header (or footer). Clicking LinkedIn opens `https://www.linkedin.com/in/piotrbrudny/` in a new tab. Same for GitHub and Medium. No link navigates away from the current page.

### Implementation for User Story 4

- [x] T015 [US4] Add social links row to `src/components/Header.astro` — iterate `socialLinks` prop; render each as `<a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>` with Tailwind styling; pass `resume.socialLinks` from `index.astro`
- [x] T016 [US4] Add `<footer>` to `src/pages/index.astro` with copyright text and a repeat of social links

**Checkpoint**: All three social links (LinkedIn, GitHub, Medium) are visible, styled, and open correct URLs in new tabs.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, SEO, responsive QA, and build validation across all sections.

- [x] T017 Add Open Graph and SEO meta tags to `src/pages/index.astro` `<head>`: `og:title`, `og:description` (from `profile.summary`), `og:image` (`profile.photoUrl`), `name="description"`
- [x] T018 [P] Add `aria-label` attributes to all social link `<a>` tags in `src/components/Header.astro` (e.g., `aria-label="Piotr Brudny on LinkedIn"`)
- [x] T019 [P] Add sticky or fixed top navigation bar to `src/pages/index.astro` with anchor links to `#experience`, `#education`, `#skills` sections
- [x] T020 Run `npm run build` and verify `dist/` output: confirm `dist/index.html` exists, contains no `<script>` tags from framework runtime, and all sections render in the HTML source
- [ ] T021 Visual QA at three breakpoints: mobile (375px), tablet (768px), desktop (1280px) — verify no layout overflow, photo is visible, text is readable, sections are correctly spaced

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — **BLOCKS all user story phases**
- **User Stories (Phase 3–6)**: All depend on Phase 2 (Foundational) completion
  - US1 (Phase 3) must complete before US2–US4 since `index.astro` is created in T009
  - US2, US3, US4 components can be developed in parallel once Phase 3 is done
- **Polish (Phase 7)**: Depends on all user story phases completing

### User Story Dependencies

- **US1 (P1)**: Depends on Foundational only — creates the page shell
- **US2 (P2)**: Depends on US1 (page shell in `index.astro` already exists)
- **US3 (P3)**: Depends on US1 — T012 and T013 are parallelizable with each other
- **US4 (P4)**: Depends on US1 — extends `Header.astro` created in T008

### Within Each User Story

- Components before page integration (e.g., T008 before T009)
- Data file (Phase 2) before all components

### Parallel Opportunities

- T003 and T004 (Phase 1) can run in parallel
- T005, T006, T007 (Phase 2) must run in sequence (types before data before CSS)
- T012 and T013 (US3 components) can run in parallel with each other
- T017, T018, T019 (Polish) can run in parallel

---

## Parallel Example: User Story 3

```
# T012 and T013 have no dependency on each other — run in parallel:
Task A: "Create src/components/Education.astro"
Task B: "Create src/components/Skills.astro"
# Then T014 integrates both into index.astro
```

---

## Implementation Strategy

### MVP (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (populate `resume.ts`)
3. Complete Phase 3: User Story 1 (photo + bio hero)
4. **STOP and VALIDATE**: Run `npm run build`, open `dist/index.html`, verify photo and bio render
5. Deploy `dist/` to Cloudflare Pages / Netlify — live personal website with hero section

### Incremental Delivery

1. Setup + Foundational → project initialized with content data
2. + US1 → hero section live (MVP!)
3. + US2 → experience section added
4. + US3 → education and skills added
5. + US4 → social links added
6. + Polish → production-ready, SEO-optimized

---

## Notes

- [P] tasks = different files, no blocking dependencies
- [USn] label maps task to specific user story
- No test tasks — tests not requested in spec; validate visually via browser and `astro check`
- `resume.ts` is the single source of truth — all CV updates go there only
- `npm run build` output in `dist/` is the deployable artifact (no server required)
- Commit after each phase checkpoint
