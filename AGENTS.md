# Portfolio Repository Guidelines

## Architecture & Directory Boundaries

Keep strict separation across source directories:

- `src/content/`: Typed personal facts, links, skills, projects, experience, and education modules derived strictly from `docs/resume.pdf`. Components must never hardcode personal facts. Adding a project or skill should only require editing `src/content/`.
- `src/styles/`: Design tokens (`tokens.css`), font imports, and base reset/global utilities (`global.css`). All colors, spacing, radii, typography, and motion durations in component stylesheets must reference custom properties from `src/styles/tokens.css`—zero raw design values in component CSS.
- `src/hooks/`: Custom React hooks (`useCamelCase.ts`).
- `src/utils/`: Pure helpers and formatters (`camelCase.ts`).
- `src/components/`: Reusable UI primitives and bespoke vector/illustration components.
- `src/sections/`: Page sections (`HeroSection`, `AboutSection`, `SkillsSection`, `WorkSection`, `ExperienceSection`, `EducationSection`, `ContactSection`, etc.).

## Naming & File Conventions

- Components: `PascalCase` folder or file, one exported component per file, with `ComponentName.module.css` beside it. Keep files concise (~150 lines max where practical).
- Hooks: `useCamelCase` (e.g., `useTheme`, `useScrollStop`, `useReveal`).
- Functions & variables: `camelCase`.
- Constants: `UPPER_SNAKE_CASE`.
- Booleans: prefix with `is`, `has`, or `can`.
- Comments: explain _why_, never _what_. No dead code, no `console.log`, no `any`.

## Source of Truth & Copy Rules

- `docs/resume.pdf` is the single source of truth for personal facts, dates, metrics, roles, skills, and education.
- `public/resume.pdf` is the local downloadable resume unless an external Drive URL is configured in `src/content/profile.ts`.
- Never invent skills, metrics, clients, testimonials, years of experience, or project outcomes. Omit unconfirmed optional links cleanly with zero placeholder copy.
- Do not use emoji as icons, stock/AI-generated photos, fake terminal windows, animated counters, typewriter effects, or generic fluff phrases.

## Quality Gates

Before committing or finishing work, verify zero errors/warnings across:

- `npm run format:check` (Prettier)
- `npm run lint` (ESLint with `strictTypeChecked`)
- `npm run typecheck` (`tsc -b`)
- `npm run build` (client build + SSR build + prerender + SEO asset generation)
