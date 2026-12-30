import { ROUTES } from "@/lib/navigation";
import type {
  MainProductCategoryCard,
  ProductCategory,
  ProductItem,
} from "@/types";

const GALVANIZING_STANDARD_NOTE =
  "Hot-dip galvanized via chemical degreasing, rinsing, acid pickling, fluxing, and molten zinc immersion at ~450°C to develop metallurgically bonded Gamma, Delta, Zeta, and pure Eta zinc layers (minimum 86 microns per ASTM A123, BS EN ISO 1461 & IS 2629/2633/4759/6745).";

/** Exactly 3 primary product pillars displayed on /products/ */
export const MAIN_PRODUCT_CATEGORIES: MainProductCategoryCard[] = [
  {
    id: "main-galvanized-product",
    name: "Galvanized Product",
    href: ROUTES.galvanizedProducts,
    image: "/assets/parco/prod-angle.jpg",
    imageAlt: "PARCO Hot-Dip Galvanized Steel Products",
    description:
      "Explore our range of hot-dip galvanized steel products, including structural sections, earthing solutions, plates, cable trays, gratings, handrails and solar structure components.",
    ctaLabel: "EXPLORE PRODUCTS",
  },
  {
    id: "main-site-barricade-system",
    name: "Site Barricade System",
    href: ROUTES.siteBarricade,
    image: "/assets/parco/site-barricade-system.webp",
    imageAlt: "PARCO SITEGUARD Hot Dip Galvanized Site Barricade System",
    description:
      "Discover durable galvanized site barricade solutions designed for construction sites, infrastructure projects and workplace safety.",
    ctaLabel: "EXPLORE PRODUCTS",
  },
  {
    id: "main-galvanized-fencing-system",
    name: "Galvanized Fencing System",
    href: ROUTES.galvanizedFencing,
    image: "/assets/parco/galvanized-fencing-system.webp",
    imageAlt: "PARCO FARMGUARD Hot Dip Galvanized Fencing System",
    description:
      "Explore galvanized fencing solutions designed for reliable perimeter protection and industrial applications.",
    ctaLabel: "EXPLORE PRODUCTS",
  },
];

/** 7 core galvanized product categories displayed on /products/galvanized-products/ */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "cat-structures",
    slug: "structures",
    name: "Structures",
    badge: "Category 01",
    href: ROUTES.structures,
    bannerImage: "/assets/parco/prod-angle.jpg",
    bannerAlt: "Hot-dip galvanized structural angles, channels, beams, and fencing angles",
    intro:
      "Hot-dip galvanized mild steel angles, C-channels, I-beams, and GI fencing angles built for heavy structural load bearing and atmospheric protection.",
    description:
      "PARCO Engineers stocks and manufactures mild steel structural profiles protected by hot-dip galvanizing (minimum 86 microns) to ASTM A123, BS EN ISO 1461, and IS 2629/2633/4759/6745 standards.",
    overview:
      "Engineered for communication towers, transmission structures, bridge frames, factory sheds, switchyards, and highway/railway boundaries, our galvanized structural sections eliminate recurring repainting cycles.",
    applications: [
      "Communication & power transmission towers",
      "Industrial factory sheds & EOT crane gantries",
      "Bridges, lift shafts & substation switchyards",
      "Highway, railway, solar park & agricultural perimeter fencing",
    ],
    highlights: [
      "Angles from 25 × 25 × 3 mm to 150 × 150 × 20 mm",
      "C-Channels from 75 × 40 mm to 400 × 100 mm",
      "Beams from 100 × 50 mm to 400 × 140 mm (up to 600 mm per brochure)",
      "ASTM A123, BS EN ISO 1461 & IS 2629/2633/4759/6745 certified",
    ],
    productSlugs: [
      "hot-dip-galvanized-angles",
      "hot-dip-galvanized-channels",
      "hot-dip-galvanized-beams",
      "gi-fencing-angles",
    ],
  },
  {
    id: "cat-earthing",
    slug: "earthing",
    name: "Earthing",
    badge: "Category 02",
    href: ROUTES.earthing,
    bannerImage: "/assets/parco/prod-earthing-flat.jpg",
    bannerAlt: "Hot-dip galvanized earthing flats, rods, and round bars",
    intro:
      "Hot-dip galvanized earthing flats (strips), grounding rods, and GI round bars engineered for reliable fault-current dissipation and lightning protection.",
    description:
      "Substation switchyards, telecom installations, industrial plants, and buildings rely on PARCO galvanized earthing materials to maintain minimum earth resistance while preventing underground soil corrosion.",
    overview:
      "Protected with a minimum 86-micron zinc barrier conforming to ASTM A123 and BS EN ISO 1461, our earthing conductors provide dependable electrical grounding while deterring site theft compared to bare copper.",
    applications: [
      "Power substation & switchyard earthing grids",
      "Lightning protection systems & telecom grounding",
      "Transformer, switchgear & motor body earthing",
      "Data center equipotential bonding networks",
    ],
    highlights: [
      "Earthing Flats from 20 × 3 mm to 150 × 12 mm (26+ size options)",
      "Earthing Rods from 20 mm to 50 mm diameter",
      "GI Round Bars from 10 mm to 25 mm (up to 50 mm per brochure)",
      "Minimum 86 microns molten-zinc protection against damp soils",
    ],
    productSlugs: [
      "hot-dip-galvanized-earthing-flats",
      "hot-dip-galvanized-earthing-rods",
      "hot-dip-galvanized-round-bar",
    ],
  },
  {
    id: "cat-plates",
    slug: "plates",
    name: "Plates",
    badge: "Category 03",
    href: ROUTES.plates,
    bannerImage: "/assets/parco/prod-checkered-plate.jpg",
    bannerAlt: "Hot-dip galvanized plates, checkered plates, and foundation base plates",
    intro:
      "Hot-dip galvanized earthing plates, anti-slip checkered floor plates, and structural column base plates built for load stability and wet-surface safety.",
    description:
      "From buried electrical grounding pits and non-slip warehouse loading ramps to 40 mm thick structural column base plates, PARCO supplies mild steel plates hot-dip galvanized after cutting and drilling.",
    overview:
      "Protecting every sheared edge and drilled anchor hole with molten zinc prevents creeping rust at foundation plinths, skywalks, ramps, and buried earth pits.",
    applications: [
      "Electrical grounding pits & buried earthing electrodes",
      "Warehouse ramps, railway platforms & pedestrian skywalks",
      "Steel column & equipment foundation base plates",
      "HVAC plant decks, industrial floors & roofs",
    ],
    highlights: [
      "Earthing & Structural Plates: 3 mm to 20 mm (2'×2' & 8'×4')",
      "Checkered Plates: 3 mm to 10 mm raised non-slip pattern",
      "Base Plates: 3 mm to 40 mm custom square & rectangular",
      "Post-drilling galvanizing seals every bolt hole",
    ],
    productSlugs: [
      "hot-dip-galvanized-plates",
      "hot-dip-galvanized-checkered-plate",
      "hot-dip-galvanized-base-plate",
    ],
  },
  {
    id: "cat-cable-tray-system",
    slug: "cable-tray-system",
    name: "Cable Tray System",
    badge: "Category 04",
    href: ROUTES.cableTraySystem,
    bannerImage: "/assets/parco/prod-cable-tray.jpg",
    bannerAlt: "Hot-dip galvanized perforated and ladder cable trays",
    intro:
      "Hot-dip galvanized perforated cable trays and ladder-type cable trays engineered for safe, ventilated, and organized routing of power and data cabling.",
    description:
      "Specified across data centers, refineries, commercial buildings, metro projects, and industrial plants, PARCO cable tray systems mount cleanly onto walls, ceilings, racks, and overhead trapeze supports.",
    overview:
      "With perforated options from 50 mm to 1000 mm and heavy-duty ladder trays from 100 mm to 1000 mm, both tray profiles maintain a minimum 86-micron hot-dip galvanized shield against indoor humidity and coastal atmospheres.",
    applications: [
      "Data center overhead & underfloor power/fiber runs",
      "Commercial building electrical & BMS cable routing",
      "Power plants, oil & gas, and industrial pipe racks",
      "Coastal, metro & outdoor exposed infrastructure",
    ],
    highlights: [
      "Perforated Cable Trays: 50 mm to 1000 mm widths",
      "Ladder Cable Trays: 100 mm to 1000 mm widths",
      "High ventilation & easy inspection along cable runs",
      "Compliant with ASTM A123, BS EN ISO 1461 & IS standards",
    ],
    productSlugs: [
      "hot-dip-galvanized-perforated-cable-trays",
      "hot-dip-galvanized-ladder-cable-trays",
    ],
  },
  {
    id: "cat-gratings",
    slug: "gratings",
    name: "Gratings",
    badge: "Category 05",
    href: ROUTES.gratings,
    bannerImage: "/assets/parco/prod-grating.jpg",
    bannerAlt: "Hot-dip galvanized electroforged industrial gratings",
    intro:
      "Hot-dip galvanized electroforged steel gratings engineered for non-slip strength, liquid drainage, and heavy-duty walkways across industrial sites.",
    description:
      "Constructed with a rigid welded grid geometry, PARCO GI Gratings combine high load-bearing strength with light structural weight for galleries, gangways, drainage trenches, and maintenance access platforms.",
    overview:
      "Each panel undergoes hot-dip galvanizing after welding to seal every bar intersection against washdowns, rain, and industrial chemicals.",
    applications: [
      "Industrial walkways, catwalks & maintenance platforms",
      "Storage mezzanine floors & galleries",
      "Stormwater & process drainage trench covers",
      "Marine environment structures & plant stair treads",
    ],
    highlights: [
      "Sizes: 300 mm to 1000 mm (standard full panels 1000/1200 × 6000 mm)",
      "Non-slip walking surface with rapid drainage",
      "Rust-proof post-weld hot-dip zinc coating (86+ microns)",
      "Custom manufactured to customer trench & tread drawings",
    ],
    productSlugs: ["hot-dip-galvanized-gratings"],
  },
  {
    id: "cat-handrail-system",
    slug: "handrail-system",
    name: "Handrail System",
    badge: "Category 06",
    href: ROUTES.handrailSystem,
    bannerImage: "/assets/parco/prod-handrail.webp",
    bannerAlt: "Hot-dip galvanized tubular handrail system",
    intro:
      "Tubular hot-dip galvanized handrail and guardrail systems engineered for stairway, platform, and elevated walkway fall safety.",
    description:
      "Supported by rigid balusters and wall or floor brackets, PARCO GI Handrails provide reliable safety guarding across industrial plants, power stations, and public transit corridors with minimal maintenance.",
    overview:
      "Hot-dip galvanized in 25 mm to 50 mm tubular profiles, these handrails resist humid, coastal, and outdoor weather conditions without paint blistering or rust stains.",
    applications: [
      "Power plant turbine, boiler & elevated walkways",
      "Stairways, escalators & industrial access platforms",
      "Metro stations, foot-over-bridges & public corridors",
      "Marine jetties, guardrails & industrial safety barriers",
    ],
    highlights: [
      "Tube diameters: 25 mm to 50 mm (35–50 mm per brochure)",
      "Minimum 86 microns zinc protection for outdoor durability",
      "Proven deployment across Ghatampur Thermal Power Plant",
      "Low-maintenance safety protection compliant with ASTM A123",
    ],
    productSlugs: ["hot-dip-galvanized-handrails"],
  },
  {
    id: "cat-solar-structures",
    slug: "solar-structures",
    name: "Solar Structures",
    badge: "Category 07",
    href: ROUTES.solarStructures,
    bannerImage: "/assets/parco/galvanized-unistrut-channel.webp",
    bannerAlt: "Hot-dip galvanized square pipes, round pipes, unistrut channels, and slotted angles for solar structures",
    intro:
      "Hot-dip galvanized square pipes, round pipes, unistrut channels, and slotted angles engineered for SolSun solar mounting and modular industrial framing.",
    description:
      "Solar installations face decades of direct UV, monsoon winds, and coastal air. PARCO supplies the complete hot-dip galvanized framing suite—square pipes, round pipes, Unistrut strut channels, and pre-punched slotted angles.",
    overview:
      "Protected with a minimum 86-micron molten zinc coating, every hollow section, slot, and hole enables rapid bolt-together site assembly without welding while maintaining 25+ year outdoor structural life.",
    applications: [
      "Rooftop & utility-scale solar PV mounting frameworks (SolSun)",
      "HVAC ducts, pipes, and electrical conduit support racks",
      "Modular warehouse shelving & equipment support stands",
      "Fencing, railings, plumbing & infrastructure framing",
    ],
    highlights: [
      "GI Square Pipes: 40 × 40 mm to 300 × 300 mm",
      "GI Round Pipes: 25 mm to 600 mm",
      "GI Unistrut Channels: 41 × 21 mm to 41 × 41 mm",
      "GI Slotted Angles: 35 mm to 50 mm",
    ],
    productSlugs: [
      "hot-dip-galvanized-square-pipe",
      "hot-dip-galvanized-round-pipe",
      "hot-dip-galvanized-unistrut-channel",
      "hot-dip-galvanized-slotted-angles",
    ],
  },
];

