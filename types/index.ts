export type RevealVariant = "up" | "left" | "right" | "scale";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem extends NavLink {
  /** Rendered as a hover dropdown in the desktop header. */
  children?: NavLink[];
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
