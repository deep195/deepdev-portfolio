import type { MetadataRoute } from "next";
import { projectPath, projects, updated } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = projects.map(projectPath).filter((path) => path !== undefined);
  return ["", ...paths].map((path) => ({ url: SITE_URL + path, lastModified: updated }));
}
