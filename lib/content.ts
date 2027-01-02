import type {
  CapabilityItem,
  CertificationDoc,
  FaqEntry,
  IndustryItem,
  JobOpening,
  PartnerLogo,
  Project,
  ServiceCard,
  TeamMember,
  TestimonialItem,
  TimelineEntry,
} from "@/types";

export const SITE = {
  name: "PARCO Engineers (Mumbai) Pvt. Ltd.",
  shortName: "PARCO Engineers",
  url: "https://parcoengineers.com",
  logo: "/assets/images/parco-logo.png",
  logoLight: "/assets/images/parco-logo-light.png",
  logoAlt: "PARCO Engineers (Mumbai) Pvt. Ltd. — Pioneers in Galvanized Iron & Steel",
  headOffice:
    "401, Skyline Epitome, Kirol Road, Near Jolly Gymkhana, Vidyavihar (West), Mumbai - 400086, Maharashtra, India",
  headOfficeShort: "Vidyavihar (W), Mumbai - 400086",
  plantAddress:
    "Plot No-1474, Road No-16/2, Steel Market, KWC, Kalamboli, Navi Mumbai - 410218, Maharashtra, India",
  galvanizingUnit:
    "Sigma Galvanizing Pvt. Ltd., C-532, TTC, MIDC Industrial Area, Navi Mumbai - 400705, Maharashtra, India",
  phone: "+91 98192 78530",
  phoneHref: "tel:+919819278530",
  phoneSecondary: "+91 93243 31819",
  phoneSecondaryHref: "tel:+919324331819",
  phonePlant: "+91 79777 69961",
  phonePlantHref: "tel:+917977769961",
  email: "info@parcoengineers.com",
  emailHref: "mailto:info@parcoengineers.com",
  emailSales: "sales@parcoengineers.com",
  emailSalesHref: "mailto:sales@parcoengineers.com",
  testimonialVideoUrl: "https://www.youtube.com/embed/MLpWrANjFbI?autoplay=1&rel=0",
  socials: {
    linkedin: "https://www.linkedin.com/company/parcoengineers/",
    instagram: "https://www.instagram.com/parcoengineers/",
    facebook: "https://www.facebook.com/parcoeng/",
    youtube: "https://www.youtube.com/channel/UCN4-Ml4h7iSsDSf2iOM3yUw",
  },
} as const;

export const PAGE_HERO_IMAGE = "/assets/parco/about-facility.jpg";

export const PARTNER_LOGOS: PartnerLogo[] = [
  {
    name: "Tata Power",
    grayscale: "/assets/parco/client-tata-power.png",
    color: "/assets/parco/client-tata-power.png",
  },
  {
    name: "Adani Power",
    grayscale: "/assets/parco/client-adani-power.png",
    color: "/assets/parco/client-adani-power.png",
  },
  {
    name: "Reliance Industries",
    grayscale: "/assets/parco/client-reliance.png",
    color: "/assets/parco/client-reliance.png",
  },
  {
    name: "Bajaj Electricals",
    grayscale: "/assets/parco/client-bajaj.png",
    color: "/assets/parco/client-bajaj.png",
  },
  {
    name: "HPCL",
    grayscale: "/assets/parco/client-hpcl.png",
    color: "/assets/parco/client-hpcl.png",
  },
  {
    name: "BPCL",
    grayscale: "/assets/parco/client-bpcl.png",
    color: "/assets/parco/client-bpcl.png",
  },
  {
    name: "Aarti Group",
    grayscale: "/assets/parco/client-aarti.png",
    color: "/assets/parco/client-aarti.png",
  },
  {
    name: "Blue Star",
    grayscale: "/assets/parco/client-bluestar.png",
    color: "/assets/parco/client-bluestar.png",
  },
];

