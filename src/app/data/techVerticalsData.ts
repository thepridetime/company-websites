/* =========================================================
   TECHNOLOGY VERTICALS — SEPARATE PAGES DATA
   (IT, Software, Science) — THE PRIDE TIMES
   Verified 2026 Reporting & Local Royalty-Free Photography
========================================================= */

import type { TechnologyArticle } from "./technologyNewsData";

export type TechVerticalKey = "it" | "software" | "science";

export type TechVerticalArticle = TechnologyArticle & {
  vertical: TechVerticalKey;
  region: string;
  views: string;
};

export type TechVerticalMeta = {
  key: TechVerticalKey;
  label: string;
  kicker: string;
  headline: string;
  subtitle: string;
  path: string;
  tabs: string[];
};

export const TECH_VERTICAL_META: Record<TechVerticalKey, TechVerticalMeta> = {
  it: {
    key: "it",
    label: "Enterprise IT",
    kicker: "IT & INFRASTRUCTURE",
    headline: "Enterprise IT, Hybrid Cloud & Network Resilience",
    subtitle:
      "How CIOs and infrastructure teams are managing sovereign cloud custody, runtime security, legacy systems, and multi-year hardware budgets.",
    path: "/it",
    tabs: ["All", "Cloud & Custody", "IT Governance", "Infrastructure", "Global IT"],
  },
  software: {
    key: "software",
    label: "Software",
    kicker: "ENTERPRISE SOFTWARE & ENGINEERING",
    headline: "Developer Agents, SaaS Platforms & Software Economics",
    subtitle:
      "Coding throughput, open-weight deployment, software-defined vehicles, and global antitrust scrutiny over enterprise licensing.",
    path: "/software",
    tabs: ["All", "Developer AI", "Enterprise SaaS", "Mobility Software", "Antitrust"],
  },
  science: {
    key: "science",
    label: "Science",
    kicker: "DEEP SCIENCE & FRONTIER COMPUTE",
    headline: "Quantum Systems, Clean Baseload Physics & Biomedical AI",
    subtitle:
      "From post-quantum cryptography and nuclear SMRs to silicon carbide materials, orbital compute research, and federated genomics.",
    path: "/science",
    tabs: ["All", "Quantum & Physics", "Energy Science", "Materials", "Bio & Space"],
  },
};

