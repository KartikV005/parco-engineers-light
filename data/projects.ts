import type { ProjectDetailItem, ProjectFilterCategory } from "@/types";

export const PROJECT_CATEGORIES = [
  "All",
  "Infrastructure",
  "Energy",
  "Metro Rail",
  "Real Estate",
  "Healthcare",
] as const;

export type ProjectCategoryFilter = (typeof PROJECT_CATEGORIES)[number];

/**
 * Verified project portfolio mapped directly to https://parcoengineers.com/projects-item/
 * and each official individual project reference page.
 */
export const PROJECTS_DATA: ProjectDetailItem[] = [
  {
    id: "proj-bmct-jnpt-phase-2",
    code: "PORT 01",
    title: "BMCT / JNPT Phase 2",
    slug: "bmct-jnpt-phase-2",
    href: "/projects/bmct-jnpt-phase-2",
    category: "Infrastructure",
    categoryLabel: "Infrastructure / Port & Marine",
    location: "JNPT, Uran, Navi Mumbai, Maharashtra",
    shortDescription:
      "Delivered 100+ tons of hot-dip galvanized handrails engineered for coastal marine exposure at Bharat Mumbai Container Terminal Phase 2.",
    overview: [
      "The Bharat Mumbai Container Terminal (BMCT) at Jawaharlal Nehru Port Trust (JNPT) in Uran, Maharashtra, is a landmark maritime gateway engineered to handle high-volume container trade at India's busiest container port.",
      "The Phase 2 expansion significantly scales cargo handling throughput, decongests vessel operations, and establishes world-class operational walkways across the container terminal.",
      "Implemented by MAN Infra Construction Limited, the expansion demanded dependable structural safety systems built to endure year-round coastal salt spray, humidity, and heavy industrial traffic.",
    ],
    parcoContribution: {
      headline: "100+ Tons of Marine-Grade Hot-Dip Galvanized Handrails",
      summary:
        "PARCO Engineers (Mumbai) Pvt. Ltd. supplied over 100+ tons of fabricated hot-dip galvanized steel handrails tailored for port and marine terminal access walkways, stair towers, and operational safety zones, representing an approximate project order value of INR 12 million.",
      scopePoints: [
        "100+ tons of heavy-duty GI handrail assemblies manufactured to port engineering specifications",
        "Precision ball-post and tubular railing sections ready for modular site erection",
        "Installed across elevated platforms, stairways, and high-traffic port zones",
        "Consistent zinc coating protection engineered for aggressive saline marine exposure",
      ],
      corrosionProtection:
        "In coastal port environments at Nhava Sheva, airborne salinity and monsoon humidity accelerate steel pitting. Hot-dip galvanizing metallurgically bonds a protective zinc-iron alloy barrier across inner and outer handrail surfaces, preserving worker safety and structural life without recurring repainting.",
      contractorLabel: "Implementing Contractor",
      contractorValue: "MAN Infra Construction Limited",
    },
    productsSupplied: [
      {
        productSlug: "hot-dip-galvanized-handrails",
        displayName: "Hot Dip Galvanized Handrails",
        note: "100+ tons of marine-grade tubular GI handrail systems installed along port terminal platforms and stair towers.",
      },
    ],
    projectStatistics: [
      {
        value: "100+ Tons",
        label: "Material Supplied",
        detail: "Hot-dip galvanized handrails",
      },
      {
        value: "INR 12 Million",
        label: "Approx. Order Value",
        detail: "Verified project scope",
      },
      {
        value: "Uran, JNPT",
        label: "Project Location",
        detail: "Maharashtra, India",
      },
      {
        value: "MAN Infra",
        label: "Implementing Contractor",
        detail: "MAN Infra Construction Ltd.",
      },
    ],
    highlights: [
      {
        title: "Saline Coastal Protection",
        description:
          "Molten-zinc hot-dip coating resists continuous Arabian Sea salt spray and moisture corrosion.",
      },
      {
        title: "Terminal Personnel Safety",
        description:
          "High-strength tubular GI handrails protect personnel on elevated access walkways and stair landings.",
      },
      {
        title: "Pre-Engineered Erection",
        description:
          "Delivered in ready-to-assemble runs compatible with tight marine construction schedules.",
      },
      {
        title: "Low Lifecycle Maintenance",
        description:
          "Eliminates frequent coastal touch-up painting across active 24/7 container terminal zones.",
      },
    ],
    cardImage: "/projects/bmct-jnpt-phase-2/bmct-jnpt-galvanized-handrails-site.jpg",
    cardImageAlt: "Hot-dip galvanized steel structure and handrails installed at BMCT JNPT Phase 2",
    mainImage: "/projects/bmct-jnpt-phase-2/bmct-jnpt-galvanized-handrails-site.jpg",
    mainImageAlt: "Installed hot-dip galvanized handrail and structural framework at BMCT JNPT Phase 2",
    gallery: [
      {
        src: "/projects/bmct-jnpt-phase-2/bmct-jnpt-galvanized-handrails-site.jpg",
        alt: "Multi-level galvanized structural steel and handrail installation at BMCT JNPT Uran",
        caption: "Installed multi-tier galvanized handrail walkways overlooking container cranes at JNPT Phase 2.",
      },
      {
        src: "/projects/bmct-jnpt-phase-2/bmct-jnpt-phase-2-overview.png",
        alt: "BMCT JNPT Phase 2 maritime container terminal overview",
        caption: "Bharat Mumbai Container Terminal (BMCT) marine port expansion, Uran, Maharashtra.",
      },
    ],
    contractor: "MAN Infra Construction Limited",
    referenceUrl: "https://parcoengineers.com/projects-item/bmct-jnpt-phase-2/",
    relatedProjects: [
      "navi-mumbai-airport",
      "thermal-power-plant",
      "mumbai-metro",
    ],
    seoTitle: "BMCT / JNPT Phase 2 Project — 100+ Tons GI Handrails",
    seoDescription:
      "PARCO Engineers supplied 100+ tons of hot-dip galvanized handrails (~INR 12 million) for MAN Infra Construction Ltd. at BMCT JNPT Phase 2, Uran.",
  },
  {
    id: "proj-navi-mumbai-airport",
    code: "INFRA 02",
    title: "Navi Mumbai Airport",
    slug: "navi-mumbai-airport",
    href: "/projects/navi-mumbai-airport",
    category: "Infrastructure",
    categoryLabel: "Infrastructure / Aviation",
    location: "Navi Mumbai, Maharashtra",
    shortDescription:
      "Supplied 100+ tons of hot-dip galvanized angles, channels, and base plates valued above INR 1 crore for Navi Mumbai International Airport.",
    overview: [
      "The Navi Mumbai International Airport (NMIA) is one of India's flagship greenfield aviation infrastructure developments, conceived to relieve air traffic congestion across the Mumbai Metropolitan Region.",
      "Developed by the Adani Group with a focus on sustainable design, modern engineering, and high-capacity passenger handling, the airport is designed to accommodate over 60 million passengers annually once fully completed.",
      "Constructing an aviation hub of this scale required foundationally dependable structural steel components engineered for high traffic loads, coastal humidity resilience, and long service intervals.",
    ],
    parcoContribution: {
      headline: "100+ Tons of Galvanized Angles, Channels & Base Plates",
      summary:
        "PARCO Engineers (Mumbai) Pvt. Ltd. supplied over 100+ tons of hot-dip galvanized structural products—spanning GI Angles, GI Channels, and precision GI Base Plates—valued at more than INR 1 crore for foundational and structural works across NMIA.",
      scopePoints: [
        "100+ tons of hot-dip galvanized structural profiles and base plates delivered",
        "GI Angles and GI Channels supporting structural trusses, utility frames, and equipment mounts",
        "Custom fabricated GI Base Plates anchoring columns and terminal steel assemblies",
        "Proximity dispatch from PARCO's Kalamboli, Navi Mumbai manufacturing and stockyard hub",
      ],
      corrosionProtection:
        "Located near coastal Panvel creek zones in Navi Mumbai, exposed airport structural frameworks demand robust protection against saline air and monsoon cycles. Hot-dip zinc galvanizing safeguards internal edges, anchor holes, and structural webs over decades.",
      contractorLabel: "Airport Developer",
      contractorValue: "Adani Group",
    },
    productsSupplied: [
      {
        productSlug: "hot-dip-galvanized-angles",
        displayName: "Hot Dip Galvanized Angles",
        note: "Heavy structural mild steel angles hot-dip galvanized for terminal framing, supports, and bracing.",
      },
      {
        productSlug: "hot-dip-galvanized-channels",
        displayName: "Hot Dip Galvanized Channels",
        note: "Corrosion-resistant GI C-channels for structural load bearing and utility frameworks.",
      },
      {
        productSlug: "hot-dip-galvanized-base-plate",
        displayName: "Hot Dip Galvanized Base Plate",
        note: "Precision-drilled structural foundation base plates distributing column loads securely.",
      },
    ],
    projectStatistics: [
      {
        value: "100+ Tons",
        label: "Material Supplied",
        detail: "GI Angles, Channels & Base Plates",
      },
      {
        value: "> INR 1 Crore",
        label: "Approx. Order Value",
        detail: "Verified aviation supply",
      },
      {
        value: "60M+ / Year",
        label: "Airport Design Capacity",
        detail: "Annual passenger capacity",
      },
      {
        value: "Adani Group",
        label: "Project Developer",
        detail: "Navi Mumbai, Maharashtra",
      },
    ],
    highlights: [
      {
        title: "Strategic Local Dispatch",
        description:
          "Supplied rapidly from Kalamboli Steel Market, minutes away from the NMIA construction corridor.",
      },
      {
        title: "High Structural Load Reliability",
        description:
          "Mill-tested MS angles, channels, and foundation plates built for heavy-duty airport infrastructure.",
      },
      {
        title: "ASTM A123 / ISO 1461 Coating",
        description:
          "Minimum 86-micron molten zinc barrier engineered for Navi Mumbai's coastal monsoon climate.",
      },
      {
        title: "Consistent Multi-SKU Supply",
        description:
          "Coordinated delivery across structural framing sections and foundation hardware.",
      },
    ],
    cardImage: "/projects/navi-mumbai-airport/navi-mumbai-airport-steel-supply.jpg",
    cardImageAlt: "Navi Mumbai International Airport steel truss structure construction under tower cranes",
    mainImage: "/projects/navi-mumbai-airport/navi-mumbai-airport-steel-supply.jpg",
    mainImageAlt: "Structural steel roof framing under construction at Navi Mumbai International Airport",
    gallery: [
      {
        src: "/projects/navi-mumbai-airport/navi-mumbai-airport-steel-supply.jpg",
        alt: "Steel structure truss assembly under cranes at Navi Mumbai International Airport",
        caption: "On-site structural steel framework erection during Navi Mumbai International Airport construction.",
      },
      {
        src: "/projects/navi-mumbai-airport/navi-mumbai-airport-overview.jpg",
        alt: "Navi Mumbai International Airport terminal architectural exterior",
        caption: "Navi Mumbai International Airport terminal infrastructure overview.",
      },
    ],
    contractor: "Adani Group",
    referenceUrl: "https://parcoengineers.com/projects-item/navi-mumbai-airport/",
    relatedProjects: [
      "bmct-jnpt-phase-2",
      "mumbai-metro",
      "thermal-power-plant",
    ],
    seoTitle: "Navi Mumbai Airport Project — 100+ Tons Galvanized Steel",
    seoDescription:
      "PARCO Engineers supplied over 100+ tons of GI Angles, Channels, and Base Plates (> INR 1 crore) to Navi Mumbai International Airport.",
  },
  {
    id: "proj-thermal-power-plant",
    code: "ENERGY 03",
    title: "Ghatampur Thermal Power Plant",
    slug: "thermal-power-plant",
    href: "/projects/thermal-power-plant",
    category: "Energy",
    categoryLabel: "Energy / Power Infrastructure",
    location: "Kanpur District, Uttar Pradesh",
    shortDescription:
      "Supplied 100+ tons of hot-dip galvanized handrails (~INR 18 million) supporting personnel access safety at the 1,980 MW Ghatampur Thermal Power Plant.",
    overview: [
      "Located in the Kanpur district of Uttar Pradesh, the Ghatampur Thermal Power Plant is a major 1,980 MW super-critical coal-fired power generation facility engineered for higher thermal efficiency and reduced emissions.",
      "Developed as a joint venture between Neyveli Lignite Corporation Limited (NLC) and Uttar Pradesh Rajya Vidyut Utpadan Nigam Limited (UPRVUNL), the plant strengthens regional baseload electricity generation for industrial and residential networks.",
      "Large-scale super-critical boiler buildings, coal-handling conveyors, and multi-level service galleries require corrosion-proof perimeter handrail systems that guarantee operator safety in demanding heat, dust, and moisture zones.",
    ],
    parcoContribution: {
      headline: "100+ Tons of Hot-Dip Galvanized Industrial Handrails",
      summary:
        "PARCO Engineers (Mumbai) Pvt. Ltd. delivered over 100+ tons of fabricated hot-dip galvanized steel handrails, valued at approximately INR 18 million, installed across critical operational platforms and elevated access zones within the plant.",
      scopePoints: [
        "100+ tons of custom bent and ball-post GI handrails manufactured and dispatched",
        "Protected via full chemical pre-treatment and ~450°C hot-dip zinc immersion",
        "Installed across critical boiler platforms, catwalks, and plant stair access zones",
        "Supplied to industrial compliance standards for continuous 24/7 power operations",
      ],
      corrosionProtection:
        "Thermal power facilities expose structural steel to steam vapour, flue dust, temperature swings, and open weather. Hot-dip galvanized iron handrails deliver bonded internal and external zinc alloy protection without peeling or premature rust.",
      contractorLabel: "Project Joint Venture",
      contractorValue: "NLC India Ltd. & UPRVUNL",
    },
    productsSupplied: [
      {
        productSlug: "hot-dip-galvanized-handrails",
        displayName: "Hot Dip Galvanized Handrails",
        note: "100+ tons of ball-jointed tubular and bent GI handrails engineered for power plant walkway safety.",
      },
    ],
    projectStatistics: [
      {
        value: "100+ Tons",
        label: "Material Supplied",
        detail: "Hot-dip galvanized handrails",
      },
      {
        value: "INR 18 Million",
        label: "Approx. Order Value",
        detail: "Verified supply order",
      },
      {
        value: "1,980 MW",
        label: "Plant Capacity",
        detail: "Super-critical thermal generation",
      },
      {
        value: "Kanpur, U.P.",
        label: "Project Location",
        detail: "NLC & UPRVUNL Joint Venture",
      },
    ],
    highlights: [
      {
        title: "Heavy-Duty Ball-Post Fabrication",
        description:
          "Precision-welded spherical handrail stanchions and curved rail returns fabricated in-house.",
      },
      {
        title: "Full Dipping Coverage",
        description:
          "Molten zinc coats both outside diameters and cut joints to prevent hidden crevice rust.",
      },
      {
        title: "Long-Distance Logistics",
        description:
          "Coordinated dispatch from Navi Mumbai to Kanpur, Uttar Pradesh matching erection milestones.",
      },
      {
        title: "Worker Safety Compliance",
        description:
          "Engineered for rigid load resistance along high-elevation power plant walkways.",
      },
    ],
    cardImage: "/projects/thermal-power-plant/ghatampur-power-plant-handrails-site.jpg",
    cardImageAlt: "Fabricated and installed hot-dip galvanized handrails for Ghatampur Thermal Power Plant",
    mainImage: "/projects/thermal-power-plant/ghatampur-power-plant-handrails-site.jpg",
    mainImageAlt: "PARCO fabricated galvanized handrail bends, ball-posts, and walkway installation at Ghatampur",
    gallery: [
      {
        src: "/projects/thermal-power-plant/ghatampur-power-plant-handrails-site.jpg",
        alt: "Hot-dip galvanized handrail bends, ball posts, and site walkway installation",
        caption: "Fabricated GI handrail bends, stanchion bundles, and installed plant walkway railings for Ghatampur.",
      },
      {
        src: "/projects/thermal-power-plant/ghatampur-thermal-power-plant-overview.jpg",
        alt: "Cooling towers and power generation complex of Ghatampur Thermal Power Plant",
        caption: "Thermal power plant energy generation complex, Kanpur district, Uttar Pradesh.",
      },
    ],
    contractor: "NLC India Ltd. & UPRVUNL Joint Venture",
    referenceUrl: "https://parcoengineers.com/projects-item/thermal-power-plant/",
    relatedProjects: [
      "bmct-jnpt-phase-2",
      "navi-mumbai-airport",
      "pharmacuetical-company",
    ],
    seoTitle: "Ghatampur Thermal Power Plant — 100+ Tons GI Handrails",
    seoDescription:
      "PARCO Engineers supplied 100+ tons of Hot Dip Galvanized Handrails (~INR 18 million) to the 1,980 MW Ghatampur Thermal Power Plant in Uttar Pradesh.",
  },
  {
    id: "proj-mumbai-metro",
    code: "METRO 04",
    title: "Mumbai Metro",
    slug: "mumbai-metro",
    href: "/projects/mumbai-metro",
    category: "Metro Rail",
    categoryLabel: "Metro Rail / Urban Infrastructure",
    location: "Mumbai, Maharashtra (Line 3 & Corridors)",
    shortDescription:
      "Supplied 60+ tons of custom hot-dip galvanized frames (~INR 5 million) for Mumbai Metro Line 3 plus GI angles, channels, and earthing strips across multiple corridors.",
    overview: [
      "Mumbai Metro Aqua Line 3—spanning the Colaba–Bandra–SEEPZ corridor—is one of India's most critical urban transit infrastructure builds, implemented by the Mumbai Metro Rail Corporation Limited (MMRCL).",
      "Operating across underground tunnels, elevated viaducts, passenger stations, and traction substations, the metro network relies on durable structural frames, mounting brackets, and electrical grounding capable of withstanding damp subsurface conditions and intense daily commuter loads.",
      "Beyond Line 3, PARCO Engineers actively supports multiple elevated and underground Mumbai Metro corridors under construction across the city.",
    ],
    parcoContribution: {
      headline: "60+ Tons of Custom Hot-Dip Galvanized Frames & Multi-Corridor GI Supply",
      summary:
        "For Mumbai Metro Line 3 alone, PARCO Engineers (Mumbai) Pvt. Ltd. fabricated and supplied over 60+ tons of custom hot-dip galvanized steel frames (valued at approximately INR 5 million), alongside ongoing supplies of GI Earthing Strips, GI Angles, Channels, Chequered Plates, and Frames across multiple corridors.",
      scopePoints: [
        "60+ tons of custom hot-dip galvanized tunnel & utility support frames supplied for Line 3",
        "Additional deliveries of GI Earthing Strips, GI Angles, GI Channels, and Chequered Plates",
        "Precision hole punching and fabrication ready for tunnel lining and station installation",
        "Trusted supply across elevated viaducts, underground stations, walkways, and substations",
      ],
      corrosionProtection:
        "Subsurface metro tunnels experience constant condensation, brake dust, and groundwater seepage, while elevated lines face Mumbai's coastal monsoons. Heavy hot-dip galvanized zinc coating ensures multi-decade corrosion protection with minimal access-disrupting maintenance.",
      contractorLabel: "Implementing Authority",
      contractorValue: "Mumbai Metro Rail Corporation Limited (MMRCL)",
    },
    productsSupplied: [
      {
        productSlug: "hot-dip-galvanized-angles",
        displayName: "Hot Dip Galvanized Angles",
        note: "Custom galvanized angles forming tunnel cable/pipe bracket frames and station supports.",
      },
      {
        productSlug: "hot-dip-galvanized-channels",
        displayName: "Hot Dip Galvanized Channels",
        note: "Structural GI channels engineered for heavy-duty metro platforms, equipment frames, and substations.",
      },
      {
        productSlug: "hot-dip-galvanized-earthing-flats",
        displayName: "Hot Dip Galvanized Earthing Flats",
        note: "Corrosion-protected GI earthing strips supporting traction power and station grounding grids.",
      },
      {
        productSlug: "hot-dip-galvanized-checkered-plate",
        displayName: "Hot Dip Galvanized Checkered Plate",
        note: "Anti-slip raised-pattern GI flooring plates for metro walkways, trenches, and maintenance access.",
      },
    ],
    projectStatistics: [
      {
        value: "60+ Tons",
        label: "Line 3 Frames Supplied",
        detail: "Custom hot-dip galvanized frames",
      },
      {
        value: "INR 5 Million",
        label: "Line 3 Order Value",
        detail: "Verified project contribution",
      },
      {
        value: "Aqua Line 3+",
        label: "Metro Coverage",
        detail: "Underground & elevated corridors",
      },
      {
        value: "MMRCL",
        label: "Implementing Body",
        detail: "Mumbai, Maharashtra",
      },
    ],
    highlights: [
      {
        title: "Subsurface Moisture Resilience",
        description:
          "Metallurgically bonded zinc coating protects tunnel frames against dampness and stray-current environments.",
      },
      {
        title: "Custom Fabrication Precision",
        description:
          "Brackets and frames pre-fabricated to curved tunnel segment bolt geometry for faster night-block erection.",
      },
      {
        title: "Multi-Corridor Capability",
        description:
          "Integrated supply spanning structural steel, earthing conductors, and anti-slip chequered plates.",
      },
      {
        title: "Zero-Disruption Reliability",
        description:
          "Built for long service life across continuously operating mass rapid transit corridors.",
      },
    ],
    cardImage: "/projects/mumbai-metro/mumbai-metro-galvanized-frames.webp",
    cardImageAlt: "Hot-dip galvanized bracket frames mounted inside Mumbai Metro underground tunnel segments",
    mainImage: "/projects/mumbai-metro/mumbai-metro-galvanized-frames.webp",
    mainImageAlt: "Custom hot-dip galvanized steel frames installed along Mumbai Metro tunnel wall",
    gallery: [
      {
        src: "/projects/mumbai-metro/mumbai-metro-galvanized-frames.webp",
        alt: "Installed galvanized steel bracket frames inside Mumbai Metro tunnel lining",
        caption: "Custom hot-dip galvanized bracket frames installed along Mumbai Metro underground tunnel segments.",
      },
      {
        src: "/projects/mumbai-metro/mumbai-metro-overview.jpg",
        alt: "Mumbai Metro rapid transit train corridor",
        caption: "Mumbai Metro urban rapid transit network infrastructure.",
      },
    ],
    contractor: "Mumbai Metro Rail Corporation Limited (MMRCL)",
    referenceUrl: "https://parcoengineers.com/projects-item/mumbai-metro/",
    relatedProjects: [
      "navi-mumbai-airport",
      "bmct-jnpt-phase-2",
      "smart-city",
    ],
    seoTitle: "Mumbai Metro Project — 60+ Tons Custom GI Frames",
    seoDescription:
      "PARCO Engineers supplied 60+ tons of custom Hot Dip Galvanized Frames (~INR 5 million) for Mumbai Metro Line 3 plus GI angles, channels, and earthing strips.",
  },
  {
    id: "proj-smart-city",
    code: "URBAN 05",
    title: "Suraksha Smart City",
    slug: "smart-city",
    href: "/projects/smart-city",
    category: "Real Estate",
    categoryLabel: "Real Estate / Residential Infrastructure",
    location: "Vasai, Maharashtra",
    shortDescription:
      "Delivered 50+ tons of hot-dip galvanized earthing strips (~INR 5 million) protecting electrical distribution across the 300+ acre Suraksha Smart City in Vasai.",
    overview: [
      "Spread across more than 300 acres in Vasai, Maharashtra, Suraksha Smart City is a large-scale integrated residential township developed under the Government of India's Pradhan Mantri Awas Yojana (PMAY) 'Housing for All' initiative.",
      "Conceived as a sustainable, future-ready urban community serving thousands of families, the township encompasses high-rise residential towers, internal substations, and continuous building utility distribution.",
      "Safeguarding dense residential electrical networks, elevators, and sensitive domestic equipment required dependable low-resistance earthing grids designed for maintenance-free underground longevity.",
    ],
    parcoContribution: {
      headline: "50+ Tons of Hot-Dip Galvanized Earthing Strips",
      summary:
        "PARCO Engineers (Mumbai) Pvt. Ltd. supplied over 50+ tons of Hot Dip Galvanized Earthing Strips—valued at approximately INR 5 million—to establish a durable, maintenance-free electrical grounding network across the Suraksha Smart City township.",
      scopePoints: [
        "50+ tons of hot-dip galvanized flat earthing strips delivered across phased township towers",
        "Supports electrical safety grounding, lightning down-conductors, and panel bonding",
        "Complements PARCO's range of GI earthing rods and substation grounding materials",
        "Long-lasting protection against damp soil conditions in Vasai's coastal-adjacent terrain",
      ],
      corrosionProtection:
        "Buried and outdoor earthing strips face wet monsoon soil, concrete alkalinity, and stray moisture. Hot-dip zinc galvanizing shields the mild steel conductor core from progressive soil corrosion, maintaining safe electrical continuity over decades.",
      contractorLabel: "Urban Initiative",
      contractorValue: "Pradhan Mantri Awas Yojana (PMAY) — 300+ Acre Township",
    },
    productsSupplied: [
      {
        productSlug: "hot-dip-galvanized-earthing-flats",
        displayName: "Hot Dip Galvanized Earthing Flats",
        note: "50+ tons of uniform GI flat strips ensuring low earth resistance and lightning protection across residential towers.",
      },
      {
        productSlug: "hot-dip-galvanized-earthing-rods",
        displayName: "Hot Dip Galvanized Earthing Rods",
        note: "Complementary grounding electrodes within PARCO's complete earthing portfolio for power stability.",
      },
    ],
    projectStatistics: [
      {
        value: "50+ Tons",
        label: "Material Supplied",
        detail: "GI Earthing Strips",
      },
      {
        value: "INR 5 Million",
        label: "Approx. Order Value",
        detail: "Verified supply order",
      },
      {
        value: "300+ Acres",
        label: "Township Scale",
        detail: "PMAY residential smart city",
      },
      {
        value: "Vasai, MH",
        label: "Project Location",
        detail: "Maharashtra, India",
      },
    ],
    highlights: [
      {
        title: "Township-Wide Electrical Safety",
        description:
          "Reliable fault-current dissipation protecting residential towers, transformers, and sensitive electronics.",
      },
      {
        title: "Maintenance-Free Underground Life",
        description:
          "Hot-dip zinc alloy layer resists moisture and coastal Vasai soil corrosion for decades.",
      },
      {
        title: "Phased Bulk Availability",
        description:
          "Ready Kalamboli stockyard reserves kept civil and MEP contractor schedules on track.",
      },
      {
        title: "Theft-Deterring Steel Alternative",
        description:
          "Hot-dip galvanized steel flats deliver dependable grounding economy vs bare copper strips.",
      },
    ],
    cardImage: "/projects/smart-city/suraksha-smart-city-earthing-strips.webp",
    cardImageAlt: "Suraksha Smart City integrated residential development entrance in Vasai",
    mainImage: "/projects/smart-city/suraksha-smart-city-earthing-strips.webp",
    mainImageAlt: "Suraksha Smart City project site view in Vasai, Maharashtra",
    gallery: [
      {
        src: "/projects/smart-city/suraksha-smart-city-earthing-strips.webp",
        alt: "Suraksha Smart City main entrance gate in Vasai, Maharashtra",
        caption: "Suraksha Smart City 300+ acre PMAY residential development in Vasai.",
      },
      {
        src: "/projects/smart-city/suraksha-smart-city-overview.jpg",
        alt: "Integrated urban smart city residential infrastructure",
        caption: "Large-scale smart township electrical & urban grounding deployment.",
      },
    ],
    contractor: "Suraksha Smart City (PMAY Initiative)",
    referenceUrl: "https://parcoengineers.com/projects-item/smart-city/",
    relatedProjects: [
      "mumbai-metro",
      "navi-mumbai-airport",
      "pharmacuetical-company",
    ],
    seoTitle: "Suraksha Smart City — 50+ Tons GI Earthing Strips",
    seoDescription:
      "PARCO Engineers supplied 50+ tons of Hot Dip Galvanized Earthing Strips (~INR 5 million) for electrical safety across the 300+ acre Suraksha Smart City in Vasai.",
  },
  {
    id: "proj-pharmacuetical-company",
    code: "PHARMA 06",
    title: "Pharmaceutical Company – Aarti Group",
    slug: "pharmacuetical-company",
    href: "/projects/pharmacuetical-company",
    category: "Healthcare",
    categoryLabel: "Healthcare / Pharmaceutical Industry",
    location: "Industrial Manufacturing Units, India",
    shortDescription:
      "Decades-long MS & hot-dip galvanized steel supply partnership with Aarti Group of Companies spanning GI angles, channels, gratings, earthing strips, and cable trays.",
    overview: [
      "Aarti Group of Companies operates high-compliance chemical and pharmaceutical manufacturing facilities where continuous uptime, process piping integrity, electrical grounding, and chemical-vapour resistance are non-negotiable.",
      "PARCO Engineers has maintained a longstanding industrial partnership with Aarti Group spanning over four decades, serving as a dependable supplier of structural mild steel and hot-dip galvanized utility materials across ongoing plant operations and expansions.",
      "From elevated pipe-rack walkways and grated process platforms to power cable routing and lightning grounding, multi-category GI hardware ensures safe, compliant manufacturing environments.",
    ],
    parcoContribution: {
      headline: "Recurring Multi-Product MS & Galvanized Steel Supply to Aarti Group",
      summary:
        "Associated with Aarti Group of Companies for over 40 years (per published client history), PARCO Engineers supplies a comprehensive recurring portfolio of structural and electrical MS & GI materials including GI Angles, GI Channels, GI Gratings, GI Earthing Strips, and GI Cable Trays.",
      scopePoints: [
        "GI Angles & GI Channels for structural pipe racks, reactor supports, and plant framing",
        "GI Electroforged Gratings providing slip-resistant walkways and chemical drainage platforms",
        "GI Earthing Strips safeguarding hazardous process areas and motor control centers",
        "GI Cable Trays organizing power, control, and instrumentation wiring across process blocks",
      ],
      corrosionProtection:
        "Pharmaceutical and chemical processing environments involve washdowns, solvent fumes, and humid utility corridors. Hot-dip galvanizing shields supporting mild steel against rapid atmospheric deterioration, lowering unplanned plant maintenance shutdowns.",
      contractorLabel: "Long-Term Client",
      contractorValue: "Aarti Group of Companies",
    },
    productsSupplied: [
      {
        productSlug: "hot-dip-galvanized-angles",
        displayName: "Hot Dip Galvanized Angles",
        note: "Structural GI angles for plant equipment skids, pipe racks, and secondary framing.",
      },
      {
        productSlug: "hot-dip-galvanized-channels",
        displayName: "Hot Dip Galvanized Channels",
        note: "Heavy GI C-channels supporting utility headers and elevated mezzanine frames.",
      },
      {
        productSlug: "hot-dip-galvanized-gratings",
        displayName: "Hot Dip Galvanized Gratings",
        note: "Slip-resistant open-grid steel gratings for plant walkways, platforms, and trench covers.",
      },
      {
        productSlug: "hot-dip-galvanized-earthing-flats",
        displayName: "Hot Dip Galvanized Earthing Flats",
        note: "High-integrity GI earthing strips for hazardous-area static and equipment grounding.",
      },
      {
        productSlug: "hot-dip-galvanized-perforated-cable-trays",
        displayName: "Hot Dip Galvanized Perforated Cable Trays",
        note: "Ventilated GI cable trays routing plant instrumentation, power, and automation cables.",
      },
    ],
    projectStatistics: [
      {
        value: "Aarti Group",
        label: "Client Organization",
        detail: "Aarti Group of Companies",
      },
      {
        value: "40+ Years",
        label: "Published Association",
        detail: "Documented client relationship",
      },
      {
        value: "5 Core Lines",
        label: "Regular GI Supply",
        detail: "Angles, Channels, Gratings, Flats & Trays",
      },
      {
        value: "Pharma & Chem",
        label: "Industry Sector",
        detail: "Healthcare & Industrial Plants",
      },
    ],
    highlights: [
      {
        title: "40-Year Client Trust",
        description:
          "Documented multi-decade partnership supporting ongoing plant maintenance and brownfield expansion.",
      },
      {
        title: "Chemical-Environment Durability",
        description:
          "Hot-dip zinc barriers protect structural steel and cable pathways inside humid process blocks.",
      },
      {
        title: "Single-Source MS & GI Convenience",
        description:
          "Consolidated procurement across structural profiles, walkways, earthing, and cable management.",
      },
      {
        title: "24/7 Ready-Stock Fulfillment",
        description:
          "Kalamboli inventory enables responsive plant turnaround and urgent maintenance dispatches.",
      },
    ],
    cardImage: "/projects/pharmaceutical-company/aarti-group-facility-site.webp",
    cardImageAlt: "Hot-dip galvanized channels, angles, pipes, flats, and chequered plates supplied to Aarti Group",
    mainImage: "/projects/pharmaceutical-company/aarti-group-facility-site.webp",
    mainImageAlt: "Assortment of hot-dip galvanized structural and utility sections supplied to Aarti Group",
    gallery: [
      {
        src: "/projects/pharmaceutical-company/aarti-group-facility-site.webp",
        alt: "Hot-dip galvanized structural channels, angles, pipes, flats, beams, and plate showcase",
        caption: "Sample portfolio of GI channels, angles, flats, beams, and plates regularly supplied for industrial plants.",
      },
      {
        src: "/projects/pharmaceutical-company/aarti-group-pharmaceutical-overview.jpg",
        alt: "Pharmaceutical manufacturing utility and process plant piping",
        caption: "Pharmaceutical process utility infrastructure supported by PARCO GI materials.",
      },
    ],
    contractor: "Aarti Group of Companies",
    referenceUrl: "https://parcoengineers.com/projects-item/pharmacuetical-company/",
    relatedProjects: [
      "thermal-power-plant",
      "bmct-jnpt-phase-2",
      "navi-mumbai-airport",
    ],
    seoTitle: "Aarti Group Pharmaceutical Supply — GI Angles, Gratings & Trays",
    seoDescription:
      "PARCO Engineers supplies GI Angles, GI Channels, GI Gratings, GI Earthing Strips, and GI Cable Trays to Aarti Group of Companies under a 40-year partnership.",
  },
];

export function getProjectBySlug(slug: string): ProjectDetailItem | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}

export function getRelatedProjectsForProject(
  project: ProjectDetailItem,
): ProjectDetailItem[] {
  return project.relatedProjects
    .filter((slug) => slug !== project.slug)
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is ProjectDetailItem => Boolean(item))
    .slice(0, 3);
}