/** All verified PARCO products with authentic images, specifications, and reference provenance. */
export const PRODUCTS: ProductItem[] = [
  // ======================== STRUCTURES (4) ========================
  {
    id: "prod-gi-angles",
    slug: "hot-dip-galvanized-angles",
    categorySlug: "structures",
    categoryName: "Structures",
    name: "Hot Dip Galvanized Angles",
    shortTitle: "Hot Dip Galvanized Angles",
    badge: "Structures",
    href: `${ROUTES.structures}/hot-dip-galvanized-angles`,
    image: "/assets/parco/prod-angle.jpg",
    imageAlt: "Hot Dip Galvanized Angles — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-angle.jpg", alt: "Hot Dip Galvanized Angle Section" },
      { src: "/assets/parco/infra-overview.webp", alt: "Galvanized structural framing installation" },
      { src: "/assets/parco/galvanization-process.jpg", alt: "Hot-dip galvanizing bath line" },
    ],
    intro:
      "MS angles treated with a protective zinc coating through hot-dip galvanizing for communication towers, railway & highway protection, and structural framing.",
    description:
      "Hot Dip Galvanized (GI) Angles are mild steel structural angles coated with a protective layer of zinc through hot-dip galvanizing. They are widely used in communication towers, electrical transmission supports, railway & highway protection, lamp posts, marine structures, and construction steel frameworks where long-term corrosion durability and low maintenance are essential.",
    specs: [
      {
        label: "Sizes",
        value: "25 × 25 × 3 mm to 150 × 150 × 20 mm (Catalogue size chart; Brochure lists up to 150 × 150 × 16 mm)",
      },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: [
      "25 × 25 × 3 mm",
      "25 × 25 × 5 mm",
      "32 × 32 × 3 mm",
      "35 × 35 × 5 mm",
      "37 × 37 × 3 mm",
      "40 × 40 × 5 mm",
      "40 × 40 × 6 mm",
      "50 × 50 × 5 mm",
      "50 × 50 × 6 mm",
      "65 × 65 × 6 mm",
      "75 × 75 × 6 mm",
      "75 × 75 × 8 mm",
      "75 × 75 × 10 mm",
      "90 × 90 × 10 mm",
      "100 × 100 × 10 mm",
      "130 × 130 × 10 mm",
      "150 × 150 × 16 mm",
      "150 × 150 × 20 mm",
    ],
    materialInfo: "Mild steel structural L-angle sections cleanly pickled and fluxed prior to hot-dip immersion.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Communication & transmission towers",
      "Railway, highway & substation bracing",
      "Lamp posts, marine structures & outdoor frames",
      "Construction steel frameworks & industrial fabrication",
    ],
    benefits: [
      "Minimum 86 microns metallurgically bonded zinc coating",
      "Complete edge and corner coverage against coastal & monsoon rust",
      "18+ standard cross-sections stocked in Kalamboli",
      "Zero recurring repainting expense over service life",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-channels",
      "hot-dip-galvanized-beams",
      "gi-fencing-angles",
      "hot-dip-galvanized-base-plate",
    ],
    faqs: [
      {
        question: "What standards do PARCO Hot Dip Galvanized Angles meet?",
        answer:
          "They conform to ASTM A123, BS EN ISO 1461, and Indian Standards IS 2629, IS 2633, IS 4759, and IS 6745 with a minimum coating thickness of 86 microns.",
      },
      {
        question: "Which size range is available in GI Angles?",
        answer:
          "Standard stocked sizes span from 25 × 25 × 3 mm up to 150 × 150 × 20 mm across equal and unequal structural profiles.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-angles/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-channels",
    slug: "hot-dip-galvanized-channels",
    categorySlug: "structures",
    categoryName: "Structures",
    name: "Hot Dip Galvanized Channels",
    shortTitle: "Hot Dip Galvanized Channels",
    badge: "Structures",
    href: `${ROUTES.structures}/hot-dip-galvanized-channels`,
    image: "/assets/parco/prod-channel.webp",
    imageAlt: "Hot Dip Galvanized C Channels — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-channel.webp", alt: "Hot Dip Galvanized C-Channel Section" },
      { src: "/assets/parco/airport-infra.webp", alt: "Structural channel infrastructure framework" },
    ],
    intro:
      "MS channels coated with zinc through hot-dip galvanizing for rigid structural support in buildings, bridges, lift shafts, and switchyards.",
    description:
      "Hot Dip Galvanized (GI) C Channels are MS channels protected with a uniform zinc layer via hot-dip galvanization. Characterized by their rigid C-shaped cross-section, GI channels support heavy structural loads across residential construction, facades, precast concrete frames, traffic tunnels, lift installations, bridges, crane runway fixings, and substation switchyards.",
    specs: [
      {
        label: "Sizes",
        value: "75 × 40 mm to 400 × 100 mm (Product page notes 75 × 40 mm to 200 × 75 mm; Catalogue extends to 400 × 100 mm)",
      },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel (ISMC)" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: [
      "75 × 40 mm",
      "100 × 50 mm",
      "125 × 65 mm",
      "150 × 75 mm",
      "200 × 75 mm",
      "250 × 80 mm",
      "300 × 90 mm",
      "400 × 100 mm",
    ],
    materialInfo: "ISMC mild steel channels cut and drilled as needed before immersion in molten zinc.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Building facades, lift shafts & precast concrete frames",
      "Bridges, traffic tunnels & crane runway fixings",
      "Substation switchyard & railway infrastructure structures",
      "Marine & outdoor industrial equipment frames",
    ],
    benefits: [
      "C-section geometry resists high bending & torsional forces",
      "Complete internal web & flange zinc sealing",
      "Ready availability across 8 standard structural widths",
      "Custom pre-drilled lengths avoid field corrosion",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-angles",
      "hot-dip-galvanized-beams",
      "hot-dip-galvanized-unistrut-channel",
    ],
    faqs: [
      {
        question: "Where are Hot Dip Galvanized C-Channels most commonly deployed?",
        answer:
          "They are extensively used in bridges, elevator shafts, switchyard structures, precast concrete joints, crane runway supports, and building frameworks.",
      },
      {
        question: "What channel sizes does PARCO supply?",
        answer:
          "Sizes range from ISMC 75 × 40 mm up to 400 × 100 mm as documented across PARCO's galvanized products catalogue and brochure.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-c-channels/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-beams",
    slug: "hot-dip-galvanized-beams",
    categorySlug: "structures",
    categoryName: "Structures",
    name: "Hot Dip Galvanized Beams",
    shortTitle: "Hot Dip Galvanized Beams",
    badge: "Structures",
    href: `${ROUTES.structures}/hot-dip-galvanized-beams`,
    image: "/assets/parco/prod-beam.jpg",
    imageAlt: "Hot Dip Galvanized Steel I-Beams — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-beam.jpg", alt: "Hot Dip Galvanized Steel I-Beam" },
      { src: "/assets/parco/infra-overview.webp", alt: "Heavy structural portal frame steel" },
    ],
    intro:
      "Heavy-duty mild steel I-beams coated with molten zinc for factory sheds, EOT crane gantries, bridges, shipbuilding, and conveyors.",
    description:
      "Hot Dip Galvanized (GI) Beams are MS I-beams protected with a thick zinc alloy barrier through hot-dip galvanizing. Engineered for heavy spans and dynamic industrial loads, these beams are widely utilized in factory sheds, EOT cranes and gantries, bridge construction, ship building, conveyor structures, boilers, agricultural equipment, and truck-trailer chassis.",
    specs: [
      {
        label: "Sizes",
        value: "100 × 50 mm to 400 × 140 mm (Brochure notes 100 mm to 600 mm range)",
      },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel (ISMB)" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: [
      "100 × 50 mm",
      "150 × 75 mm",
      "200 × 100 mm",
      "250 × 125 mm",
      "300 × 140 mm",
      "350 × 140 mm",
      "400 × 140 mm",
    ],
    materialInfo: "Mild steel I-beam sections handled via 3 overhead cranes at our Kalamboli unit.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Factory sheds & EOT crane gantry beams",
      "Building superstructures, bridges & overpasses",
      "Ship building, conveyor frameworks & boilers",
      "Truck-trailer chassis & heavy agricultural machinery",
    ],
    benefits: [
      "Retains rated structural load strength against coastal & chemical corrosion",
      "Eliminates high-elevation repainting in factory bays and bridges",
      "Consistent 86+ micron zinc adhesion across flanges and web",
      "Backed by 50-ton weigh bridge & dedicated logistics dispatch",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-channels",
      "hot-dip-galvanized-angles",
      "hot-dip-galvanized-base-plate",
    ],
    faqs: [
      {
        question: "What beam sections are covered in the PARCO catalogue?",
        answer:
          "Standard GI I-Beams span 100 × 50 mm, 150 × 75 mm, 200 × 100 mm, 250 × 125 mm, 300 × 140 mm, 350 × 140 mm, and 400 × 140 mm (with brochure coverage up to 600 mm).",
      },
      {
        question: "Are GI beams suitable for EOT crane runways and shipbuilding?",
        answer:
          "Yes, they are specifically recommended on the official PARCO catalogue for EOT crane gantries, factory sheds, bridges, and marine/shipbuilding applications.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-beams/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-fencing-angles",
    slug: "gi-fencing-angles",
    categorySlug: "structures",
    categoryName: "Structures",
    name: "GI Fencing Angles",
    shortTitle: "GI Fencing Angles",
    badge: "Structures",
    href: `${ROUTES.structures}/gi-fencing-angles`,
    image: "/assets/parco/gi-fencing-angles.jpg",
    imageAlt: "GI Fencing Angles — Y-Post Galvanized Fencing Angle",
    gallery: [
      { src: "/assets/parco/gi-fencing-angles.jpg", alt: "Hot-Dip Galvanized Y-Arm Fencing Angle" },
      { src: "/assets/parco/galvanized-fencing-system.webp", alt: "PARCO FARMGUARD Perimeter Fencing Assembly" },
    ],
    intro:
      "Hot-dip galvanized structural fencing angles used for boundary fencing supports across agricultural, solar, railway, highway, and industrial sites.",
    description:
      "GI Fencing Angles are mild steel angle posts hot-dip galvanized for reliable outdoor boundary security. Engineered for fencing supports, industrial and residential enclosures, agricultural land protection, highway and railway boundaries, solar plant perimeters, and construction site safety barriers, they resist soil-line dampness and weather corrosion.",
    specs: [
      {
        label: "Sizes",
        value: "Custom & Standard Fencing Angle Sections (e.g. 40 × 40 × 5 mm per FARMGUARD spec; Request Quote for exact schedule)",
      },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    materialInfo: "Pre-punched straight or Y-arm mild steel angle posts hot-dip galvanized after fabrication.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Highway, railway & metro perimeter fencing",
      "Solar plant boundary enclosures",
      "Agricultural farms, plantations & orchards",
      "Industrial, warehouse & residential enclosures",
    ],
    benefits: [
      "Withstands soil-collar dampness, fertilizers, and monsoon rains",
      "Compatible with barbed wire, chain-link mesh & concertina coils",
      "Maintains upright rigidity without rust flaking",
      "Zero periodic repainting compared to painted MS posts",
    ],
    relatedSlugs: [
      "galvanized-fencing-system",
      "hot-dip-galvanized-angles",
      "site-barricade-system",
    ],
    faqs: [
      {
        question: "What applications use PARCO GI Fencing Angles?",
        answer:
          "They are used as structural posts for fencing supports across highway and railway perimeters, solar farms, agricultural boundaries, industrial premises, and residential plots.",
      },
      {
        question: "Can custom lengths and Y-top overhangs be ordered?",
        answer:
          "Yes, use the Request a Quote CTA to specify post height, section thickness, punch hole spacing, or Y-arm overhang requirements.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/gi-fencing-angles/",
    verificationStatus: "partial-brochure-verified",
    verificationNote:
      "The official webpage table repeated Beam dimensions (1000×50–300×140 mm) by mistake; typical fencing angle sizing (40×40×5 mm) is verified from PARCO FARMGUARD documentation, and full custom size schedules are available via Request a Quote.",
  },

  // ======================== EARTHING (3) ========================
  {
    id: "prod-gi-earthing-flats",
    slug: "hot-dip-galvanized-earthing-flats",
    categorySlug: "earthing",
    categoryName: "Earthing",
    name: "Hot Dip Galvanized Earthing Flats",
    shortTitle: "Hot Dip Galvanized Earthing Flats",
    badge: "Earthing",
    href: `${ROUTES.earthing}/hot-dip-galvanized-earthing-flats`,
    image: "/assets/parco/prod-earthing-flat.jpg",
    imageAlt: "Hot Dip Galvanized Earthing Flats / GI Strips",
    gallery: [
      { src: "/assets/parco/prod-earthing-flat.jpg", alt: "Hot Dip Galvanized Earthing Flats" },
      { src: "/assets/parco/prod-plate.jpg", alt: "Compatible GI Earthing Plates" },
    ],
    intro:
      "MS flat earthing strips (GI Patti) coated via hot-dip galvanizing to connect electrical installations reliably to grounding bars and earth pits.",
    description:
      "Hot Dip Galvanized (GI) Earthing Flats are MS flat bars treated with a dense zinc coating via hot-dip galvanization. Connected directly to main earthing bars and earth electrodes, GI Flats deliver required minimum earthing resistance for installations while deterring cable theft and resisting soil moisture corrosion across substations, railways, industrial plants, and buildings.",
    specs: [
      { label: "Size Range", value: "20 × 3 mm to 150 × 12 mm" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel Flat Strip" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: [
      "20 × 3 mm",
      "25 × 3 mm",
      "25 × 5 mm",
      "25 × 6 mm",
      "32 × 5 mm",
      "32 × 6 mm",
      "40 × 3 mm",
      "40 × 5 mm",
      "40 × 6 mm",
      "50 × 3 mm",
      "50 × 5 mm",
      "50 × 6 mm",
      "50 × 8 mm",
      "50 × 10 mm",
      "50 × 12 mm",
      "63 × 6 mm",
      "63 × 8 mm",
      "63 × 10 mm",
      "75 × 6 mm",
      "75 × 8 mm",
      "75 × 10 mm",
      "75 × 12 mm",
      "100 × 6 mm",
      "100 × 8 mm",
      "125 × 6 mm",
      "150 × 6 mm",
    ],
    materialInfo: "Rolled mild steel flat bar sections pickled and fluxed for uninterrupted edge-to-edge zinc coverage.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Substation & transformer earthing mats",
      "Data center equipotential grounding & lightning protection",
      "Building, metro & industrial machinery earthing",
      "Solar park & outdoor switchgear grounding buses",
    ],
    benefits: [
      "Achieves low earth resistance at a fraction of insulated copper cost",
      "Deters field theft on open infrastructure worksites",
      "26 exact standard flat sizes stocked ready for dispatch",
      "Long underground & outdoor life with 86+ microns zinc",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-earthing-rods",
      "hot-dip-galvanized-plates",
      "hot-dip-galvanized-round-bar",
    ],
    faqs: [
      {
        question: "Why choose GI Earthing Flats over insulated cables or copper strips?",
        answer:
          "GI earthing flats deliver the required low earth resistance at lower material cost while deterring site theft, protected against corrosion by hot-dip zinc.",
      },
      {
        question: "Which GI earthing flat sizes are available?",
        answer:
          "PARCO stocks 26 standard dimensions from 20 × 3 mm up to 150 × 6 mm (and 150 × 10 / 12 mm), covering both light panel grounding and heavy substation grids.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-earthing-flats/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-earthing-rods",
    slug: "hot-dip-galvanized-earthing-rods",
    categorySlug: "earthing",
    categoryName: "Earthing",
    name: "Hot Dip Galvanized Earthing Rods",
    shortTitle: "Hot Dip Galvanized Earthing Rods",
    badge: "Earthing",
    href: `${ROUTES.earthing}/hot-dip-galvanized-earthing-rods`,
    image: "/assets/parco/prod-earthing-rod.webp",
    imageAlt: "Hot Dip Galvanized Earthing Rods — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-earthing-rod.webp", alt: "Hot Dip Galvanized Earthing Electrodes" },
      { src: "/assets/parco/prod-earthing-flat.jpg", alt: "GI Earthing Strips for interconnection" },
    ],
    intro:
      "Heavy steel grounding rods coated with zinc via hot-dip galvanizing to establish safe soil contact for fault current dissipation and lightning protection.",
    description:
      "Hot Dip Galvanized (GI) Earthing Rods are solid mild steel electrodes protected with a heavy zinc coating via hot-dip galvanizing. Engineered to resist aggressive underground moisture, they establish a dependable electrical bond with earth strata to protect transformers, telecom installations, and electrical networks against faults and lightning strikes.",
    specs: [
      { label: "Diameter Range", value: "20 mm to 50 mm" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel Rod" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: ["20 mm Dia", "25 mm Dia", "32 mm Dia", "40 mm Dia", "50 mm Dia"],
    materialInfo: "Rigid mild steel rod stock galvanized after threading or lug preparation.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Electrical grounding & deep earth electrodes",
      "Lightning arrester earthing pits",
      "Substation & switchyard safety installations",
      "Telecommunications tower grounding",
    ],
    benefits: [
      "Rigid construction resists bending when driven into compacted ground",
      "Subterranean zinc coating prevents rapid moisture pitting",
      "Pairs cleanly with GI earthing flats and earthing plates",
      "Consistent 86+ micron protective layer",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-earthing-flats",
      "hot-dip-galvanized-plates",
      "hot-dip-galvanized-round-bar",
    ],
    faqs: [
      {
        question: "What diameters are available for GI Earthing Rods?",
        answer:
          "PARCO supplies hot-dip galvanized earthing rods from 20 mm up to 50 mm diameter per official specification.",
      },
      {
        question: "What are the primary uses of GI Earthing Rods?",
        answer:
          "They provide safe dissipation of electrical fault currents and lightning surges in electrical grounding pits, substations, and telecom facilities.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-earthing-rods/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-round-bar",
    slug: "hot-dip-galvanized-round-bar",
    categorySlug: "earthing",
    categoryName: "Earthing",
    name: "Hot Dip Galvanized Round Bar",
    shortTitle: "Hot Dip Galvanized Round Bar",
    badge: "Earthing",
    href: `${ROUTES.earthing}/hot-dip-galvanized-round-bar`,
    image: "/assets/parco/prod-round-bar.jpg",
    imageAlt: "Hot Dip Galvanized Round Bar — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-round-bar.jpg", alt: "Hot Dip Galvanized Round Bars" },
      { src: "/assets/parco/prod-earthing-rod.webp", alt: "Grounding electrodes" },
    ],
    intro:
      "Hot-dip galvanized mild steel round bars engineered for earthing conductors, structural reinforcement, hinges, railing pickets, and ground stakes.",
    description:
      "Hot Dip Galvanized (GI) Round Bars are mild steel bars protected with a zinc barrier via hot-dip galvanizing. Offering high durability in exposed or soil-contact environments, common applications span electrical earthing meshes, construction tie reinforcement, outdoor hinge pins, railing assemblies, agricultural equipment, and ground stakes.",
    specs: [
      {
        label: "Diameter Range",
        value: "10 mm to 25 mm (PARCO Brochure extends up to 50 mm)",
      },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel Bar" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: ["10 mm", "12 mm", "16 mm", "20 mm", "25 mm", "Up to 50 mm per Brochure"],
    materialInfo: "Solid mild steel round sections cleaned and immersed in molten zinc.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Substation & exposed earthing meshes",
      "Construction sag tie rods & reinforcement",
      "Railing assemblies, hinges & outdoor utility stakes",
      "Agricultural equipment & exposed industrial supports",
    ],
    benefits: [
      "Circumferential zinc layer shields outdoor & soil-contact bars",
      "Multi-purpose diameters covering both earthing & light hardware",
      "Conforms to ASTM A123 & BS EN ISO 1461 standards",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-earthing-rods",
      "hot-dip-galvanized-earthing-flats",
      "hot-dip-galvanized-angles",
    ],
    faqs: [
      {
        question: "What sizes are stocked for GI Round Bars?",
        answer:
          "Product page specifications list 10 mm to 25 mm, while the official PARCO brochure covers round bars from 10 mm up to 50 mm.",
      },
      {
        question: "Can GI Round Bars be used outdoors and in soil?",
        answer:
          "Yes, hot-dip galvanizing makes them ideal for exposed hinges, railing systems, ground stakes, and earthing conductors.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-round-bar/",
    verificationStatus: "verified",
  },

  // ======================== PLATES (3) ========================
  {
    id: "prod-gi-plates",
    slug: "hot-dip-galvanized-plates",
    categorySlug: "plates",
    categoryName: "Plates",
    name: "Hot Dip Galvanized Plates / Earthing Plates",
    shortTitle: "Hot Dip Galvanized Plates",
    badge: "Plates",
    href: `${ROUTES.plates}/hot-dip-galvanized-plates`,
    image: "/assets/parco/prod-plate.jpg",
    imageAlt: "Hot Dip Galvanized Plates / Earthing Plates — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-plate.jpg", alt: "Hot Dip Galvanized Mild Steel Plate" },
      { src: "/assets/parco/prod-earthing-flat.jpg", alt: "Earthing Strips for plate connection" },
    ],
    intro:
      "MS plates treated with hot-dip galvanizing, essential for buried electrical earthing pits, HVAC bases, roofs, panels, and industrial components.",
    description:
      "Hot Dip Galvanized (GI) Plates and Earthing Plates are MS plates coated with zinc through the hot-dip galvanizing process. Buried GI earthing plates provide high surface contact inside grounding pits for reliable fault-current dissipation, while structural plates serve roofs, HVAC assemblies, electrical appliances, transportation, and machinery construction.",
    specs: [
      { label: "Thickness Range", value: "3 mm to 20 mm" },
      { label: "Standard Dimensions", value: "2' × 2' (Earthing) & 8' × 4' (Full Plate)" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel Plate" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
    ],
    standardSizes: [
      "2' × 2' × 3 mm / 4 mm / 5 mm / 6 mm / 8 mm / 10 mm / 12 mm",
      "8' × 4' × 3 mm / 4 mm / 5 mm / 6 mm / 8 mm / 10 mm / 12 mm / 16 mm / 20 mm",
    ],
    materialInfo: "Mild steel plates cut and punched before hot-dip zinc immersion.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Buried electrical earthing pits & substations",
      "Roofs, electrical panels & HVAC housings",
      "Construction gussets & industrial machinery",
      "Transportation & agricultural equipment fabrication",
    ],
    benefits: [
      "Wide stock in both 2'×2' earthing plates and 8'×4' full plates",
      "Long corrosion endurance in damp earthing pits",
      "Pre-galvanizing edge sealing protects sheared contours",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-earthing-flats",
      "hot-dip-galvanized-checkered-plate",
      "hot-dip-galvanized-base-plate",
    ],
    faqs: [
      {
        question: "What dimensions are offered in GI Plates / Earthing Plates?",
        answer:
          "Standard catalogue inventory includes 2' × 2' plates (3 mm to 12 mm) for earthing pits and 8' × 4' plates (3 mm to 20 mm) for industrial fabrication.",
      },
      {
        question: "How does a galvanized earthing plate protect electrical installations?",
        answer:
          "Buried in the ground and bonded via GI earthing flats, its wide zinc-protected surface safely dissipates fault currents and lightning surges.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-plates-earthing-plates/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-checkered-plate",
    slug: "hot-dip-galvanized-checkered-plate",
    categorySlug: "plates",
    categoryName: "Plates",
    name: "Hot Dip Galvanized Checkered Plate",
    shortTitle: "Hot Dip Galvanized Checkered Plate",
    badge: "Plates",
    href: `${ROUTES.plates}/hot-dip-galvanized-checkered-plate`,
    image: "/assets/parco/prod-checkered-plate.jpg",
    imageAlt: "Hot Dip Galvanized Checkered Plate — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-checkered-plate.jpg", alt: "Raised Pattern GI Chequered Plate" },
      { src: "/assets/parco/prod-grating.jpg", alt: "Walkway steel gratings" },
    ],
    intro:
      "Raised diamond/patterned MS floor plates treated with hot-dip galvanizing for slip-resistant warehouse ramps, railway platforms, and skywalks.",
    description:
      "Hot Dip Galvanized (GI) Chequered Plates feature a raised embossed surface pattern over mild steel, protected by molten zinc immersion. Engineered for enhanced foot and tyre traction under rain, oil, or heavy foot traffic, they are standard across warehouse loading ramps, railway platforms, pedestrian skywalks, industrial walkways, and vehicle flooring.",
    specs: [
      { label: "Thickness Range", value: "3 mm to 10 mm" },
      { label: "Standard Sheet Size", value: "8' × 4' (2440 × 1220 mm)" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Patterned MS Plate" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
    ],
    standardSizes: [
      "8' × 4' × 3 mm",
      "8' × 4' × 4 mm",
      "8' × 4' × 5 mm",
      "8' × 4' × 6 mm",
      "8' × 4' × 8 mm",
      "8' × 4' × 10 mm",
    ],
    materialInfo: "Raised-lug mild steel chequered sheet coated uniformly via molten zinc dipping.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Warehouse loading bays, ramps & access platforms",
      "Railway platforms & pedestrian skywalks",
      "Industrial staircases, factory aisles & catwalks",
      "Commercial vehicle flooring & trench covers",
    ],
    benefits: [
      "Raised pattern improves tyre and footwear traction in wet zones",
      "Metallurgical zinc bond resists wear & outdoor rain corrosion",
      "Available across 3 mm to 10 mm thickness gauges",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-plates",
      "hot-dip-galvanized-gratings",
      "hot-dip-galvanized-base-plate",
    ],
    faqs: [
      {
        question: "What sheet dimensions and thicknesses are available in GI Checkered Plates?",
        answer:
          "Standard sheets measure 8' × 4' and are stocked in 3 mm, 4 mm, 5 mm, 6 mm, 8 mm, and 10 mm thicknesses.",
      },
      {
        question: "Where are GI Checkered Plates typically installed?",
        answer:
          "They are installed on industrial walkways, loading bay ramps, staircases, railway platforms, skywalks, and commercial vehicle floors.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-checkered-plate/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-base-plate",
    slug: "hot-dip-galvanized-base-plate",
    categorySlug: "plates",
    categoryName: "Plates",
    name: "Hot Dip Galvanized Base Plate",
    shortTitle: "Hot Dip Galvanized Base Plate",
    badge: "Plates",
    href: `${ROUTES.plates}/hot-dip-galvanized-base-plate`,
    image: "/assets/parco/prod-base-plate.webp",
    imageAlt: "Hot Dip Galvanized Base Plate — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-base-plate.webp", alt: "Drilled Hot Dip Galvanized Base Plate" },
      { src: "/assets/parco/prod-beam.jpg", alt: "Structural steel columns & beams" },
    ],
    intro:
      "Structural steel foundation base plates (3 mm to 40 mm) protected via hot-dip galvanizing to distribute column and post loads cleanly into foundations.",
    description:
      "Hot Dip Galvanized (GI) Base Plates serve as critical foundational load-transfer plates positioned between steel superstructures (columns, posts, lighting poles, and equipment frames) and concrete foundations. Because foundation bases experience pooled rainwater and dampness, hot-dip galvanizing up to 40 mm plate thicknesses safeguards outdoor structural anchors.",
    specs: [
      { label: "Thickness Range", value: "3 mm to 40 mm (Custom Square & Rectangular)" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Structural Mild Steel" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    materialInfo: "Square and rectangular steel foundation plates punched or drilled per structural drawings before galvanizing.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Structural steel column foundations & building frames",
      "Telecom towers, signage masts & utility posts",
      "Solar structure foundations & industrial skids",
      "Site barricade bases & handrail post anchors",
    ],
    benefits: [
      "Uniformly transfers superstructure loads into concrete footings",
      "Stops standing-water & monsoon crevice rust at column bases",
      "Custom thicknesses up to 40 mm manufactured to BOQ drawings",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-plates",
      "hot-dip-galvanized-beams",
      "hot-dip-galvanized-angles",
    ],
    faqs: [
      {
        question: "What thickness range does PARCO supply for GI Base Plates?",
        answer:
          "PARCO supplies Hot Dip Galvanized Base Plates ranging from 3 mm up to heavy 40 mm thickness in custom square or rectangular dimensions.",
      },
      {
        question: "Why should outdoor structural base plates be hot-dip galvanized?",
        answer:
          "Column bases trap rainwater and ground dampness after monsoons; hot-dip zinc protects the plate perimeter and anchor bolt holes over decades.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-base-plate/",
    verificationStatus: "verified",
  },

  // ======================== CABLE TRAY SYSTEM (2) ========================
  {
    id: "prod-gi-perforated-trays",
    slug: "hot-dip-galvanized-perforated-cable-trays",
    categorySlug: "cable-tray-system",
    categoryName: "Cable Tray System",
    name: "Hot Dip Galvanized Perforated Cable Trays",
    shortTitle: "Hot Dip Galvanized Perforated Cable Trays",
    badge: "Cable Tray System",
    href: `${ROUTES.cableTraySystem}/hot-dip-galvanized-perforated-cable-trays`,
    image: "/assets/parco/prod-cable-tray.jpg",
    imageAlt: "Hot Dip Galvanized Perforated Cable Trays — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-cable-tray.jpg", alt: "Hot Dip Galvanized Perforated Cable Tray" },
      { src: "/assets/parco/galvanized-unistrut-channel.webp", alt: "Unistrut channel suspension support" },
    ],
    intro:
      "Ventilated perforated metal trays coated by hot-dip galvanizing for secure floor, wall, ceiling, or rack-top electrical & data cable routing.",
    description:
      "Hot Dip Galvanized (GI) Perforated Cable Trays are slotted metal cable management trays protected with molten zinc via hot-dip galvanization. Easy to mount to ceilings, walls, floors, or server rack tops, they organize large volumes of network, control, and power cabling across commercial buildings, data centers, industrial plants, and marine installations.",
    specs: [
      { label: "Size / Width Range", value: "50 mm to 1000 mm Widths" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: [
      "50 × 25 mm",
      "75 × 25 mm",
      "100 × 25 mm",
      "100 × 50 mm",
      "150 × 25 mm",
      "150 × 50 mm",
      "200 × 25 mm",
      "200 × 50 mm",
      "250 × 25 mm",
      "250 × 50 mm",
      "300 × 25 mm",
      "300 × 50 mm",
      "Up to 1000 mm Widths",
    ],
    materialInfo: "Formed and punched sheet steel trays hot-dip galvanized after perforation.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Data center overhead & rack cable routing",
      "Commercial building electrical & BMS installations",
      "Industrial control & instrumentation corridors",
      "Outdoor, marine & coastal utility environments",
    ],
    benefits: [
      "Supports high cable volumes cleanly with smooth obstacle transitions",
      "Mounts easily to floors, walls, ceilings, or rack tops",
      "Post-punch galvanizing protects perforated slots from rust",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-ladder-cable-trays",
      "hot-dip-galvanized-unistrut-channel",
      "hot-dip-galvanized-earthing-flats",
    ],
    faqs: [
      {
        question: "What standard widths are offered in GI Perforated Cable Trays?",
        answer:
          "Catalogue sizes span 50 × 25 mm through 300 × 50 mm and scale up to 1000 mm wide on project order.",
      },
      {
        question: "Where are GI Perforated Cable Trays used?",
        answer:
          "They are used in electrical cable management, BMS systems, data centers, commercial buildings, industrial facilities, and coastal environments.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-perforated-cable-trays/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-ladder-trays",
    slug: "hot-dip-galvanized-ladder-cable-trays",
    categorySlug: "cable-tray-system",
    categoryName: "Cable Tray System",
    name: "Hot Dip Galvanized Ladder Cable Trays",
    shortTitle: "Hot Dip Galvanized Ladder Cable Trays",
    badge: "Cable Tray System",
    href: `${ROUTES.cableTraySystem}/hot-dip-galvanized-ladder-cable-trays`,
    image: "/assets/parco/galvanized-ladder-cable-tray.webp",
    imageAlt: "Hot Dip Galvanized Ladder Cable Trays — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/galvanized-ladder-cable-tray.webp", alt: "Hot Dip Galvanized Ladder Cable Tray" },
      { src: "/assets/parco/prod-cable-tray.jpg", alt: "Perforated Cable Tray option" },
    ],
    intro:
      "Heavy-duty rung-and-rail metal trays coated by hot-dip galvanizing for maximum ventilation, span strength, and electrical power cable routing.",
    description:
      "Hot Dip Galvanized (GI) Ladder Cable Trays use structural side rails connected by rugged rungs to support heavy insulated power cables over long spans. The open ladder design delivers continuous cable ventilation, simple maintenance access, and organized routing as an industrial alternative to open wiring or conduits.",
    specs: [
      { label: "Size / Width Range", value: "100 mm to 1000 mm Widths" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: [
      "150 × 50 mm",
      "300 × 50 mm",
      "300 × 75 mm",
      "450 × 50 mm",
      "450 × 75 mm",
      "500 × 50 mm",
      "500 × 75 mm",
      "600 × 50 mm",
      "600 × 75 mm",
      "750 × 50 mm",
      "750 × 75 mm",
      "100–1000 mm Width Range",
    ],
    materialInfo: "Side C-rails welded to perforated rungs and hot-dip galvanized after fabrication.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Industrial power distribution & heavy feeder runs",
      "Data center primary power risers",
      "Infrastructure tunnels, refineries & marine facilities",
      "Warehouse high-bay electrical trunking",
    ],
    benefits: [
      "Maximum free airflow helps prevent conductor heat buildup",
      "High structural rung strength supports heavy armoured cables",
      "Accessible rungs allow top/bottom cable drops without cutting",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-perforated-cable-trays",
      "hot-dip-galvanized-channels",
      "hot-dip-galvanized-unistrut-channel",
    ],
    faqs: [
      {
        question: "What widths are listed in PARCO's GI Ladder Cable Tray chart?",
        answer:
          "Official catalogue specifications cover 150 × 50 mm through 750 × 75 mm, within a full 100 mm to 1000 mm manufacturing capability.",
      },
      {
        question: "Why use ladder cable trays instead of conduits?",
        answer:
          "Ladder trays support heavier power cables across wider spans, provide continuous natural ventilation, and make inspection or circuit expansion much faster.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-ladder-cable-trays/",
    verificationStatus: "verified",
  },

  // ======================== GRATINGS (1) ========================
  {
    id: "prod-gi-gratings",
    slug: "hot-dip-galvanized-gratings",
    categorySlug: "gratings",
    categoryName: "Gratings",
    name: "Hot Dip Galvanized Gratings",
    shortTitle: "Hot Dip Galvanized Gratings",
    badge: "Gratings",
    href: `${ROUTES.gratings}/hot-dip-galvanized-gratings`,
    image: "/assets/parco/prod-grating.jpg",
    imageAlt: "Hot Dip Galvanized Electroforged Gratings — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-grating.jpg", alt: "Electroforged Hot Dip Galvanized Grating" },
      { src: "/assets/parco/galvanization-process.jpg", alt: "Molten zinc dipping process" },
    ],
    intro:
      "Hot-dip galvanized electroforged grid panels combining high strength, free drainage, and slip-resistant footing for platforms and walkways.",
    description:
      "Hot Dip Galvanized (GI) Electroforged Gratings are heavy-duty metal grid panels sealed with a protective zinc coating via hot-dip galvanization. Combining high strength with lightweight construction and good non-slip properties, their open grid permits rapid drainage of liquids and debris across platforms, galleries, gangways, drainage trenches, and maintenance walkways.",
    specs: [
      { label: "Size Range", value: "Width 300 mm to 1000 / 1200 mm × Length up to 6000 mm" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Electroforged / Welded Steel" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: [
      "Full Panels: 1000 × 6000 mm & 1200 × 6000 mm",
      "Custom Widths: 300 mm to 1000 mm (made to customer specification)",
    ],
    materialInfo: "Bearing bars and cross-bars electroforged and completely zinc-dipped after edge banding.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Walkways, platforms, galleries & gangways",
      "Industrial mezzanine & storage floors",
      "Stormwater & chemical drainage trench covers",
      "Marine environment structures & maintenance access",
    ],
    benefits: [
      "Great strength with low dead weight and non-slip surface grip",
      "Open mesh prevents water pooling and mud buildup",
      "Manufactured to customer trench & stair drawings",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-handrails",
      "hot-dip-galvanized-checkered-plate",
      "hot-dip-galvanized-beams",
    ],
    faqs: [
      {
        question: "What standard panel sizes are available for GI Gratings?",
        answer:
          "Official catalogue sheets list 1000 / 1200 mm × 6000 mm standard panels as well as 300 mm to 1000 mm custom widths manufactured to project specifications.",
      },
      {
        question: "Why use electroforged galvanized gratings on walkways?",
        answer:
          "They provide reliable non-slip footing, immediate liquid drainage, high structural durability, and rust-proof post-weld zinc protection.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-gratings/",
    verificationStatus: "verified",
  },

  // ======================== HANDRAIL SYSTEM (1) ========================
  {
    id: "prod-gi-handrails",
    slug: "hot-dip-galvanized-handrails",
    categorySlug: "handrail-system",
    categoryName: "Handrail System",
    name: "Hot Dip Galvanized Handrails",
    shortTitle: "Hot Dip Galvanized Handrails",
    badge: "Handrail System",
    href: `${ROUTES.handrailSystem}/hot-dip-galvanized-handrails`,
    image: "/assets/parco/prod-handrail.webp",
    imageAlt: "Hot Dip Galvanized Handrails — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-handrail.webp", alt: "Hot Dip Galvanized Tubular Handrail" },
      { src: "/assets/parco/proj-ghatampur-wide.jpg", alt: "Thermal power plant safety handrails" },
    ],
    intro:
      "Steel safety handrail assemblies protected with hot-dip galvanizing for stairways, walkways, power plants, and elevated public access zones.",
    description:
      "Hot Dip Galvanized (GI) Handrails are steel guardrails coated with zinc via the hot-dip galvanizing process. Supported by rigid stanchions or wall brackets, they provide dependable fall protection along stairways, walkways, platforms, and industrial facilities—helping prevent falls while offering minimal-maintenance weather endurance.",
    specs: [
      {
        label: "Size Range",
        value: "25 mm to 50 mm (Product page notes 25–50 mm; Brochure notes 35–50 mm)",
      },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    materialInfo: "Fabricated mild steel tubular rails and stanchions completely hot-dip galvanized.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Thermal power plant walkways & elevated galleries",
      "Stairways, escalators & mezzanine edges",
      "Industrial facilities, guardrails & marine platforms",
      "Public transit skywalks & municipal safety barriers",
    ],
    benefits: [
      "Continuous safety protection with long-term outdoor rust immunity",
      "Eliminates flaking paint on frequently grasped rails",
      "Supplied to flagship energy facilities such as Ghatampur Thermal Power Plant",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-gratings",
      "hot-dip-galvanized-round-pipe",
      "hot-dip-galvanized-base-plate",
    ],
    faqs: [
      {
        question: "What pipe sizes are used for PARCO GI Handrails?",
        answer:
          "Official specs range between 25 mm and 50 mm (with the brochure highlighting 35 mm to 50 mm heavy industrial handrail rails).",
      },
      {
        question: "Where are PARCO GI Handrails used?",
        answer:
          "They are installed across stairways, walkways, elevated industrial platforms, thermal power plants, marine jetties, and guardrails.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-handrails/",
    verificationStatus: "verified",
  },

  // ======================== SOLAR STRUCTURES (4) ========================
  {
    id: "prod-gi-square-pipe",
    slug: "hot-dip-galvanized-square-pipe",
    categorySlug: "solar-structures",
    categoryName: "Solar Structures",
    name: "Hot Dip Galvanized Square Pipe",
    shortTitle: "Hot Dip Galvanized Square Pipe",
    badge: "Solar Structures",
    href: `${ROUTES.solarStructures}/hot-dip-galvanized-square-pipe`,
    image: "/assets/parco/prod-square-pipe.webp",
    imageAlt: "Hot Dip Galvanized Square Pipe — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/prod-square-pipe.webp", alt: "Hot Dip Galvanized Square Hollow Pipe" },
      { src: "/assets/parco/solar-energy.jpg", alt: "Solar mounting square pipe frame" },
    ],
    intro:
      "MS square hollow pipes coated internally and externally with molten zinc for solar structures, structural support, and industrial frameworks.",
    description:
      "Hot Dip Galvanized (GI) Square Pipes are mild steel pipes with a square cross-section coated with zinc through hot-dip galvanizing. Commonly utilized in solar panel mounting structures, construction frameworks, fencing & railings, signage masts, industrial sheds, and pipeline supports, they combine structural strength with rust immunity.",
    specs: [
      { label: "Size Range", value: "40 × 40 mm to 300 × 300 mm" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel Square Section" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    materialInfo: "Mild steel square tubes cleaned inside and out before 450°C molten zinc immersion.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Solar PV mounting frameworks & tracker posts",
      "Construction frameworks, industrial sheds & trusses",
      "Fencing, railings, signages & street light masts",
      "Bridge piles, agricultural structures & fluid pipelines",
    ],
    benefits: [
      "Dual internal & external zinc protection stops concealed rust",
      "High torsional stiffness under wind uplift on solar arrays",
      "Broad 40 × 40 mm up to 300 × 300 mm cross-section availability",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-round-pipe",
      "hot-dip-galvanized-unistrut-channel",
      "hot-dip-galvanized-slotted-angles",
    ],
    faqs: [
      {
        question: "What differentiates a GI Square Pipe from an MS Square Pipe?",
        answer:
          "MS square pipes use bare steel that rusts outdoors, whereas GI square pipes are hot-dip galvanized in 450°C molten zinc to form an internal and external metallurgical barrier.",
      },
      {
        question: "What sizes are available in GI Square Pipes?",
        answer:
          "Both the website product sheet and official brochure verify dimensions from 40 × 40 mm up to 300 × 300 mm.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-square-pipe/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-round-pipe",
    slug: "hot-dip-galvanized-round-pipe",
    categorySlug: "solar-structures",
    categoryName: "Solar Structures",
    name: "Hot Dip Galvanized Round Pipe",
    shortTitle: "Hot Dip Galvanized Round Pipe",
    badge: "Solar Structures",
    href: `${ROUTES.solarStructures}/hot-dip-galvanized-round-pipe`,
    image: "/assets/parco/galvanized-round-pipe.webp",
    imageAlt: "Hot Dip Galvanized Round Pipe — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/galvanized-round-pipe.webp", alt: "Hot Dip Galvanized Round Steel Pipe" },
      { src: "/assets/parco/prod-square-pipe.webp", alt: "Square hollow section companion" },
    ],
    intro:
      "Hot-dip galvanized circular MS pipes engineered for even stress distribution across water supply lines, scaffolding, solar braces, and structural supports.",
    description:
      "Hot Dip Galvanized (GI) Round Pipes are circular mild steel pipes protected inside and out via hot-dip galvanizing. Circular geometry distributes internal fluid pressure and external wind loads uniformly without weak corners, making GI round pipes trusted for plumbing & water lines, fences & railings, solar frames, agricultural irrigation, and structural supports.",
    specs: [
      { label: "Size / Diameter Range", value: "25 mm to 600 mm" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel Pipe" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    materialInfo: "Mild steel circular pipes pickled internally and externally prior to molten zinc dipping.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Solar mounting bracing & torque tubes",
      "Plumbing, fire lines & utility water supply",
      "Fencing, handrails, scaffolding & guardrails",
      "Agricultural irrigation & industrial structural supports",
    ],
    benefits: [
      "Uniform radial wall strength handles pressure & wind evenly",
      "Proven 30+ year life across utility and water supply networks",
      "Complete borehole and exterior corrosion protection",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-square-pipe",
      "hot-dip-galvanized-handrails",
      "hot-dip-galvanized-unistrut-channel",
    ],
    faqs: [
      {
        question: "Why are circular GI pipes widely used across engineering and water systems?",
        answer:
          "Their uniform circular cross-section distributes internal and external stresses evenly without weak corner points while hot-dip zinc prevents rust.",
      },
      {
        question: "What diameter range does PARCO supply for GI Round Pipes?",
        answer:
          "Official PARCO specifications list circular GI pipes from 25 mm up to 600 mm diameter.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-round-pipe/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-unistrut",
    slug: "hot-dip-galvanized-unistrut-channel",
    categorySlug: "solar-structures",
    categoryName: "Solar Structures",
    name: "Hot Dip Galvanized Unistrut Channel",
    shortTitle: "Hot Dip Galvanized Unistrut Channel",
    badge: "Solar Structures",
    href: `${ROUTES.solarStructures}/hot-dip-galvanized-unistrut-channel`,
    image: "/assets/parco/galvanized-unistrut-channel.webp",
    imageAlt: "Hot Dip Galvanized Unistrut Channel — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/galvanized-unistrut-channel.webp", alt: "Hot Dip Galvanized Unistrut Channel Profile" },
      { src: "/assets/parco/prod-cable-tray.jpg", alt: "Overhead cable tray trapeze installation" },
    ],
    intro:
      "Hot-dip galvanized U-section strut channels with pre-punched back holes for rapid solar mounting, HVAC duct supports, and modular MEP framing.",
    description:
      "Hot Dip Galvanized (GI) Unistrut Channels feature an inward-lipped U cross-section with evenly spaced mounting holes along the spine so channel spring nuts bolt cleanly at any point along the rail. Ideal for solar module rails, HVAC systems, pipe & duct trapeze hangers, electrical conduits, and data center racks, hot-dip zinc protects every punched edge.",
    specs: [
      { label: "Size Range", value: "41 × 21 mm to 41 × 41 mm" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Mild Steel Strut Profile" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: ["41 × 21 mm Strut Channel", "41 × 41 mm Strut Channel"],
    materialInfo: "Lipped mild steel strut profiles punched cleanly and galvanized post-slotting.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Solar panel mounting rails & purlins",
      "HVAC ductwork & mechanical piping hangers",
      "Electrical conduit & data center cable tray racks",
      "Modular structural bracing without site welding",
    ],
    benefits: [
      "Fast nut-and-bolt channel nut assembly with zero welding",
      "Post-punch hot-dip galvanizing shields inner slot walls",
      "Compatible with perforated and ladder cable tray systems",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-slotted-angles",
      "hot-dip-galvanized-square-pipe",
      "hot-dip-galvanized-perforated-cable-trays",
    ],
    faqs: [
      {
        question: "What Unistrut sizes does PARCO manufacture?",
        answer:
          "Official product sheets and the brochure both specify 41 × 21 mm and 41 × 41 mm hot-dip galvanized Unistrut channels.",
      },
      {
        question: "What are common applications for GI Unistrut channels?",
        answer:
          "They are used for solar mounting rails, HVAC duct supports, pipe racks, electrical conduits, and modular framing across data centers and commercial buildings.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-unistrut-channel/",
    verificationStatus: "verified",
  },
  {
    id: "prod-gi-slotted-angles",
    slug: "hot-dip-galvanized-slotted-angles",
    categorySlug: "solar-structures",
    categoryName: "Solar Structures",
    name: "Hot Dip Galvanized Slotted Angles",
    shortTitle: "Hot Dip Galvanized Slotted Angles",
    badge: "Solar Structures",
    href: `${ROUTES.solarStructures}/hot-dip-galvanized-slotted-angles`,
    image: "/assets/parco/galvanized-slotted-angles.webp",
    imageAlt: "Hot Dip Galvanized Slotted Angles — PARCO Engineers",
    gallery: [
      { src: "/assets/parco/galvanized-slotted-angles.webp", alt: "Hot Dip Galvanized Slotted Angle" },
      { src: "/assets/parco/solar-energy.jpg", alt: "Adjustable solar mounting frames" },
    ],
    intro:
      "Pre-punched bolt-together hot-dip galvanized L-angles enabling weld-free shelving, solar tilt bracing, support frames, and modular industrial racks.",
    description:
      "Hot Dip Galvanized (GI) Slotted Angles are steel angle bars stamped with precision-spaced bolt slots before hot-dip zinc immersion. Allowing effortless nut-and-bolt assembly without welding, they are widely specified for adjustable solar structure bracing, warehouse shelving and racking systems, electrical/HVAC support frames, and data center racks.",
    specs: [
      { label: "Size Range", value: "35 mm to 50 mm" },
      { label: "Grade / Standards", value: "ASTM A123, BS EN ISO 1461, IS 2629 / 2633 / 4759 / 6745" },
      { label: "Material", value: "Hot Dip Galvanized Pre-Slotted Mild Steel" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Country of Origin", value: "India" },
    ],
    standardSizes: ["35 mm Slotted Angle", "40 mm Slotted Angle", "50 mm Slotted Angle"],
    materialInfo: "Pre-slotted steel L-bars galvanized after punching so inner bolt slot walls remain rust-free.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Adjustable solar panel mounting bracing & SolSun tilt legs",
      "Industrial warehouse shelving & modular racking",
      "Electrical & HVAC support frames",
      "Data center overhead utility framing",
    ],
    benefits: [
      "Instant nut-and-bolt installation without hot-work welding",
      "Modular layout adjusts easily as site equipment evolves",
      "86+ micron molten zinc coating protects every punched slot",
    ],
    relatedSlugs: [
      "hot-dip-galvanized-unistrut-channel",
      "hot-dip-galvanized-square-pipe",
      "hot-dip-galvanized-angles",
    ],
    faqs: [
      {
        question: "What is a hot-dip galvanized slotted angle?",
        answer:
          "It is an L-shaped steel section punched with regular assembly slots and immersed in molten zinc for rust-proof, weld-free nut-and-bolt assembly.",
      },
      {
        question: "What size range is listed for GI Slotted Angles?",
        answer:
          "Official product specifications cover sections from 35 mm to 50 mm.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/hot-dip-galvanized-slotted-angles/",
    verificationStatus: "verified",
  },

  // ======================== SPECIAL SYSTEMS (2) ========================
  {
    id: "prod-site-barricade",
    slug: "site-barricade-system",
    categorySlug: "special-systems",
    categoryName: "Site Barricade System",
    name: "PARCO SITEGUARD — Site Barricade System",
    shortTitle: "Site Barricade System",
    badge: "PARCO SITEGUARD",
    href: ROUTES.siteBarricade,
    image: "/assets/parco/site-barricade-system.webp",
    imageAlt: "PARCO SITEGUARD Hot Dip Galvanized Site Barricade System",
    gallery: [
      { src: "/assets/parco/site-barricade-system.webp", alt: "PARCO SITEGUARD Modular Bolt-On Site Barricade" },
      { src: "/assets/parco/prod-base-plate.webp", alt: "Foundation base plate mounting" },
    ],
    intro:
      "Pre-engineered, modular, reusable, and bolt-on hot-dip galvanized structural site barricade framework for metro corridors, highways, and construction sites.",
    description:
      "PARCO SITEGUARD is a pre-engineered, reusable hot-dip galvanized site barricade structural system built for highway corridors, metro rail projects, industrial facilities, redevelopment works, and large commercial builds. Featuring a 100% bolt-on modular design with pre-punched connections, it supports GI sheets, colour-coated sheets, or ACP panels and can be dismantled, relocated, and reused cleanly across multiple projects.",
    specs: [
      { label: "Product System", value: "PARCO SITEGUARD — Hot Dip Galvanized Site Barricade" },
      { label: "Assembly Design", value: "Modular Bolt-On with Pre-Punched Connections (No Field Welding)" },
      { label: "Cladding Support", value: "GI Sheets, Colour-Coated Sheets & ACP Panels" },
      { label: "Galvanized Coating", value: "Hot-Dip Galvanized (ASTM A123 / BS EN ISO 1461 aligned)" },
      { label: "Custom Configurations", value: "Multiple height & length configurations (Request Quote for site spec)" },
      { label: "Brand", value: "PARCO Engineers" },
    ],
    materialInfo: "Pre-punched mild steel structural posts and rails hot-dip galvanized after fabrication for multi-site reuse.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Metro rail station & viaduct construction barricading",
      "Highway & expressway construction zone protection",
      "Urban redevelopment & commercial building perimeters",
      "Industrial plant shutdown & safety screening",
    ],
    benefits: [
      "Eliminates time-consuming site welding and cut-up scrap",
      "Dismantles, relocates, and reuses cleanly across multiple projects",
      "Supports GI sheets, colour-coated sheets, or ACP branding panels",
      "Resists mud, monsoon water, dust, and construction site wear",
    ],
    relatedSlugs: [
      "galvanized-fencing-system",
      "hot-dip-galvanized-base-plate",
      "hot-dip-galvanized-square-pipe",
    ],
    faqs: [
      {
        question: "What makes PARCO SITEGUARD reusable across projects?",
        answer:
          "Because every frame bay uses pre-punched bolt-on joints protected by hot-dip galvanizing instead of field welds and bare paint, contractors unbolt and redeploy bays without structural rust or torch-cutting loss.",
      },
      {
        question: "What cladding sheets work with PARCO SITEGUARD?",
        answer:
          "The structural framework supports standard GI sheets, pre-painted colour-coated sheets, and ACP panels.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/site-barricade-system/",
    verificationStatus: "verified",
  },
  {
    id: "prod-galvanized-fencing",
    slug: "galvanized-fencing-system",
    categorySlug: "special-systems",
    categoryName: "Galvanized Fencing System",
    name: "PARCO FARMGUARD — Galvanized Fencing System",
    shortTitle: "Galvanized Fencing System",
    badge: "PARCO FARMGUARD",
    href: ROUTES.galvanizedFencing,
    image: "/assets/parco/galvanized-fencing-system.webp",
    imageAlt: "PARCO FARMGUARD Hot Dip Galvanized Fencing System",
    gallery: [
      { src: "/assets/parco/galvanized-fencing-system.webp", alt: "PARCO FARMGUARD Y-Post & Perimeter Fencing" },
      { src: "/assets/parco/gi-fencing-angles.jpg", alt: "Y-Arm GI Fencing Angle Profile" },
    ],
    intro:
      "Heavy-duty hot-dip galvanized fencing angles and structural perimeter posts (PARCO FARMGUARD) for agricultural, industrial, commercial, and solar boundaries.",
    description:
      "A perimeter fence is only as strong as the structural posts supporting its chain-link mesh, barbed wire, or concertina coil. PARCO FARMGUARD is a range of hot-dip galvanized fencing angles engineered from structural steel and protected via controlled galvanizing to resist rain, humidity, soil moisture, fertilizers, and coastal weather without bending or premature rust.",
    specs: [
      { label: "Product System", value: "PARCO FARMGUARD — Hot-Dip Galvanized Fencing System" },
      { label: "Standard Section", value: "40 × 40 × 5 mm & custom project dimensions" },
      { label: "Compatible Systems", value: "Chain-Link Mesh, Barbed Wire, Concertina Coil & Weld Mesh" },
      { label: "Grade / Standards", value: "ASTM A123 & BS EN ISO 1461 aligned" },
      { label: "Galvanized Coating", value: "Minimum 86 Microns Hot-Dip Galvanized" },
      { label: "Brand", value: "PARCO Engineers" },
    ],
    materialInfo: "Quality structural steel fencing angles processed with pre-punched line wire holes and Y-arm or straight profiles prior to galvanizing.",
    galvanizingInfo: GALVANIZING_STANDARD_NOTE,
    applications: [
      "Utility-scale solar plant & substation boundaries",
      "Factories, warehouses, logistics parks & campuses",
      "Agricultural farms, plantations & boundary estates",
      "Highway, railway & airport perimeter security",
    ],
    benefits: [
      "Resists damp soil collars, rain, humidity & chemicals",
      "Metallurgically bonded zinc outperforms surface-painted posts",
      "Multiple post lengths & custom line configurations available",
    ],
    relatedSlugs: [
      "gi-fencing-angles",
      "site-barricade-system",
      "hot-dip-galvanized-angles",
    ],
    faqs: [
      {
        question: "Why use PARCO FARMGUARD hot-dip galvanized fencing angles?",
        answer:
          "Unlike painted posts that flake at ground level, hot-dip galvanized fencing angles metallurgically seal the embedded steel against wet soil and coastal corrosion.",
      },
      {
        question: "Are custom thicknesses and solar security posts available?",
        answer:
          "Yes, while 40 × 40 × 5 mm is standard, custom section thicknesses, post lengths, and Y-arm security extensions can be fabricated to project drawings.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/galvanized-fencing-system/",
    verificationStatus: "verified",
  },
];

/** Additional sheet products published in the official PARCO catalogue (/products/ & /products/galvanized-product/) */
export const SHEET_PRODUCTS: ProductItem[] = [
  {
    id: "prod-gp-sheets",
    slug: "galvanized-plain-sheets",
    categorySlug: "sheets",
    categoryName: "Additional Sheet Catalogue",
    name: "Galvanized Plain Sheets (GP Sheets)",
    shortTitle: "Galvanized Plain Sheets",
    badge: "Additional Catalogue",
    href: `${ROUTES.sheets}/galvanized-plain-sheets`,
    image: "/assets/parco/prod-gp-sheet.jpg",
    imageAlt: "Galvanized Plain Sheets — PARCO Engineers",
    gallery: [{ src: "/assets/parco/prod-gp-sheet.jpg", alt: "Galvanized Plain Sheets (GP Sheets)" }],
    intro:
      "Zinc-coated galvanized plain steel sheets (0.8 mm to 3 mm) suited for roofing, ducting, partitions, panels, silos, and electrical enclosures.",
    description:
      "Galvanized Plain (GP) Sheets are thin flat steel sheets coated with a protective layer of zinc for corrosion resistance across construction roofing, HVAC ducting, electrical outer casings, automotive panels, water tanks, and grain silos.",
    specs: [
      { label: "Thickness Range", value: "0.8 mm to 3 mm" },
      { label: "Product Type", value: "Galvanized Plain Steel Sheet (GP Sheet)" },
      { label: "Brand", value: "PARCO Engineers" },
      { label: "Custom Sizes", value: "Request a Quote for exact width & cut-sheet schedules" },
    ],
    materialInfo: "Flat rolled mild steel coated with uniform protective zinc layer.",
    galvanizingInfo: "Continuous zinc-protected sheet finish resistant to ambient moisture and surface wear.",
    applications: [
      "Construction roofing, wall cladding & partitions",
      "HVAC ducts & electrical enclosure panels",
      "Automotive body panels, fuel tanks & mufflers",
      "Agricultural grain silos & water tanks",
    ],
    benefits: [
      "Smooth uniform surface for forming and enclosure fabrication",
      "Longer corrosion lifespan vs uncoated cold/hot-rolled sheet",
      "Available across 0.8 mm to 3 mm gauges",
    ],
    relatedSlugs: [
      "tata-astrum-super-hr-sheet",
      "tata-steelium-super-cr-sheet",
      "hot-dip-galvanized-plates",
    ],
    faqs: [
      {
        question: "What thickness range is available in Galvanized Plain Sheets?",
        answer: "Official PARCO specifications list GP Sheets from 0.8 mm to 3 mm thickness.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/galavanized-plain-sheets/",
    verificationStatus: "verified",
  },
  {
    id: "prod-tata-astrum-hr",
    slug: "tata-astrum-super-hr-sheet",
    categorySlug: "sheets",
    categoryName: "Additional Sheet Catalogue",
    name: "TATA Astrum Super HR Sheet (IS2062 / E250A)",
    shortTitle: "TATA Astrum Super HR Sheet",
    badge: "Additional Catalogue",
    href: `${ROUTES.sheets}/tata-astrum-super-hr-sheet`,
    image: "/assets/parco/tata-astrum-hr-sheet.webp",
    imageAlt: "TATA Astrum Super HR Sheet IS2062 E250A",
    gallery: [{ src: "/assets/parco/tata-astrum-hr-sheet.webp", alt: "TATA Astrum Super HR Sheet Stack" }],
    intro:
      "Authentic mill-standardized TATA Astrum hot-rolled steel sheets (IS 2062 E250A, 1.6 mm to 4 mm) known for table-top flatness and high bendability.",
    description:
      "Supplied by PARCO Engineers as part of its mild steel sheet portfolio, TATA Astrum Super HR Sheets (IS 2062 / E250A) provide source authenticity, table-top flatness, and uniform mechanical strength for fabricating truck/trolley bodies, agricultural implements, gates, grills, and general engineering components.",
    specs: [
      { label: "Standard Sheet & Thickness", value: "8' × 4' — 1.6 mm to 4 mm" },
      { label: "Material Grade", value: "IS 2062 / E250A Hot Rolled" },
      { label: "Brand", value: "TATA Astrum (Supplied by PARCO Engineers)" },
    ],
    materialInfo: "Mill-standardized hot-rolled mild steel sheet offering high bendability and clean surface lustre.",
    galvanizingInfo: "Supplied as mill HR sheets; custom hot-dip galvanizing service available for fabricated components.",
    applications: [
      "Truck, trailer, trolley & tractor bodies",
      "Agricultural equipment & implements",
      "Gates, grills & general industrial fabrication",
      "Railways & yellow goods assemblies",
    ],
    benefits: [
      "Verified source authenticity & table-top flatness",
      "High bendability and consistent welding quality",
      "Wide thickness availability from 1.6 mm to 4 mm",
    ],
    relatedSlugs: [
      "tata-steelium-super-cr-sheet",
      "galvanized-plain-sheets",
      "hot-dip-galvanized-plates",
    ],
    faqs: [
      {
        question: "What grade and sizes are supplied for TATA Astrum Super HR Sheets?",
        answer:
          "Official catalogue tables specify 8' × 4' dimensions in 1.6 mm to 4 mm thicknesses conforming to IS 2062 / E250A.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/tata-astrum-super-hr-sheet/",
    verificationStatus: "verified",
  },
  {
    id: "prod-tata-steelium-cr",
    slug: "tata-steelium-super-cr-sheet",
    categorySlug: "sheets",
    categoryName: "Additional Sheet Catalogue",
    name: "TATA Steelium Super CR Sheet (CR 1 / IS513 2016CQ)",
    shortTitle: "TATA Steelium Super CR Sheet",
    badge: "Additional Catalogue",
    href: `${ROUTES.sheets}/tata-steelium-super-cr-sheet`,
    image: "/assets/parco/tata-steelium-cr-sheet.webp",
    imageAlt: "TATA Steelium Super CR Sheet CR1 IS513",
    gallery: [{ src: "/assets/parco/tata-steelium-cr-sheet.webp", alt: "TATA Steelium Super CR Sheet Stack" }],
    intro:
      "Precision cold-rolled TATA Steelium CR 1 steel sheets (IS 513 2016CQ, 0.7 mm to 2.5 mm) offering tight thickness tolerances and crisp surface finish.",
    description:
      "TATA Steelium Super CR Sheets (CR 1 / IS 513 2016CQ) serve precision manufacturing applications across electrical & telecom panels, auto ancillaries, steel furniture, and industrial packaging where tight dimensional tolerance, surface cleanliness, and formability are critical.",
    specs: [
      { label: "Standard Sheet & Thickness", value: "8' × 4' (0.8–2 mm MS sheet summary; 0.7 mm to 2.5 mm product spec)" },
      { label: "Material Grade", value: "CR 1 (IS 513 / 2016CQ)" },
      { label: "Brand", value: "TATA Steelium (Supplied by PARCO Engineers)" },
    ],
    materialInfo: "Mill-standardized cold-rolled steel sheets with enhanced drawability and uniform properties.",
    galvanizingInfo: "Supplied in clean CR mill finish ready for electrical panel powder coating or downstream processing.",
    applications: [
      "Electrical & telecom control panel enclosures",
      "Auto ancillaries & precision stampings",
      "Modular industrial furniture & enclosures",
      "Industrial packaging & precision fabrication",
    ],
    benefits: [
      "Absolute flatness & uniform gauge tolerances",
      "Superior surface cleanliness for finishing & painting",
      "Optimum formability, drawability & weldability",
    ],
    relatedSlugs: [
      "tata-astrum-super-hr-sheet",
      "galvanized-plain-sheets",
      "hot-dip-galvanized-plates",
    ],
    faqs: [
      {
        question: "Which industries use TATA Steelium Super CR Sheets?",
        answer:
          "They are primarily used by electrical/telecom panel builders, auto ancillaries, furniture makers, and packaging manufacturers requiring tight tolerance.",
      },
    ],
    referenceUrl: "https://parcoengineers.com/products/tata-steelium-super-cr-sheet/",
    verificationStatus: "verified",
  },
];

export const ALL_CATALOGUE_PRODUCTS: ProductItem[] = [...PRODUCTS, ...SHEET_PRODUCTS];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getProductBySlug(slug: string): ProductItem | undefined {
  return ALL_CATALOGUE_PRODUCTS.find((prod) => prod.slug === slug);
}

export function getProductsByCategorySlug(categorySlug: string): ProductItem[] {
  return ALL_CATALOGUE_PRODUCTS.filter((prod) => prod.categorySlug === categorySlug);
}

export function getRelatedProducts(slugs: string[]): ProductItem[] {
  return slugs
    .map((slug) => getProductBySlug(slug))
    .filter((item): item is ProductItem => Boolean(item));
}