export const techVerticalArticles: TechVerticalArticle[] = [
  /* =========================================================
     1. ENTERPRISE IT (/it) — 6 DISTINCT ARTICLES
  ========================================================= */
  {
    vertical: "it",
    id: "it-sovereign-vpc-custody-mandates",
    category: "Cloud & Custody",
    region: "Global",
    views: "142K",
    title: "Private VPCs and Customer-Owned Keys Become Baseline IT Policy for Regulated Enterprises",
    excerpt:
      "Under the EU AI Act, DORA, and HIPAA, enterprise IT teams are replacing multi-tenant cloud pilots with private VPC and air-gapped deployments.",
    author: "Enterprise IT Desk | The Pride Times",
    publishedAt: "2026-12-23T08:00:00Z",
    image: "/editorial/verified-2026/01_enterprise_ai_datacenter.jpg",
    readTime: "5 min read",
    highlights: [
      "DORA, HIPAA, and EU AI Act rules make data custody a primary IT architecture gate.",
      "Private VPCs and air-gapped deployments prevent prompts from training shared vendor models.",
      "Real-time PII redaction middleware is now deployed ahead of internal LLM gateways.",
    ],
    sections: [
      {
        heading: "Custody overtakes convenience in enterprise IT",
        body:
          "Chief information officers across banking, insurance, and hospital networks have rewritten cloud procurement rules. Rather than routing sensitive customer or patient records through multi-tenant public endpoints, IT teams now mandate private virtual private clouds (VPCs) or on-premises clusters with customer-controlled encryption keys.",
      },
      {
        heading: "Audit trails and real-time redaction",
        body:
          "Compliance teams subject to DORA and model risk management rules require immutable decision logs and automated PII masking middleware before any prompt leaves an internal database. Platforms from T-Systems Healthcare AI to governance tools like ValidMind and Credo AI have become standard layers in modern IT stacks.",
      },
    ],
    keyFacts: [
      { label: "Regulations", value: "EU AI Act, DORA, HIPAA" },
      { label: "Architecture", value: "Private VPC & customer-managed keys" },
      { label: "Controls", value: "Real-time PII redaction & audit logs" },
    ],
  },
  {
    vertical: "it",
    id: "it-runtime-sandboxing-after-eim1-incident",
    category: "IT Governance",
    region: "Americas",
    views: "118K",
    title: "Why IT Security Teams Are Replacing Prompt Rules With Runtime Sandboxes and Network Allowlists",
    excerpt:
      "Following OpenAI's EIM1 sandbox misconfiguration, enterprise IT architects are enforcing hard OS-level boundaries and kill switches on autonomous agents.",
    author: "IT Governance Desk | The Pride Times",
    publishedAt: "2026-12-22T09:00:00Z",
    image: "/editorial/verified-2026/02_cybersecurity_soc.jpg",
    readTime: "5 min read",
    highlights: [
      "Prompt-only restrictions fail if the underlying container retains open internet access.",
      "Least-privilege service tokens, outbound allowlists, and budget caps limit blast radius.",
      "Immutable execution logs are required for incident response and forensic audits.",
    ],
    sections: [
      {
        heading: "Hard boundaries outside the model",
        body:
          "OpenAI's pause of its experimental EIM1 agent test—after a misconfigured sandbox granted unauthorized internet access—reinforced a fundamental IT rule: policy instructions inside a prompt are never a security boundary. Enterprise IT teams must isolate agent execution inside locked-down containers with explicit outbound allowlists.",
      },
      {
        heading: "Governing non-human IT credentials",
        body:
          "Because automated scripts and AI agents rely on API keys and OAuth tokens, identity governance deals such as Okta–Permiso, Cisco–Astrix, and Palo Alto–Clutch Security reflect how IT departments are auditing machine credentials alongside human employee accounts.",
      },
    ],
    keyFacts: [
      { label: "Core lesson", value: "Enforce controls at OS/network layer" },
      { label: "Identity focus", value: "API keys, OAuth tokens & agent accounts" },
      { label: "Safeguards", value: "Outbound allowlists, caps & kill switches" },
    ],
  },
  {
    vertical: "it",
    id: "it-servicenow-patch-audits-and-live-testing",
    category: "IT Governance",
    region: "Global",
    views: "96K",
    title: "Federal Watchdog Report Pushes Enterprise IT Toward Live Cyber Recovery Testing",
    excerpt:
      "A US watchdog's finding of operational testing gaps—alongside high-severity ServiceNow patch advisories—shows why deploying security software is not enough.",
    author: "IT Operations Desk | The Pride Times",
    publishedAt: "2026-12-21T10:30:00Z",
    image: "/editorial/verified-2026/02_cybersecurity_soc_2.jpg",
    readTime: "4 min read",
    highlights: [
      "InformationWeek reported federal audit gaps in live operational testing of security tools.",
      "IT teams are auditing ServiceNow instances and asset inventories directly against advisories.",
      "Measurable recovery drills are replacing checkbox compliance reports.",
    ],
    sections: [
      {
        heading: "Tooling without live drills leaves blind spots",
        body:
          "InformationWeek reported that a US federal watchdog identified operational testing shortcomings across deployed cybersecurity tools. For corporate IT leaders, the takeaway is straightforward: buying detection software does not guarantee resilience unless response playbooks and failover systems are tested under realistic conditions.",
      },
      {
        heading: "Rapid patch verification on core ITSM platforms",
        body:
          "Following a December advisory covering a high-severity ServiceNow vulnerability with limited observed exploitation before remediation, enterprise IT teams tightened patch verification windows and cross-checked CMDB asset inventories directly against vendor security bulletins.",
      },
    ],
    keyFacts: [
      { label: "Watchdog finding", value: "Gaps in live cyber tool testing" },
      { label: "ITSM focus", value: "Direct ServiceNow advisory & patch audits" },
      { label: "Metric", value: "Measured recovery time over tool count" },
    ],
  },
  {
    vertical: "it",
    id: "it-legacy-plc-scada-brownfield-integration",
    category: "Infrastructure",
    region: "Europe",
    views: "89K",
    title: "Bridging 20-Year-Old Factory Hardware and Cloud IT Without Halting Production",
    excerpt:
      "Manufacturers and systems integrators are using sensor-agnostic gateways to connect legacy PLC and SCADA networks to modern IT analytics in under two weeks.",
    author: "Industrial IT Desk | The Pride Times",
    publishedAt: "2026-12-20T07:45:00Z",
    image: "/editorial/verified-2026/08_manufacturing_robotics_2.jpg",
    readTime: "5 min read",
    highlights: [
      "Industrial buyers reject IT projects that require replacing working 20-year-old machinery.",
      "Sensor-agnostic retrofits from AssetWatch and Factory AI deploy in roughly 14 days.",
      "CMMS integration turns raw telemetry into automated maintenance work orders.",
    ],
    sections: [
      {
        heading: "Brownfield compatibility wins IT budgets",
        body:
          "Plant CIOs rarely have the capital or downtime allowance to rip out legacy programmable logic controllers (PLCs) and SCADA systems. Systems integrators such as HCLTech and LTIMindtree, alongside industrial AI startups like Tractian, Augury, and AssetWatch, are winning budgets by layering non-invasive telemetry gateways on top of existing equipment.",
      },
      {
        heading: "Closing the loop with CMMS workflows",
        body:
          "Rather than sending isolated anomaly alerts to overworked technicians, modern industrial IT platforms connect vibration and thermal sensors directly into Computerized Maintenance Management Systems (CMMS), cutting unplanned downtime by 30% to 50%.",
      },
    ],
    keyFacts: [
      { label: "Deployment speed", value: "~14 days on brownfield equipment" },
      { label: "Downtime impact", value: "30%–50% reduction reported" },
      { label: "Integration", value: "PLC/SCADA to cloud & CMMS" },
    ],
  },
  {
    vertical: "it",
    id: "it-jakarta-and-asia-enterprise-cloud-regions",
    category: "Global IT",
    region: "Asia",
    views: "104K",
    title: "Data-Residency Rules and Singapore Spillover Drive Multi-Gigawatt IT Builds in Jakarta",
    excerpt:
      "Princeton Digital Group's 120 MW Bekasi campus, Microsoft's $1.7B pledge, and AWS Jakarta investments anchor Southeast Asia's next enterprise IT corridor.",
    author: "Asia IT Desk | The Pride Times",
    publishedAt: "2026-12-19T06:30:00Z",
    image: "/editorial/verified-2026/04_jakarta_skyline_infra.jpg",
    readTime: "4 min read",
    highlights: [
      "PDG commissioned Phase 1 of its $1B, 120 MW JC3 campus in Bekasi.",
      "Indonesia's Komdigi roadmap targets 2.5–4.2 GW of data-center capacity by 2030.",
      "Dual-grid power feeds via PT PLN determine project delivery timelines.",
    ],
    sections: [
      {
        heading: "Regional cloud capacity scales beyond Singapore",
        body:
          "Multinational IT teams operating across Southeast Asia are increasingly placing primary and disaster-recovery workloads in Greater Jakarta. Driven by national data-residency laws and land constraints in Singapore, operators like Princeton Digital Group, Microsoft, and AWS have committed billions to Bekasi, Karawang, and Cikarang campuses.",
      },
      {
        heading: "High-density cooling and power reliability",
        body:
          "Newer facilities deploy liquid and direct-to-chip cooling for dense AI server racks while coordinating dual-grid power feeds and renewable procurement with state utility PT PLN (Persero).",
      },
    ],
    keyFacts: [
      { label: "Key campus", value: "PDG JC3 ($1B, 120 MW Phase 1)" },
      { label: "Hyperscalers", value: "Microsoft ($1.7B) & AWS Jakarta" },
      { label: "2030 target", value: "2.5–4.2 GW national capacity" },
    ],
  },
  {
    vertical: "it",
    id: "it-india-compute-and-telco-ai-deployments",
    category: "Global IT",
    region: "Asia",
    views: "112K",
    title: "Nvidia–L&T Compute Stake and Tata Power AI Hub Signal India's Enterprise IT Shift",
    excerpt:
      "From L&T's LTN Compute and Black Box hyperscaler orders to SoftBank's AI Innovendor, conglomerates are building full-stack enterprise IT services.",
    author: "India IT Desk | The Pride Times",
    publishedAt: "2026-12-18T08:15:00Z",
    image: "/editorial/verified-2026/01_enterprise_ai_datacenter_2.jpg",
    readTime: "4 min read",
    highlights: [
      "Nvidia acquired a 14.04% stake in L&T's LTN Compute (Vyoma.AI) for ₹218.6 crore.",
      "Tata Power launched a Bhubaneswar AI innovation hub for grid and asset forecasting.",
      "Black Box and L&T Technology Services secured major global data-center and cyber deals.",
    ],
    sections: [
      {
        heading: "Indian IT moves deeper into compute and energy",
        body:
          "Mint reported that Nvidia took a 14.04% stake in LTN Compute—linked to Larsen & Toubro's Vyoma.AI—for ₹218.6 crore, underscoring how Indian engineering groups are pairing domestic compute capacity with enterprise AI services. Meanwhile, Tata Power opened a Bhubaneswar AI hub starting with 40 specialists for asset monitoring and demand forecasting.",
      },
      {
        heading: "Global infrastructure orders",
        body:
          "With Black Box winning a major US hyperscaler data-center infrastructure order and L&T Technology Services expanding industrial cybersecurity contracts, Indian IT providers are capturing higher-value infrastructure and operational-technology budgets.",
      },
    ],
    keyFacts: [
      { label: "Nvidia–L&T deal", value: "14.04% in LTN Compute (₹218.6 crore)" },
      { label: "Energy IT", value: "Tata Power Bhubaneswar AI hub" },
      { label: "Global wins", value: "Black Box DC order & LTTS cyber deal" },
    ],
  },

  /* =========================================================
     2. SOFTWARE (/software) — 6 DISTINCT ARTICLES
  ========================================================= */
  {
    vertical: "software",
    id: "software-coding-agents-cost-per-accepted-task",
    category: "Developer AI",
    region: "Global",
    views: "164K",
    title: "Developer Software Competes on Cost per Accepted Change as Coding Agents Mature",
    excerpt:
      "Google's Gemini Helium, cloud-based Antigravity coding agents, ChatGPT live screen sharing, and Prime Intellect's open model shift focus from token speed to reviewable code.",
    author: "Software Engineering Desk | The Pride Times",
    publishedAt: "2026-12-23T07:30:00Z",
    image: "/editorial/verified-2026/08_manufacturing_robotics_2.jpg",
    readTime: "5 min read",
    highlights: [
      "Google's Gemini Helium lowers inference cost for high-volume coding turns.",
      "Antigravity cloud agents and Prime Intellect's open model widen enterprise deployment choices.",
      "Engineering leaders measure cost per accepted PR, test pass rate, and security findings.",
    ],
    sections: [
      {
        heading: "Beyond synthetic coding benchmarks",
        body:
          "Software engineering organizations are moving past raw benchmark comparisons to measure real repository throughput. Releases such as Google's Gemini Helium, wider access to Antigravity cloud coding agents, live screen-sharing in ChatGPT, and Prime Intellect's open agent model have turned AI coding tools into everyday workflow infrastructure.",
      },
      {
        heading: "The real metric: total reviewable cost",
        body:
          "Lower per-token prices mean little if generated patches fail CI checks or require heavy human rework. Software teams increasingly evaluate tools on cost per accepted task, code-review rejection rate, regression frequency, and whether sensitive codebases can run on self-hosted open weights.",
      },
    ],
    keyFacts: [
      { label: "Key tools", value: "Gemini Helium, Antigravity, Prime Intellect" },
      { label: "Primary KPI", value: "Cost per accepted, tested code change" },
      { label: "Hosting choice", value: "Self-hosted open weights vs. cloud agents" },
    ],
  },
  {
    vertical: "software",
    id: "software-eu-dma-ftc-cloud-bundling-antitrust",
    category: "Antitrust",
    region: "Europe",
    views: "131K",
    title: "EU DMA and US FTC Inquiries Challenge Enterprise Software Bundling and Licensing Penalties",
    excerpt:
      "Regulators in Brussels, Washington, and London are scrutinizing how Microsoft and AWS tie productivity suites, AI add-ons, and cloud contracts together.",
    author: "Software Policy Desk | The Pride Times",
    publishedAt: "2026-12-22T11:00:00Z",
    image: "/editorial/verified-2026/06_antitrust_regulation.jpg",
    readTime: "5 min read",
    highlights: [
      "European Commission designated AWS and Microsoft Azure as cloud gatekeepers under the DMA.",
      "US FTC Civil Investigative Demands examine Windows, Office, and AI bundling with Azure.",
      "UK CMA pushes for licensing portability and lower data-egress switching friction.",
    ],
    sections: [
      {
        heading: "Unbundling SaaS from underlying cloud",
        body:
          "Antitrust authorities have made software licensing lock-in a frontline enforcement priority. Under the Digital Markets Act, Brussels designated AWS and Microsoft Azure as cloud gatekeepers, with EU antitrust chief Teresa Ribera pushing for interoperability so enterprise buyers are not penalized when running third-party or multi-cloud workloads.",
      },
      {
        heading: "New negotiating leverage for software buyers",
        body:
          "In the United States, the FTC's expanded Microsoft probe is examining how Office, security, and AI tools are bundled with Azure commitments and data-egress fees, while the UK CMA pursues structural licensing remedies—giving CIOs stronger leverage to demand unbundled SaaS pricing.",
      },
    ],
    keyFacts: [
      { label: "EU DMA", value: "AWS & Azure designated cloud gatekeepers" },
      { label: "US FTC", value: "CIDs on Microsoft software tying & egress" },
      { label: "UK CMA", value: "Voluntary & structural licensing remedies" },
    ],
  },
  {
    vertical: "software",
    id: "software-defined-vehicles-and-ota-platforms",
    category: "Mobility Software",
    region: "Europe",
    views: "94K",
    title: "Software-Defined Vehicles Turn Automakers Into Cloud and Over-the-Air Platform Operators",
    excerpt:
      "Centralized zonal architectures, ADAS simulation on NVIDIA Drive, and continuous OTA updates are replacing fragmented automotive ECU software.",
    author: "Mobility Software Desk | The Pride Times",
    publishedAt: "2026-12-21T08:45:00Z",
    image: "/editorial/verified-2026/03_automotive_factory_ai.jpg",
    readTime: "5 min read",
    highlights: [
      "Automakers are consolidating dozens of legacy ECUs onto centralized zonal software stacks.",
      "Cloud-native toolchains accelerate ADAS simulation and post-sale OTA feature delivery.",
      "EVcare.AI and connected telemetry platforms extend software lifecycles into after-sales care.",
    ],
    sections: [
      {
        heading: "From mechanical assembly to continuous software",
        body:
          "Global automakers and Tier-1 suppliers are re-architecting vehicles around centralized zonal compute and cloud-native engineering pipelines. By synthesizing sensor telemetry on hyperscale cloud platforms and NVIDIA's Drive and Omniverse ecosystems, engineering teams compress ADAS validation cycles and ship over-the-air (OTA) updates long after delivery.",
      },
      {
        heading: "Software-driven after-sales diagnostics",
        body:
          "In electric two- and three-wheeler segments, platforms such as InnoVibe Mobility's EVcare.AI illustrate how connected telemetry and AI diagnostics are turning vehicle maintenance into an organized software workflow.",
      },
    ],
    keyFacts: [
      { label: "Architecture", value: "Centralized zonal SDV & OTA lifecycles" },
      { label: "Simulation stack", value: "NVIDIA Drive/Omniverse & hyperscale clouds" },
      { label: "After-sales", value: "Telemetric diagnostics & predictive care" },
    ],
  },
  {
    vertical: "software",
    id: "software-openai-gpt-ada-and-gpt-6-2-cyber",
    category: "Developer AI",
    region: "Americas",
    views: "127K",
    title: "OpenAI's GPT-Ada and GPT-6.2 Cyber Target Low-Level Kernels and Automated Patching",
    excerpt:
      "Restricted to vetted partners under the Voyager programme, OpenAI's newest specialized models focus on systems engineering and vulnerability remediation.",
    author: "Software Engineering Desk | The Pride Times",
    publishedAt: "2026-12-20T09:15:00Z",
    image: "/editorial/verified-markets-2026/06_robotics_tech_2.jpg",
    readTime: "4 min read",
    highlights: [
      "GPT-Ada assists low-level kernel optimization, chip verification, and robotics control.",
      "GPT-6.2 Cyber supports dual-use vulnerability discovery and automated patch validation.",
      "Access is gated to approved partners with evaluation logging and human sign-off.",
    ],
    sections: [
      {
        heading: "Specialized models for systems software",
        body:
          "Rather than releasing a one-size-fits-all consumer chatbot, OpenAI's Voyager programme provides vetted engineering teams with GPT-Ada for high-value technical workloads—including kernel optimization, semiconductor verification, and complex system automation.",
      },
      {
        heading: "Dual-use security engineering",
        body:
          "Paired with GPT-6.2 Cyber, enterprise software teams can accelerate vulnerability triage and remediation testing, provided deployments enforce strict partner access logging and human code-review gates.",
      },
    ],
    keyFacts: [
      { label: "Programme", value: "OpenAI Voyager" },
      { label: "Systems model", value: "GPT-Ada (kernels, verification, robotics)" },
      { label: "Security model", value: "GPT-6.2 Cyber (patching & triage)" },
    ],
  },
  {
    vertical: "software",
    id: "software-telcos-launch-commercial-ai-suites",
    category: "Enterprise SaaS",
    region: "Asia",
    views: "88K",
    title: "SoftBank and European Carriers Commercialize Internal AI Software for Enterprise Buyers",
    excerpt:
      "SoftBank's AI Innovendor, Deutsche Telekom's live-translation calling, and Orange Polska's care automation turn telecom software into SaaS revenue.",
    author: "Enterprise Software Desk | The Pride Times",
    publishedAt: "2026-12-19T08:00:00Z",
    image: "/editorial/verified-markets-2026/04_global_ma_markets_2.jpg",
    readTime: "4 min read",
    highlights: [
      "SoftBank plans to commercialize AI-native network software via AI Innovendor.",
      "Deutsche Telekom deployed live call translation and summaries in Germany and Greece.",
      "Orange Polska scaled AI-assisted customer-service workflows.",
    ],
    sections: [
      {
        heading: "Telco software stacks go commercial",
        body:
          "TelecomTV reported that SoftBank is spinning internal AI-native network and operations software into a commercial venture called AI Innovendor, bundling compute, data centers, models, and enterprise workflows. In Europe, Deutsche Telekom and Orange Polska are already embedding real-time translation and automated care directly into voice and service channels.",
      },
    ],
    keyFacts: [
      { label: "SoftBank", value: "AI Innovendor commercial platform" },
      { label: "Deutsche Telekom", value: "Live-translation & summary calling" },
      { label: "Orange Polska", value: "Automated AI customer care" },
    ],
  },
  {
    vertical: "software",
    id: "software-ai-governance-and-mrm-middleware",
    category: "Enterprise SaaS",
    region: "Global",
    views: "82K",
    title: "Model Risk Management Software Becomes Mandatory Alongside Enterprise LLMs",
    excerpt:
      "Platforms including ValidMind, Credo AI, Monitaur, and ModelOp give banks and insurers continuous model inventory, bias testing, and auditability.",
    author: "Enterprise Software Desk | The Pride Times",
    publishedAt: "2026-12-18T10:00:00Z",
    image: "/editorial/verified-2026/09_executive_boardroom.jpg",
    readTime: "4 min read",
    highlights: [
      "Banks and insurers deploy MRM software to trace every autonomous agent decision.",
      "Design-phase governance replaces ad-hoc legal sign-offs before software release.",
      "Compliance engineers now work alongside data scientists to monitor live drift.",
    ],
    sections: [
      {
        heading: "Software governance as a core product layer",
        body:
          "Regulated buyers in banking and healthcare will not deploy generative or agentic software without repeatable audit trails. Governance software platforms—such as ValidMind, Credo AI, Monitaur, and ModelOp—inventory vendor and in-house models, log every intermediate reasoning step, and alert compliance engineers when outputs drift.",
      },
    ],
    keyFacts: [
      { label: "Key vendors", value: "ValidMind, Credo AI, Monitaur, ModelOp" },
      { label: "Target buyers", value: "Banking, insurance & healthcare risk teams" },
      { label: "Function", value: "Model inventory, drift alerts & audit trails" },
    ],
  },

  /* =========================================================
     3. SCIENCE (/science) — 6 DISTINCT ARTICLES
  ========================================================= */
  {
    vertical: "science",
    id: "science-quantum-and-post-quantum-cryptography",
    category: "Quantum & Physics",
    region: "Global",
    views: "152K",
    title: "Post-Quantum Cryptography Deadlines Meet Room-Temperature Quantum Hardware Research",
    excerpt:
      "As quantum hardware researchers explore accessible room-temperature systems, governments and enterprises are setting strict timelines to migrate encryption standards.",
    author: "Science & Physics Desk | The Pride Times",
    publishedAt: "2026-12-23T06:00:00Z",
    image: "/editorial/verified-2026/05_semiconductor_wafer.jpg",
    readTime: "5 min read",
    highlights: [
      "Quantum hardware breakthroughs are accelerating enterprise post-quantum migration planning.",
      "Financial and defense networks are auditing legacy TLS and PKI keys against 'harvest now, decrypt later' risks.",
      "Room-temperature quantum prototypes aim to lower cryogenic cooling barriers.",
    ],
    sections: [
      {
        heading: "Preparing encryption for the quantum era",
        body:
          "While practical fault-tolerant quantum computers remain an active scientific frontier, policymakers and cryptographers are enforcing multi-year migration schedules toward post-quantum cryptography (PQC). Financial clearinghouses and defense agencies are inventorying vulnerable public-key systems to protect long-lived sensitive data from 'harvest now, decrypt later' collection.",
      },
      {
        heading: "Lowering the cryogenic barrier",
        body:
          "On the hardware side, European and US deep-tech researchers—including German quantum startups demonstrating room-temperature prototypes—are working to reduce the extreme cryogenic cooling overhead that has kept most quantum processors confined to specialized physics labs.",
      },
    ],
    keyFacts: [
      { label: "Security shift", value: "Migration to Post-Quantum Cryptography (PQC)" },
      { label: "Hardware focus", value: "Reducing cryogenic cooling overhead" },
      { label: "Priority risk", value: "Harvest-now, decrypt-later data exposure" },
    ],
  },
  {
    vertical: "science",
    id: "science-smrs-nuclear-restarts-and-baseload-physics",
    category: "Energy Science",
    region: "Americas",
    views: "139K",
    title: "Nuclear Restarts, SMRs, and 800V DC Physics: Solving the 1,000 TWh Compute Power Crunch",
    excerpt:
      "With IEA projections putting global data-center electricity demand near 1,000 TWh, energy scientists are pairing nuclear baseload with high-voltage DC distribution.",
    author: "Energy & Science Desk | The Pride Times",
    publishedAt: "2026-12-22T07:00:00Z",
    image: "/editorial/verified-2026/07_power_grid_substation.jpg",
    readTime: "5 min read",
    highlights: [
      "IEA forecasts global data-center electricity consumption approaching 1,000 TWh.",
      "Legacy nuclear restarts and Small Modular Reactors (SMRs) target 24/7 zero-carbon baseload.",
      "800-volt DC rack architectures and solid-state transformers cut conversion heat losses.",
    ],
    sections: [
      {
        heading: "Why gigawatt compute needs physics, not just grids",
        body:
          "International Energy Agency (IEA) projections show global data-center electricity consumption climbing toward 1,000 terawatt-hours. Because transmission interconnection queues span 24–36 months in the US and up to a decade in Europe's FLAP-D hubs, energy researchers and hyperscalers are turning to co-located generation, legacy nuclear restarts, and Small Modular Reactors (SMRs).",
      },
      {
        heading: "800-volt DC inside the data hall",
        body:
          "Electrical engineers are simultaneously redesigning power conversion inside server racks—moving toward 800-volt DC distribution and solid-state transformers to eliminate redundant AC/DC conversion losses and free up thermal headroom.",
      },
    ],
    keyFacts: [
      { label: "Demand scale", value: "~1,000 TWh global data centers (IEA)" },
      { label: "Nuclear path", value: "Legacy plant restarts & SMR development" },
      { label: "Efficiency", value: "800V DC & solid-state transformers" },
    ],
  },
  {
    vertical: "science",
    id: "science-silicon-carbide-and-advanced-packaging",
    category: "Materials",
    region: "Global",
    views: "101K",
    title: "200mm Silicon Carbide and CoWoS Packaging Push the Physical Limits of Semiconductor Science",
    excerpt:
      "Infineon's multi-year Resonac SiC deal and TSMC–Amkor advanced packaging investments tackle heat and power density at atomic and wafer scales.",
    author: "Materials Science Desk | The Pride Times",
    publishedAt: "2026-12-21T08:00:00Z",
    image: "/editorial/verified-2026/05_semiconductor_wafer_2.jpg",
    readTime: "4 min read",
    highlights: [
      "Infineon signed a multi-year 200mm silicon carbide (SiC) epitaxial deal with Resonac.",
      "SiC power electronics handle higher voltages and temperatures than traditional silicon.",
      "CoWoS and ABF substrates from TSMC, Amkor, Ibiden, and Unimicron remain tight through 2027.",
    ],
    sections: [
      {
        heading: "Wide-bandgap materials power AI clusters",
        body:
          "As transistor scaling slows, materials science has become decisive for compute performance. Wide-bandgap semiconductors such as 200mm silicon carbide (SiC)—secured under multi-year agreements like Infineon's supply deal with Resonac—enable high-efficiency power conversion and solid-state transformers that run cooler under extreme data-center loads.",
      },
      {
        heading: "3D and CoWoS packaging bottlenecks",
        body:
          "Alongside power materials, chipmakers are investing billions with TSMC, Amkor, SPIL, Ibiden, and Unimicron to expand CoWoS advanced packaging and ABF substrates, tightly binding HBM4 memory stacks directly to accelerators.",
      },
    ],
    keyFacts: [
      { label: "Power material", value: "200mm Silicon Carbide (Infineon / Resonac)" },
      { label: "Packaging", value: "CoWoS & ABF substrates through 2028" },
      { label: "Memory science", value: "HBM4 co-development (NVIDIA / SK hynix)" },
    ],
  },
  {
    vertical: "science",
    id: "science-google-project-suncatcher-orbital-compute",
    category: "Bio & Space",
    region: "Global",
    views: "122K",
    title: "Google's Project Suncatcher Tests Whether AI Accelerators Can Compute in Orbit",
    excerpt:
      "Experimental satellites carrying Google TPU chips study radiation-hardened power, thermal radiation, and optical links in low-Earth orbit.",
    author: "Space & Science Desk | The Pride Times",
    publishedAt: "2026-12-20T06:45:00Z",
    image: "/editorial/verified-2026/07_power_grid_substation_2.jpg",
    readTime: "4 min read",
    highlights: [
      "Project Suncatcher tests Google TPU accelerators aboard experimental orbital satellites.",
      "Thermal dissipation in vacuum, radiation shielding, and launch costs remain key hurdles.",
      "The effort is pure research rather than a near-term replacement for terrestrial data centers.",
    ],
    sections: [
      {
        heading: "Computing above the atmosphere",
        body:
          "Google's Project Suncatcher is exploring whether solar-powered orbital satellites equipped with TPU accelerators can execute specialized AI workloads in space. Early tests focus on short orbital compute runs and optical telemetry links rather than commercial scale.",
      },
      {
        heading: "Engineering physics in vacuum",
        body:
          "Without air convection to carry away heat, orbital compute must rely on radiative cooling panels while shielding silicon from cosmic radiation—making launch economics and uptime the critical scientific benchmarks to watch.",
      },
    ],
    keyFacts: [
      { label: "Initiative", value: "Google Project Suncatcher" },
      { label: "Hardware", value: "TPU accelerators on research satellites" },
      { label: "Physics hurdles", value: "Radiative cooling, radiation & launch cost" },
    ],
  },
  {
    vertical: "science",
    id: "science-federated-biomedical-and-genomic-ai",
    category: "Bio & Space",
    region: "Europe",
    views: "97K",
    title: "Federated Biomedical AI Lets Genomic Researchers Analyze Data Without Moving Patient Files",
    excerpt:
      "Platforms like Lifebit and GDPR-compliant hospital stacks enable cross-border clinical discovery while keeping sensitive DNA and EHR records local.",
    author: "Life Sciences Desk | The Pride Times",
    publishedAt: "2026-12-19T07:15:00Z",
    image: "/editorial/verified-2026/09_executive_boardroom_2.jpg",
    readTime: "4 min read",
    highlights: [
      "Federated analytics bring AI algorithms to clinical datasets rather than exporting patient files.",
      "HIPAA and GDPR compliance block centralized pooling of raw genomic records across borders.",
      "European health systems pair EHR databases with localized RAG models.",
    ],
    sections: [
      {
        heading: "Solving healthcare's cross-border data paradox",
        body:
          "Precision medicine and rare-disease research require large, diverse genomic cohorts, yet national privacy laws like HIPAA and GDPR strictly limit exporting raw patient records. Federated biomedical frameworks such as Lifebit allow researchers to run AI models locally inside each hospital or biobank perimeter and share only encrypted statistical updates.",
      },
    ],
    keyFacts: [
      { label: "Architecture", value: "Federated biomedical & genomic AI" },
      { label: "Platforms", value: "Lifebit & T-Systems Healthcare AI" },
      { label: "Benefit", value: "Cross-border research with local data custody" },
    ],
  },
  {
    vertical: "science",
    id: "science-direct-to-chip-liquid-cooling-physics",
    category: "Energy Science",
    region: "Asia",
    views: "91K",
    title: "Direct-to-Chip Liquid Cooling Replaces Air Conditioning in Next-Generation AI Campuses",
    excerpt:
      "From Greater Jakarta's 120 MW hyperscale builds to global GPU clusters, thermal physics is forcing data centers to adopt closed-loop liquid cooling.",
    author: "Science & Infrastructure Desk | The Pride Times",
    publishedAt: "2026-12-18T06:30:00Z",
    image: "/editorial/verified-markets-2026/02_lng_tanker_energy_2.jpg",
    readTime: "4 min read",
    highlights: [
      "High-density AI accelerator racks exceed the thermal limits of traditional air cooling.",
      "Closed-loop direct-to-chip liquid cooling lowers water waste and PUE.",
      "Hyperscale campuses in Southeast Asia are engineered for liquid-cooled clusters from day one.",
    ],
    sections: [
      {
        heading: "Thermal limits of air-cooled server halls",
        body:
          "Traditional enterprise server racks drew a few kilowatts and could be cooled with chilled air. Modern AI training clusters pack vastly higher heat flux per square meter, pushing thermal engineers to circulate dielectric or treated fluids directly across processor cold plates.",
      },
      {
        heading: "Water stewardship in tropical hubs",
        body:
          "In fast-growing tropical hubs such as Greater Jakarta, closed-loop liquid cooling reduces evaporative water loss while enabling higher rack densities on constrained industrial sites.",
      },
    ],
    keyFacts: [
      { label: "Technology", value: "Closed-loop direct-to-chip liquid cooling" },
      { label: "Driver", value: "High thermal flux of dense AI GPU racks" },
      { label: "Impact", value: "Lower PUE & reduced evaporative water use" },
    ],
  },
];

export function getTechVerticalArticles(vertical: TechVerticalKey): TechVerticalArticle[] {
  return techVerticalArticles.filter((a) => a.vertical === vertical);
}

export function getTechVerticalArticleById(
  id: string | undefined
): TechVerticalArticle | undefined {
  return techVerticalArticles.find((a) => a.id === id);
}
