import type {
  BreadcrumbBannerConfig,
  BreadcrumbSectionKey,
} from "@/types";

export const BREADCRUMB_BANNERS: Record<
  BreadcrumbSectionKey,
  BreadcrumbBannerConfig
> = {
  about: {
    key: "about",
    title: "ABOUT PARCO ENGINEERS",
    subtitle: "Engineering Strength. Building Trust.",
    backgroundImage: "/breadcrumb/about-us-banner.webp",
    alt: "PARCO Engineers leadership and corporate engineering governance",
    imagePosition: "70% 20%",
  },
  products: {
    key: "products",
    title: "OUR PRODUCTS",
    subtitle: "Engineered Steel Solutions for Every Industry.",
    backgroundImage: "/breadcrumb/products-banner.webp",
    alt: "Hot-dip galvanized steel angles, channels, cable trays, and structural beams",
    imagePosition: "66% 52%",
  },
  applications: {
    key: "applications",
    title: "APPLICATION RANGE",
    subtitle: "Engineered Solutions Across Critical Industries.",
    backgroundImage: "/breadcrumb/application-range-banner.webp",
    alt: "Galvanized structural steel trusses and cable pathways inside industrial infrastructure",
    imagePosition: "65% 48%",
  },
  projects: {
    key: "projects",
    title: "OUR PROJECTS",
    subtitle: "Delivering Strength Through Every Project.",
    backgroundImage: "/breadcrumb/projects-banner.webp",
    alt: "Major Indian aviation and infrastructure project supplied with galvanized steel",
    imagePosition: "65% 46%",
  },
  blogs: {
    key: "blogs",
    title: "INSIGHTS & BLOGS",
    subtitle: "Knowledge, Innovation and Industry Perspectives.",
    backgroundImage: "/breadcrumb/blogs-banner.webp",
    alt: "Engineering blueprints, CAD specifications, and corporate research desk",
    imagePosition: "68% 52%",
  },
  contact: {
    key: "contact",
    title: "CONTACT US",
    subtitle: "Let's Discuss Your Engineering Requirements.",
    backgroundImage: "/breadcrumb/contact-us-banner.webp",
    alt: "Modern corporate reception and engineering consultation environment",
    imagePosition: "68% 50%",
  },
};

const ROUTE_SECTION_PREFIXES: ReadonlyArray<
  readonly [prefix: string, section: BreadcrumbSectionKey]
> = [
  ["/products", "products"],
  ["/application-range", "applications"],
  ["/industries-we-serve", "applications"],
  ["/projects", "projects"],
  ["/blogs", "blogs"],
  ["/contact-us", "contact"],
  ["/about-us", "about"],
  ["/capabilities", "about"],
  ["/services", "about"],
  ["/team", "about"],
  ["/careers", "about"],
];

/**
 * Resolves the section banner config by exact route prefix matching so every
 * child route automatically inherits its parent section's unique banner.
 */
export function resolveBreadcrumbBannerByPath(
  pathname: string,
): BreadcrumbBannerConfig {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  for (const [prefix, sectionKey] of ROUTE_SECTION_PREFIXES) {
    if (normalized === prefix || normalized.startsWith(`${prefix}/`)) {
      return BREADCRUMB_BANNERS[sectionKey];
    }
  }

  return BREADCRUMB_BANNERS.about;
}

export function getBreadcrumbBanner(
  section: BreadcrumbSectionKey,
): BreadcrumbBannerConfig {
  return BREADCRUMB_BANNERS[section];
}
