# Content Schema Contract: Personal Website

**Branch**: `001-personal-website` | **Date**: 2026-03-17

## Overview

The personal website exposes one interface: the resume content data file (`src/data/resume.ts`). This is the contract between the content author (Piotr) and the presentation layer (Astro components). Any change to this schema requires corresponding updates to the components that consume it.

---

## Contract: `ResumeData`

The root export from `src/data/resume.ts`.

```typescript
export const resume: ResumeData = { ... }
```

### `profile` *(required)*

```typescript
{
  name: string;        // Full name displayed in hero section
  title: string;       // Current job title displayed under name
  summary: string;     // Professional bio (plain text, no markdown)
  location?: string;   // Optional: "City, Country"
  photoUrl: string;    // Must be absolute HTTPS URL
  photoAlt: string;    // Non-empty alt text for accessibility
}
```

### `socialLinks` *(required, min 1 item)*

```typescript
Array<{
  platform: string;  // Display name of the platform
  label: string;     // Link anchor text
  url: string;       // Absolute HTTPS URL
  icon?: string;     // Optional: icon identifier string
}>
```

### `experience` *(required, min 1 item, sorted desc by startDate)*

```typescript
Array<{
  company: string;
  title: string;
  startDate: string;        // "YYYY-MM" or "YYYY"
  endDate: string | null;   // null = current role
  location?: string;        // City or "Remote"
  description?: string;     // Plain text, 1-3 sentences
}>
```

### `education` *(required, min 1 item)*

```typescript
Array<{
  institution: string;
  degree: string;
  startYear: number;
  endYear: number;
}>
```

### `skills` *(required, min 1 item)*

```typescript
Array<{
  name: string;
  category?: string;
}>
```

---

## Invariants

1. `experience` array MUST be ordered by `startDate` descending (newest first).
2. Exactly one `experience` entry MAY have `endDate: null` at any time (the current role).
3. All URLs MUST start with `https://`.
4. `profile.photoAlt` MUST NOT be empty or whitespace-only.

---

## Consumed By

| Consumer | Fields Used |
|---|---|
| `Header.astro` | `profile`, `socialLinks` |
| `Experience.astro` | `experience` |
| `Education.astro` | `education` |
| `Skills.astro` | `skills` |
| `index.astro` (meta tags) | `profile.name`, `profile.summary`, `profile.photoUrl` |
