import type { StackLevel } from "@/types";


export const marqueeStack = ["Next.js", "React", "TypeScript", "Python", "Django", "PostgreSQL", "Tailwind", "GSAP", "Three.js"];


export const arsenal: StackLevel[] = [
  {
    level: "Daily",
    items: [
      { name: "React", highlight: true },
      { name: "Next.js", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "Tailwind", highlight: true },
    ],
  },
  {
    level: "Working",
    items: [{ name: "Python" }, { name: "Django" }, { name: "Django REST Framework" }, { name: "PostgreSQL" }, { name: "JavaScript" }, { name: "GSAP" }, { name: "Redux Toolkit" }, { name: "REST APIs" }, { name: "Styled Components" }, { name: "Git" }],
  },
  {
    level: "Familiar",
    items: [{ name: "Playwright" }, { name: "Vitest" }, { name: "Testing Library" }, { name: "Celery" }, { name: "Docker" }, { name: "Prisma" }, { name: "Cypress" }, { name: "Jest" }, { name: "Sass" }, { name: "Vue" }, { name: "Figma" }],
  },
  {
    level: "Learning",
    items: [{ name: "Three.js" }, { name: "SQL" }],
  },
];

export const snakeFoods = arsenal.flatMap((group) => group.items.map((item) => item.name));