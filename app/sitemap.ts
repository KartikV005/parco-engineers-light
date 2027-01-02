import type { MetadataRoute } from "next";

import { BLOG_POSTS } from "@/lib/blogs-data";
import { SITE } from "@/lib/content";
import {
  ALL_CATALOGUE_PRODUCTS,
  PRODUCT_CATEGORIES,
} from "@/lib/products-data";
import { PROJECTS_DATA } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = [
    "",
    "/about-us",
    "/products",
    "/products/galvanized-products",
    "/products/galvanized-products/sheets",
    "/products/site-barricade-system",
    "/products/galvanized-fencing-system",
    "/application-range",
    "/application-range/data-center-solutions",
    "/application-range/warehouse-infrastructure-solutions",
    "/projects",
    "/blogs",
    "/industries-we-serve",
    "/capabilities",
    "/services",
    "/team",
    "/careers",
    "/contact-us",
  ];

  const categoryRoutes = PRODUCT_CATEGORIES.map(
    (cat) => `/products/galvanized-products/${cat.slug}`,
  );

  const productRoutes = ALL_CATALOGUE_PRODUCTS.filter(
    (p) => p.categorySlug !== "special-systems",
  ).map((prod) => prod.href);

  const blogRoutes = BLOG_POSTS.map((post) => `/blogs/${post.slug}`);

  const projectRoutes = PROJECTS_DATA.map((proj) => proj.href);

  const allRoutes = [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...projectRoutes,
    ...blogRoutes,
  ];

  return allRoutes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified,
    changeFrequency: route === "" || route === "/blogs" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/products/") ? 0.85 : 0.8,
  }));
}
