# Eliya Cohen — Portfolio

[![CI](https://github.com/Eliya25/eliya-portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Eliya25/eliya-portfolio/actions/workflows/ci.yml)

Professional portfolio for Eliya Cohen, a Backend Engineer & Development Team Lead. It presents deployed projects through the problems they solve, their architecture, testing strategy, and engineering trade-offs.

- [Live Portfolio](https://eliya-portfolio.vercel.app)
- [Case Study: VM Monitor](https://eliya-portfolio.vercel.app/projects/vm-monitor)
- [Case Study: Atelier](https://eliya-portfolio.vercel.app/projects/atelier)
- [Case Study: Lumière](https://eliya-portfolio.vercel.app/projects/lumiere)
- [GitHub Profile](https://github.com/Eliya25)

![Eliya Cohen portfolio home page showing the hero and the request trace](docs/assets/portfolio-home.png)

## Overview

The portfolio uses the Next.js App Router and primarily renders with React Server Components. Engineering case studies are authored in MDX, while Zod validates project frontmatter during tests and production builds. Project pages, static parameters, metadata, and sitemap entries are all generated from the same content source. GitHub Actions validates each change, and Vercel publishes the site.

## Key Features

- Home, Projects, About, and project detail pages
- MDX engineering case studies with Zod-validated metadata
- Static project generation from a shared content source
- A home page built around a request trace of an Atelier checkout, showing which component owns each step
- Project rows with a cover image, the decisions that keep each system correct, and demo and repository links
- Case study table of contents with stable, unique heading anchors
- Light and dark themes
- One CSS-only animation, the trace drawing itself on load, disabled for reduced-motion preferences
- Responsive and accessible layouts
- SEO metadata, per-project Open Graph images, schema.org structured data, sitemap, and robots configuration
- Content Security Policy and other security headers on every route
- Unit and end-to-end testing
- GitHub Actions CI validation and Vercel deployment

## Featured Projects

### VM Monitor — Server Monitoring With Its Own Storage Engine

VM Monitor watches Linux servers in real time, from a Python agent on each machine to a TypeScript LSM storage engine with a compressed time-series layer. The engine survives `kill -9` without losing an acknowledged write, PostgreSQL keeps the public demo away from private servers, and alerts name the processes behind a spike.

- [Read the Case Study](https://eliya-portfolio.vercel.app/projects/vm-monitor)
- [Open the Live Demo](https://vm1.tail0c4f29.ts.net) (a preview with simulated servers; VM Monitor is self-hosted, so each user runs it on their own VM)

### Atelier — Luxury Fashion Store

Atelier is a full-stack store with Stripe Checkout, stock reservation, and an admin area. Row locks, an idempotent webhook, and a tested payment state machine keep stock, orders, and payments consistent when buyers race for the last item.

- [Read the Case Study](https://eliya-portfolio.vercel.app/projects/atelier)
- [Open the Live Demo](https://atelier-store-silk.vercel.app)

### Lumière — AI Movie Concierge

Lumière turns natural-language movie preferences into structured recommendations, then enriches them with catalogue data while isolating external-provider failures.

- [Read the Case Study](https://eliya-portfolio.vercel.app/projects/lumiere)
- [Open the Live Demo](https://lumiere-ai-movie-concierge.vercel.app)
- [View the Lumière Repository](https://github.com/Eliya25/lumiere-ai-movie-concierge)

## Technology Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- MDX
- Zod
- Vitest
- Playwright with axe-core
- GitHub Actions
- Vercel

## Architecture

- The App Router defines pages, static project routes, and route-specific metadata.
- Server Components are the default. Client Components are limited to browser-only behavior: the theme toggle and the Next.js error boundary. The page ships no animation library.
- The design uses Archivo, with its width axis for headings, and IBM Plex Mono only for technical detail. Each kind of component in a request (app, Postgres, external service, waiting) has its own colour, which carries meaning in the trace and is not used as decoration.
- Project frontmatter can list up to three `highlights`: the decisions that keep the system correct, shown on project cards and case study pages.
- `src/content/projects/*.mdx` is the source of truth for project content.
- A server-only loader reads each MDX file and validates its frontmatter with Zod.
- The project index, static parameters, project metadata, and sitemap are derived from the same validated project model.
- A safe MDX policy rejects imports, exports, JavaScript expressions (including expression and spread attributes on components), and components outside a small allowlist.
- The table of contents and the rendered heading anchors are both derived from the parsed MDX tree, so they always agree.
- Project pages are published as articles with their own cover image for social cards, and carry schema.org `TechArticle` data. The home page describes the owner as a schema.org `Person`.
- `next.config.ts` sends a Content Security Policy, HSTS, and related security headers on every route. Because pages are statically generated, scripts are allowed inline; external scripts, frames, plugins, and form targets are blocked.

## Repository Structure

```text
.github/workflows/      GitHub Actions CI
docs/                   Quality documentation and README assets
public/                 Static project media
src/app/                App Router pages, metadata, sitemap, and robots
src/components/         Home, layout, project, SEO, and theme components
src/content/projects/   MDX project case studies
src/lib/                Shared profile, metadata, structured data, and site configuration
src/lib/content/        Project schema, loader, anchors, and MDX safety
tests/e2e/              Playwright journeys and quality checks
```

## Getting Started

The repository declares pnpm `11.24.0` as its package manager and Node.js 24 as its runtime. [`.nvmrc`](.nvmrc) is the single source for the Node version: CI reads it, and `engines` in `package.json` tells Vercel the same major version.

```bash
git clone https://github.com/Eliya25/eliya-portfolio.git
cd eliya-portfolio
pnpm install
pnpm dev
```

Open <http://localhost:3000>. No environment variable is required for local development; the application has a documented default site URL. To verify an optimized build:

```bash
pnpm build
pnpm start
```

## Available Scripts

| Command             | Purpose                                       |
| ------------------- | --------------------------------------------- |
| `pnpm dev`          | Start the local Next.js development server    |
| `pnpm build`        | Create an optimized production build          |
| `pnpm start`        | Serve the production build                    |
| `pnpm lint`         | Run ESLint                                    |
| `pnpm format`       | Format supported files with Prettier          |
| `pnpm format:check` | Check formatting without rewriting files      |
| `pnpm type-check`   | Run TypeScript checking without emitting code |
| `pnpm test`         | Run the Vitest suite                          |
| `pnpm e2e`          | Run Playwright end-to-end tests               |

Install Chromium once before running E2E locally:

```bash
pnpm exec playwright install chromium
```

## Adding a Project

1. Create `src/content/projects/<slug>.mdx`.
2. Add frontmatter that matches the [project schema](src/lib/content/project-schema.ts).
3. Keep the frontmatter `slug` identical to the filename.
4. Add an optional cover or gallery only through the image structure defined by the schema, with local media under `public/images/projects/<slug>/`.
5. Write the engineering case study in the MDX body using Markdown and approved project components.
6. Run `pnpm test` and `pnpm build`.

The Projects index, project route, static parameters, metadata, and sitemap update automatically. Invalid metadata, an empty body, unsafe MDX, or a filename/slug mismatch fails validation.

## Testing and Quality

The quality gates cover:

- ESLint, Prettier, and strict TypeScript checking
- `pnpm audit` with no known vulnerabilities
- Vitest tests for schemas, content loading, safe MDX, anchor IDs, structured data, and site URLs
- Next.js production builds
- Playwright journeys and internal-link validation
- Security headers, a Content Security Policy that every route renders under without violations, structured data, and per-project social images
- axe WCAG A/AA accessibility checks in the light and dark themes, on every project the content folder holds
- The theme toggle exposes its state with `aria-pressed` and remembers the choice
- Keyboard focus order and horizontal overflow
- Responsive coverage at 320px, 375px, 768px, and 1440px

The current repository state passes 31 unit tests and 15 Playwright tests. Counts may change as the project evolves. See the [quality report](docs/quality-report.md) for the latest verified audit, including Lighthouse lab measurements.

## CI and Deployment

The [CI workflow](.github/workflows/ci.yml) runs dependency installation, an audit of production dependencies that fails on high or critical advisories, linting, formatting checks, TypeScript checks, unit tests, a production build, Chromium installation, and deterministic Playwright E2E tests.

[Dependabot](.github/dependabot.yml) opens weekly pull requests for npm packages and GitHub Actions, with minor and patch updates grouped into one pull request.

Vercel is connected to GitHub and publishes the portfolio independently of the CI workflow. `NEXT_PUBLIC_SITE_URL` supplies the production origin used for absolute canonical, Open Graph, sitemap, and robots URLs. GitHub Actions validates the repository; it does not promote or approve production releases.

The portfolio is complete and can grow with additional source-backed case studies over time.
