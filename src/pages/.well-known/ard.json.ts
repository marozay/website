import type { APIRoute } from "astro";
import { buildCatalog } from "@/lib/catalog";

export const GET: APIRoute = async () => {
  const origin = (import.meta.env.SITE ?? "https://egormorozov.dev").replace(/\/$/, "");
  const catalog = await buildCatalog(origin);

  return new Response(JSON.stringify(catalog, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
