import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { GUIDES } from "./guides/_data";

const baseUrl = "https://www.coprosolutions.net";

function getRoutes(dir: string, baseRoute = ""): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let routes: string[] = [];

  for (const entry of entries) {
    if (entry.name.startsWith("_") || entry.name === "api" || entry.name.startsWith("[")) continue;

    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      routes = routes.concat(getRoutes(fullPath, `${baseRoute}/${entry.name}`));
    } else if (entry.name === "page.tsx") {
      routes.push(baseRoute || "/");
    }
  }
  return routes;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const appDir = path.join(process.cwd(), "app");
  const staticRoutes = getRoutes(appDir);
  const guideRoutes = GUIDES.map((g) => `/guides/${g.slug}`);
  const routes = [...staticRoutes, ...guideRoutes];

  return routes.map((route) => {
    const isHome = route === "/";
    const isMainPage = [
      "/services",
      "/zones",
      "/guides",
      "/remplacement-gardien",
      "/recrutement-gardien",
      "/nettoyage-copropriete-paris",
      "/travaux-exceptionnels",
      "/zones/hauts-de-seine",
      "/zones/yvelines",
      "/zones/val-de-marne",
      "/zones/boulogne-billancourt",
    ].includes(route);

    return {
      url: isHome ? baseUrl : `${baseUrl}${encodeURI(route)}`,
      lastModified: new Date(),
      changeFrequency: isHome ? "weekly" : "monthly",
      priority: isHome ? 1 : isMainPage ? 0.9 : 0.8,
    };
  });
}
