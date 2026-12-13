import { readdirSync } from "node:fs";
import path from "node:path";

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const projectRoutes = readdirSync(
  path.join(process.cwd(), "src", "content", "projects"),
)
  .filter((fileName) => fileName.endsWith(".mdx"))
  .map((fileName) => `/projects/${fileName.slice(0, -".mdx".length)}`);
const routes = ["/", "/about", "/projects", ...projectRoutes];
const viewports = [
  { name: "mobile-320", width: 320, height: 800 },
  { name: "mobile-375", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 1000 },
];

test("Home to Lumière exposes the verified project links", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "I build backend systems that stay correct under pressure.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("figure", {
      name: /One checkout in Atelier, my store project, step by step/,
    }),
  ).toBeVisible();

  const seeProjects = page.getByRole("link", { name: "See my projects" });
  await expect(seeProjects).toHaveAttribute("href", "/projects");
  await Promise.all([page.waitForURL(/\/projects$/), seeProjects.click()]);

  const projectCard = page
    .getByRole("article")
    .filter({ hasText: "AI Movie Concierge" });
  await expect(projectCard.locator("img")).toBeVisible();
  await expect(
    projectCard.getByText(
      "Gemini output is validated against a Zod schema before anything uses it",
    ),
  ).toBeVisible();
  await expect(
    projectCard.getByRole("link", { name: "Read the case study" }),
  ).toHaveAttribute("href", "/projects/lumiere");
  await expect(
    projectCard.getByRole("link", { name: /Live demo/ }),
  ).toHaveAttribute("href", "https://lumiere-ai-movie-concierge.vercel.app/");
  await expect(
    projectCard.getByRole("link", { name: /Code on GitHub/ }),
  ).toHaveAttribute(
    "href",
    "https://github.com/Eliya25/lumiere-ai-movie-concierge",
  );

  await projectCard
    .getByRole("heading", { name: /Lumière/ })
    .getByRole("link")
    .click();
  await expect(page).toHaveURL(/\/projects\/lumiere$/);

  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
    "href",
    "https://github.com/Eliya25/lumiere-ai-movie-concierge",
  );
  await expect(main.getByRole("link", { name: /Live demo/ })).toHaveAttribute(
    "href",
    "https://lumiere-ai-movie-concierge.vercel.app/",
  );

  const tableOfContents = page.getByRole("navigation", {
    name: "On this page",
  });
  await tableOfContents
    .getByRole("link", { name: "Architecture", exact: true })
    .click();
  await expect(page).toHaveURL(/#architecture$/);
  await expect(page.locator("#architecture")).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to top" })).toHaveAttribute(
    "href",
    "#case-study-top",
  );
});

test("important internal links resolve successfully", async ({
  page,
  request,
}) => {
  const internalPaths = new Set(routes);

  for (const route of routes) {
    await page.goto(route);
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLAnchorElement).getAttribute("href")),
      );

    for (const href of hrefs) {
      if (href) internalPaths.add(href);
    }
  }

  for (const path of internalPaths) {
    const response = await request.get(path);
    expect(response.status(), `${path} should resolve`).toBeLessThan(400);
  }
});

for (const viewport of viewports) {
  test(`${viewport.name} has no critical accessibility or horizontal overflow issues`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    // Audit the settled layout rather than mid-animation opacity states.
    await page.emulateMedia({ reducedMotion: "reduce" });

    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("main")).toBeVisible();
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
          ),
        )
        .toBe(true);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    }
  });
}

test("keyboard focus follows the primary navigation order", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Eliya Cohen" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Projects", exact: true }),
  ).toBeFocused();
});

test("every link that opens a new tab says so to screen readers", async ({
  page,
}) => {
  for (const route of routes) {
    await page.goto(route);
    const newTabLinks = page.locator('a[target="_blank"]');
    expect(await newTabLinks.count()).toBeGreaterThan(0);

    for (const link of await newTabLinks.all()) {
      await expect(link).toHaveAccessibleName(/\(opens in a new tab\)$/);
      await expect(link).toHaveAttribute("rel", /noreferrer/);
    }
  }
});

test("responses carry the security headers", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();

  expect(headers["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(headers["content-security-policy"]).toContain("object-src 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("pages render under the content security policy without violations", async ({
  page,
}) => {
  const violations: string[] = [];
  page.on("console", (message) => {
    if (/Content Security Policy/i.test(message.text())) {
      violations.push(message.text());
    }
  });

  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
  }

  expect(violations).toEqual([]);
});

async function readStructuredData(page: import("@playwright/test").Page) {
  return page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts.map((script) => JSON.parse(script.textContent ?? "null")),
    );
}

test("home page describes the person and website", async ({ page }) => {
  await page.goto("/");
  const types = (await readStructuredData(page)).map((item) => item["@type"]);

  expect(types).toEqual(expect.arrayContaining(["Person", "WebSite"]));
});

for (const { slug, cover } of [
  { slug: "lumiere", cover: "/images/projects/lumiere/poster.jpg" },
  { slug: "atelier", cover: "/images/projects/atelier/home.jpg" },
]) {
  test(`${slug} case study exposes its own social image and article data`, async ({
    page,
  }) => {
    await page.goto(`/projects/${slug}`);

    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      "content",
      "article",
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      new RegExp(`${cover.replaceAll(".", "\\.")}$`),
    );

    const [article] = await readStructuredData(page);
    expect(article).toMatchObject({
      "@type": "TechArticle",
      url: expect.stringMatching(new RegExp(`/projects/${slug}$`)),
    });
  });
}

test("the theme toggle reports its state and remembers the choice", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  const toggle = page.getByRole("button", { name: "Dark theme" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");

  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
});

test("the dark theme has no accessibility violations", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });

  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  }
});

test("the request trace finishes drawing when motion is allowed", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const bars = page.locator(".trace-bar");
  await expect(bars).toHaveCount(7);
  await expect
    .poll(() =>
      bars.evaluateAll((elements) =>
        elements.every((bar) =>
          bar
            .getAnimations()
            .every((animation) => animation.playState === "finished"),
        ),
      ),
    )
    .toBe(true);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
