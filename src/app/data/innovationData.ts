import img_photonics_chip from "../../imports/photonics-chip-engineer.jpg";
import img_humanoid_robot_factory from "../../imports/humanoid-robot-factory.jpg";
import img_satellite_orbit_space from "../../imports/satellite-orbit-space.jpg";
import img_quantum_computing_chip from "../../imports/quantum-computing-chip.jpg";
import img_digital_twin from "../../imports/Manu2.png";

export interface InnovationStory {
  id: string;
  category: string;
  location?: string;
  title: string;
  summary?: string;
  publishedAt: string;
  readTime: string;
  image: string;
  url?: string;
}

export interface InnovationFeaturedStoryData {
  id: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  url?: string;
}

export interface MarketIndexItem {
  symbol: string;
  value: string;
  change: string;
  up: boolean;
  sparkline: number[];
}

export interface InnovationMetric {
  id: string;
  value: string;
  label: string;
  change: string;
  changePeriod: string;
  iconType: "capex" | "revenue" | "exports" | "funding";
}

/* =========================================================
   FEATURED INNOVATION STORY (LEFT COLUMN)
   (Native Innovation article from innovationArticleData.ts)
========================================================= */
export const defaultFeaturedInnovation: InnovationFeaturedStoryData = {
  id: "innovation-photonics-data-centres",
  category: "AI HARDWARE",
  title: "Why Optical Interconnects and Co-Packaged Optics Are Replacing Copper Inside Hyperscale AI Clusters",
  summary:
    "As frontier training runs stretch past 100,000 accelerators, copper cabling has hit thermal, reach, and power limits—forcing chipmakers and foundries toward light-based I/O.",
  image: img_photonics_chip,
  url: "/article/innovation-photonics-data-centres",
};

/* =========================================================
   TOP INNOVATION STORIES (MIDDLE COLUMN)
========================================================= */
export const defaultTopInnovationStories: InnovationStory[] = [
  {
    id: "innovation-humanoid-commercial-rollout",
    category: "ROBOTICS",
    title: "Warehouse and Factory Humanoids Shift From Lab Demos to Hourly Unit Economics",
    summary:
      "Bipedal humanoids are entering paid automotive and third-party logistics shifts—forcing vendors to prove uptime, safety fencing, and $20–$25/hr Robot-as-a-Service parity.",
    publishedAt: "December 2026",
    readTime: "7 min read",
    image: img_humanoid_robot_factory,
    url: "/article/innovation-humanoid-commercial-rollout",
  },
  {
    id: "innovation-quantum-error-correction",
    category: "QUANTUM COMPUTING",
    title: "Logical Fidelity Replaces Raw Physical Qubit Counts as the True Quantum Benchmark",
    summary:
      "With below-threshold error suppression and qLDPC encoding demonstrated across superconducting and trapped-ion platforms, quantum computing has pivoted to real-time decoding.",
    publishedAt: "December 2026",
    readTime: "7 min read",
    image: img_quantum_computing_chip,
    url: "/article/innovation-quantum-error-correction",
  },
  {
    id: "innovation-digital-twins-daily-operations",
    category: "SMART MANUFACTURING",
    title: "Industrial Digital Twins Shift From Visualization Showcases to Live Factory Operating Systems",
    summary:
      "Coupling CAD engineering datasets with Nvidia Omniverse physics simulation lets manufacturers like BMW and PepsiCo test plant upgrades virtually before committing capital.",
    publishedAt: "December 2026",
    readTime: "6 min read",
    image: img_digital_twin,
    url: "/article/innovation-digital-twins-daily-operations",
  },
];

