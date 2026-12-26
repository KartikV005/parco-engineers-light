import type { NavItem, NavLink } from "@/types";

export const ROUTES = {
  home: "/",
  about: "/about-us",
  products: "/products",
  industries: "/industries-we-serve",
  projects: "/projects",
  capabilities: "/capabilities",
  services: "/services",
  team: "/team",
  careers: "/careers",
  contact: "/contact-us",
  error404: "/error-404",
} as const;

const PRODUCTS_DROPDOWN: NavLink[] = [
  { label: "All Products", href: ROUTES.products },
  { label: "Galvanized Steel Angles", href: `${ROUTES.products}#galvanized-steel-angles` },
  { label: "GI Channels & Beams", href: `${ROUTES.products}#gi-channels-beams` },
  { label: "Earthing Flats & Rods", href: `${ROUTES.products}#earthing-flats-rods` },
  { label: "Galvanized Plates", href: `${ROUTES.products}#galvanized-plates` },
  { label: "Cable Tray Systems", href: `${ROUTES.products}#cable-tray-systems` },
  { label: "Industrial Gratings", href: `${ROUTES.products}#industrial-gratings` },
  { label: "GI Handrails", href: `${ROUTES.products}#gi-handrails` },
  { label: "SolSun Solar Structures", href: `${ROUTES.home}#solsun` },
  { label: "Galvanized Sheets", href: `${ROUTES.products}#galvanized-sheets` },
  { label: "Structural Steel Products", href: `${ROUTES.products}#structural-steel-products` },
];

const CAPABILITIES_DROPDOWN: NavLink[] = [
  { label: "Capabilities Overview", href: ROUTES.capabilities },
  { label: "Hot-Dip Galvanizing", href: `${ROUTES.capabilities}#capabilities-list` },
  { label: "Steel Fabrication", href: `${ROUTES.capabilities}#capabilities-list` },
  { label: "Quality & Standards", href: `${ROUTES.home}#certifications` },
  { label: "Manufacturing Process", href: `${ROUTES.capabilities}#process` },
];

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "About Us", href: ROUTES.about },
  { label: "Products", href: ROUTES.products, children: PRODUCTS_DROPDOWN },
  { label: "Industries", href: ROUTES.industries },
  { label: "Projects", href: ROUTES.projects },
  { label: "Capabilities", href: ROUTES.capabilities, children: CAPABILITIES_DROPDOWN },
  { label: "Contact", href: ROUTES.contact },
];

export const MOBILE_PRODUCTS_SUBMENU = PRODUCTS_DROPDOWN;
export const MOBILE_CAPABILITIES_SUBMENU = CAPABILITIES_DROPDOWN;

export function activeNavLabel(pathname: string): string | null {
  if (pathname === ROUTES.home) return "Home";
  if (
    pathname === ROUTES.about ||
    pathname === ROUTES.team ||
    pathname === ROUTES.careers
  ) {
    return "About Us";
  }
  if (pathname === ROUTES.products) return "Products";
  if (pathname === ROUTES.industries) return "Industries";
  if (pathname === ROUTES.projects) return "Projects";
  if (pathname === ROUTES.capabilities || pathname === ROUTES.services) {
    return "Capabilities";
  }
  if (pathname === ROUTES.contact) return "Contact";
  return null;
}
