import { toFumadocsSource } from "@fumadocs/astro/source";
import { getCollection } from "astro:content";
import { llms, loader } from "fumadocs-core/source";
import { lucideIconsPlugin } from "fumadocs-core/source/plugins/lucide-icons";

export const source = loader(
  toFumadocsSource(await getCollection("docs"), await getCollection("meta")),
  {
    baseUrl: "/",
    plugins: [lucideIconsPlugin()],
  },
);

export const docsLlms = llms(source, {
  renderPage: async (page) => {
    const text = await page.data.getText("processed");

    return `# ${page.data.title} (${page.url})\n\n${text}`;
  },
});
