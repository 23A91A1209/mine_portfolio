# Chilakapati Mounika — Interactive Resume

A premium, recruiter-friendly interactive resume built with React, Vite, and Framer Motion. Inspired by the visual language of Linear, Notion, Apple, Stripe, and Vercel: minimal, content-first, and engineered for clarity.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Before you deploy — replace these placeholders

All resume content (education, experience, projects, certifications, skills) was taken directly from your resume PDF and lives in one file:

```
src/utils/resumeData.js
```

A few fields could not be filled in from the resume and need your input:

- `personal.github`, `personal.linkedin`, `personal.leetcode`, `personal.portfolio` — currently placeholder URLs. Update with your real profile links.
- `personal.resumeFile` — points to `/resume.pdf`. Drop your actual resume PDF into the `public/` folder with that exact filename, or update the path.
- `project.github` for each project in the `projects` array — currently `#`. Add your real repository links.
- Profile photo — the hero section uses a circular initials placeholder (`CM`). Swap it for a real photo by replacing the markup in `src/components/layout/Hero/Hero.jsx` (`.hero__photo-placeholder`) with an `<img>` tag pointing to a photo in `src/assets/`.
- Project images — each project card uses a placeholder block. Replace `.project-card__image-placeholder` in `src/components/layout/Projects/Projects.jsx` with real screenshots once available.
- Contact form — currently logs a success state on submit only (no backend). Wire it up to an email service (e.g. Formspree, EmailJS) or your own API in `src/components/layout/Contact/Contact.jsx`.

## Project structure

```
src/
  components/
    layout/       Navbar, Hero, About, Skills, Experience, Projects,
                   Education, Certifications, Achievements, Contact, Footer
    common/        Button, Card, Badge, SectionTitle, Counter
  hooks/           useScrollReveal.js
  utils/           resumeData.js (single source of truth for content)
  styles/          index.css (design tokens + global styles)
```

## Design tokens

Defined as CSS custom properties in `src/styles/index.css`: background `#FAFAFA`, primary text `#111827`, secondary text `#6B7280`, accent `#2563EB`, borders `#E5E7EB`, cards `#FFFFFF`, success `#10B981`. Typeface: Inter.

## Accessibility

Semantic landmarks, visible focus states, alt text on meaningful images, and `prefers-reduced-motion` support are built in.
