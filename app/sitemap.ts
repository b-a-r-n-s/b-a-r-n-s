import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/experience", "/work", "/contact", ...projects.map((project) => "/work/" + project.slug)]
    .map((path) => ({ url: new URL(path, siteUrl).href }));
}
