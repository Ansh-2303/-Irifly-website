// Copy from the brief, word for word. Shared by the home page and the inner pages.

export type Service = {
  no: string;
  slug: string;
  name: string;
  line: string;
  tech: string;
  image: string;
  alt: string;
};

export const services: Service[] = [
  {
    no: "01",
    slug: "web-development",
    name: "Web development",
    line: "Websites and web apps that load fast, rank well and your team can update without us.",
    tech: "Next.js, React, Vue, Laravel, WordPress",
    image: "service-web",
    alt: "A developer at a desk by a window, a page layout open on a large monitor",
  },
  {
    no: "02",
    slug: "custom-software",
    name: "Custom software",
    line: "Internal systems shaped around how your business really runs: approvals, stock, billing, reports.",
    tech: "Laravel, Node.js, Python, .NET",
    image: "service-custom-software",
    alt: "A developer at two monitors in a bright open office, code on one screen and a system diagram on the other",
  },
  {
    no: "03",
    slug: "mobile-apps",
    name: "Mobile apps",
    line: "iOS and Android apps from one codebase, that keep working when the signal drops.",
    tech: "React Native, Flutter, Swift, Kotlin",
    image: "service-mobile",
    alt: "A developer testing an app on a phone beside a laptop showing app screens, more phones charging on the desk",
  },
  {
    no: "04",
    slug: "ui-ux-design",
    name: "UI and UX design",
    line: "Research, flows and screens tested with real users before anyone writes code.",
    tech: "Figma, design systems, prototypes",
    image: "service-design",
    alt: "Printed phone wireframes and sticky notes on a table, a hand moving one sheet",
  },
  {
    no: "05",
    slug: "e-commerce",
    name: "E-commerce",
    line: "Stores that take UPI and cards, raise GST invoices and keep stock right across channels.",
    tech: "Shopify, WooCommerce, headless, Razorpay",
    image: "service-ecommerce",
    alt: "A dispatch table with taped parcels and a label printer, a hand pressing a label onto a box",
  },
  {
    no: "06",
    slug: "digital-transformation",
    name: "Digital transformation",
    line: "Moving the work that lives in paper, Excel and WhatsApp into one system people actually use.",
    tech: "Cloud migration, automation, data",
    image: "service-transformation",
    alt: "A tall stack of old paper registers tied with string beside an open laptop",
  },
  {
    no: "07",
    slug: "apis-and-integration",
    name: "APIs and integration",
    line: "Connecting your software to payment gateways, ERPs, WhatsApp, Tally and each other.",
    tech: "REST, GraphQL, webhooks, queues",
    image: "service-api",
    alt: "The back of a server rack with bundled network cables and small status lights",
  },
  {
    no: "08",
    slug: "it-consulting-and-support",
    name: "IT consulting and support",
    line: "Architecture and security reviews, and support with response times written into the contract.",
    tech: "Audits, AWS, monitoring, SLAs",
    image: "service-consulting",
    alt: "Two people at a table going over a printed system plan, a laptop open beside them",
  },
];

export const crmFacts = [
  "Every project's data kept apart, with a group-wide view for owners.",
  "Bookings with payment schedules, receipts and overdue instalments.",
  "Site progress, labour, materials and purchase orders on the Enterprise plan.",
];

export const why = [
  {
    lead: "We run software, not just ship it.",
    body: "Irifly CRM is live, and we deploy changes to it every week through an automated pipeline. Your project gets the same habits.",
    confirm: false,
  },
  {
    lead: "You talk to the people building it.",
    body: "The engineer who writes your code is on your calls.",
    confirm: true,
  },
  {
    lead: "Scope and price in writing.",
    body: "Each phase has a written scope, a fixed price and a demo date before work starts.",
    confirm: true,
  },
  {
    lead: "The code is yours.",
    body: "You get the full source, the documentation and admin access to everything we set up.",
    confirm: true,
  },
];

export const techWhen: Record<string, string> = {
  Frontend: "Next.js for sites that must rank; React or Vue for app-like products; Angular where an enterprise team already uses it",
  Backend: "Laravel for business systems and fast delivery; Node.js for real-time; Python for data and AI work; .NET and Java to fit existing enterprise estates",
  Mobile: "Cross-platform by default; native when the app lives on the camera, payments or background location",
  Databases: "PostgreSQL or MySQL for anything with money in it; Redis for queues and caching; Elasticsearch for search at scale",
  "Cloud and DevOps": "Automated deploys from day one; containers when there is more than one service; managed hosting when there isn't",
  "E-commerce and CMS": "Shopify for most stores; headless when the design or catalogue needs it",
  "Payments and messaging": "Indian gateways with UPI for local sales; Stripe and PayPal for international",
  "AI and data": "Chat assistants over a client's own documents, report automation, dashboards",
  Design: "Design systems in Figma that developers build from directly",
  "Testing and quality": "Tests on anything that moves money; error tracking on every live project",
};