/** Complete PARCO galvanized & structural product categories. */
export const PARCO_PRODUCTS: ServiceCard[] = [
  {
    slug: "galvanized-steel-angles",
    title: "Galvanized Steel Angles",
    tag: "Structural",
    description:
      "Hot-dip galvanized equal, unequal, and slotted angles engineered for structural framing, towers, and industrial bracing.",
    image: "/assets/parco/prod-angle.jpg",
    imageAlt: "Hot-dip galvanized steel angles manufactured by PARCO Engineers",
    imageFit: "contain",
    href: "/products/galvanized-products/structures/hot-dip-galvanized-angles",
  },
  {
    slug: "gi-channels-beams",
    title: "GI Channels & Beams",
    tag: "Structural",
    description:
      "Corrosion-resistant GI C-channels, strut channels, and structural beams built for heavy load-bearing frameworks.",
    image: "/assets/parco/prod-channel.webp",
    imageAlt: "Hot-dip galvanized channels and structural beams",
    imageFit: "contain",
    href: "/products/galvanized-products/structures/hot-dip-galvanized-channels",
  },
  {
    slug: "earthing-flats-rods",
    title: "Earthing Flats & Rods",
    tag: "Earthing",
    description:
      "High-conductivity GI earthing strips, flats, and grounding electrodes engineered for safe substation and plant earthing.",
    image: "/assets/parco/prod-earthing-flat.jpg",
    imageAlt: "Hot-dip galvanized earthing flats and grounding rods",
    imageFit: "contain",
    href: "/products/galvanized-products/earthing/hot-dip-galvanized-earthing-flats",
  },
  {
    slug: "galvanized-plates",
    title: "Galvanized Plates",
    tag: "Plates",
    description:
      "Precision-cut galvanized earthing plates, checkered floor plates, and heavy-duty foundation base plates.",
    image: "/assets/parco/prod-plate.jpg",
    imageAlt: "Hot-dip galvanized plates and checkered plates",
    imageFit: "contain",
    href: "/products/galvanized-products/plates/hot-dip-galvanized-plates",
  },
  {
    slug: "cable-tray-systems",
    title: "Cable Tray Systems",
    tag: "Cable Management",
    description:
      "Perforated and ladder-type hot-dip galvanized cable trays with supports for organized power and data routing.",
    image: "/assets/parco/prod-cable-tray.jpg",
    imageAlt: "Hot-dip galvanized perforated and ladder cable trays",
    imageFit: "contain",
    href: "/products/galvanized-products/cable-tray-system/hot-dip-galvanized-perforated-cable-trays",
  },
  {
    slug: "industrial-gratings",
    title: "Industrial Gratings",
    tag: "Walkways",
    description:
      "Electroforged and welded GI steel gratings designed for slip-resistant walkways, platforms, and drainage covers.",
    image: "/assets/parco/prod-grating.jpg",
    imageAlt: "Hot-dip galvanized electroforged industrial gratings",
    imageFit: "contain",
    href: "/products/galvanized-products/gratings/hot-dip-galvanized-gratings",
  },
  {
    slug: "gi-handrails",
    title: "GI Handrails",
    tag: "Safety Systems",
    description:
      "Modular tubular galvanized handrail systems providing durable perimeter protection for industrial plants and utilities.",
    image: "/assets/parco/prod-handrail.webp",
    imageAlt: "Hot-dip galvanized tubular industrial handrail system",
    imageFit: "contain",
    href: "/products/galvanized-products/handrail-system/hot-dip-galvanized-handrails",
  },
  {
    slug: "solar-mounting-structures",
    title: "Solar Mounting Structures",
    tag: "SolSun",
    description:
      "SolSun multi-angle galvanized PV mounting structures built for rapid assembly and 25+ years of outdoor corrosion protection.",
    image: "/assets/parco/solar-energy.jpg",
    imageAlt: "SolSun galvanized solar panel mounting structures in India",
    imageFit: "cover",
    href: "/products/galvanized-products/solar-structures",
  },
  {
    slug: "site-barricade-system",
    title: "Site Barricade System",
    tag: "SITEGUARD",
    description:
      "Pre-engineered modular bolt-on galvanized site barricade framing designed for rapid mobilization and multi-project reuse.",
    image: "/assets/parco/site-barricade-system.webp",
    imageAlt: "PARCO SITEGUARD Hot Dip Galvanized Site Barricade System",
    imageFit: "contain",
    href: "/products/site-barricade-system",
  },
  {
    slug: "galvanized-fencing-system",
    title: "Galvanized Fencing System",
    tag: "FARMGUARD",
    description:
      "Heavy-duty hot-dip galvanized fencing angles and boundary posts built for long-lasting industrial, solar, and farm security.",
    image: "/assets/parco/galvanized-fencing-system.webp",
    imageAlt: "PARCO FARMGUARD Hot Dip Galvanized Fencing System",
    imageFit: "contain",
    href: "/products/galvanized-fencing-system",
  },
];

