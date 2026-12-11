# Portfolio quality report

Audit date: 2026-12-11

Scope: a local production build (`pnpm build && pnpm start`) of the repository after the dependency security upgrade, the content-pipeline fixes, and the addition of security headers and structured data. The production deployment was not re-audited on this date; the last production smoke test is recorded at the end of this report.

## Automated validation

- ESLint: passed
- Prettier check: passed
- TypeScript check: passed
- `pnpm audit`: no known vulnerabilities
- Vitest: 30 tests passed
- Next.js production build: passed; all public routes generated
- Playwright: 12 tests passed in Chromium
- GitHub Actions: lint, formatting, type-check, unit tests, build, and deterministic E2E

The Playwright suite covers Home → Projects → Lumière, verified external link targets without navigating to them, important internal-link responses, keyboard focus order, horizontal overflow, axe WCAG A/AA checks, the security headers, rendering every route under the Content Security Policy without a violation, schema.org structured data, and each case study's own Open Graph image.

## Accessibility and responsive review

The public routes `/`, `/about`, `/projects`, `/projects/lumiere`, and `/projects/atelier` are checked automatically at 320px, 375px, 768px, and 1440px.

- axe reported no WCAG 2 A/AA or WCAG 2.1 A/AA violations in those routes and viewports in the light theme, including automated color-contrast checks.
- A separate axe run in the dark theme on `/`, `/about`, and `/projects/atelier` also reported no violations.
- No horizontal overflow was detected at any tested viewport.
- Skip-link and primary navigation focus follow a logical order.
- Reduced-motion preferences disable the GSAP entrance and scroll animations and smooth scrolling.
- Project images have descriptive alternative text, and the silent Lumière walkthrough video has an explicit accessible label.

The automated E2E checks run with reduced motion so that axe audits the settled layout. The animated path is not covered by an automated accessibility check.

This is an automated and code-level review, not a certification or a substitute for testing with a range of assistive-technology users.

## Lighthouse lab results

Lighthouse 13.8 was run once per route against the local production build in headless Chromium, with its default mobile emulation and throttling. The August column is the previous audit, taken before the Atelier case study and the GSAP animations were added.

| Route   | Performance (Aug) | Accessibility | Best practices | SEO |     LCP (Aug) | CLS |
| ------- | ----------------: | ------------: | -------------: | --: | ------------: | --: |
| Home    |           91 (98) |           100 |            100 | 100 | 3.4 s (2.4 s) |   0 |
| Lumière |           90 (96) |           100 |            96¹ | 100 | 3.6 s (2.8 s) |   0 |
| Atelier |                93 |           100 |            100 | 100 |         3.1 s |   0 |

¹ The only failing best-practices audit was a console error for the external Lumière video, which the audit environment's network policy blocked. It is not expected on a normal connection.

Performance fell by six to seven points and LCP rose by about one second since August. The hero content now starts hidden until the animation bundle runs, which is the most likely cause and the first thing to revisit.

These are lab measurements from one run and can vary with network, CPU, cache, and deployment conditions. They are not field Core Web Vitals, which require real-user data such as Vercel Speed Insights.

## Last production smoke test (2026-08-31)

Production deployment `BhVypLhoK4jjFMCTEpSmRAPAUwoC`, commit `23b1d2636747d0208e0cea46b51f9183f16bb41b`. This predates the Atelier case study, the animations, the security headers, and the structured data, and should be repeated after the next deployment.

The following returned HTTP 200 with the expected content type:

- `/`
- `/about`
- `/projects`
- `/projects/lumiere`
- `/sitemap.xml` (`application/xml`)
- `/robots.txt` (`text/plain`)
- `/images/projects/lumiere/interface.png` (`image/png`)
- `/images/projects/lumiere/poster.jpg` (`image/jpeg`)
- `/opengraph-image` (`image/png`)
- the external Lumière WebM (`video/webm`)

The four HTML routes exposed route-specific titles, canonical URLs, Open Graph metadata, and large Twitter cards. The sitemap and robots output used the configured HTTPS production origin without double slashes. That smoke test found no browser console errors, runtime errors, duplicate IDs, or broken internal links.
