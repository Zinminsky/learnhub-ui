# LearnHub UI

A modern e-learning platform built with **React, TypeScript and Next.js**: course catalog, lesson player, quizzes and a learner dashboard, with a focus on **accessibility (WCAG 2.2 AA)**, **testing** and **performance**.

> I built e-learning interfaces with HTML, JavaScript and PHP for 8 years. LearnHub UI is how I would build the same product today: typed end to end, component-driven, tested and accessible.

**Live demo:** _coming soon_ · **Author:** Zin Min Aung

## Tech stack

| Area         | Tools                                                          |
| ------------ | -------------------------------------------------------------- |
| Framework    | Next.js 16 (App Router, Cache Components), React 19            |
| Language     | TypeScript (strict mode)                                       |
| Styling      | Tailwind CSS 4                                                 |
| Data & types | Zod schemas → inferred TypeScript types                        |
| Testing      | Vitest, React Testing Library, user-event (Playwright: week 5) |
| Quality      | ESLint, Prettier, GitHub Actions CI                            |

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script               | What it does                       |
| -------------------- | ---------------------------------- |
| `npm run dev`        | Start the dev server               |
| `npm test`           | Run unit and component tests       |
| `npm run test:watch` | Tests in watch mode while you code |
| `npm run typecheck`  | Generate route types and run `tsc` |
| `npm run lint`       | ESLint                             |
| `npm run build`      | Production build                   |
| `npm run format`     | Format all files with Prettier     |

## Project structure

```
src/
  app/                    Routes (App Router)
    page.tsx              Course catalog (Server Component)
    courses/[slug]/       Course detail page, prerendered per course
    dashboard/            Learner dashboard (week 4)
  components/
    ui/                   Reusable building blocks: Button, LevelBadge, ProgressBar
    course/               Feature components: CourseCard, CourseCatalog
  data/mock-courses.ts    Demo data
  lib/
    schemas.ts            Zod schemas + inferred types (single source of truth)
    api.ts                Data layer + generic, schema-validated fetchJson<T>()
    filter-courses.ts     Pure filtering logic
    async-state.ts        Generic AsyncState<T> discriminated union
```

## Key decisions

- **Zod as the source of truth.** Types are inferred from schemas, so runtime validation and compile-time types can't drift apart. The mock data goes through the same validation a real API response would.
- **Discriminated unions for UI state.** Quiz questions and async states use a `type` / `status` field, so TypeScript blocks impossible states (for example, reading `data` while still loading).
- **Server first, client where needed.** Pages load data as Server Components. Only interactive parts (search and filters) are Client Components.
- **Accessibility built in from day one.** Skip link, labelled form controls, `role="search"`, an `aria-live` result count, an accessible progress bar and visible focus styles.
- **Test like a user.** Component tests find elements by role and label, not by CSS classes.

## Roadmap

- [x] **Week 1:** setup, strict TypeScript, domain types, mock data, first components, catalog with search and filter, tests, CI
- [ ] **Week 2:** course detail and data fetching with TanStack Query; Storybook for the UI components
- [ ] **Week 3:** lesson player + quiz component (`useReducer` + discriminated unions) + tests
- [ ] **Week 4:** learner dashboard, authentication, German/English i18n
- [ ] **Week 5:** admin course form (React Hook Form + Zod), accessibility audit with axe, Playwright E2E tests
- [ ] **Week 6:** performance tuning (Lighthouse 95+), deploy to Vercel, case study

## Learning notes

Code comments are tagged with the lesson they practise (for example `Lesson 2 (discriminated unions)`). Search the code for `Lesson` to find them.
