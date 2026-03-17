# Data Model: Personal Website

**Branch**: `001-personal-website` | **Date**: 2026-03-17

## Overview

All content is stored in a single TypeScript data file (`src/data/resume.ts`) following a JSON Resume-compatible schema. The site has no database or runtime data fetching — everything is resolved at build time.

---

## Entities

### Profile

The top-level identity of the person displayed in the hero/header section.

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | `string` | Yes | Full name: "Piotr Brudny" |
| `title` | `string` | Yes | Current job title |
| `summary` | `string` | Yes | Short professional bio (2-4 sentences) |
| `location` | `string` | No | City, Country: "Warsaw, Poland" |
| `photoUrl` | `string` | Yes | GitHub avatar URL |
| `photoAlt` | `string` | Yes | Alt text for accessibility |

---

### SocialLink

A link to an external professional profile. Renders in the header and/or footer.

| Field | Type | Required | Notes |
|---|---|---|---|
| `platform` | `string` | Yes | e.g., "LinkedIn", "GitHub", "Medium" |
| `label` | `string` | Yes | Display text for the link |
| `url` | `string` | Yes | Full URL to the profile |
| `icon` | `string` | No | Optional icon identifier |

**Known instances**:
- LinkedIn: `https://www.linkedin.com/in/piotrbrudny/`
- GitHub: `https://github.com/pbrudny`
- Medium: `https://medium.com/@pbrudny`

---

### WorkExperience

A single employment entry. Rendered in reverse-chronological order (most recent first).

| Field | Type | Required | Notes |
|---|---|---|---|
| `company` | `string` | Yes | Company name |
| `title` | `string` | Yes | Job title |
| `startDate` | `string` | Yes | Format: "YYYY-MM" or "YYYY" |
| `endDate` | `string \| null` | Yes | `null` means "Present" |
| `location` | `string` | No | City or "Remote" |
| `description` | `string` | No | 1-3 sentence summary of role |

**Ordering rule**: Entries MUST be sorted with the most recent `startDate` first.

---

### Education

A single education entry.

| Field | Type | Required | Notes |
|---|---|---|---|
| `institution` | `string` | Yes | Institution name |
| `degree` | `string` | Yes | Degree type and field of study |
| `startYear` | `number` | Yes | e.g., 2003 |
| `endYear` | `number` | Yes | e.g., 2009 |

**Known instance**: Politechnika Wrocławska, Engineering degree, 2003–2009.

---

### Skill

A named professional competency displayed in the skills section.

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | `string` | Yes | Skill or technology name |
| `category` | `string` | No | Optional grouping (e.g., "Languages", "Frameworks", "Cloud") |

---

## Full Data Structure (TypeScript)

```typescript
export interface ResumeData {
  profile: Profile;
  socialLinks: SocialLink[];
  experience: WorkExperience[];
  education: Education[];
  skills: Skill[];
}
```

---

## Validation Rules

- `experience` array MUST be sorted by `startDate` descending (most recent first).
- `photoUrl` MUST resolve to a valid image (build-time lint check recommended).
- All `url` fields in `socialLinks` MUST be absolute URLs (start with `https://`).
- `endDate: null` is the only valid representation of a current/ongoing role.