/* =========================================================
   MARKET SNAPSHOT DATA (BELOW MIDDLE STORIES)
========================================================= */
export const defaultMarketSnapshot: Record<"Indices" | "Commodities" | "Crypto" | "Currencies", MarketIndexItem[]> = {
  Indices: [
    {
      symbol: "S&P 500",
      value: "5,892.31",
      change: "+1.14%",
      up: true,
      sparkline: [40, 45, 42, 48, 55, 52, 60, 68, 75],
    },
    {
      symbol: "NASDAQ",
      value: "19,245.78",
      change: "+1.56%",
      up: true,
      sparkline: [35, 38, 45, 50, 48, 62, 65, 78, 85],
    },
    {
      symbol: "DOW JONES",
      value: "42,318.45",
      change: "+0.82%",
      up: true,
      sparkline: [50, 52, 49, 54, 58, 56, 62, 65, 70],
    },
    {
      symbol: "RUSSELL 2000",
      value: "2,134.56",
      change: "+0.45%",
      up: true,
      sparkline: [45, 48, 52, 50, 56, 58, 62, 65, 68],
    },
  ],
  Commodities: [
    {
      symbol: "BRENT CRUDE",
      value: "78.42",
      change: "+0.65%",
      up: true,
      sparkline: [45, 48, 47, 50, 53, 52, 56, 58, 60],
    },
    {
      symbol: "GOLD (OZ)",
      value: "2,654.10",
      change: "+0.42%",
      up: true,
      sparkline: [50, 52, 51, 55, 57, 56, 60, 62, 64],
    },
    {
      symbol: "COPPER (LB)",
      value: "4.38",
      change: "-0.85%",
      up: false,
      sparkline: [60, 58, 55, 56, 52, 50, 48, 47, 45],
    },
    {
      symbol: "NATURAL GAS",
      value: "2.84",
      change: "+2.16%",
      up: true,
      sparkline: [30, 35, 32, 40, 45, 42, 52, 58, 65],
    },
  ],
  Currencies: [
    {
      symbol: "EUR / USD",
      value: "1.0845",
      change: "+0.18%",
      up: true,
      sparkline: [40, 42, 45, 43, 48, 52, 50, 55, 58],
    },
    {
      symbol: "USD / JPY",
      value: "149.25",
      change: "-0.35%",
      up: false,
      sparkline: [60, 58, 55, 57, 52, 48, 50, 46, 44],
    },
    {
      symbol: "GBP / USD",
      value: "1.2980",
      change: "+0.24%",
      up: true,
      sparkline: [38, 40, 44, 46, 45, 50, 52, 56, 60],
    },
    {
      symbol: "USD / CNY",
      value: "7.1240",
      change: "+0.05%",
      up: true,
      sparkline: [48, 49, 50, 49, 51, 50, 52, 51, 53],
    },
  ],
  Crypto: [
    {
      symbol: "BITCOIN",
      value: "67,420.00",
      change: "+2.45%",
      up: true,
      sparkline: [40, 42, 48, 45, 55, 60, 68, 72, 80],
    },
    {
      symbol: "ETHEREUM",
      value: "2,640.50",
      change: "+1.88%",
      up: true,
      sparkline: [45, 48, 46, 52, 54, 58, 64, 66, 72],
    },
    {
      symbol: "SOLANA",
      value: "154.20",
      change: "+4.12%",
      up: true,
      sparkline: [35, 40, 38, 48, 56, 62, 68, 75, 85],
    },
    {
      symbol: "RIPPLE",
      value: "0.542",
      change: "-0.62%",
      up: false,
      sparkline: [55, 52, 54, 50, 48, 49, 46, 45, 43],
    },
  ],
};

/* =========================================================
   NUMBERS AT A GLANCE (UPPER RIGHT)
========================================================= */
export const defaultInnovationMetrics: InnovationMetric[] = [
  {
    id: "ai-infrastructure-spending",
    value: "$130.6 billion",
    label: "AI infrastructure capex, Q1 2026",
    change: "+28%",
    changePeriod: "vs. Q1 2025",
    iconType: "capex",
  },
  {
    id: "data-center-revenue",
    value: "$75.2 billion",
    label: "Nvidia data-center revenue (fiscal Q1 FY27)",
    change: "+92%",
    changePeriod: "vs. Q1 FY26",
    iconType: "revenue",
  },
  {
    id: "semiconductor-exports",
    value: "$60 billion",
    label: "South Korea chip exports, September 2026",
    change: "+262%",
    changePeriod: "y/y",
    iconType: "exports",
  },
  {
    id: "deeptech-vc-share",
    value: "18%",
    label: "Share of global VC funding in deep tech",
    change: "+6 pp",
    changePeriod: "vs. 2025",
    iconType: "funding",
  },
];

/* =========================================================
   LATEST IN INNOVATION (LOWER RIGHT)
========================================================= */
export const defaultLatestInnovationNews: InnovationStory[] = [
  {
    id: "innovation-leo-broadband-remote-regions",
    category: "SPACE TECH",
    title: "Direct-to-Cell Satellites Turn Standard Smartphones Into Global Broadband Terminals",
    summary:
      "Modified Low Earth Orbit constellations now bridge terrestrial cellular dead zones without specialised dishes—reshaping rural connectivity, aviation mobility, and telecom alliances.",
    publishedAt: "December 2026",
    readTime: "6 min read",
    image: img_satellite_orbit_space,
    url: "/article/innovation-leo-broadband-remote-regions",
  },
];
