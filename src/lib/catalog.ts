import { getCollection } from "astro:content";

export interface CatalogEntry {
  id: string;
  type: "case-study" | "design-notes";
  title: string;
  description: string;
  url: string;
  markdownUrl: string;
}

export interface Catalog {
  specVersion: string;
  host: { displayName: string; documentationUrl: string };
  entries: CatalogEntry[];
}

export async function buildCatalog(origin: string): Promise<Catalog> {
  const cases = (await getCollection("cases", (entry) => !entry.data.draft)).sort(
    (a, b) => a.data.order - b.data.order,
  );

  return {
    specVersion: "1.0",
    host: {
      displayName: "Egor Morozov",
      documentationUrl: `${origin}/llms.txt`,
    },
    entries: cases.map((entry) => ({
      id: entry.id,
      type: entry.data.kind === "notes" ? "design-notes" : "case-study",
      title: entry.data.title,
      description: entry.data.summary,
      url: `${origin}/cases/${entry.id}/`,
      markdownUrl: `${origin}/cases/${entry.id}.md`,
    })),
  };
}