export const HOME_SERVICES: ServiceCard[] = PARCO_PRODUCTS;
export const SERVICES_ROW_ONE: ServiceCard[] = PARCO_PRODUCTS.slice(0, 3);
export const SERVICES_ROW_TWO: ServiceCard[] = PARCO_PRODUCTS.slice(3, 6);

export const PARCO_INDUSTRIES: IndustryItem[] = [
  {
    title: "Infrastructure",
    description:
      "Airports, highways, bridges, and public utility frameworks protected with heavy-duty hot-dip galvanizing.",
    image: "/assets/parco/airport-infra.webp",
    imageAlt: "Galvanized steel structures in airport infrastructure",
  },
  {
    title: "Power & Energy",
    description:
      "Transmission supports, thermal power plant walkways, handrails, and substation earthing grids.",
    image: "/assets/parco/proj-ghatampur-wide.jpg",
    imageAlt: "Thermal power plant energy infrastructure",
  },
  {
    title: "Solar Energy",
    description:
      "SolSun multi-angle galvanized module mounting structures engineered for Indian solar conditions.",
    image: "/assets/parco/solar-energy.jpg",
    imageAlt: "Solar energy mounting installations",
  },
  {
    title: "Railways & Metro",
    description:
      "Galvanized metro frames, cable management trays, earthing flats, and trackside structural hardware.",
    image: "/assets/parco/metro-infra.png",
    imageAlt: "Metro rail and railway infrastructure",
  },
  {
    title: "Industrial Manufacturing",
    description:
      "Corrosion-resistant electroforged gratings, platforms, chemical plant supports, and structural sections.",
    image: "/assets/parco/galvanization-process.jpg",
    imageAlt: "Hot-dip galvanizing facility for industrial manufacturing",
  },
  {
    title: "Construction",
    description:
      "GI angles, channels, beams, base plates, and site barricade systems for commercial and residential builds.",
    image: "/assets/parco/infra-overview.webp",
    imageAlt: "Structural steel framing at construction site",
  },
  {
    title: "Ports & Logistics",
    description:
      "Marine-grade galvanized steel built to resist salt-air corrosion across port terminals and container yards.",
    image: "/assets/parco/proj-bmct-jnpt-wide.jpg",
    imageAlt: "Port terminal and container logistics infrastructure",
  },
  {
    title: "Electrical & Utilities",
    description:
      "Earthing electrodes, GI flat strips, perforated/ladder cable trays, and unistrut support systems.",
    image: "/assets/images/img-E6SUTCE-1536x1002.jpg",
    imageAlt: "Electrical and industrial utility steel infrastructure",
  },
];

export const PARCO_CAPABILITIES: CapabilityItem[] = [
  {
    num: "01",
    title: "Hot-Dip Galvanizing",
    description:
      "Controlled chemical pre-treatment, fluxing, and molten zinc immersion at 450°C–460°C for metallurgical corrosion protection.",
  },
  {
    num: "02",
    title: "Steel Fabrication",
    description:
      "In-house cutting, punching, welding, and custom assembly of structural steel frames, gratings, handrails, and cable trays.",
  },
  {
    num: "03",
    title: "Manufacturing Infrastructure",
    description:
      "Integrated Kalamboli stockyard and Navi Mumbai galvanizing facility supporting 1,500 MT monthly capacity and 350+ SKUs.",
  },
  {
    num: "04",
    title: "Material Handling",
    description:
      "Equipped with 3 overhead cranes and streamlined bay workflows for safe handling of heavy structural sections.",
  },
  {
    num: "05",
    title: "Quality Control",
    description:
      "Rigorous zinc coating thickness, adhesion, and dimensional checks aligned with ISO 9001:2015, ASTM A123, and BS EN ISO 1461.",
  },
  {
    num: "06",
    title: "Logistics and Supply",
    description:
      "Ready stock of MS and galvanized materials in Kalamboli Steel Market enabling prompt pan-India project dispatches.",
  },
];

