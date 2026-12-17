// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Jamil Malik",
  firstName: "Jamil",
  lastName: "Malik",
  role: "Software Engineer & Full Stack Developer",
  roles: [
    "Full Stack Engineer",
    "MERN & MEAN Specialist",
    "React Native Developer",
    "Voice AI Bot Builder",
    "VoIP & Dialer Engineer",
  ],
  tagline:
    "I engineer full-stack products that ship: web platforms, mobile apps, offline-first POS suites, and AI voice agents that talk to your customers end to end.",
  photo: "/jamil-malik.jpg",
  // Optional: when set, the contact form also offers "Send by email".
  email: "",
  // WhatsApp: digits only, with country code (used for wa.me links)
  whatsapp: "923131865538",
  phoneDisplay: "+92 313 1865538",
  location: "Pakistan",
  socials: {
    linkedin: "https://www.linkedin.com/in/jamil-malik-6643b1282/",
    github: "https://github.com/jamilmalik1000",
  },
};

export const about = {
  paragraphs: [
    "I'm a software engineer and full stack developer with hands-on experience building MERN and MEAN stack applications, from database design and APIs to polished interfaces, and taking them all the way to production deployment.",
    "Beyond the web, I build cross-platform mobile apps with React Native and offline-first desktop & mobile POS suites used by real businesses every day.",
    "Right now I'm focused on AI voice calling bots that handle customers end to end for businesses, backed by real experience with VoIP products such as soft switches and dialers (Dialer CRM, ViciDial).",
  ],
  stats: [
    { value: "10+", label: "Products shipped" },
    { value: "36", label: "GitHub repositories" },
    { value: "3", label: "Platforms: web, mobile, desktop" },
    { value: "24/7", label: "Voice bots on the line" },
  ],
};

// TODO: LinkedIn could not be read automatically. Replace with your real education.
export const education = [
  {
    degree: "Your Degree (e.g. BS Software Engineering)",
    institution: "Your University",
    period: "Year – Year",
    detail: "Add your focus areas, achievements or final-year project here.",
  },
];

export type SkillGroup = {
  title: string;
  icon: "layers" | "server" | "phone" | "wave" | "cart" | "rocket";
  blurb: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "layers",
    blurb: "Fast, accessible interfaces with modern frameworks.",
    items: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5 / CSS3"],
  },
  {
    title: "Backend & Data",
    icon: "server",
    blurb: "APIs, real-time systems and data layers that scale.",
    items: ["Node.js", "Express.js", "MongoDB", "Supabase", "SQLite", "REST APIs", "Auth & RBAC"],
  },
  {
    title: "Mobile & Desktop",
    icon: "phone",
    blurb: "One codebase, every screen: phones, tablets and desktops.",
    items: ["React Native", "Capacitor", "Electron", "Offline-first sync", "Thermal printing"],
  },
  {
    title: "Voice AI & VoIP",
    icon: "wave",
    blurb: "Conversational voice agents and telephony infrastructure.",
    items: ["AI Voice Bots", "Speech-to-Text / TTS", "LLM call flows", "Soft Switch", "ViciDial", "Dialer CRM", "SIP / VoIP"],
  },
  {
    title: "E-commerce",
    icon: "cart",
    blurb: "Storefronts that convert, on the platforms brands rely on.",
    items: ["Shopify", "WordPress", "WooCommerce", "Theme customization", "Payment integration"],
  },
  {
    title: "Delivery",
    icon: "rocket",
    blurb: "From repo to production, with nothing lost on the way.",
    items: ["Deployment", "Linux servers", "CI/CD", "Git & GitHub", "Domains & SSL"],
  },
];

// Skills ticker. `icon` is a brand key from lib/tech-icons.ts or a custom glyph: voice | headset | switch | crm.
export type TechChip = { name: string; icon: string; note: string };

