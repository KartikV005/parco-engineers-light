import { PROJECTS_DATA, PROJECT_CATEGORIES } from "@/data/projects";
import type { Project, ProjectFilterCategory } from "@/types";

export { PROJECT_CATEGORIES };

export interface PortfolioProject extends Project {
  slug: string;
  href: string;
  category: ProjectFilterCategory;
}

/** Verified project portfolio displayed on /projects/ */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = PROJECTS_DATA.map((p) => ({
  slug: p.slug,
  href: p.href,
  code: p.code,
  category: p.category,
  city: p.title,
  description: p.shortDescription,
  meta: [
    { label: "Sector", value: p.categoryLabel },
    {
      label: "Products",
      value: p.productsSupplied.map((prod) => prod.displayName).join(", "),
    },
    { label: "Location", value: p.location },
  ],
  image: p.cardImage,
  imageAlt: p.cardImageAlt,
}));
