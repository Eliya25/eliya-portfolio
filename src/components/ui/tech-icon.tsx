import {
  siDocker,
  siExpress,
  siFastapi,
  siGithubactions,
  siGooglegemini,
  siLangchain,
  siNextdotjs,
  siNodedotjs,
  siOpenrouter,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siVitest,
  siZod,
  type SimpleIcon,
} from "simple-icons";

const icons: Record<string, SimpleIcon> = {
  "Node.js": siNodedotjs,
  TypeScript: siTypescript,
  Express: siExpress,
  Python: siPython,
  FastAPI: siFastapi,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  Gemini: siGooglegemini,
  LangChain: siLangchain,
  OpenRouter: siOpenrouter,
  React: siReact,
  "Next.js": siNextdotjs,
  Vite: siVite,
  "Tailwind CSS": siTailwindcss,
  Docker: siDocker,
  "GitHub Actions": siGithubactions,
  Vercel: siVercel,
  Zod: siZod,
  Vitest: siVitest,
};

/** Brand colours this dark read badly on either theme fall back to the text colour. */
function isTooDark(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70;
}

export function hasTechIcon(name: string) {
  return name in icons;
}

/** A decorative logo for a technology, or nothing if there is none. */
export function TechIcon({ name }: { name: string }) {
  const icon = icons[name];
  if (!icon) return null;

  return (
    <svg
      className="tech-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill={isTooDark(icon.hex) ? "currentColor" : `#${icon.hex}`}
    >
      <path d={icon.path} />
    </svg>
  );
}