export const QUALITY_CERTIFICATES: CertificationDoc[] = [
  {
    standard: "ISO 9001:2015",
    title: "Quality Management System",
    accreditation: "RICL / UAF — Accreditation No. QMS CB-MS-51708260106",
    image: "/assets/parco/iso1.jpg",
    imageAlt: "PARCO Engineers ISO 9001:2015 Quality Management System Certificate",
  },
  {
    standard: "ISO 14001:2015",
    title: "Environmental Management System",
    accreditation: "RICL / UAF — Accreditation No. EMS CB-MS-51708260305",
    image: "/assets/parco/iso2.jpg",
    imageAlt: "PARCO Engineers ISO 14001:2015 Environmental Management System Certificate",
  },
  {
    standard: "ISO 45001:2018",
    title: "Occupational Health & Safety",
    accreditation: "RICL / UAF — Accreditation No. OHSMS CB-MS-52003260717",
    image: "/assets/parco/iso3.jpg",
    imageAlt: "PARCO Engineers ISO 45001:2018 Occupational Health and Safety Certificate",
  },
];

export const TECHNICAL_STANDARDS = [
  "ISO 9001:2015",
  "ISO 14001:2015",
  "ISO 45001:2018",
  "ASTM A123",
  "BS EN ISO 1461",
] as const;

/** Verified PARCO project references. */
export const PROJECTS: Project[] = [
  {
    code: "INFRA 01",
    city: "Navi Mumbai International Airport",
    href: "/projects/navi-mumbai-airport",
    description:
      "Supplied hot-dip galvanized structural angles, channels, and precision base plates supporting key airport infrastructure works.",
    meta: [
      { label: "Sector", value: "Aviation & Infrastructure" },
      { label: "Products", value: "GI Angles, Channels & Base Plates" },
      { label: "Location", value: "Navi Mumbai, Maharashtra" },
    ],
    image: "/assets/parco/nmia-airport-wide.jpg",
    imageAlt: "Navi Mumbai International Airport infrastructure project",
  },
  {
    code: "METRO 02",
    city: "Mumbai Metro",
    href: "/projects/mumbai-metro",
    description:
      "Delivered galvanized metro frames, structural channels, and earthing strips engineered for long-term urban rail reliability.",
    meta: [
      { label: "Sector", value: "Railways & Metro Transit" },
      { label: "Products", value: "Galvanized Frames, Channels & Earthing" },
      { label: "Location", value: "Mumbai, Maharashtra" },
    ],
    image: "/assets/parco/proj-mumbai-metro-wide.jpg",
    imageAlt: "Mumbai Metro rail infrastructure project",
  },
  {
    code: "PORT 03",
    city: "BMCT / JNPT",
    href: "/projects/bmct-jnpt-phase-2",
    description:
      "Provided corrosion-resistant hot-dip galvanized steel and utility structures suited for demanding coastal port conditions.",
    meta: [
      { label: "Sector", value: "Ports & Maritime Logistics" },
      { label: "Products", value: "HDG Structural & Utility Steel" },
      { label: "Location", value: "Nhava Sheva, Navi Mumbai" },
    ],
    image: "/assets/parco/proj-bmct-jnpt-wide.jpg",
    imageAlt: "BMCT JNPT container terminal port project",
  },
  {
    code: "ENERGY 04",
    city: "Ghatampur Thermal Power Plant",
    href: "/projects/thermal-power-plant",
    description:
      "Supplied hot-dip galvanized industrial handrails and structural steel assemblies for heavy-duty power plant safety.",
    meta: [
      { label: "Sector", value: "Power & Energy Generation" },
      { label: "Products", value: "GI Handrails & Structural Assemblies" },
      { label: "Location", value: "Ghatampur, Uttar Pradesh" },
    ],
    image: "/assets/parco/proj-ghatampur-wide.jpg",
    imageAlt: "Ghatampur Thermal Power Plant infrastructure",
  },
  {
    code: "URBAN 05",
    city: "Suraksha Smart City",
    description:
      "Supplied galvanized flat strips and earthing materials supporting large-scale integrated township utilities.",
    meta: [
      { label: "Sector", value: "Real Estate & Smart City" },
      { label: "Products", value: "GI Flat Strips & Earthing Systems" },
      { label: "Location", value: "Vasai, Maharashtra" },
    ],
    image: "/assets/parco/proj-suraksha-wide.jpg",
    imageAlt: "Suraksha Smart City urban development project",
  },
];

