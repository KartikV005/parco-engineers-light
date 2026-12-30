import { ROUTES } from "@/lib/navigation";
import type { ApplicationSolution } from "@/types";

export const APPLICATION_SOLUTIONS: ApplicationSolution[] = [
  {
    slug: "data-center-solutions",
    name: "Data Center Solutions",
    eyebrow: "Application Range",
    href: ROUTES.dataCenterSolutions,
    heroImage: "/assets/images/img-E6SUTCE-1536x1002.jpg",
    heroAlt: "Hot-dip galvanized steel framing and cable routing for modern data centers",
    intro:
      "Continuous-uptime galvanized steel framing, perforated & ladder cable trays, unistrut supports, and grounding grids built for India's hyperscale data centers and telecom networks.",
    overview: [
      "Modern data centers and digital network facilities cannot afford unplanned operational shutdowns for structural repairs or corroded cable support replacements. Continuous 24/7 uptime demands support frameworks, cable management pathways, raised-floor supports, and electrical earthing conductors engineered for multi-decade reliability.",
      "Backed by 25+ years of hot-dip galvanizing and precision fabrication experience, PARCO Engineers delivers ASTM A123, BS EN ISO 1461, and IS-compliant galvanized steel systems tailored to mission-critical server halls, HVAC chiller yards, and telecom utilities.",
    ],
    challenges: [
      {
        title: "Zero-Downtime Maintenance Constraints",
        detail:
          "Live server halls and electrical rooms cannot undergo disruptive repainting or corroded tray swap-outs once commissioned.",
      },
      {
        title: "High Cable Density & Thermal Load",
        detail:
          "Thousands of power feeders and fiber trunks require rigid overhead trays with uninhibited ventilation and clean bend transitions.",
      },
      {
        title: "Strict Equipotential Grounding & Surge Safety",
        detail:
          "Sensitive server racks and UPS rooms demand low-impedance fault-current dissipation via corrosion-proof earthing conductors.",
      },
      {
        title: "Outdoor HVAC & Rooftop Chiller Exposure",
        detail:
          "Chiller decks, cooling towers, and rooftop busways face constant condensation, humid coastal air, and exhaust gases.",
      },
    ],
    benefits: [
      {
        title: "Superior Corrosion Resistance",
        detail:
          "Controlled molten-zinc immersion forms a durable metallurgical alloy shield protecting racks, trays, and rooftop frames.",
      },
      {
        title: "Extended Zero-Maintenance Service Life",
        detail:
          "Hot-dip galvanized systems outlast painted mild steel across decades, eliminating recurring operational shutdowns.",
      },
      {
        title: "High Structural & Rack Load Capacity",
        detail:
          "Slotted angles, unistrut channels, and structural beams sustain dense overhead busducts and heavy cooling units.",
      },
      {
        title: "Dependable Electrical Earthing Support",
        detail:
          "Uniform GI earthing strips, flats, and buried earthing plates safeguard switchgear and digital infrastructure against surges.",
      },
      {
        title: "Organized Cable Management Systems",
        detail:
          "Perforated and ladder galvanized cable trays maintain neat separation between power feeders and data fiber runs.",
      },
      {
        title: "International Standards & Cost Efficiency",
        detail:
          "Manufactured to ASTM, BS EN ISO, and IS norms while delivering lower total lifecycle cost than stainless steel alternatives.",
      },
    ],
    applicationsList: [
      "Server Rack Support & Raised-Floor Substructures",
      "Overhead Perforated & Ladder Cable Tray Grids",
      "HVAC Chiller & Ventilation Duct Supports",
      "Electrical Substation & UPS Equipotential Earthing",
      "Telecom BTS & Network Utility Infrastructure Areas",
      "DG Yard Exhaust & Rooftop Solar Auxiliary Frames",
    ],
    relevantProducts: [
      {
        title: "GI Perforated & Ladder Cable Trays",
        description:
          "Safe, ventilated, and corrosion-resistant cable management pathways across server aisles and riser shafts.",
        href: `${ROUTES.cableTraySystem}/hot-dip-galvanized-perforated-cable-trays`,
        image: "/assets/parco/prod-cable-tray.jpg",
      },
      {
        title: "GI Unistrut & Slotted Angles",
        description:
          "Weld-free overhead trapeze racks, HVAC cooling mounts, and heavy equipment support frames.",
        href: `${ROUTES.solarStructures}/hot-dip-galvanized-unistrut-channel`,
        image: "/assets/parco/prod-channel.webp",
      },
      {
        title: "GI Earthing Flats & Earthing Plates",
        description:
          "Dependable low-resistance electrical grounding conductors protecting critical IT assets from fault surges.",
        href: `${ROUTES.earthing}/hot-dip-galvanized-earthing-flats`,
        image: "/assets/parco/prod-earthing-flat.jpg",
      },
      {
        title: "Hot Dip Galvanized Checkered Plates",
        description:
          "Anti-slip heavy utility trenches, maintenance walkways, and chiller deck access flooring.",
        href: `${ROUTES.plates}/hot-dip-galvanized-checkered-plate`,
        image: "/assets/parco/prod-checkered-plate.jpg",
      },
    ],
    faqs: [
      {
        question: "Why is hot-dip galvanized steel preferred in data center construction?",
        answer:
          "Data centers require uninterrupted multi-decade reliability without shutdowns for rust repair. Hot-dip galvanizing provides heavy zinc protection for structural frames, cable trays, outdoor HVAC yards, and earthing systems.",
      },
      {
        question: "Which PARCO products are commonly supplied to data center projects?",
        answer:
          "We supply GI Perforated and Ladder Cable Trays, GI Unistrut Channels and Slotted Angles, GI Earthing Strips and Plates, GI Beams and Channels, and Electroforged Gratings.",
      },
      {
        question: "Do your data center supplies comply with international standards?",
        answer:
          "Yes. Our hot-dip galvanized products adhere to ASTM A123, BS EN ISO 1461, and IS 2629 / 2633 / 4759 / 6745 with ISO 9001:2015 certified quality assurance.",
      },
    ],
  },
  {
    slug: "warehouse-infrastructure-solutions",
    name: "Warehouse Infrastructure Solutions",
    eyebrow: "Application Range",
    href: ROUTES.warehouseSolutions,
    heroImage: "/assets/parco/infra-overview.webp",
    heroAlt: "Hot-dip galvanized structural steel framework for logistics warehouses",
    intro:
      "High-load galvanized beams, C-channels, anti-slip checkered plates, walkways, handrails, and cable trays engineered for modern automated logistics hubs and cold storage.",
    overview: [
      "Modern warehouses operate as high-speed automated logistics hubs subjected to continuous forklift traffic, heavy storage rack loads, humidity, condensation in cold storage zones, and washdown maintenance. Ordinary painted mild steel deteriorates rapidly under these stresses.",
      "PARCO Engineers manufactures integrated hot-dip galvanized steel infrastructure components—from structural I-beams, channels, and foundation base plates to anti-slip chequered ramps, electroforged mezzanine gratings, tubular safety handrails, and overhead cable trays—built for decades of trouble-free warehouse operation.",
    ],
    challenges: [
      {
        title: "Heavy Forklift & Material Handling Stress",
        detail:
          "Loading bays, ramps, and mezzanine walkways endure high point loads and abrasion from continuous pallet movement.",
      },
      {
        title: "Condensation, Cold Storage & Monsoon Exposure",
        detail:
          "Refrigerated zones and coastal logistics parks expose exposed steel columns and racks to constant moisture and rust risk.",
      },
      {
        title: "Workplace Safety on Elevated Mezzanines",
        detail:
          "Elevated picking tiers, conveyor crossovers, and stairs require non-slip flooring and rigid perimeter guardrails.",
      },
      {
        title: "Automation, Lighting & CCTV Cabling",
        detail:
          "High-bay lighting, warehouse scanners, automated sorters, and fire systems need safe overhead cable routing.",
      },
    ],
    benefits: [
      {
        title: "High Corrosion Resistance",
        detail:
          "Minimum 86 microns molten zinc protection withstands humid climates, loading-dock spray, and cold storage condensation.",
      },
      {
        title: "30–50+ Year Structural Lifespan",
        detail:
          "Galvanized beams, channels, and base plates preserve full load-bearing cross-sections across decades of service.",
      },
      {
        title: "Improved Workplace Safety",
        detail:
          "Raised-pattern GI chequered plates, anti-slip gratings, and tubular handrails prevent slips and falls on high-traffic docks.",
      },
      {
        title: "Strong Load-Bearing Capacity",
        detail:
          "Supports heavy industrial pallet racking, conveyor frames, EOT cranes, and multi-tier structural mezzanines.",
      },
      {
        title: "Lower Maintenance & Lifecycle Cost",
        detail:
          "Eliminates disruption and ongoing expense from scraping and repainting busy warehouse interiors.",
      },
      {
        title: "Organized Power & Automation Wiring",
        detail:
          "GI perforated and ladder cable trays ensure safe, ventilated routing for high-bay lighting and logistics automation.",
      },
    ],
    applicationsList: [
      "Main Warehouse Structural Sheds & Mezzanine Frames",
      "Heavy Storage Rack Bracing & Conveyor Supports",
      "Forklift Loading Bays, Dock Ramps & Staircases (Checkered Plates)",
      "Elevated Maintenance Walkways & Safety Guardrails",
      "Drainage Trench Covers & Plant Flooring (Gratings)",
      "High-Bay Power, CCTV & Automation Cable Trays",
    ],
    relevantProducts: [
      {
        title: "Hot Dip Galvanized Beams & Channels",
        description:
          "Heavy structural steel beams and ISMC C-channels for racks, conveyors, and industrial mezzanines.",
        href: `${ROUTES.structures}/hot-dip-galvanized-beams`,
        image: "/assets/parco/prod-beam.jpg",
      },
      {
        title: "Hot Dip Galvanized Checkered Plates",
        description:
          "Anti-slip diamond floor plates for warehouse loading docks, ramps, stair landings, and dock bays.",
        href: `${ROUTES.plates}/hot-dip-galvanized-checkered-plate`,
        image: "/assets/parco/prod-checkered-plate.jpg",
      },
      {
        title: "Hot Dip Galvanized Gratings & Handrails",
        description:
          "Non-slip electroforged mezzanine walkways paired with modular tubular GI safety handrails.",
        href: `${ROUTES.gratings}/hot-dip-galvanized-gratings`,
        image: "/assets/parco/prod-grating.jpg",
      },
      {
        title: "PARCO SITEGUARD & FARMGUARD Fencing",
        description:
          "Modular bolt-on construction barricades and permanent hot-dip galvanized logistics perimeter fencing.",
        href: ROUTES.galvanizedFencing,
        image: "/assets/parco/prod-angle.jpg",
      },
    ],
    comparisonRows: [
      {
        feature: "Corrosion Resistance",
        galvanized: "Excellent (86+ µm zinc alloy bond)",
        ordinary: "Low (rusts under moisture & condensation)",
      },
      {
        feature: "Maintenance Cost",
        galvanized: "Low (no periodic repainting)",
        ordinary: "High (frequent surface prep & recoating)",
      },
      {
        feature: "Expected Service Lifespan",
        galvanized: "30–50+ Years in Industrial Zones",
        ordinary: "Shorter (prone to premature section loss)",
      },
      {
        feature: "Industrial Durability & Safety",
        galvanized: "High load retention & anti-slip options",
        ordinary: "Moderate (surface paint chips easily)",
      },
    ],
    faqs: [
      {
        question: "Why is galvanized steel preferred for modern warehouses?",
        answer:
          "Warehouses face heavy forklift movement, humidity, and continuous logistics operations. Hot-dip galvanized steel provides superior corrosion resistance, high structural capacity, and low maintenance over 30–50+ years.",
      },
      {
        question: "Where are GI cable trays used in logistics warehouses?",
        answer:
          "GI perforated and ladder cable trays organize and protect wiring for high-bay lighting, warehouse automation sorters, CCTV security, HVAC, and power distribution feeders.",
      },
      {
        question: "Why use GI checkered plates and gratings together in warehouses?",
        answer:
          "GI checkered plates provide solid anti-slip traction on solid loading ramps and dock levelers, while electroforged gratings deliver open drainage and lightweight walkways on mezzanines and trench covers.",
      },
    ],
  },
];

export function getApplicationBySlug(slug: string): ApplicationSolution | undefined {
  return APPLICATION_SOLUTIONS.find((app) => app.slug === slug);
}
