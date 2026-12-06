import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about/", "/services/", "/products/", "/projects/", "/contact/"];
  const now = new Date();

  return routes.map((route) => ({
    url: `${SITE_CONFIG.domain}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : 0.8,
  }));
}