export const marqueeRows: TechChip[][] = [
  [
    { name: "MongoDB", icon: "mongodb", note: "Database" },
    { name: "Express", icon: "express", note: "API layer" },
    { name: "Angular", icon: "angular", note: "MEAN front end" },
    { name: "React", icon: "react", note: "MERN front end" },
    { name: "Node.js", icon: "node", note: "Runtime" },
    { name: "Next.js", icon: "next", note: "Full-stack React" },
    { name: "TypeScript", icon: "typescript", note: "Typed JS" },
    { name: "JavaScript", icon: "javascript", note: "Language" },
    { name: "Tailwind CSS", icon: "tailwind", note: "Styling" },
    { name: "Supabase", icon: "supabase", note: "Backend & sync" },
  ],
  [
    { name: "Voice AI", icon: "voice", note: "Calling bots" },
    { name: "ViciDial", icon: "headset", note: "Dialer" },
    { name: "Soft Switch", icon: "switch", note: "VoIP routing" },
    { name: "Dialer CRM", icon: "crm", note: "Call center" },
    { name: "React Native", icon: "react", note: "Mobile apps" },
    { name: "Electron", icon: "electron", note: "Desktop apps" },
    { name: "Capacitor", icon: "capacitor", note: "Hybrid mobile" },
    { name: "SQLite", icon: "sqlite", note: "Offline-first" },
    { name: "Shopify", icon: "shopify", note: "Storefronts" },
    { name: "WordPress", icon: "wordpress", note: "CMS sites" },
    { name: "WooCommerce", icon: "woocommerce", note: "WP commerce" },
    { name: "GitHub", icon: "github", note: "Version control" },
  ],
];

export type ExperienceItem = {
  period: string;
  title: string;
  org: string;
  summary: string;
  points: string[];
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "Now",
    title: "AI Voice Bot Engineer",
    org: "Voice automation for businesses",
    summary:
      "Designing and building **AI voice calling bots** that handle customer conversations **end to end**: inbound support, outbound campaigns, qualification and booking.",
    points: [
      "Built voice bots **tailored to different businesses** and their call flows",
      "Combined speech recognition, LLM reasoning and natural TTS into **real-time calls**",
      "Integrated bots with **telephony, CRMs** and business back-ends",
    ],
    tags: ["Voice AI", "LLMs", "Telephony", "Node.js"],
  },
  {
    period: "Products",
    title: "Full Stack Engineer",
    org: "Infinity Codeworks",
    summary:
      "Engineering web applications and **offline-first desktop & mobile POS suites**: MedRetail POS, InstallTrack POS, Darzi Suite, EdworkSuite, Udhar Book and Turista.",
    points: [
      "Shipped **multi-platform apps** with React, Next.js, Electron and Capacitor",
      "Built **offline-first data layers** on SQLite with Supabase sync",
      "Delivered **role-based access**, audit trails, thermal receipts and bilingual RTL UIs",
    ],
    tags: ["Next.js", "React", "Supabase", "Electron", "Capacitor"],
  },
  {
    period: "VoIP",
    title: "VoIP & Dialer Engineer",
    org: "Voice communication products",
    summary:
      "Hands-on work with voice communication and VoIP products: **soft switches** and **dialer systems** for call centers.",
    points: [
      "Worked with soft switch platforms and **call routing**",
      "Configured and extended **ViciDial and Dialer CRM** systems",
      "Supported **high-volume** outbound and inbound call operations",
    ],
    tags: ["Soft Switch", "ViciDial", "Dialer CRM", "SIP"],
  },
  {
    period: "Client work",
    title: "Full Stack & E-commerce Developer",
    org: "Web, mobile and store builds",
    summary:
      "Building and deploying **MERN/MEAN applications**, **React Native apps** and **Shopify/WordPress storefronts** for brands in the UK, US and Pakistan.",
    points: [
      "Developed **Where.Works** and **halka.pk** web and app experiences",
      "Launched **Shopify stores** for Airavon, SkinEra Life Sciences and QR-Note",
      "Built a **POS and store management system** for Al Karim Electronics",
    ],
    tags: ["MERN", "MEAN", "React Native", "Shopify", "WordPress"],
  },
];

export type Product = {
  id: string;
  name: string;
  category: string;
  short: string;
  description: string;
  features: string[];
  industry: string;
  stack: string[];
  url: string;
  /** Screenshot in /public */
  image: string;
  meta: string;
};

