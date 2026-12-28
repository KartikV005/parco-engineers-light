import type { MetadataRoute } from "next";

import { SITE } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about-us",
    "/products",
    "/industries-we-serve",
    "/projects",
    "/capabilities",
    "/services",
    "/team",
    "/careers",
    "/contact-us",
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
export const dynamic = "force-static";