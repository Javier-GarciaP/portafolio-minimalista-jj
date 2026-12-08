import type { APIRoute } from "astro";
import { PROJECTS } from "@/data/projects";

export const prerender = true;

function buildUrlEntry(site: URL, esPath: string, enPath: string, priority: string): string {
  const esUrl = new URL(esPath, site).toString();
  const enUrl = new URL(enPath, site).toString();

  return [esUrl, enUrl]
    .map(
      (loc) => `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${esUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${esUrl}" />
    <priority>${priority}</priority>
  </url>`
    )
    .join("\n");
}

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL("https://portafolio-minimalista-jj.vercel.app");

  const entries = [
    buildUrlEntry(baseUrl, "/", "/en/", "1.0"),
    ...PROJECTS.map((project) =>
      buildUrlEntry(
        baseUrl,
        `/proyectos/${project.slug}`,
        `/en/proyectos/${project.slug}`,
        "0.8"
      )
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
