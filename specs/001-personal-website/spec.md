# Feature Specification: Personal Website

**Feature Branch**: `001-personal-website`
**Created**: 2026-03-17
**Status**: Draft
**Input**: User description: "I want to have my personal website. It should have my image from my github profile and data from my linkedin: https://www.linkedin.com/in/piotrbrudny/"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - First Impression & Professional Overview (Priority: P1)

A visitor (recruiter, potential client, or collaborator) lands on the website and immediately sees who Piotr is — his photo, name, current role, and a brief professional summary. They get a clear picture of his identity and expertise within seconds.

**Why this priority**: This is the core purpose of a personal website — making a strong first impression. It delivers value even as a single page.

**Independent Test**: Can be fully tested by visiting the homepage and verifying photo, name, title, and summary are visible — delivers immediate professional value.

**Acceptance Scenarios**:

1. **Given** a visitor opens the website, **When** the page loads, **Then** they see Piotr's profile photo (sourced from GitHub), his full name, current job title, and a short professional bio/summary.
2. **Given** the page is loaded, **When** the visitor reads the summary, **Then** the information accurately reflects his professional background and expertise.
3. **Given** a visitor on any device (desktop, tablet, mobile), **When** the page loads, **Then** content is readable and the photo is clearly visible.

---

### User Story 2 - Work Experience Timeline (Priority: P2)

A visitor wanting to understand Piotr's career trajectory browses through his work experience, seeing companies, roles, and timeframes in reverse-chronological order.

**Why this priority**: Work history is the most scrutinized section by recruiters and collaborators — it establishes credibility and career progression.

**Independent Test**: Can be tested by verifying the experience section lists roles with company names, job titles, and date ranges in reverse-chronological order.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls to the experience section, **When** they read through it, **Then** they see a list of roles with company name, job title, and employment dates.
2. **Given** the experience list, **When** entries are ordered, **Then** the most recent role (Braintrust) appears first.
3. **Given** a role entry, **When** a description is available, **Then** a brief description of responsibilities or achievements is shown.

---

### User Story 3 - Education & Skills (Priority: P3)

A visitor reviews Piotr's educational background and professional skills to assess fit for a role or collaboration.

**Why this priority**: Completes the professional profile and provides additional qualification context beyond work history.

**Independent Test**: Can be tested by verifying the education section lists Politechnika Wrocławska with the correct degree and years, and the skills section lists relevant competencies.

**Acceptance Scenarios**:

1. **Given** a visitor views the education section, **When** they read it, **Then** they see institution name, degree type, and graduation years.
2. **Given** a visitor views the skills section, **When** scanning the list, **Then** they see a set of professional skills reflecting Piotr's expertise.

---

### User Story 4 - Contact & Social Links (Priority: P4)

A visitor who wants to get in touch or learn more can find links to Piotr's LinkedIn, GitHub, and Medium profiles.

**Why this priority**: Enables conversion — turns a visitor into a connection or lead. Lower priority as the profile content itself is the main value.

**Independent Test**: Can be tested by verifying social links are present, correctly labeled, and open the correct external profiles.

**Acceptance Scenarios**:

1. **Given** a visitor wants to connect, **When** they look for contact options, **Then** they find a LinkedIn profile link.
2. **Given** a visitor wants to see Piotr's code, **When** they look for a GitHub link, **Then** a link to github.com/pbrudny is present.
3. **Given** a visitor clicks any social link, **When** the link opens, **Then** it opens in a new browser tab without navigating away from the site.

---

### Edge Cases

- What happens when the GitHub profile image is unavailable? The site should display a fallback placeholder image.
- How does the site handle very long job descriptions? Text should be readable without breaking layout.
- What if the visitor's browser blocks external image sources? A meaningful alt text must be present on the profile photo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The website MUST display Piotr's profile photo sourced from his GitHub account (github.com/pbrudny).
- **FR-002**: The website MUST display his full name, current job title, and a professional summary/bio.
- **FR-003**: The website MUST include a work experience section listing roles in reverse-chronological order, each with company name, job title, and employment dates.
- **FR-004**: The website MUST include an education section showing Politechnika Wrocławska (2003–2009) and relevant degree information.
- **FR-005**: The website MUST include a skills section reflecting his professional competencies.
- **FR-006**: The website MUST include links to his LinkedIn, GitHub, and Medium profiles.
- **FR-007**: All external social links MUST open in a new browser tab.
- **FR-008**: The website MUST be fully readable and usable on desktop, tablet, and mobile screen sizes.
- **FR-009**: The profile photo MUST have descriptive alt text for accessibility.
- **FR-010**: The website MUST be a static site — all content pre-rendered at build time with no server-side runtime.

### Key Entities

- **Profile**: Piotr's identity — name, photo URL, current title, bio/summary, location (Warsaw, Poland).
- **Work Experience Entry**: Company name, job title, start date, end date (or "Present"), optional description, optional location.
- **Education Entry**: Institution name, degree/field of study, start year, end year.
- **Skill**: A named professional competency or technology.
- **Social Link**: Platform name, display label, URL.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor can identify Piotr's name, photo, current role, and professional summary within 5 seconds of the page loading.
- **SC-002**: All profile sections (experience, education, skills, contact links) are accessible from a single page without requiring sign-in or additional navigation steps.
- **SC-003**: The site loads and displays correctly on at least 3 major screen sizes: mobile (≤768px), tablet (769–1024px), and desktop (>1024px).
- **SC-004**: All external profile links (LinkedIn, GitHub, Medium) correctly navigate to the respective profiles when clicked.
- **SC-005**: The site is deployable to a static hosting provider with no server-side dependencies.

## Assumptions

- Piotr's GitHub username is `pbrudny`; the profile image will be fetched from `https://github.com/pbrudny.png`.
- LinkedIn data (experience, education, skills) will be entered manually into the site's content at build time, as LinkedIn does not provide public API access.
- The site is a single-page layout (no multi-page routing required).
- No contact form is required — social links are sufficient for contact.
- Language is English only.
- No analytics or tracking is required for the initial version.
