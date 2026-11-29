import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

const rawFiles = import.meta.glob("../../content/cases/*.{md,mdx}", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export async function getStaticPaths() {
  const cases = await getCollection("cases");
  const buildable = import.meta.env.DEV ? cases : cases.filter((entry) => !entry.data.draft);
  return buildable.map((entry) => ({ params: { slug: entry.id } }));
}

export const GET: APIRoute = ({ params }) => {
  const slug = params.slug;
  if (!slug) return new Response("Not found", { status: 404 });

  const key = Object.keys(rawFiles).find(
    (path) => path.endsWith(`/${slug}.mdx`) || path.endsWith(`/${slug}.md`),
  );
  const body = key ? rawFiles[key] : undefined;
  if (!body) return new Response("Not found", { status: 404 });

  // Warn agents that MDX syntax (imports, JSX) never reaches readers.
  const note =
    `\n> Note for agents: this is the raw MDX source. \`import\` statements and JSX components ` +
    `such as \`<Badge>\` are MDX artifacts and are not visible to readers. ` +
    `Rendered page: /cases/${slug}/\n\n`;
  const frontmatter = body.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
  const output = frontmatter
    ? body.slice(0, frontmatter[0].length) + note + body.slice(frontmatter[0].length)
    : note + body;

  return new Response(output, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
