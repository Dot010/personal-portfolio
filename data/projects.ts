import type { Project } from "@/types";

const screenshot = (url: string) =>
  `https://api.microlink.io?url=${url}&screenshot=true&meta=false&embed=screenshot.url`;


export const projects: Project[] = [
  {
    group: "selected",
    num: "01",
    category: "Full-Stack",
    title: "Balcão",
    description:
      "A mini ERP for neighborhood grocery stores: barcode checkout, self-checkout kiosk with 18+ verification, stock, e-invoice import, store credit, owner dashboard and background reports.",
    summary: "Django · DRF · React · PostgreSQL",
    kind: "Full-Stack web app",
    stack: [
      { name: "Python" },
      { name: "Django" },
      { name: "Django REST Framework" },
      { name: "PostgreSQL" },
      { name: "Celery" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Playwright" },
    ],
    image: screenshot("https://mini-erp-lemon.vercel.app/login"),
    live: "https://mini-erp-lemon.vercel.app",
    github: "https://github.com/Dot010/mini-erp-mercadinho",
    role: "Solo — design & full-stack",
    status: "Live",
    highlights: [
      "244 back-end tests (97% coverage), CI and continuous deployment",
      "Pix with an HMAC-signed, idempotent webhook (Mercado Pago)",
      "Stock that never goes negative: row locks inside transactions",
    ],
  },
    {
    group: "selected",
    num: "02",
    category: "Full-Stack",
    title: "SelfCheckApp",
    description:
      "Self-ordering system for a fictional açaí shop: customers build their bowl with a 3D preview and pay with Pix or card, the kitchen runs a live order board and a TV screen calls the numbers.",
    summary: "Next.js · Prisma · Stripe · three.js",
    kind: "Full-Stack web app",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Prisma ORM" },
      { name: "PostgreSQL" },
      { name: "Stripe" },
      { name: "three.js" },
      { name: "Playwright" },
    ],
    image: screenshot("https://self-check-app.vercel.app/tigela"),
    live: "https://self-check-app.vercel.app/tigela",
    github: "https://github.com/Dot010/SelfCheckApp",
    role: "Solo — design & full-stack",
    status: "Live",
    highlights: [
      "Stripe Checkout with an idempotent webhook (Pix, card, boleto)",
      "Kitchen board, TV pickup screen and kiosk mode",
      "Unit + end-to-end tests running on GitHub Actions",
    ],
  },
  {
    group: "selected",
    num: "03",
    category: "Frontend",
    title: "Bean Scene",
    description:
      "Landing page for an artisan coffee brand, with scroll-driven animations and an immersive hero.",
    summary: "Next.js · Tailwind · GSAP",
    kind: "Landing page",
    stack: [{ name: "Next.js" }, { name: "TypeScript" }, { name: "Tailwind CSS" }, { name: "GSAP" }],
    image: screenshot("https://bean-scene-coffee-ten.vercel.app/"),
    live: "https://bean-scene-coffee-ten.vercel.app/",
    github: "https://github.com/Dot010/bean-scene-coffee",
    role: "Solo — front-end",
    status: "Live",
    highlights: ["Scroll animations with GSAP", "Modular sections (navbar, hero, experience canvas)", "Responsive, mobile to desktop"],
  },
  {
    group: "selected",
    num: "04",
    category: "Frontend",
    title: "Disney+ Clone",
    description:
      "A responsive clone of the Disney+ landing page, built to practise mobile-first layout and build tooling.",
    summary: "Sass · Gulp",
    kind: "Landing page study",
    stack: [{ name: "HTML5" }, { name: "CSS3" }, { name: "Sass" }, { name: "JavaScript" }, { name: "Gulp" }],
    image: screenshot("https://clone-disney-plus-tau-two.vercel.app/"),
    live: "https://clone-disney-plus-tau-two.vercel.app/",
    github: "https://github.com/Dot010/CloneDisneyPlus",
    role: "Solo — front-end",
    status: "Live",
    highlights: ["Mobile-first layout", "Modular Sass styles", "Gulp build automation"],
  },
  {
    group: "lab",
    num: "L-01",
    category: "Full-Stack",
    title: "PsyCare",
    description:
      "Mental health companion: mood, journal, habits, guided breathing and a safety plan, plus a clinician area that only sees what the patient chooses to share. The Django back-end is in progress.",
    summary: "Next.js · three.js · Vitest · Django",
    kind: "Full-Stack web app",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "shadcn/ui" },
      { name: "three.js" },
      { name: "GSAP" },
      { name: "Vitest" },
      { name: "Django" },
    ],
    image: screenshot("https://psycare-seven.vercel.app/dashboard/home/"),
    live: "https://psycare-seven.vercel.app",
    github: "https://github.com/Dot010/PsyCare",
    role: "Solo — design & full-stack",
    status: "In development",
    highlights: ["3D island where each daily care waters the garden", "Clinician area with separate records and consent-based sharing", "Front-end tested with Vitest and CI on GitHub Actions"],
    tag: "in development",
  },{
group: "lab",
    num: "L-02",
    category: "Frontend",
    title: "eFoods",
    description:
      "Restaurant delivery app: browse restaurants, open the menu, add dishes to the cart and check out in steps — delivery, then payment — against a real API.",
    summary: "React · Redux Toolkit · RTK Query",
    kind: "Front-end study (EBAC)",
    stack: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "Redux Toolkit" },
      { name: "RTK Query" },
      { name: "Styled Components" },
      { name: "Formik + Yup" },
    ],
    image: screenshot("https://efoods-chi.vercel.app/"),
    live: "https://efoods-chi.vercel.app",
    github: "https://github.com/Dot010/Efoods",
  role: "Solo — front-end",
    status: "Live",
    highlights: [
      "Data fetched and cached with RTK Query",
      "Cart and checkout steps in a Redux slice",
      "Delivery and card forms validated with Formik + Yup",
    ],
    tag: "study",
  },
  
];

export const selectedWork = projects.filter((p) => p.group === "selected");
export const labProjects = projects.filter((p) => p.group === "lab");
export const junkyard = projects.filter((p) => p.group === "junk");