export const techSummary = [
  ["Frontend", "React, Next.js, Vue, Nuxt, Angular, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Svelte"],
  ["Backend", "Laravel, PHP, Node.js, Express, NestJS, Python, Django, FastAPI, .NET, Java, Spring Boot, Go"],
  ["Mobile", "React Native, Flutter, Swift, SwiftUI, Kotlin, Jetpack Compose, Expo"],
  ["Databases", "MySQL, PostgreSQL, MongoDB, Redis, SQLite, Firebase, Supabase, Elasticsearch"],
  ["Cloud and DevOps", "AWS, Google Cloud, Azure, DigitalOcean, Docker, Kubernetes, GitHub Actions, Nginx, Linux, Cloudflare"],
  ["E-commerce and CMS", "Shopify, WooCommerce, WordPress, Strapi, Sanity, Magento"],
  ["Payments and messaging", "Razorpay, Stripe, PayU, Cashfree, PayPal, WhatsApp Business API, Twilio, MSG91, SendGrid"],
  ["AI and data", "OpenAI and Anthropic APIs, LangChain, Python data tools, Power BI, Metabase"],
  ["Design", "Figma, FigJam, Adobe Creative Cloud, Framer, Lottie"],
  ["Testing and quality", "PHPUnit, Pest, Jest, Vitest, Playwright, Cypress, PHPStan, ESLint, Sentry"],
] as const;

export const industries = [
  ["Real estate and construction", "Sales CRMs, booking and payment tracking, site progress, broker portals"],
  ["Retail and e-commerce", "Stores, inventory sync, order management, loyalty"],
  ["Healthcare", "Appointment booking, patient records, clinic dashboards"],
  ["Education", "Admissions, fee collection, learning portals, parent apps"],
  ["Manufacturing", "Production tracking, purchase and stores, dispatch"],
  ["Logistics", "Fleet and trip tracking, proof of delivery, driver apps"],
  ["Finance", "Loan origination, collections, customer portals"],
  ["Hospitality", "Reservations, guest apps, housekeeping and maintenance"],
] as const;

export const processSteps: { name: string; body: string | null; fill?: string }[] = [
  { name: "A 30-minute call.", body: "You tell us what you need; we ask the awkward questions and say plainly if we are the wrong fit." },
  { name: "Scope.", body: "Within a week or two you get a written scope, wireframes and a fixed price for the first phase." },
  { name: "Design.", body: "A clickable prototype you can put in front of your own team before we build." },
  { name: "Build.", body: "Two-week cycles, each ending in a demo of working software, not a status report." },
  { name: "Launch.", body: "We deploy, set up monitoring, and train the people who will use it." },
  { name: "Support.", body: "We stay on after launch: we fix what breaks, keep it up to date and build what you need next." },
];

export const serviceOptions = [...services.map((s) => s.name), "Irifly CRM", "Not sure yet"];

export const budgetsINR = ["Under ₹5 lakh", "₹5–15 lakh", "₹15–50 lakh", "Above ₹50 lakh", "Outside India"];
// Shown only when a visitor picks "Outside India".
export const budgetsUSD = ["Under $10,000", "$10,000–30,000", "$30,000–100,000", "Above $100,000"];

// Service detail pages: copy from the brief, word for word.
export const serviceDetails: Record<string, { intro: string; listLabel: string; items: string[]; timelineFill: string }> = {
  "web-development": {
    intro:
      "A website is often the first thing a buyer checks and the last thing anyone updates. We build sites and web apps that load in under two seconds on a mid-range phone, rank for the searches that matter to you, and give your team an editor they can use without calling us.",
    listLabel: "We build",
    items: ["Company sites", "Web apps and client portals", "Progressive web apps", "Multilingual sites"],
    timelineFill: "typical timeline",
  },
  "custom-software": {
    intro:
      "Off-the-shelf tools make you change how you work to suit them. We start from your process: who approves what, where the numbers come from, what the month-end report needs. Then we build the system around it, and leave room for the business to grow.",
    listLabel: "We build",
    items: ["ERPs and operations tools", "Billing and invoicing", "Approval workflows", "Dashboards and reports"],
    timelineFill: "typical timeline",
  },
  "mobile-apps": {
    intro:
      "One codebase for iOS and Android keeps cost and maintenance down; native code is there when an app needs the camera, payments or background location to work perfectly. We plan for bad networks from day one, because your users will be on them.",
    listLabel: "We build",
    items: ["Customer apps", "Field and sales-team apps", "Booking and delivery apps", "Apps with fingerprint and face login"],
    timelineFill: "typical timeline",
  },
  "ui-ux-design": {
    intro:
      "Good design is mostly decisions made early: what the screen is for, what can be left out, what the user does next. We test flows with the people who will use them, then hand developers a design system, not a folder of pictures.",
    listLabel: "We deliver",
    items: ["Research and user flows", "Wireframes", "Clickable prototypes", "Design systems in Figma"],
    timelineFill: "typical timeline",
  },
  "e-commerce": {
    intro:
      "Selling online in India means UPI, cash on delivery, GST invoices and courier integrations; selling abroad adds currencies and tax rules. We build stores that handle all of it and keep stock in step with your shop and marketplaces.",
    listLabel: "We build",
    items: ["Shopify and WooCommerce stores", "Headless storefronts", "B2B ordering portals", "Multi-vendor marketplaces"],
    timelineFill: "typical timeline",
  },
  "digital-transformation": {
    intro:
      "Most businesses already run on a system: it is spread across registers, Excel sheets and WhatsApp groups. We map it, move it into software in stages so nothing stops, and train the people who have to live with it.",
    listLabel: "We do",
    items: ["Process mapping", "Data migration", "Cloud migration", "Automation of repeat work"],
    timelineFill: "typical timeline",
  },
  "apis-and-integration": {
    intro:
      "Software is worth more when it talks to the rest of your business. We connect systems that were never meant to meet, and build APIs that other teams can rely on: versioned, documented and monitored.",
    listLabel: "We build",
    items: ["Payment gateway and banking integrations", "WhatsApp and SMS", "Tally and ERP sync", "Public and partner APIs"],
    timelineFill: "typical timeline",
  },
  "it-consulting-and-support": {
    intro:
      "Sometimes you need a second opinion before spending money, or someone to call when things break at night. We review architecture, security and costs, and offer support plans with response times in writing.",
    listLabel: "We offer",
    items: ["Architecture and code reviews", "Security audits", "Cloud cost reviews", "Monthly support retainers"],
    timelineFill: "support terms and response times",
  },
};