export const products: Product[] = [
  {
    id: "medretail",
    name: "MedRetail POS",
    category: "Pharmacy & Retail POS",
    short: "Unified billing, batch-level expiry control and multi-branch inventory.",
    description:
      "A pharmacy and retail point-of-sale system that pairs a fast barcode retail counter with a full Pharmacy Pack: prescriptions, batch expiry radar, and controlled-drug audit trails across single or multi-branch outlets.",
    features: [
      "Barcode POS billing with parked bills",
      "Batch selector & expiry radar alerts",
      "Prescription manager & generic substitutions",
      "Controlled drugs register with audit trail",
      "Purchasing / GRN with unit & pack conversions",
      "Customer credit (udhaar) ledger",
    ],
    industry: "Pharmacies, clinic dispensaries, grocery & hybrid retail",
    stack: ["Next.js", "Supabase", "Electron", "Capacitor"],
    url: "https://infinitycodeworks.com/products/medretail-pos",
    image: "/product-medretail-pos.webp",
    meta: "Desktop · Mobile · Multi-branch",
  },
  {
    id: "installtrack",
    name: "InstallTrack POS",
    category: "Cash & Installment POS",
    short: "100% offline-first installment and cash sales with defaulter tracking.",
    description:
      "An offline-first cash and installment POS built on SQLite. It runs monthly installment plans, tracks defaulters and payment schedules, and manages the cashbook, ledger and investor accounts without needing the internet.",
    features: [
      "Offline-first SQLite 3 database",
      "Cash POS & structured installment book",
      "Defaulter tracking & payment schedules",
      "Cashbook, general ledger & investor accounts",
      "Inventory control & customer profiles",
      "Receipts, audit log & PIN-based roles",
    ],
    industry: "Electronics, appliances, mobiles, motorcycles & furniture retail",
    stack: ["React", "TypeScript", "SQLite (sql.js)", "Electron", "Capacitor"],
    url: "https://infinitycodeworks.com/products/installtrack-pos",
    image: "/product-installtrack-pos.webp",
    meta: "Offline-first · Desktop · Mobile",
  },
  {
    id: "darzi",
    name: "Darzi Suite",
    category: "Tailoring Studio Software",
    short: "Measurements, fabric custody and a 6-stage workshop Kanban.",
    description:
      "Tailor-shop software covering family measurements, fabric custody check-in and a bespoke order wizard, with a 6-stage workshop Kanban, thermal job chits and a bilingual English / Urdu RTL interface.",
    features: [
      "Multi-wearer family measurements",
      "Fabric custody check-in with bag tokens & barcodes",
      "Bespoke order wizard: collar, cuff, pocket, daman",
      "6-stage workshop Kanban board",
      "Owner/Admin & Staff/Karigar modes",
      "58/80mm ESC/POS thermal receipts · Urdu RTL",
    ],
    industry: "Bespoke tailoring studios, ateliers & stitching houses",
    stack: ["React", "TypeScript", "Electron", "Capacitor", "Supabase"],
    url: "https://infinitycodeworks.com/products/darzi-suite",
    image: "/product-darzi-suite.webp",
    meta: "Bilingual · Kanban · Thermal print",
  },
  {
    id: "edwork",
    name: "EdworkSuite",
    category: "Workplace Operations Suite",
    short: "People, payroll, projects and attendance in one live workspace.",
    description:
      "An all-in-one workplace operations suite that brings employee records, payroll, tasks and projects, attendance and expenses into a single workspace, topped by a live leadership dashboard.",
    features: [
      "Employee records & payroll workflows",
      "Tasks & project delivery tracking",
      "Leave & attendance management",
      "Departments & role-based permissions",
      "Company asset management",
      "Campaigns, expenses & live ops dashboard",
    ],
    industry: "Growing teams, agencies, service firms & schools",
    stack: ["Web Platform", "Role-Based Access", "Live Dashboard"],
    url: "https://infinitycodeworks.com/products/edworksuite",
    image: "/product-edworksuite.webp",
    meta: "SaaS · Role-based · Real-time",
  },
  {
    id: "udharbook",
    name: "Udhar Book",
    category: "Retail Billing & Credit Ledger",
    short: "Fast daily billing, digital customer credit ledgers and live inventory.",
    description:
      "A billing counter paired with a digital customer credit ledger for neighbourhood retail, replacing paper khata books. It adds real-time inventory alerts, supplier records, expense tracking and a daily profit overview on a web and mobile owner dashboard.",
    features: [
      "Fast billing & customer receipts",
      "Digital customer credit (udhar) ledger",
      "Real-time inventory tracking",
      "Low-stock alerts & restock view",
      "Supplier records & payables",
      "Daily profit & margin overview",
    ],
    industry: "Convenience stores, general retailers & wholesalers",
    stack: ["Web & Mobile", "Cloud Sync", "Owner Dashboard"],
    url: "https://infinitycodeworks.com/products/udharbook-pos",
    image: "/product-udharbook-pos.webp",
    meta: "Web · Mobile · Cloud sync",
  },
  {
    id: "turista",
    name: "Turista",
    category: "Smart Travel Platform",
    short: "Destination discovery, an AI travel concierge and local bookings in one hub.",
    description:
      "Turista turns a destination into an interactive travel companion. Operators curate local places and experiences, an AI concierge answers visitor questions, and discovery flows straight into hotels, itineraries and partner listings.",
    features: [
      "Interactive place & attraction discovery",
      "AI travel concierge for visitor Q&A",
      "Hotel & experience booking flows",
      "Curated multi-day itineraries",
      "Local business & partner listings",
      "Maps with step-by-step directions",
    ],
    industry: "Tourism boards, destination operators, hotel groups & guides",
    stack: ["Web Platform", "AI Concierge", "Maps", "Multi-language"],
    url: "https://infinitycodeworks.com/products/turista",
    image: "/product-turista.webp",
    meta: "Web · AI · Bookings",
  },
];

