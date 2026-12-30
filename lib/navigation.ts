import type { NavCategoryGroup, NavItem, NavLink } from "@/types";

export const ROUTES = {
  home: "/",
  about: "/about-us",
  products: "/products",
  galvanizedProducts: "/products/galvanized-products",
  structures: "/products/galvanized-products/structures",
  earthing: "/products/galvanized-products/earthing",
  plates: "/products/galvanized-products/plates",
  cableTraySystem: "/products/galvanized-products/cable-tray-system",
  gratings: "/products/galvanized-products/gratings",
  handrailSystem: "/products/galvanized-products/handrail-system",
  solarStructures: "/products/galvanized-products/solar-structures",
  sheets: "/products/galvanized-products/sheets",
  siteBarricade: "/products/site-barricade-system",
  galvanizedFencing: "/products/galvanized-fencing-system",
  applicationRange: "/application-range",
  dataCenterSolutions: "/application-range/data-center-solutions",
  warehouseSolutions: "/application-range/warehouse-infrastructure-solutions",
  projects: "/projects",
  blogs: "/blogs",
  industries: "/industries-we-serve",
  capabilities: "/capabilities",
  services: "/services",
  team: "/team",
  careers: "/careers",
  contact: "/contact-us",
  error404: "/error-404",
} as const;

export const GALVANIZED_CATEGORY_TREE: NavCategoryGroup[] = [
  {
    label: "Structures",
    href: ROUTES.structures,
    items: [
      {
        label: "Hot Dip Galvanized Angles",
        href: `${ROUTES.structures}/hot-dip-galvanized-angles`,
      },
      {
        label: "Hot Dip Galvanized Channels",
        href: `${ROUTES.structures}/hot-dip-galvanized-channels`,
      },
      {
        label: "Hot Dip Galvanized Beams",
        href: `${ROUTES.structures}/hot-dip-galvanized-beams`,
      },
      {
        label: "GI Fencing Angles",
        href: `${ROUTES.structures}/gi-fencing-angles`,
      },
    ],
  },
  {
    label: "Earthing",
    href: ROUTES.earthing,
    items: [
      {
        label: "Hot Dip Galvanized Earthing Flats",
        href: `${ROUTES.earthing}/hot-dip-galvanized-earthing-flats`,
      },
      {
        label: "Hot Dip Galvanized Earthing Rods",
        href: `${ROUTES.earthing}/hot-dip-galvanized-earthing-rods`,
      },
      {
        label: "Hot Dip Galvanized Round Bar",
        href: `${ROUTES.earthing}/hot-dip-galvanized-round-bar`,
      },
    ],
  },
  {
    label: "Plates",
    href: ROUTES.plates,
    items: [
      {
        label: "Hot Dip Galvanized Plates / Earthing Plates",
        href: `${ROUTES.plates}/hot-dip-galvanized-plates`,
      },
      {
        label: "Hot Dip Galvanized Checkered Plate",
        href: `${ROUTES.plates}/hot-dip-galvanized-checkered-plate`,
      },
      {
        label: "Hot Dip Galvanized Base Plate",
        href: `${ROUTES.plates}/hot-dip-galvanized-base-plate`,
      },
    ],
  },
  {
    label: "Cable Tray System",
    href: ROUTES.cableTraySystem,
    items: [
      {
        label: "Hot Dip Galvanized Perforated Cable Trays",
        href: `${ROUTES.cableTraySystem}/hot-dip-galvanized-perforated-cable-trays`,
      },
      {
        label: "Hot Dip Galvanized Ladder Cable Trays",
        href: `${ROUTES.cableTraySystem}/hot-dip-galvanized-ladder-cable-trays`,
      },
    ],
  },
  {
    label: "Gratings",
    href: ROUTES.gratings,
    items: [
      {
        label: "Hot Dip Galvanized Gratings",
        href: `${ROUTES.gratings}/hot-dip-galvanized-gratings`,
      },
    ],
  },
  {
    label: "Handrail System",
    href: ROUTES.handrailSystem,
    items: [
      {
        label: "Hot Dip Galvanized Handrails",
        href: `${ROUTES.handrailSystem}/hot-dip-galvanized-handrails`,
      },
    ],
  },
  {
    label: "Solar Structures",
    href: ROUTES.solarStructures,
    items: [
      {
        label: "Hot Dip Galvanized Square Pipe",
        href: `${ROUTES.solarStructures}/hot-dip-galvanized-square-pipe`,
      },
      {
        label: "Hot Dip Galvanized Round Pipe",
        href: `${ROUTES.solarStructures}/hot-dip-galvanized-round-pipe`,
      },
      {
        label: "Hot Dip Galvanized Unistrut Channel",
        href: `${ROUTES.solarStructures}/hot-dip-galvanized-unistrut-channel`,
      },
      {
        label: "Hot Dip Galvanized Slotted Angles",
        href: `${ROUTES.solarStructures}/hot-dip-galvanized-slotted-angles`,
      },
    ],
  },
];

export const PRODUCTS_TOP_LINKS: NavLink[] = [
  { label: "All Products", href: ROUTES.products },
  { label: "Galvanized Product", href: ROUTES.galvanizedProducts },
  { label: "Site Barricade System", href: ROUTES.siteBarricade },
  { label: "Galvanized Fencing System", href: ROUTES.galvanizedFencing },
];

export const APPLICATION_RANGE_LINKS: NavLink[] = [
  { label: "Application Range Overview", href: ROUTES.applicationRange },
  { label: "Data Center Solutions", href: ROUTES.dataCenterSolutions },
  {
    label: "Warehouse Infrastructure Solutions",
    href: ROUTES.warehouseSolutions,
  },
];

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "About Us", href: ROUTES.about },
  {
    label: "Products",
    href: ROUTES.products,
    children: PRODUCTS_TOP_LINKS,
    groups: GALVANIZED_CATEGORY_TREE,
  },
  {
    label: "Application Range",
    href: ROUTES.applicationRange,
    children: APPLICATION_RANGE_LINKS,
  },
  { label: "Projects", href: ROUTES.projects },
  { label: "Blogs", href: ROUTES.blogs },
  { label: "Contact Us", href: ROUTES.contact },
];

export const MOBILE_PRODUCTS_SUBMENU = PRODUCTS_TOP_LINKS;
export const MOBILE_APPLICATION_SUBMENU = APPLICATION_RANGE_LINKS;
export const MOBILE_CAPABILITIES_SUBMENU: NavLink[] = [
  { label: "Capabilities Overview", href: ROUTES.capabilities },
  { label: "Hot-Dip Galvanizing", href: `${ROUTES.capabilities}#capabilities-list` },
  { label: "Steel Fabrication", href: `${ROUTES.capabilities}#capabilities-list` },
  { label: "Quality & Standards", href: `${ROUTES.home}#certifications` },
];

export function activeNavLabel(pathname: string): string | null {
  if (pathname === ROUTES.home) return "Home";
  if (
    pathname.startsWith(ROUTES.about) ||
    pathname.startsWith(ROUTES.team) ||
    pathname.startsWith(ROUTES.careers)
  ) {
    return "About Us";
  }
  if (pathname.startsWith(ROUTES.products)) return "Products";
  if (
    pathname.startsWith(ROUTES.applicationRange) ||
    pathname.startsWith(ROUTES.industries)
  ) {
    return "Application Range";
  }
  if (pathname.startsWith(ROUTES.projects)) return "Projects";
  if (pathname.startsWith(ROUTES.blogs)) return "Blogs";
  if (pathname.startsWith(ROUTES.contact)) return "Contact Us";
  return null;
}
