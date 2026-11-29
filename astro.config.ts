import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://egormorozov.dev",

  integrations: [
    mdx(),
    // Skip the 404 page and raw .md endpoints; only HTML pages belong in the sitemap.
    sitemap({ filter: (page) => !page.includes("/404") && !page.endsWith(".md") }),
  ],

  // Default github-dark comments fail AA on our background; the high-contrast variant passes.
  markdown: {
    shikiConfig: { theme: "github-dark-high-contrast" },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      weights: [400, 500, 600, 700],
      styles: ["normal"],
      subsets: ["latin"],
    },
  ],
});
