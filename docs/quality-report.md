# Portfolio quality report

Audit date: 2026-12-12

Scope: a local production build (`pnpm build && pnpm start`) of the redesign: the request-trace home page, the new type and colour system, and the removal of GSAP. The production smoke test at the end of this report was run the same day against the deployment that preceded the redesign.

## Automated validation

- ESLint: passed
- Prettier check: passed
- TypeScript check: passed
- `pnpm audit`: no known vulnerabilities
- Vitest: 31 tests passed
- Next.js production build: passed; all public routes generated
- Playwright: 15 tests passed in Chromium
- GitHub Actions: production dependency audit, lint, formatting, type-check, unit tests, build, and deterministic E2E

The Playwright suite covers Home → Projects → Lumière, verified external link targets without navigating to them, important internal-link responses, keyboard focus order, horizontal overflow, axe WCAG A/AA checks in both themes, the theme toggle's pressed state and persistence, the request trace finishing its animation, the security headers, rendering every route under the Content Security Policy without a violation, schema.org structured data, and each case study's own Open Graph image.

## Accessibility and responsive review

The public routes `/`, `/about`, `/projects`, `/projects/lumiere`, and `/projects/atelier` are checked automatically at 320px, 375px, 768px, and 1440px in the light theme, and at the default desktop size in the dark theme.

- axe reported no WCAG 2 A/AA or WCAG 2.1 A/AA violations in any of those runs, including automated color-contrast checks.
- No horizontal overflow was detected at any tested viewport.
- Skip-link and primary navigation focus follow a logical order.
- The only animation is the request trace drawing itself on load. It is CSS-only, never hides text, and is disabled along with smooth scrolling for reduced-motion preferences.
- The trace does not rely on colour alone: every step names its owner in text, and a legend repeats the colour key.
- Project cover images on cards are decorative, because the linked heading next to them carries the name; case study covers and figures have descriptive alternative text. The silent Lumière walkthrough video has an explicit accessible label.

This is an automated and code-level review, not a certification or a substitute for testing with a range of assistive-technology users.

## Lighthouse lab results

Lighthouse 13.8 was run twice per route against the local production build in headless Chromium, with its default mobile emulation and throttling. The second run is reported; the first matched it except for one Lumière run that failed to load. The previous column is the 2026-12-11 run, before the redesign, when GSAP still hid the hero until its bundle ran.

| Route   | Performance (previous) | Accessibility | Best practices | SEO | LCP (previous) | CLS |
| ------- | ---------------------: | ------------: | -------------: | --: | -------------: | --: |
| Home    |               100 (91) |           100 |            100 | 100 |  0.8 s (3.4 s) |   0 |
| Lumière |               100 (90) |           100 |            100 | 100 |  1.1 s (3.6 s) |   0 |
| Atelier |               100 (93) |           100 |            100 | 100 |  1.4 s (3.1 s) |   0 |

The headline is now the largest element on the home page and is painted with the first frame, and the pages no longer load an animation library.

These are lab measurements and can vary with network, CPU, cache, and deployment conditions. They are not field Core Web Vitals, which require real-user data such as Vercel Speed Insights.

## Last production smoke test (2026-12-12)

Production deployment `94tPcqsBKBjGAYwsmpgFzWpeVrLK`, commit `de468ef`: the security headers and structured data, before the redesign. Repeat this after the redesign is deployed.

- `/`, `/about`, `/projects`, `/projects/lumiere`, and `/projects/atelier` returned HTTP 200 HTML; an unknown path returned 404.
- `/sitemap.xml` (`application/xml`), `/robots.txt` (`text/plain`), `/opengraph-image` (`image/png`), and the project images returned HTTP 200.
- Every route sent the Content Security Policy, HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, COOP, and `Permissions-Policy` headers, and no `X-Powered-By`.
- Each case study exposed its own `og:image`, `og:type=article`, and `TechArticle` data; the home page exposed `Person` and `WebSite` data.
- In Chromium, no route logged a console error or a Content Security Policy violation, no image was broken, and the external Lumière video loaded fully.
