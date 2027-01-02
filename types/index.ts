export type RevealVariant = "up" | "left" | "right" | "scale";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavCategoryGroup {
  label: string;
  href: string;
  items: NavLink[];
}

export interface NavItem extends NavLink {
  /** Rendered as a hover dropdown / mega menu in the desktop header. */
  children?: NavLink[];
  /** Nested category columns for multi-level menus like Products. */
  groups?: NavCategoryGroup[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  name: string;
  shortTitle: string;
  badge: string;
  href: string;
  image: string;
  imageAlt: string;
  gallery: Array<{ src: string; alt: string }>;
  intro: string;
  description: string;
  specs: ProductSpecRow[];
  standardSizes?: string[];
  materialInfo: string;
  galvanizingInfo: string;
  applications: string[];
  benefits: string[];
  relatedSlugs: string[];
  faqs: FaqEntry[];
  referenceUrl: string;
  verificationStatus: "verified" | "partial-brochure-verified";
  verificationNote?: string;
}

export interface MainProductCategoryCard {
  id: string;
  name: string;
  href: string;
  image: string;
  imageAlt: string;
  description: string;
  ctaLabel: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  badge: string;
  href: string;
  bannerImage: string;
  bannerAlt: string;
  intro: string;
  description: string;
  overview: string;
  applications: string[];
  highlights: string[];
  productSlugs: string[];
}

export interface ApplicationChallenge {
  title: string;
  detail: string;
}

export interface ApplicationProductRef {
  title: string;
  description: string;
  href: string;
  image: string;
}

export interface ApplicationComparisonRow {
  feature: string;
  galvanized: string;
  ordinary: string;
}

export interface ApplicationSolution {
  slug: string;
  name: string;
  eyebrow: string;
  href: string;
  heroImage: string;
  heroAlt: string;
  intro: string;
  overview: string[];
  challenges: ApplicationChallenge[];
  benefits: Array<{ title: string; detail: string }>;
  applicationsList: string[];
  relevantProducts: ApplicationProductRef[];
  comparisonRows?: ApplicationComparisonRow[];
  faqs: FaqEntry[];
}

export interface BlogArticleBlock {
  type: "heading" | "paragraph" | "list";
  text?: string;
  items?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  category: string;
  excerpt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  blocks: BlogArticleBlock[];
  relatedSlugs?: string[];
}

export interface PartnerLogo {
  name: string;
  grayscale: string;
  color: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  alt?: string;
}

export interface ProjectMetaRow {
  label: string;
  value: string;
}

export interface Project {
  code: string;
  city: string;
  href?: string;
  description: string;
  meta: ProjectMetaRow[];
  image: string;
  imageAlt: string;
}

export interface ServiceCard {
  slug?: string;
  title: string;
  titleLines?: string[];
  description: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  tag?: string;
  objectPosition?: string;
  href?: string;
}

export interface IndustryItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CapabilityItem {
  num: string;
  title: string;
  description: string;
}

export interface CertificationDoc {
  standard: string;
  title: string;
  accreditation: string;
  image: string;
  imageAlt: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface JobOpening {
  type: string;
  salary: string;
  location: string;
  department: string;
  title: string;
  summary: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  text: string;
}

export interface StatEntry {
  target: number;
  display: string;
  suffix?: string;
  label: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number | null;
  avatar?: string;
  avatarAlt?: string;
  initials: string;
  isPlaceholder?: boolean;
}

export type BreadcrumbSectionKey =
  | "about"
  | "products"
  | "applications"
  | "projects"
  | "blogs"
  | "contact";

export interface BreadcrumbBannerConfig {
  key: BreadcrumbSectionKey;
  title: string;
  subtitle: string;
  backgroundImage: string;
  alt: string;
  imagePosition?: string;
}

export type ProjectFilterCategory =
  | "Infrastructure"
  | "Energy"
  | "Metro Rail"
  | "Real Estate"
  | "Healthcare";

export interface ProjectStatistic {
  value: string;
  label: string;
  detail?: string;
}

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectHighlightItem {
  title: string;
  description: string;
}

export interface ProjectDetailItem {
  id: string;
  code: string;
  title: string;
  slug: string;
  href: string;
  category: ProjectFilterCategory;
  categoryLabel: string;
  location: string;
  shortDescription: string;
  overview: string[];
  parcoContribution: {
    headline: string;
    summary: string;
    scopePoints: string[];
    corrosionProtection: string;
    contractorLabel?: string;
    contractorValue?: string;
  };
  productsSupplied: Array<{
    productSlug: string;
    displayName: string;
    note: string;
  }>;
  projectStatistics: ProjectStatistic[];
  highlights: ProjectHighlightItem[];
  cardImage: string;
  cardImageAlt: string;
  mainImage: string;
  mainImageAlt: string;
  gallery: ProjectGalleryImage[];
  contractor?: string;
  referenceUrl: string;
  relatedProjects: string[];
  seoTitle: string;
  seoDescription: string;
}