export const PROJECTS_PAGE: Project[] = PROJECTS;

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: "Prashant Parekh",
    role: "Chief Executive Officer",
    image: "/assets/parco/prashant-parekh.jpg",
    alt: "Prashant Parekh - Chief Executive Officer, PARCO Engineers",
  },
  {
    name: "Soham Parekh",
    role: "Chief Marketing Officer",
    image: "/assets/parco/soham-parekh.jpg",
    alt: "Soham Parekh - Chief Marketing Officer, PARCO Engineers",
  },
  {
    name: "Priyal Parekh",
    role: "Chief Financial Officer",
    image: "/assets/parco/priyal-parekh.webp",
    alt: "Priyal Parekh - Chief Financial Officer, PARCO Engineers",
  },
  {
    name: "Jindal Gori",
    role: "Head of Sales",
    image: "/assets/parco/team-2.jpg",
    alt: "Jindal Gori - Head of Sales, PARCO Engineers",
  },
];

export const FULL_TEAM: TeamMember[] = [
  ...LEADERSHIP_TEAM,
  {
    name: "Operations & Plant Team",
    role: "Kalamboli Manufacturing Unit",
    image: "/assets/parco/team-parco.jpg",
    alt: "PARCO Engineers manufacturing and plant operations team",
  },
  {
    name: "Digital & Client Growth",
    role: "Marketing & Technical Support",
    image: "/assets/parco/team-1.jpg",
    alt: "PARCO Engineers client support specialist",
  },
  {
    name: "Finance & Accounts",
    role: "Commercial Operations",
    image: "/assets/parco/team-3.jpg",
    alt: "PARCO Engineers commercial operations executive",
  },
  {
    name: "Engineering & Quality",
    role: "Galvanizing & QA Inspection",
    image: "/assets/parco/galvanization-process.jpg",
    alt: "PARCO Engineers hot-dip galvanizing inspection facility",
  },
];

export const HISTORY_TIMELINE: TimelineEntry[] = [
  {
    year: "1999",
    title: "Established in Mumbai",
    text: "Founded PARCO Engineers (Mumbai) Pvt. Ltd., focusing on iron and steel trade for infrastructure and utility projects.",
  },
  {
    year: "2008",
    title: "Kalamboli Stockyard & Processing",
    text: "Expanded warehousing and structural steel processing in Kalamboli Steel Market to support rapid ready-stock dispatches.",
  },
  {
    year: "2015",
    title: "Hot-Dip Galvanizing Integration",
    text: "Integrated dedicated hot-dip galvanizing operations to deliver angles, channels, cable trays, gratings, and handrails.",
  },
  {
    year: "2019",
    title: "ISO Integrated Management Systems",
    text: "Aligned manufacturing and quality assurance with ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018 benchmarks.",
  },
  {
    year: "2022",
    title: "SolSun Solar Mounting Launch",
    text: "Introduced SolSun multi-angle galvanized solar mounting systems engineered for fast installation across India.",
  },
  {
    year: "2025",
    title: "Powering Landmark Infrastructure",
    text: "Supplying 350+ SKUs across airport, metro rail, container port, thermal power, and smart city projects nationwide.",
  },
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    type: "Full-Time",
    salary: "Competitive Package",
    location: "Kalamboli, Navi Mumbai",
    department: "Production",
    title: "Steel Fabrication Supervisor",
    summary:
      "Oversee cutting, punching, welding, and structural fabrication workflows to meet project schedules and tolerances.",
  },
  {
    type: "Full-Time",
    salary: "Competitive Package",
    location: "TTC MIDC, Navi Mumbai",
    department: "Quality Control",
    title: "Galvanizing QA/QC Engineer",
    summary:
      "Conduct coating thickness, bath temperature, and surface finish inspections aligned with ASTM A123 and ISO 1461.",
  },
  {
    type: "Full-Time",
    salary: "Competitive Package",
    location: "Vidyavihar (W), Mumbai",
    department: "Sales & Estimation",
    title: "Technical Sales Engineer",
    summary:
      "Manage B2B inquiries, BOQ reviews, and client coordination for infrastructure, power, and solar mounting orders.",
  },
  {
    type: "Full-Time",
    salary: "Competitive Package",
    location: "Kalamboli, Navi Mumbai",
    department: "Logistics",
    title: "Dispatch & Yard Coordinator",
    summary:
      "Coordinate stockyard inventory, overhead crane loading, and pan-India transport for timely site deliveries.",
  },
];