export const studio = {
  name: "Infinity Codeworks",
  tagline: "Custom software, POS systems & business automation",
  description:
    "The product studio where I design and engineer web applications, offline-first desktop & mobile POS suites, and automation workflows, including AI calling and support.",
  url: "https://infinitycodeworks.com/",
  image: "/hero-workspace.webp",
};

export type Build = {
  name: string;
  type: "E-commerce" | "Web & App" | "POS";
  description: string;
  stack: string[];
  url: string;
  region: string;
  /** Screenshot of the live site in /public/builds */
  image: string;
  /** Full-page capture: card scrolls through it on hover */
  tall?: boolean;
};

export const builds: Build[] = [
  {
    name: "Where.Works",
    type: "Web & App",
    description:
      "Location-aware digital workspace with a mobile app and web dashboard for attendance, location tracking, field surveys, tasks and team messaging.",
    stack: ["TypeScript", "Mobile App", "Web Dashboard"],
    url: "https://where.works/",
    image: "/builds/whereworks.webp",
    tall: true,
    region: "Workforce SaaS",
  },
  {
    name: "halka.pk",
    type: "Web & App",
    description: "Constituency engagement platform for Pakistan with public surveys, election coverage, community groups and a live timeline, on web and Android.",
    stack: ["JavaScript", "Full Stack"],
    url: "https://halka.pk/",
    image: "/builds/halka.webp",
    region: "Pakistan",
  },
  {
    name: "Al Karim Electronics",
    type: "POS",
    description: "Point-of-sale and store management system for an electronics retailer, covering sales, stock and staff access.",
    stack: ["POS", "Inventory", "Auth"],
    url: "https://karimelectronics.store/login",
    image: "/builds/karim-electronics.webp",
    region: "Retail",
  },
  {
    name: "Airavon",
    type: "E-commerce",
    description: "UK activewear and gym-wear store for men and women, with collections, GBP pricing and free delivery thresholds.",
    stack: ["Shopify", "Theme Dev"],
    url: "https://airavon.co.uk/",
    image: "/builds/airavon.webp",
    region: "United Kingdom",
  },
  {
    name: "SkinEra Life Sciences",
    type: "E-commerce",
    description: "Skincare, haircare and feminine hygiene brand store with PKR pricing and nationwide shipping.",
    stack: ["Shopify", "Store Setup"],
    url: "https://skineralifesciences.com/",
    image: "/builds/skinera.webp",
    tall: true,
    region: "Pakistan",
  },
  {
    name: "QR-Note",
    type: "E-commerce",
    description: "Store for QR-coded sticky notes: scan a note with the companion app to attach photos, video, audio and documents.",
    stack: ["Shopify", "Product Pages"],
    url: "https://qrnote.shop/",
    image: "/builds/qrnote.webp",
    tall: true,
    region: "Global",
  },
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
