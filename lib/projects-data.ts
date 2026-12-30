import type { Project } from "@/types";

export interface PortfolioProject extends Project {
  category: "Infrastructure" | "Energy" | "Metro Rail" | "Real Estate" | "Healthcare";
}

export const PROJECT_CATEGORIES = [
  "All",
  "Infrastructure",
  "Energy",
  "Metro Rail",
  "Real Estate",
  "Healthcare",
] as const;

/** Verified project portfolio displayed on parcoengineers.com/projects/ */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    code: "INFRA 01",
    category: "Infrastructure",
    city: "Navi Mumbai International Airport",
    description:
      "Supplied hot-dip galvanized structural angles, channels, and precision base plates supporting key airport infrastructure works.",
    meta: [
      { label: "Sector", value: "Infrastructure & Aviation" },
      { label: "Products", value: "GI Angles, Channels & Base Plates" },
      { label: "Location", value: "Navi Mumbai, Maharashtra" },
    ],
    image: "/assets/parco/nmia-airport-wide.jpg",
    imageAlt: "Navi Mumbai International Airport infrastructure project",
  },
  {
    code: "PORT 02",
    category: "Infrastructure",
    city: "BMCT / JNPT Phase 2",
    description:
      "Provided corrosion-resistant hot-dip galvanized steel and utility structures engineered for demanding coastal port conditions at Nhava Sheva.",
    meta: [
      { label: "Sector", value: "Infrastructure & Maritime Logistics" },
      { label: "Products", value: "HDG Structural & Utility Steel" },
      { label: "Location", value: "Nhava Sheva, Navi Mumbai" },
    ],
    image: "/assets/parco/proj-bmct-jnpt-wide.jpg",
    imageAlt: "BMCT JNPT Phase 2 container terminal port project",
  },
  {
    code: "METRO 03",
    category: "Metro Rail",
    city: "Mumbai Metro",
    description:
      "Delivered galvanized metro frames, structural channels, HVAC supports, and earthing strips engineered for long-term urban rail reliability.",
    meta: [
      { label: "Sector", value: "Metro Rail & Mass Transit" },
      { label: "Products", value: "Galvanized Frames, Channels & Earthing" },
      { label: "Location", value: "Mumbai, Maharashtra" },
    ],
    image: "/assets/parco/proj-mumbai-metro-wide.jpg",
    imageAlt: "Mumbai Metro rail infrastructure project",
  },
  {
    code: "ENERGY 04",
    category: "Energy",
    city: "Ghatampur Thermal Power Plant",
    description:
      "Supplied hot-dip galvanized industrial handrails and structural steel assemblies for heavy-duty thermal power plant walkway safety.",
    meta: [
      { label: "Sector", value: "Energy & Thermal Power" },
      { label: "Products", value: "GI Handrails & Structural Assemblies" },
      { label: "Location", value: "Ghatampur, Uttar Pradesh" },
    ],
    image: "/assets/parco/proj-ghatampur-wide.jpg",
    imageAlt: "Ghatampur Thermal Power Plant infrastructure",
  },
  {
    code: "URBAN 05",
    category: "Real Estate",
    city: "Suraksha Smart City",
    description:
      "Supplied galvanized flat strips and earthing systems supporting large-scale integrated residential and commercial township utilities.",
    meta: [
      { label: "Sector", value: "Real Estate & Smart City" },
      { label: "Products", value: "GI Flat Strips & Earthing Systems" },
      { label: "Location", value: "Vasai, Maharashtra" },
    ],
    image: "/assets/parco/proj-suraksha-wide.jpg",
    imageAlt: "Suraksha Smart City urban development project",
  },
  {
    code: "PHARMA 06",
    category: "Healthcare",
    city: "Pharmaceutical Manufacturing Facility",
    description:
      "Delivered corrosion-protected hot-dip galvanized cable trays, gratings, and structural supports suited for humid clean-utility plant environments.",
    meta: [
      { label: "Sector", value: "Healthcare & Pharmaceutical" },
      { label: "Products", value: "GI Cable Trays, Gratings & Structures" },
      { label: "Location", value: "Maharashtra Industrial Belt" },
    ],
    image: "/assets/parco/proj-pharma.jpg",
    imageAlt: "Pharmaceutical industrial facility supplied by PARCO Engineers",
  },
];
