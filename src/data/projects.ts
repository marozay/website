import type { Project } from "./projects.types";
import { technologies } from "./technologies";
import type { Technology, TechnologyType } from "./technologies.types";

/** Single source for engagements. */
export const allProjects = {
  freelance: {
    title: "Freelance",
    role: "Fullstack",
    shortDescription:
      "Client work across many projects; highlights include a 40k-user launchpad and a Binance trading bot.",
    fullDescription:
      "Independent client work across many projects — Telegram bots, landing pages, and Mini Apps. Two highlights: with a backend developer, a launchpad with interactive 3D and a realtime pay chat that held a <strong>40k-user spike</strong> on launch; and a Binance trading bot, where the API had no stop-loss order, so I found a workaround and shipped it.",
    startDate: "2021-09",
    endDate: "2023-03",
    images: [
      {
        file: "freelance/trading-school.png",
        alt: "Landing page for a trading school with a chalkboard illustration",
      },
      {
        file: "freelance/signals-landing.png",
        alt: "Landing page for a Telegram signals service with a price chart",
      },
      {
        file: "freelance/tap-to-earn.png",
        alt: "Tap-to-earn game screen with an owl character and coin balance",
      },
    ],
    stack: [
      technologies.python,
      technologies.node,
      technologies.vanillaJsTs,
      technologies.react,
      technologies.nextjs,
      technologies.sqlite,
      technologies.postgres,
      technologies.mui,
    ],
  },
  cryptoSofters: {
    title: "Crypto Softers",
    role: "Frontend & Telegram bots",
    shortDescription:
      "Marketplace for crypto automation tools; frontend and Telegram bots under code review.",
    fullDescription:
      "First team role. Worked on a marketplace for crypto automation tools (trading bots, whitelist tooling), owning the <strong>frontend</strong> and <strong>Telegram bots</strong> under strict senior code review. When Vitrinagram started, I moved to part-time here and ran both in parallel. First hands-on Web3 delivery.",
    startDate: "2023-03",
    endDate: "2024-04",
    images: [
      {
        file: "crypto-softers/landing.png",
        alt: "Landing page with prize draws, API access and liquidity pool sections",
      },
      {
        file: "crypto-softers/menu.png",
        alt: "App menu with market, liquidity and account sections",
      },
      {
        file: "crypto-softers/market.png",
        alt: "Marketplace listing with expected profit and purchase options",
      },
      {
        file: "crypto-softers/profile.png",
        alt: "User profile with two-factor authentication, referral link and balances",
      },
    ],
    stack: [
      technologies.react,
      technologies.shadcnRadix,
      technologies.tailwind,
      technologies.openapi,
      technologies.web3,
      technologies.python,
      technologies.reactQuery,
    ],
  },
  vitrinagram: {
    title: "Vitrinagram",
    role: "Integrations → Frontend → Product",
    shortDescription:
      "Store builder running in web and Telegram Mini Apps; integrations, then frontend and product.",
    fullDescription:
      "E-commerce store builder where every store ran in both <strong>web</strong> and <strong>Telegram Mini Apps</strong>. Started on integrations (delivery, payments, third-party CRM), then took over the frontend, the landing page, and the store product itself. As the team shrank, I absorbed their responsibilities to keep delivery going.",
    startDate: "2023-09",
    endDate: "2024-11",
    images: [
      {
        file: "vitrinagram/builder.png",
        alt: "Store builder with colour settings and a live phone preview",
      },
      {
        file: "vitrinagram/dashboard.png",
        alt: "Merchant dashboard with orders, revenue and stock counters",
      },
      {
        file: "vitrinagram/catalogue.png",
        alt: "Product catalogue table with stock, prices and article numbers",
      },
      {
        file: "vitrinagram/customers.png",
        alt: "Customer list with purchase history and referral statistics",
      },
      {
        file: "vitrinagram/orders.png",
        alt: "Order list with items, delivery method and order totals",
      },
      {
        file: "vitrinagram/delivery.png",
        alt: "Delivery settings with six connected carriers",
      },
    ],
    stack: [
      technologies.react,
      technologies.scss,
      technologies.tailwind,
      technologies.postgres,
      technologies.redis,
      technologies.python,
      technologies.node,
      technologies.tanstack,
    ],
  },
  tendersAi: {
    title: "Tenders AI",
    role: "Lead Frontend",
    shortDescription:
      "Lead frontend (team 5–9): platform, notifications service, and an NER pipeline for specs.",
    fullDescription:
      "Led the frontend in a <strong>5–9 person team</strong> with two frontend engineers. Shipped the landing page, the platform, a notifications service, and an <strong>NER pipeline</strong> that extracted product specs from raw text into structured formats.",
    startDate: "2024-11",
    endDate: "2025-11",
    images: [],
    stack: [
      technologies.react,
      technologies.tailwind,
      technologies.baseui,
      technologies.python,
      technologies.spacy,
      technologies.mongo,
      technologies.postgres,
      technologies.tanstack,
    ],
  },
  helloClient: {
    title: "HelloClient",
    role: "Fullstack",
    shortDescription: "End-to-end feature work on a large product. Under NDA.",
    fullDescription:
      "End-to-end feature development on a large, mature product: shipping features while keeping quality strict and the existing codebase stable. Details under <strong>NDA</strong>.",
    startDate: "2025-11",
    endDate: null,
    images: [],
    stack: [],
  },
} satisfies Record<string, Omit<Project, "id">>;

/** Complete projects map, each value has `id` mirrored from key. */
export const projects: Record<string, Project> = Object.fromEntries(
  Object.entries(allProjects).map(([id, proj]) => [id, { ...proj, id: id }]),
);

interface TechnologyGroupStats {
  technologyType: TechnologyType;
  technologies: {
    technology: Technology;
    projectsCount: number;
  }[];
}

export function getGroupedTechnologyStats(): TechnologyGroupStats[] {
  const projectValues = Object.values(projects);
  const technologyValues = Object.values(technologies);
  const uniqueGroups = new Set(technologyValues.map((tech) => tech.type));

  return [...uniqueGroups].map((techType) => ({
    technologyType: techType,
    technologies: technologyValues
      .filter((tech) => tech.type === techType)
      .map((tech) => {
        let projectsCount = 0;
        for (const project of projectValues) {
          if (project.stack.find((stack) => stack.id === tech.id)) {
            projectsCount += 1;
          }
        }
        return {
          technology: tech,
          projectsCount: projectsCount,
        };
      }),
  }));
}