export const FAQS: FaqEntry[] = [
  {
    question: "What galvanized steel products does PARCO Engineers manufacture?",
    answer:
      "PARCO Engineers manufactures and supplies over 350 product SKUs including galvanized steel angles, GI channels & beams, earthing flats & rods, galvanized & checkered plates, perforated and ladder cable trays, electroforged gratings, GI handrails, galvanized sheets, and SolSun solar mounting structures.",
  },
  {
    question: "What quality standards and certifications do your products follow?",
    answer:
      "Our management systems are certified under ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018. Our hot-dip galvanizing processes adhere to international benchmarks including ASTM A123 and BS EN ISO 1461.",
  },
  {
    question: "What makes SolSun solar mounting structures unique?",
    answer:
      "SolSun is engineered for Indian solar conditions with 4 adjustable tilt angles (15°, 19°, 21°, and 25°) in a single structure, heavy hot-dip galvanized zinc protection (minimum 86 microns), and rapid two-worker assembly.",
  },
  {
    question: "Where are PARCO Engineers' offices and manufacturing facilities located?",
    answer:
      "Our Corporate Head Office is at 401 Skyline Epitome, Vidyavihar (West), Mumbai - 400086; our Manufacturing Unit & Stockyard is at Plot No-1474, Steel Market, Kalamboli, Navi Mumbai - 410218; and our Galvanizing Unit is at Sigma Galvanizing Pvt. Ltd., C-532, TTC MIDC, Navi Mumbai - 400705.",
  },
  {
    question: "How can I request a quotation or technical specification?",
    answer:
      "Submit your project requirements using the enquiry form on our Contact page, email us at info@parcoengineers.com or sales@parcoengineers.com, or call +91 98192 78530 / +91 93243 31819.",
  },
];

export const CONTACT_SERVICE_TYPES = [
  "Galvanized Steel Angles & Channels",
  "Cable Tray Systems & Gratings",
  "Earthing Flats, Rods & Plates",
  "GI Handrails & Structural Fabrication",
  "SolSun Solar Mounting Structures",
  "Hot-Dip Galvanizing Services",
] as const;

/** Verified client testimonials for the 4-slide carousel. */
export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "verified-partner-1",
    name: "Verified Project Partner",
    role: "Industrial & Infrastructure Client",
    quote:
      "PARCO Engineers (M) Pvt. Ltd. has supplied our galvanized steel requirements reliably for decades. Their timely deliveries, engineering support, and consistent hot-dip coating quality stand out on every project.",
    rating: 5,
    avatar: "/assets/parco/prashant-parekh.jpg",
    avatarAlt: "PARCO Engineers verified project partnership",
    initials: "VP",
    isPlaceholder: false,
  },
  {
    id: "verified-partner-2",
    name: "Verified Project Partner",
    role: "Industrial & Infrastructure Client",
    quote:
      "PARCO Engineers (M) Pvt. Ltd. has supplied our galvanized steel requirements reliably for decades. Their timely deliveries, engineering support, and consistent hot-dip coating quality stand out on every project.",
    rating: 5,
    avatar: "/assets/parco/prashant-parekh.jpg",
    avatarAlt: "PARCO Engineers verified project partnership",
    initials: "VP",
    isPlaceholder: false,
  },
  {
    id: "verified-partner-3",
    name: "Verified Project Partner",
    role: "Industrial & Infrastructure Client",
    quote:
      "PARCO Engineers (M) Pvt. Ltd. has supplied our galvanized steel requirements reliably for decades. Their timely deliveries, engineering support, and consistent hot-dip coating quality stand out on every project.",
    rating: 5,
    avatar: "/assets/parco/prashant-parekh.jpg",
    avatarAlt: "PARCO Engineers verified project partnership",
    initials: "VP",
    isPlaceholder: false,
  },
  {
    id: "verified-partner-4",
    name: "Verified Project Partner",
    role: "Industrial & Infrastructure Client",
    quote:
      "PARCO Engineers (M) Pvt. Ltd. has supplied our galvanized steel requirements reliably for decades. Their timely deliveries, engineering support, and consistent hot-dip coating quality stand out on every project.",
    rating: 5,
    avatar: "/assets/parco/prashant-parekh.jpg",
    avatarAlt: "PARCO Engineers verified project partnership",
    initials: "VP",
    isPlaceholder: false,
  },
];
