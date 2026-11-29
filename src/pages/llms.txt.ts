import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { projects } from "@/data/projects";
import { technologies } from "@/data/technologies";

const stripHtml = (value: string): string => value.replace(/<[^>]+>/g, "");

export const GET: APIRoute = async () => {
  const site = (import.meta.env.SITE ?? "https://egormorozov.dev").replace(/\/$/, "");

  const focus = Object.values(technologies)
    .filter((tech) => tech.tier === "primary")
    .map((tech) => tech.title)
    .join(", ");

  const experience = Object.values(projects)
    .sort((a, b) => (a.startDate < b.startDate ? 1 : -1))
    .map(
      (project) =>
        `- ${project.title} (${project.startDate} – ${project.endDate ?? "present"}): ${stripHtml(project.fullDescription)}`,
    );

  const cases = (await getCollection("cases", (entry) => !entry.data.draft)).sort(
    (a, b) => a.data.order - b.data.order,
  );

  const caseLines = cases.map(
    (entry) =>
      `- [${entry.data.title}](${site}/cases/${entry.id}/): ${entry.data.summary}\n  - Raw source: ${site}/cases/${entry.id}.md`,
  );

  const body = `# Egor Morozov — Fullstack Developer

> Fullstack developer based in UTC+3 (remote). Focus: ${focus}. Ships product end to end. Open to fullstack roles and consulting.

## Profile

- Role: Fullstack Developer
- Location: Remote, UTC+3
- Availability: open to fullstack roles, consulting, code reviews, side projects
- Languages: TypeScript, Python
- English: B1

## Focus stack

${focus}

## Experience

${experience.join("\n")}

## Cases

In-depth write-ups with context, decisions, and trade-offs.

${caseLines.join("\n")}

## Site

- [Story](${site}/#story): roles, dates, and outcomes
- [Stack](${site}/#stack): tools grouped by how often they are used
- [About](${site}/#about): background, approach, and quick facts
- [Contact](${site}/#contact): email and Telegram

## Profiles

- [GitHub](https://github.com/marozay): source of this site and other projects
- [Telegram](https://t.me/marozay): fastest reply
- [Email](mailto:egor.morozov.dev@gmail.com): egor.morozov.dev@gmail.com

## Machine-readable

- [sitemap](${site}/sitemap-index.xml)
- [ard.json](${site}/.well-known/ard.json): agentic resource catalog
- [ai-catalog.json](${site}/ai-catalog.json): agent resource index
- [robots.txt](${site}/robots.txt)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