// Irifly CRM product page. Copy from the brief.
export const crmIntro =
  "Real estate sales teams juggle hundreds of buyers across several projects, and most of that lives in Excel sheets, diaries and WhatsApp chats. A lead goes cold because nobody followed up. A booking's payment schedule sits in one person's file. The site engineer's progress report never reaches sales. We built Irifly CRM to put all of it in one place, with each project's data kept apart.";

export const crmShown = [
  {
    name: "Leads and follow-ups",
    body: "Every enquiry captured with its source, assigned to a salesperson, with follow-ups that show up on the day they are due.",
    screen: "crm-leads-board" as const,
  },
  {
    name: "Projects and units",
    body: "Every unit on its own card with a number, price and status: available, booked, sold or rented, linked to the customer who took it.",
    screen: "crm-properties" as const,
  },
];

export const crmModules = [
  { name: "Customers and requirements", body: "Buyer, seller and investor profiles with what each one is looking for, matched against available units." },
  { name: "Sales and bookings", body: "Bookings with agreement value, discount and token; agreement and registration stages; cancellations and refunds." },
  { name: "Payment tracking", body: "Payment schedules from presets such as 10/20/70 or construction-linked, receipts with numbers, cheques awaiting clearance, overdue instalments and the balance on every sale." },
  { name: "Sales overview", body: "Monthly targets per person, bookings and collections against them, and a trend against the month before." },
  { name: "Construction", body: "Stages with weighted progress, contractors and vendors, daily labour, site expenses, quality checks, materials, stock on site and purchase orders." },
  { name: "Teams and access", body: "Roles for owners, admins, managers and agents; agents see their own work, managers see everything." },
];

export const crmFor = [
  { who: "Owners", body: "Every project's data kept apart, with a group-wide view across all of them." },
  { who: "Sales managers", body: "Every lead, booking and collection across the team, against each person's monthly target." },
  { who: "Agents", body: "Their own leads, with follow-ups that show up on the day they are due." },
  { who: "Site teams", body: "Site progress, labour, materials and purchase orders, on the Enterprise plan." },
];

export const crmPlans = [
  { plan: "Starter", price: 1999, users: "5", projects: "1", includes: "Leads, customers, properties and units, inquiries, follow-ups, tasks, sales and bookings with payment tracking" },
  { plan: "Business", price: 3999, users: "15", projects: "5", includes: "Everything in Starter, for more people and projects" },
  { plan: "Enterprise", price: 5999, users: "30", projects: "Unlimited", includes: "Everything in Business, plus construction: site progress, labour, expenses, quality checks, materials, stock and purchase orders" },
];

export const industryImages: Record<string, { image: string; alt: string }> = {
  "Real estate and construction": { image: "industry-real-estate", alt: "A glass residential tower under construction above a city skyline, two tower cranes beside it" },
  "Retail and e-commerce": { image: "industry-retail", alt: "A customer paying by scanning a QR code at the counter of a clothing store" },
  Healthcare: { image: "industry-healthcare", alt: "The reception of a clinic, a receptionist at the desk and a patient waiting" },
  Education: { image: "industry-education", alt: "Students walking along a college corridor between classes" },
  Manufacturing: { image: "industry-manufacturing", alt: "An operator in safety glasses checking a part against a printed sheet on a factory floor" },
  Logistics: { image: "industry-logistics", alt: "A worker scanning a parcel at a loading bay at dawn, trucks backed up to the dock" },
  Finance: { image: "industry-finance", alt: "A loan officer reviewing printed documents with a customer across a desk" },
  Hospitality: { image: "industry-hospitality", alt: "A guest checking in at the front desk of a small hotel in the evening" },
};
