import type { SpecialArticle } from "./specialArticleData";

export const dec2026EditionArticles: SpecialArticle[] = [
  {
    id: "dec2026-global-economy-fed-rbi",
    section: "Markets",
    category: "GLOBAL ECONOMY & FINANCE",
    title: "Fed Eyes Dec 9 Hike as PCE Hits 3.8%, While India Leads Growth at 7.9%",
    dek: "Euromonitor sees 3.0% global GDP in 2026 and 3.4% in 2027, as traders price a 93% chance of a 25 bps Fed hike and the RBI weighs a move to 5.75%.",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80",
    author: "Priya Sharma",
    publishedAt: "December 2026",
    readTime: "5 min read",
    highlights: [
      "Traders see ~93% odds of a quarter-point Fed hike on Dec 9; October PCE rose 3.8% (core 3.3%).",
      "RBI raised repo rate 25 bps to 5.50% in October; Q2 FY27 India GDP grew 7.9%.",
      "S&P 500 rebounded to 7,404.20 after a 7-day November slide; Standard Chartered profit jumped 46%.",
    ],
    keyFacts: [
      { label: "US PCE (Oct)", value: "3.8% YoY (Core 3.3%)" },
      { label: "India Q2 FY27", value: "7.9% Real GDP" },
      { label: "S&P 500", value: "7,404.20 (~17x P/E)" },
    ],
    bodyHtml: `
      <p>Euromonitor's December 1 outlook projects global real GDP growth slowing to 3.0% in 2026 before recovering to 3.4% in 2027, describing expansion as resilient but narrow. UNCTAD is more cautious at 2.6% for 2026, with India leading large economies at 7.3%, while the IMF warned that just 32 countries are driving 95% of global growth.</p>
      <p>In the United States, the Federal Reserve's preferred PCE inflation gauge rose 3.8% annually in October (up from 3.6% in September), with core PCE at 3.3%. Traders price roughly a 93% probability of another quarter-point hike under Chair Kevin Warsh on December 9. Meanwhile, India's RBI raised its repo rate to 5.50% in October and posted 7.9% Q2 FY27 GDP growth.</p>
      <p>Equities whipsawed: after a seven-day November drop that briefly pushed the Dow below 50,000, the S&amp;P 500 rebounded 5.6% in the week ending November 27 and later stood at 7,404.20, up roughly 8% for 2026.</p>
    `,
  },
  {
    id: "dec2026-energy-hormuz-mines-brent",
    section: "Energy",
    category: "ENERGY MARKETS",
    title: "Brent Settles at $95.33 After Dec 1 Hormuz Tanker Mines Spark New Rally",
    dek: "Oil rebounded from a 19% November drop after three tankers hit mines in the Strait of Hormuz, leaving analysts split between 2027 surplus and reserve-refill spikes.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
    author: "Elena Rostova",
    publishedAt: "December 2026",
    readTime: "4 min read",
    highlights: [
      "Brent crude settled at $95.33 on Dec 2 after three tankers hit mines in the Strait of Hormuz on Dec 1.",
      "ING sees a 2027 supply surplus capping prices, while BofA warns reserve refills could add $10–$20/bbl.",
      "OPEC+ held output steady through year-end without settling 2027 targets; Iraq denied exit plans.",
    ],
    keyFacts: [
      { label: "Brent (Dec 2)", value: "$95.33 / bbl" },
      { label: "2026 YTD Gain", value: "~+50% on futures" },
      { label: "OPEC+ Stance", value: "Steady through year-end" },
    ],
    bodyHtml: `
      <p>Brent crude settled at $95.33 on December 2, rebounding sharply from a 19% November drop as Gulf shipping had recovered above 80% of pre-war levels. The rally reignited after Iran's Revolutionary Guards said three tankers hit mines in the Strait of Hormuz on December 1.</p>
      <p>Analysts remain divided on 2027: ING expects a growing supply surplus to cap prices, whereas Bank of America warned that governments refilling war-depleted strategic reserves could add $10 to $20 a barrel next year. Meanwhile, LS Power agreed to buy six NRG gas plants for ~$4B, and ConocoPhillips agreed to sell its Norway business to Vår Energi for $4.425B.</p>
    `,
  },
  {
    id: "dec2026-nvidia-115b-blackstone-aws",
    section: "Technology",
    category: "AI & CLOUD INFRASTRUCTURE",
    title: "Nvidia Supply Commitments Hit $390B as Blackstone Buys $5B AWS Stake",
    dek: "Nvidia guided to $130B Q4 revenue with Vera Rubin generating ~$20B in its first quarter, while hyperscaler capex shifts toward debt and equity financing.",
    image: "https://images.unsplash.com/photo-1597852074816-d933c2d22975?auto=format&fit=crop&w=1200&q=80",
    author: "Marcus Vance",
    publishedAt: "December 2026",
    readTime: "4 min read",
    highlights: [
      "Nvidia Q3 revenue hit $115.8B (+103% YoY), Data Center $107.6B (+110%), and Q4 guide $130B.",
      "Component supply commitments jumped to $390B from $279B, led by memory.",
      "Blackstone's infrastructure trust agreed to buy 75% of two AWS data-center JVs for ~$5B.",
    ],
    keyFacts: [
      { label: "Q4 Guidance", value: "$130B (ex-China)" },
      { label: "Supply Commits", value: "$390B" },
      { label: "Physical AI", value: ">$25B this FY" },
    ],
    bodyHtml: `
      <p>Nvidia's quarterly results underscored both the scale and financing shift of the global AI buildout. For the quarter ended October 25, revenue rose 103% year on year to $115.8 billion, with Data Center revenue up 110% to $107.6 billion and Q4 guidance set at $130 billion.</p>
      <p>Vera Rubin NVL72 racks generated close to $20 billion in their first quarter of shipments, and component supply commitments surged to $390 billion from $279 billion. With quarterly hyperscaler capex estimated between $209 billion and $237 billion, Blackstone's infrastructure trust agreed to acquire 75% of two AWS data-center joint ventures for roughly $5 billion.</p>
    `,
  },
  {
    id: "dec2026-cybersecurity-foxconn-sap-chainalysis",
    section: "Technology",
    category: "CYBERSECURITY",
    title: "Foxconn, SAP and Chainalysis Disclose Breaches as Security M&A Surges",
    dek: "WhiteArmor demanded $15M from Foxconn over 55 GB of data, SAP reported a GitHub token breach, and CrowdStrike agreed to buy Zscaler for $43.9B.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    author: "Marcus Vance",
    publishedAt: "December 2026",
    readTime: "4 min read",
    highlights: [
      "Foxconn confirmed a cyberattack after WhiteArmor claimed 55 GB of stolen data and demanded $15M.",
      "SAP disclosed a source-code breach via compromised GitHub tokens; Chainalysis reported an AI-assisted breach.",
      "CrowdStrike agreed to buy Zscaler ($43.9B) and Palo Alto Networks agreed to buy Applied Compute ($4.5B).",
    ],
    keyFacts: [
      { label: "Foxconn Ransom", value: "$15M (55 GB)" },
      { label: "Queens Library", value: "66 branches hit" },
      { label: "CrowdStrike–Zscaler", value: "$43.9B all-stock" },
    ],
    bodyHtml: `
      <p>Enterprise and municipal networks faced heavy cyber pressure through November. Foxconn confirmed an intrusion after the WhiteArmor group claimed 55 GB of stolen data on November 29 and demanded $15 million, while Maersk confirmed data loss from a previously acquired unit.</p>
      <p>SAP reported a November 27 source-code breach via compromised employee GitHub tokens, Chainalysis disclosed a November 6 breach affecting all users, and ransomware disrupted 66 branches of New York's Queens Public Library. In response, security consolidation accelerated: CrowdStrike agreed to acquire Zscaler in a $43.9 billion all-stock deal, and Palo Alto Networks agreed to buy Applied Compute for $4.5 billion.</p>
    `,
  },
  {
    id: "dec2026-sanofi-insmed-41b-healthcare",
    section: "Healthcare",
    category: "HEALTHCARE & PHARMA",
    title: "Sanofi Agrees to Buy Insmed for $41B Cash in Biggest Biotech Deal in Years",
    dek: "Sanofi moves to offset Dupixent's upcoming patent cliff, while J&J pays $2.2B for Ollin Biosciences and Eli Lilly buys Calytrix Bio and LoQus23.",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80",
    author: "The Pride Times Staff",
    publishedAt: "December 2026",
    readTime: "4 min read",
    highlights: [
      "Sanofi is acquiring Insmed for $41B cash at $175/share, backed by a $35B JPMorgan bridge loan.",
      "Johnson & Johnson agreed to pay $2.2B upfront for Ollin Biosciences.",
      "Eli Lilly announced acquisitions of Calytrix Bio (up to $1.5B) and LoQus23 Therapeutics (up to $725M).",
    ],
    keyFacts: [
      { label: "Sanofi–Insmed", value: "$41B Cash ($175/sh)" },
      { label: "J&J–Ollin", value: "$2.2B Upfront" },
      { label: "Annual Savings", value: ">$500M by 2028" },
    ],
    bodyHtml: `
      <p>Biotech dealmaking roared back in November, led by Sanofi's $41 billion all-cash agreement to acquire Insmed at $175 per share—the largest biotech transaction in nearly three years. Under CEO Belén Garijo, Sanofi is moving aggressively to offset the eventual patent expiration of Dupixent, which currently drives nearly 40% of sales.</p>
      <p>Elsewhere, Johnson &amp; Johnson agreed to pay $2.2 billion upfront for Ollin Biosciences, while Eli Lilly announced deals for Calytrix Bio (up to $1.5 billion) and LoQus23 Therapeutics (up to $725 million).</p>
    `,
  },
  {
    id: "dec2026-ism-554-cyber-week-486b",
    section: "Business",
    category: "MANUFACTURING & RETAIL",
    title: "Cyber Week Online Sales Hit $48.6B as US Manufacturing Expands for 11th Month",
    dek: "Cyber Monday reached a record $15.6B with AI-driven retail traffic up 91%, while the ISM manufacturing index rose to 55.4 amid tariff and Hormuz cost pressures.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    author: "Priya Sharma",
    publishedAt: "December 2026",
    readTime: "4 min read",
    highlights: [
      "Adobe reported $48.6B in Cyber Week online spending (+9.9%), with Cyber Monday at a record $15.6B.",
      "Traffic from AI tools to retail sites surged 91%, with shoppers 67% more likely to convert.",
      "ISM manufacturing hit 55.4 (new orders 56.9, employment 54.2), though prices paid stayed elevated at 70.2.",
    ],
    keyFacts: [
      { label: "Cyber Week", value: "$48.6B (+9.9% YoY)" },
      { label: "ISM Index", value: "55.4 (11th expansion)" },
      { label: "Holiday Forecast", value: "$275.1B (Nov–Dec)" },
    ],
    bodyHtml: `
      <p>U.S. consumers delivered record e-commerce volume over the Thanksgiving weekend: Adobe reported $48.6 billion in Cyber Week online spending (+9.9%), capped by a record $15.6 billion Cyber Monday (+9.5%). Traffic from AI tools to retail sites jumped 91%, with those shoppers 67% more likely to buy.</p>
      <p>On the industrial side, the ISM manufacturing index registered 55.4 in November—its 11th straight month of expansion—with employment hitting 54.2, its highest since August 2022. However, lengthening supplier delivery times, steel scarcity, and Section 301 tariffs kept prices paid elevated at 70.2.</p>
    `,
  },
  {
    id: "dec2026-jensen-huang-reinstated-nvidia",
    section: "Leadership & Governance",
    category: "CEO SPOTLIGHT",
    title: "Nvidia Board Reinstates Jensen Huang Six Days After Ruling Out Return",
    dek: "Following senior U.S. government input, Nvidia's board voted unanimously on Nov 23 to bring Huang back as CEO while forming an export-control compliance committee.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
    author: "Alexander Wright",
    publishedAt: "December 2026",
    readTime: "4 min read",
    highlights: [
      "On Nov 17, Nvidia chair Harvey Jones said the board did not intend to reinstate Jensen Huang.",
      "On Nov 23, the board reversed course unanimously after receiving input from senior U.S. officials.",
      "Nvidia is creating a national security and export control committee and hiring a chief compliance officer.",
    ],
    keyFacts: [
      { label: "Reinstatement", value: "Nov 23, 2026" },
      { label: "Interim CEO", value: "Colette Kress (Nov 12–23)" },
      { label: "Governance", value: "New Export Committee" },
    ],
    bodyHtml: `
      <p>In one of the most dramatic corporate governance reversals of the year, Nvidia's board voted unanimously on November 23 to reinstate Jensen Huang as CEO—just six days after board chair Harvey Jones stated on the November 17 earnings call that the board did not intend to bring him back.</p>
      <p>Huang had resigned in early November amid reporting over a relationship with a woman U.S. intelligence agencies reportedly suspected of working for China. The board said it received input from senior U.S. government levels confirming his return posed no national-security risk, while President Trump welcomed the decision. An independent investigation continues alongside a new export-control committee.</p>
    `,
  },
  {
    id: "dec2026-november-ma-341b-record",
    section: "Business",
    category: "DEALS & M&A",
    title: "Announced November M&A Hits $341B, Highest Monthly Pace Since 1999",
    dek: "Marvell–Lumentum ($115B), American Water–Essential ($63B), CrowdStrike–Zscaler ($43.9B), and Sanofi–Insmed ($41B) drove a historic deal wave.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    author: "Priya Sharma",
    publishedAt: "December 2026",
    readTime: "4 min read",
    highlights: [
      "Bloomberg data put announced November M&A at ~$341B, the highest November since 1999.",
      "Mega-deals included Marvell–Lumentum ($115B), American Water–Essential ($63B), and CrowdStrike–Zscaler ($43.9B).",
      "Amazon bought Decart's chip-software unit for $7.5B; Intuit is selling Mailchimp to Bending Spoons for $3.68B.",
    ],
    keyFacts: [
      { label: "Nov M&A Volume", value: "~$341B (since 1999)" },
      { label: "TPG / Corpay–BILL", value: "$6.0B Take-Private" },
      { label: "SpaceX IPO", value: "$86.2B ($1.78T val)" },
    ],
    bodyHtml: `
      <p>Global dealmaking surged in November to approximately $341 billion, marking the busiest November for mergers and acquisitions since 1999 according to Bloomberg-compiled data.</p>
      <p>Headline transactions spanned semiconductors, utilities, cybersecurity, and biotech: Marvell–Lumentum (~$115B), American Water Works–Essential Utilities (~$63B), CrowdStrike–Zscaler ($43.9B), and Sanofi–Insmed ($41B). Mid-sized deals included TPG and Corpay taking BILL private for $6B, Salesforce buying Braze ($5.66B), and Intuit selling Mailchimp to Bending Spoons ($3.68B).</p>
    `,
  },
  {
    id: "dec2026-iran-ukraine-cop31-geopolitics",
    section: "World and Geopolitics",
    category: "WORLD & GEOPOLITICS",
    title: "Iran Blockade, Stalled Ukraine Talks and COP31 Split Define Global Diplomacy",
    dek: "The Pentagon estimated Iran war costs at $48.3B as Abu Dhabi and Moscow talks stalled, while COP31 ended without an Antalya Pact.",
    image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
    author: "Alexander Wright",
    publishedAt: "December 2026",
    readTime: "5 min read",
    highlights: [
      "Pentagon estimated the Iran conflict cost at $48.3B through November; U.S. maintains naval blockade.",
      "Trilateral U.S.–Russia–Ukraine talks in Abu Dhabi and Witkoff–Putin talks in Moscow ended without breakthrough.",
      "COP31 in Antalya ended with 32+ nations rejecting the final draft over fossil-fuel language.",
    ],
    keyFacts: [
      { label: "Iran War Cost", value: "$48.3B (Pentagon)" },
      { label: "COP31 Duration", value: "Nov 9–22 (Longest)" },
      { label: "Israel Deadline", value: "Eisenkot by Dec 6" },
    ],
    bodyHtml: `
      <p>The conflict with Iran that began on February 28 remains deadlocked, with the U.S. enforcing a naval blockade of Iranian ports and Pentagon cost estimates reaching $48.3 billion through November. On December 2, Secretary of State Marco Rubio said he saw no current need for further military action given Iran's economic strain.</p>
      <p>In Europe, trilateral U.S.–Russia–Ukraine talks in Abu Dhabi and envoy Steve Witkoff's November 12 meeting with Vladimir Putin in Moscow ended without territorial concessions. Meanwhile, COP31 in Antalya—the longest climate summit on record—closed without its overarching Antalya Pact after at least 32 countries objected to weak fossil-fuel language.</p>
    `,
  },
  {
    id: "dec2026-midterms-section-301-tariffs",
    section: "World and Geopolitics",
    category: "WHITE HOUSE WATCH",
    title: "Democrats Lead House & Senate Counts as White House Unveils 14-Nation Tariffs",
    dek: "AP counts show Democrats at 260 House seats and 56 Senate seats, while the administration proposed Section 301 tariffs on China, the EU, Japan, and India.",
    image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80",
    author: "Alexander Wright",
    publishedAt: "December 2026",
    readTime: "4 min read",
    highlights: [
      "AP midterm counts (Dec 4 IST): House at 260D / 173R; Senate at 56D / 44R.",
      "Nov 25 Section 301 tariffs target 14 trading partners including China, EU, Japan, and India.",
      "Government funding expires Dec 11 as lawmakers negotiate stopgap language on Iran operations.",
    ],
    keyFacts: [
      { label: "US House (AP)", value: "260 Dem / 173 GOP" },
      { label: "US Senate (AP)", value: "56 Dem / 44 GOP" },
      { label: "Funding Deadline", value: "December 11, 2026" },
    ],
    bodyHtml: `
      <p>As of December 4 (IST), Associated Press midterm counts show Democrats holding 260 House seats to Republicans' 173, and 56 Senate seats (including two independents who caucus with them) to Republicans' 44.</p>
      <p>On November 25, the administration unveiled proposed Section 301 tariffs covering 14 trading partners—including China, the EU, Japan, and India—citing industrial overcapacity after the Supreme Court struck down most emergency-powers tariffs in February. Congress now faces a December 11 government funding deadline amid negotiations over Iran operations funding.</p>
    `,
  },
];
