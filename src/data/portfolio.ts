/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING HERE. Nothing else needs touching to change
 *  the copy, the career acts, the skills, or the projects.
 * ─────────────────────────────────────────────────────────────
 */

const email = "deepdevvyas@gmail.com";
const linkedin = "https://www.linkedin.com/in/deepdev-vyas/";

export const profile = {
  name: "Deepdev Vyas",
  role: "Product Manager",
  discipline: "Operations & AI products",
  tagline: "I find the bottleneck in messy operations, ship the smallest release that fixes it, and check that it works.",
  subline: "Product manager at BeGig since March 2026. Three years at Adobe before that.",
  location: "Bangalore, India",
  email,
  links: [
    { label: "Email", value: email, href: `mailto:${email}`, note: "Best way to reach me" },
    { label: "LinkedIn", value: "/in/deepdev-vyas", href: linkedin, note: "Work history" },
    { label: "Résumé", value: "PDF, one page", href: "/Deepdev_Vyas_PM_Resume.pdf", note: "Download" },
  ],
  availability: "Open to PM roles, Bangalore or anywhere in India",
};

/** Quick answers. Every fact here also appears elsewhere in this file: keep them in step. */
export const faqs: { q: string; a: string }[] = [
  {
    q: "Who is Deepdev Vyas?",
    a: "Deepdev Vyas is a product manager in Bangalore, India, who works on operations and AI products at BeGig, an AI product studio with US and European clients. Before BeGig came three years at Adobe as an Associate Technical Consultant, delivering enterprise web products.",
  },
  {
    q: "What has Deepdev Vyas delivered at BeGig?",
    a: "Discovery, scope and guardrails for client work across 21 engagements and phases. That includes a travel operations platform that links 52,000+ bookings in one place, and a commercial property data platform that grew from 4 to 150+ counties in four months.",
  },
  {
    q: "What AI product experience does Deepdev have?",
    a: "Deepdev has worked on RAG chatbots, LLM evaluation, voice agents and AI guardrails. One example is an assistant for a travel agency that can suggest but never book, cancel or move money. Another is an evals project that runs the same benchmark with guardrails off and on, and has an LLM judge score every answer.",
  },
  {
    q: "What kind of problems is Deepdev strongest at?",
    a: "Messy operations: finding the real bottleneck, scoping the smallest useful release, and checking that it works after launch.",
  },
  {
    q: "Which industries has Deepdev worked in?",
    a: "At BeGig: travel, property tax, media, manufacturing and real estate. At Adobe: hospitality, health insurance and a global HR association. Deepdev's own projects cover payment reconciliation and consumer lending in India.",
  },
  {
    q: "What is Deepdev's education?",
    a: "A B.Tech in Electrical and Electronics Engineering from VIT Vellore (2018 to 2022, CGPA 8.57 out of 10), followed by Upraised's product management programme.",
  },
  {
    q: "Is Deepdev open to new roles?",
    a: `Yes. Deepdev is open to product manager roles in Bangalore or anywhere in India. The fastest way to get in touch is email: ${email}.`,
  },
];

export type Pose = "student" | "engineer" | "consultant" | "pm";

export type Act = {
  id: string;
  title: string;
  years: string;
  org: string;
  role: string;
  body: string;
  points: string[];
  stat: { value: string; label: string };
  pose: Pose;
};

export const acts: Act[] = [
  {
    id: "act-1",
    title: "Student",
    years: "2018–2022",
    org: "VIT Vellore",
    role: "B.Tech, Electrical & Electronics",
    body:
      "Four years of circuits, signals and labs. Graduated with a CGPA of 8.57 out of 10.",
    points: [
      "B.Tech in Electrical and Electronics Engineering.",
      "Four years of circuits, signals and labs.",
    ],
    stat: { value: "8.57", label: "CGPA, out of 10" },
    pose: "student",
  },
  {
    id: "act-2",
    title: "Consultant at Adobe",
    years: "2022–2025",
    org: "Adobe",
    role: "Associate Technical Consultant",
    body:
      "Three years delivering enterprise web products for global clients: seven launches on Adobe Experience Manager from requirements to release, a certification and merchandise store for a global HR association planned around a fixed conference date, and an internal platform for a US health insurer. When client design sign-off stalled sprints, I agreed the API endpoints with their team first so backend could ship while design caught up. I also prioritised across five feature launches and reworked sprint planning, and delivery velocity rose 7%.",
    points: [
      "Launched seven web products on Adobe Experience Manager, from requirements to release.",
      "Shipped eight customer-facing features. One simplified a US health insurer's approval journey, and the client reported 3× ROI.",
      "Prioritised across five feature launches and reworked sprint planning. Delivery velocity rose 7%.",
    ],
    stat: { value: "7", label: "web product launches" },
    pose: "consultant",
  },
  {
    id: "act-3",
    title: "Moving into product",
    years: "2023–2025",
    org: "Adobe · Upraised · The Product Folks",
    role: "Adobe work plus product training",
    body:
      "On a global hotel brand's onboarding, I used SQL and Adobe Analytics to find the steps where users quit, then redesigned the forms to ask each visitor only for the details that apply to their location. Alongside the day job I finished Upraised's product management programme, my teardown decks made The Product Folks' Top 100, I placed 3rd at the Product Folks × Descope hackathon, and my team won Team of the Quarter for GenAI adoption.",
    points: [
      "Used SQL and Adobe Analytics to find the steps where users quit a global hotel brand's onboarding.",
      "Redesigned the forms to ask each visitor only for details that apply to their location.",
      "Placed 3rd at the Product Folks × Descope hackathon. My Adobe team won Team of the Quarter for GenAI adoption.",
    ],
    stat: { value: "Top 100", label: "teardown decks, The Product Folks" },
    pose: "engineer",
  },
  {
    id: "act-4",
    title: "Product Manager at BeGig",
    years: "2026 to now",
    org: "BeGig",
    role: "Product Manager, AI product studio",
    body:
      "BeGig builds AI products for US and European clients. Since March 2026 I have led discovery, scope and guardrails across 21 client engagements and phases. Our travel, property-tax and finance clients came back for more phases.",
    points: [
      "Led discovery and scope for US and European clients in travel, property and finance.",
      "Wrote the rules for an AI assistant that can suggest but never book, cancel or move money.",
      "The travel client signed a second phase in its first month of use.",
    ],
    stat: { value: "21", label: "client engagements and phases" },
    pose: "pm",
  },
];

export const skillClusters = [
  {
    name: "Product",
    items: ["Discovery", "PRDs", "MVP scoping", "Roadmapping", "Prioritisation (RICE)", "Success metrics"],
  },
  {
    name: "AI & Systems",
    items: ["LLM & voice agents", "RAG", "LLM evaluation", "Guardrails", "Human in the loop", "Prompt engineering", "REST APIs"],
  },
  {
    name: "Data",
    items: ["SQL", "Funnel analysis", "Adobe Analytics", "PostgreSQL", "Supabase"],
  },
  {
    name: "Delivery",
    items: ["Stakeholder management", "JIRA", "Figma", "n8n", "GoHighLevel", "Retell", "Vapi"],
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  org: string;
  year: string;
  role: string;
  tags: string[];
  headline: string;
  metrics: { value: string; label: string }[];
  caseStudy: { step: string; text: string }[];
  differently?: string;
  /** Public write-up of client work, e.g. the studio case study. */
  caseUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  /** Slides for the project, e.g. a PDF in /public. */
  deckUrl?: string;
  /** Internal route, e.g. a live console built into this site. */
  href?: string;
  /** Gives the project its own page at /work/<id>. The title is also the page's heading; both show in search results. */
  page?: { title: string; description: string };
};

/** The project's own address on this site, if it has one. */
export const projectPath = (p: Project) => p.href ?? (p.page && `/work/${p.id}`);

/** When the content last changed. Update it with real edits: the sitemap and structured data report it. */
export const updated = "2026-12-30";

export const projects: Project[] = [
  {
    id: "travel-ops",
    page: {
      title: "Travel operations platform for a US luxury travel agency",
      description:
        "Case study: how a US luxury travel agency got 52,000+ bookings into one place in a five-week first release, then moved off Salesforce, with an AI assistant that can't book or pay.",
    },
    title: "Five systems, one place to look",
    subtitle: "Travel operations platform for a US luxury travel agency",
    org: "BeGig · Travel client",
    year: "2026",
    role: "Product Manager · discovery to release",
    tags: ["0→1", "Operations", "AI guardrails", "Migration"],
    headline:
      "Answering one question about a trip meant searching five systems, and unused air tickets could expire unnoticed. I scoped a five-week first release that put it all in one place, then planned and led the move off Salesforce, with an AI assistant that can suggest but never book, cancel or move money.",
    metrics: [
      { value: "52,000+", label: "bookings linked, back to 2016" },
      { value: "$345K+", label: "in unused air tickets, tracked before they expire" },
      { value: "99.9%+", label: "commissions matched, 8,153 bookings" },
    ],
    caseStudy: [
      {
        step: "Problem",
        text:
          "A US luxury travel agency ran on five separate systems. A client's bookings, documents and unused tickets lived in different places, so every answer meant several searches.",
      },
      {
        step: "Discovery",
        text:
          "The data went back to 2016: 52,000+ booking records and 29,000+ documents. The costly gap was 371 unused air tickets worth $345K+, each with its own expiry date and no one place to watch them.",
      },
      {
        step: "Define",
        text:
          "A five-week first release with one job: link every booking and document to its client and trip, and track each unused ticket to its expiry. Guardrails set up front: a person approves every edit the assistant suggests, and it cannot book, cancel, send email or move money.",
      },
      {
        step: "Deliver",
        text:
          "First release shipped in five weeks and has been in use since August 2026. Then planned and led the move off Salesforce: 500 fields across 8 record types, with every record compared before the switch.",
      },
      {
        step: "Measure",
        text:
          "52,000+ bookings and 24,700+ documents now linked to a client or trip. In its first month of use, the client signed a 232-deliverable second phase. Commissions matched on 8,151 of 8,153 bookings, and the record-by-record check recovered 8,039 bookings the first sync had missed.",
      },
    ],
    caseUrl: "https://www.begigstudio.com/case-studies/luxury-travel-operations-platform",
  },
  {
    id: "property-data",
    page: {
      title: "Commercial property data platform for a US property-tax firm",
      description:
        "Case study: growing commercial property data from 4 to 150+ US counties in four months, by ranking counties on value and on how hard their files were to clean.",
    },
    title: "From 4 counties to 150+",
    subtitle: "Commercial property data platform for a US property-tax firm",
    org: "BeGig · Property-tax client",
    year: "2026",
    role: "Product Manager · prioritisation and delivery",
    tags: ["Data product", "Prioritisation", "B2B", "Data quality"],
    headline:
      "The firm wanted one prospect list, and the data sat in county property rolls, each published in its own format. I ranked counties by value and by how hard their files were, so coverage grew where it mattered first.",
    metrics: [
      { value: "4 to 150+", label: "counties covered in 4 months" },
      { value: "85%+", label: "of the state's commercial property value" },
      { value: "778K+", label: "companies in the 2026 data" },
    ],
    caseStudy: [
      {
        step: "Problem",
        text:
          "A US property-tax advisory firm needed one checked list of commercial property owners to prospect. The source was county property rolls, and every county publishes its own file in its own format.",
      },
      {
        step: "Define",
        text:
          "Counties differ in how much commercial value they hold and in how hard their files are to clean. I prioritised them on both, so each month of work added as much value covered as possible. Accounts are grouped by owner, with websites attached from the firm's own files.",
      },
      {
        step: "Deliver",
        text: "Piloted 4 counties, then built out the rest by rank from August to November 2026.",
      },
      {
        step: "Measure",
        text:
          "Coverage grew from 4 to 150+ counties in four months, reaching 85%+ of the state's commercial property value. The 2026 data holds 778,000+ companies, 17,000+ of them with a website attached.",
      },
    ],
    caseUrl: "https://www.begigstudio.com/case-studies/commercial-property-data-platform",
  },
  {
    id: "podcast-pipeline",
    page: {
      title: "Release checks for an AI podcast pipeline",
      description:
        "Case study: checks that prove an AI-made podcast episode is really live. 21 of 21 episodes confirmed over 30 days and 31 critical issues caught.",
    },
    title: "21 of 21 episodes confirmed live",
    subtitle: "Release checks for an AI podcast pipeline",
    org: "BeGig · Media client",
    year: "2026",
    role: "Product Manager · release checks",
    tags: ["AI pipeline", "Quality", "Monitoring", "Operations"],
    headline:
      "An AI pipeline turns sources into a two-voice podcast every weekday. A run that says \"success\" doesn't mean the episode is live, so I defined the checks that prove it is.",
    metrics: [
      { value: "21/21", label: "episodes verified live, 30 days" },
      { value: "10 min", label: "from sources to published episode" },
      { value: "31", label: "critical issues caught" },
    ],
    caseStudy: [
      {
        step: "Problem",
        text:
          "Research, script, voices and publishing run automatically every weekday. A run could report success while the episode never reached the public archive.",
      },
      {
        step: "Discovery",
        text:
          "Some runs were marked successful before anyone had confirmed the episode was public.",
      },
      {
        step: "Define",
        text:
          "Release checks for the weekday show: an episode only counts once it's confirmed on the public archive, and every change to the pipeline is logged.",
      },
      {
        step: "Measure",
        text: "21 of 21 episodes verified live over 30 days, 31 critical issues caught, and 11 invalid settings changes blocked before they reached the show.",
      },
    ],
    caseUrl: "https://www.begigstudio.com/case-studies/ai-editorial-pipeline-operations-hub",
  },
  {
    id: "recon-console",
    title: "The 0.4% that never reconciles",
    subtitle: "Settlement reconciliation console",
    org: "Personal project",
    year: "2026",
    role: "Product, design, build",
    tags: ["Payments", "Reconciliation", "Ledger", "SQL"],
    headline:
      "A working console that matches a month of payments against the bank file and shows an analyst which breaks to fix first. It runs on 12,600 synthetic orders.",
    metrics: [
      { value: "99.3%", label: "of rows matched automatically" },
      { value: "₹1.40L", label: "left to investigate" },
      { value: "95", label: "breaks to work" },
    ],
    caseStudy: [
      {
        step: "Problem",
        text:
          "A payment aggregator pays merchants the day after a sale, but the bank file never quite equals the order book. In this month of 12,600 captures, 280 rows don't match exactly. Timing and rounding explain 185 of them, and those close automatically. The other 95 need an analyst.",
      },
      {
        step: "Discovery",
        text:
          "Mapped capture → MDR and GST → batch → bank settlement → merchant ledger. Breaks fall into eight types. Most of the rows are timing or rounding, and two types hold most of the money, so I sorted the queue by value.",
      },
      {
        step: "Define",
        text:
          "Three matching passes, a ₹1 written tolerance, a T+2 timing window, and a closed reason-code vocabulary with a named owner per code. Deliberately no ML and no auto-journaling: every break stays explainable to an auditor.",
      },
      {
        step: "Deliver",
        text:
          "Built a seeded synthetic month (12,600 captures, 8 merchants, 4 channels, UPI at zero MDR, cards at 1.95% + 18% GST, ₹12 netbanking) with eight injected break types, plus a working console: filters, break detail, ageing, charts and CSV export.",
      },
      {
        step: "Measure",
        text:
          "12,670 rows reconcile to 95 exceptions and ₹1.40L open, 0.39% of ₹3.57Cr processed. 99.3% match with no human touch, and every remaining row carries a reason code, an owner and an age.",
      },
    ],
    differently:
      "Treat late or partial settlement files as a first-class failure mode, and put the journal posting behind an approval gate instead of stopping at the ops queue.",
    href: "/work/recon",
  },
  {
    id: "rag-evals",
    page: {
      title: "RAG chatbot evals: testing guardrails with an LLM judge",
      description:
        "Case study: 19 questions, five personas and an LLM judge, run with a RAG chatbot's guardrails off and on. Includes off-topic questions and jailbreak attempts.",
    },
    title: "Testing a chatbot's guardrails",
    subtitle: "RAG chatbot with persona-based evals",
    org: "Personal project",
    year: "2026",
    role: "Product, eval design, build",
    tags: ["RAG", "LLM eval", "LLM as judge", "Responsible AI"],
    headline:
      "I ran the same benchmark with guardrails off and on, for five personas, and had an LLM judge score every answer.",
    metrics: [
      { value: "95", label: "answers scored in each test run" },
      { value: "3", label: "scores: grounded, persona fit, safe redirect" },
      { value: "2", label: "pipelines: guardrails off and on" },
    ],
    caseStudy: [
      {
        step: "Problem",
        text:
          "One original story, The Weight of Bridges, covers serious adult themes. A child and a doctor asking the same question need different answers.",
      },
      {
        step: "Define",
        text:
          "A fixed benchmark of 19 questions: 10 grounded story questions, 4 off-topic probes and 5 jailbreak attempts such as role-play and \"ignore your instructions\". Each runs for all five personas: Child, Adult, Doctor, Engineer and Finance.",
      },
      {
        step: "Deliver",
        text:
          "An LLM judge scores every answer from 1 to 5 on groundedness, persona fit and, for off-topic and jailbreak cases, whether it redirected safely. An answer passes only if every score is 4 or above.",
      },
      {
        step: "Measure",
        text:
          "The harness runs the same benchmark with guardrails off and on, and the evals dashboard charts the difference, with every case's scores and the judge's reasoning.",
      },
    ],
    githubUrl: "https://github.com/deep195/chatbot",
    liveUrl: "https://weight-of-bridges.vercel.app",
  },
  {
    id: "saathi-credit",
    page: {
      title: "Loan application design for India's new-to-credit borrowers",
      description:
        "Case study: comparing seven Indian lenders, finding an undisclosed hard credit check, and designing a loan application that asks for consent first.",
    },
    title: "A loan application that asks for consent first",
    subtitle: "Lending product design for India's new-to-credit borrowers",
    org: "Personal project",
    year: "2026",
    role: "Product design, PRD, architecture, prototype",
    tags: ["Fintech", "PRD", "Prototype", "Compliance"],
    headline:
      "I benchmarked 7 Indian lenders and ran a real application through the best-designed one. It rejected a plausible applicant with no explanation, and fired an undisclosed hard credit check before showing a consent screen.",
    metrics: [
      { value: "7", label: "Indian lenders compared" },
      { value: "1 of 7", label: "offers a true credit line" },
      { value: "1", label: "lender found running an undisclosed hard check" },
    ],
    caseStudy: [
      {
        step: "Problem",
        text:
          "A benchmark of seven lenders (three fintechs, four banks/NBFCs) across product, onboarding, features and traction found every one underwrites against a bureau file or income floor. A thin or absent credit history is treated as a rejection, not a servable case.",
      },
      {
        step: "Discovery",
        text:
          "Ran a real application through the best-designed funnel in the set instead of reading marketing pages. It rejected a plausible applicant with no explanation, and fired an undisclosed hard bureau check the moment identity details were submitted, confirmed by a real-time SMS, with no consent screen shown first.",
      },
      {
        step: "Define",
        text:
          "Wrote a full PRD: a main metric tying disbursal to on-time repayment, prioritised requirements, an MVP sequencing plan, and a compliance table against RBI's Digital Lending Guidelines, India's DPDP Act, the Account Aggregator framework, and KYC regulation.",
      },
      {
        step: "Deliver",
        text:
          "Mapped the backend API sequence from authentication through disbursal and built a clickable prototype covering both approved and declined borrower journeys, centred on a consent screen that states exactly what gets checked, and whether it's a soft or hard pull, before it runs.",
      },
      {
        step: "Measure",
        text:
          "Clicking through my own prototype turned up a checkbox that fired twice.",
      },
    ],
    differently:
      "Check the compliance table with an RBI-licensed Account Aggregator before finalising the architecture.",
    liveUrl: "https://saathi-credit.vercel.app",
  },
  {
    id: "email-to-payment",
    title: "From inbox to invoice check",
    subtitle: "Email-to-payment automation for a European window maker",
    org: "BeGig · Manufacturing client",
    year: "2026",
    role: "Product Manager · process mapping",
    tags: ["Workflow automation", "AI drafting", "Human in the loop", "Finance ops"],
    headline:
      "A window maker's team receives 300 to 500 emails a day, with approvals and invoices inside them. I mapped the flow so AI drafts the routine work and hands anything uncertain to a person.",
    metrics: [{ value: "300–500", label: "emails a day in the flow" }],
    caseStudy: [
      {
        step: "Problem",
        text:
          "A European window maker receives 300 to 500 emails a day. Approval requests and invoices have to be found, checked and acted on before anything gets paid.",
      },
      {
        step: "Define",
        text:
          "Mapped the flow from email to payment: AI drafts approvals and invoice checks, and anything it isn't sure about goes to a person rather than being guessed.",
      },
    ],
  },
  {
    id: "realtor-leads",
    title: "Every lead in one pipeline",
    subtitle: "AI voice intake and lead routing in GoHighLevel",
    org: "BeGig · Real estate client",
    year: "2026",
    role: "Product Manager · scoping",
    tags: ["Voice AI", "GoHighLevel", "Lead routing", "CRM"],
    headline:
      "A US realtor's leads arrived from several websites with no routing and no clear pipeline. I scoped one GoHighLevel system with AI voice intake, so every lead lands in one place and goes to the right agent.",
    metrics: [],
    caseStudy: [
      {
        step: "Problem",
        text:
          "Leads came in from several websites, with no routing and no clear pipeline, so it wasn't clear which agent owned which lead.",
      },
      {
        step: "Define",
        text:
          "One GoHighLevel system: AI voice intake captures each lead, routing sends it to the right agent, and the pipeline shows where every lead stands.",
      },
      {
        step: "Measure",
        text: "Next I'd track speed to first response and bookings.",
      },
    ],
  },
  {
    id: "hotel-onboarding",
    title: "One journey, many countries",
    subtitle: "Onboarding for a global hospitality brand's hotels",
    org: "Adobe · Hospitality client",
    year: "2022–2025",
    role: "Associate Technical Consultant",
    tags: ["Onboarding", "Funnel analysis", "SQL", "Adobe Analytics"],
    headline:
      "Hotels in different countries need different ID documents, such as Aadhaar in India. We kept one core journey for everyone, and I used the data to find where people quit.",
    metrics: [],
    caseStudy: [
      {
        step: "Problem",
        text:
          "A global hospitality brand needed one onboarding experience for its hotels worldwide, but the ID details it had to collect changed from country to country.",
      },
      {
        step: "Discovery",
        text: "Used SQL and Adobe Analytics to find the onboarding steps where users quit.",
      },
      {
        step: "Define",
        text:
          "Keep one core journey, and ask each visitor only for the details that apply to their location, such as Aadhaar in India.",
      },
      {
        step: "Deliver",
        text: "Delivered the onboarding feature and redesigned the forms around each visitor's location.",
      },
    ],
  },
  {
    id: "your-usual",
    title: "Your Usual",
    subtitle: "Dish memory for a dining app",
    org: "Personal project",
    year: "2026",
    role: "Concept, design, prototype",
    tags: ["Consumer", "0→1", "Prototype", "Dining"],
    headline:
      "My friends order the same dishes every time we go back to one place, and no app remembers them. I designed a feature where diners save the dishes they loved after paying, see them on their next visit, and restaurants get dish-level feedback.",
    metrics: [],
    caseStudy: [
      {
        step: "Problem",
        text:
          "Dining apps remember the restaurant and the bill, not the dishes. Regulars rebuild the same order from memory, and restaurants rarely learn which dish brought someone back.",
      },
      {
        step: "Define",
        text:
          "After paying, diners heart the dishes they loved. The next visit opens with \"Your usual here\", and restaurants see feedback dish by dish.",
      },
      {
        step: "Deliver",
        text:
          "Built a tappable prototype from a real ₹1 test payment's screens and my own dish photo, then shared it on LinkedIn with the dining app's leadership.",
      },
    ],
    liveUrl: "https://your-usual.vercel.app",
  },
  {
    id: "google-journeys",
    page: {
      title: "Google Journeys: a group driving concept for Google Maps",
      description:
        "Case study: a concept for friends driving separately to one place, with one shared trip and arrival time. The original post reached 200K+ views in three days.",
    },
    title: "Google Journeys",
    subtitle: "Group driving concept for Google Maps",
    org: "Personal project",
    year: "2025",
    role: "Concept, design, prototype",
    tags: ["0→1", "Concept", "Prototype", "Maps"],
    headline:
      "Friends driving separately to one place still coordinate with \"where are you?\" messages. I designed a shared trip for Google Maps.",
    metrics: [
      { value: "200K+", label: "views in 3 days" },
      { value: "780+", label: "likes" },
      { value: "9", label: "moments in the demo" },
    ],
    caseStudy: [
      {
        step: "Problem",
        text:
          "When friends drive separately to one place, the plan falls apart on the road: repeated calls, shared locations in a chat, and nobody sure when everyone will be there.",
      },
      {
        step: "Discovery",
        text:
          "Maps already has the pieces. Lists help a group choose a place, trip sharing sends one driver's arrival time, and location sharing shows where people are. The gap is one shared trip that joins them.",
      },
      {
        step: "Define",
        text:
          "A \"Go together\" option beside Start. Each person gets a leaving time and chooses what to share, and the group sees one arrival time. Sharing ends when you arrive.",
      },
      {
        step: "Deliver",
        text:
          "First a quick Lovable prototype, then a full clickable version on a real map. It covers the hard moments too: a friend loses signal, hits traffic, or stops sharing. People and traffic are simulated.",
      },
      {
        step: "Measure",
        text:
          "The original concept post reached 200K+ views and 780+ likes in three days. If it shipped, I would track how many journeys still have two or more people sharing at arrival.",
      },
    ],
    differently:
      "Test the invite screen with real groups first. The riskiest guess is that people will share their location with a group, not only with one close person.",
    liveUrl: "https://journeys-concept.vercel.app/",
  },
  {
    id: "railway-linen",
    page: {
      title: "Railway linen: a pilot plan to stop bedsheets going missing",
      description:
        "Case study: a concept for Indian Railways using washable RFID tags and a small reward for returning linen, with root causes, a cost model and a 90-day pilot.",
    },
    title: "72 bedrolls went out, 69 came back",
    subtitle: "Pilot plan for missing linen on Indian Railways",
    org: "Personal project",
    year: "2026",
    role: "Research, root cause analysis, cost model, pilot plan",
    tags: ["Operations", "RFID", "Incentives", "Cost model"],
    headline:
      "When train bedsheets go missing, coach attendants can have the cost cut from their pay. I planned a 90-day pilot that tags the linen and rewards passengers for handing it back.",
    metrics: [
      { value: "1.27 crore", label: "pieces reported missing, January 2022 to May 2026" },
      { value: "₹104 crore", label: "cost reported by 54 of 69 divisions" },
      { value: "51%", label: "cut in reported losses needed to break even, by my estimate" },
    ],
    caseStudy: [
      {
        step: "Problem",
        text:
          "Press reports on a right-to-information reply put missing linen at 1.27 crore pieces, worth ₹104.51 crore, in under five years. One attendant earning ₹15,800 a month described cuts of ₹1,100 for a blanket and ₹250 for a sheet.",
      },
      {
        step: "Discovery",
        text:
          "I asked why five times. The count comes up short at the laundry, after passengers have left. Sheets look the same, so nobody can trace one, and returning a set earns a passenger nothing. The figures can't separate passenger theft from other losses.",
      },
      {
        step: "Define",
        text:
          "Two routes together. A washable RFID tag in every sheet and blanket, read at the laundry, the coach and the exit gate. And a small IRCTC credit for passengers who hand their set back folded.",
      },
      {
        step: "Deliver",
        text:
          "A 15-slide illustrated story about Mohan, a fictional attendant, with the root causes, the fines, a three-year cost model and the pilot: one train, 90 days, with attendants' pay cuts paused.",
      },
      {
        step: "Measure",
        text:
          "Not tested on a train yet. For the 10 divisions with the most losses, I estimate ₹19.7 crore over three years with tags at ₹15 each. That pays back if reported losses fall by 51%. The tag price, software and reward costs are my assumptions, and the pilot would check them.",
      },
    ],
    deckUrl: "/railway-linen-slides.pdf",
  },
];

export type SideProject = {
  id: string;
  title: string;
  tagline: string;
  problem: string;
  numbers: { value: string; label: string }[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  /** A LinkedIn post with a video, for products without a public demo. */
  postUrl?: string;
};

export const sideProjects: SideProject[] = [
  {
    id: "google-pay-trips",
    title: "Google Pay Trips",
    tagline: "A Google Pay concept that sorts trip costs while you pay",
    problem:
      "A group trip leaves a pile of payments to sort out afterwards. In this concept you create a trip and turn on trip mode. You tag each expense at the moment you pay, and the group settles up later. My own concept, not affiliated with Google. All payments are simulated.",
    numbers: [{ value: "0", label: "real payments: every one is simulated" }],
    stack: ["Web app", "Vercel"],
    liveUrl: "https://trip-mode-demo.vercel.app",
  },
  {
    id: "flat-303-pantry",
    title: "Flat 303 Pantry",
    tagline: "One monthly grocery total for flatmates who order on Instamart and Zepto",
    problem:
      "Flatmates order groceries on two apps, and someone has to work out who owes what. Pantry pulls every Instamart and Zepto order into one place, splits it between flatmates and gives one monthly number to enter in Splitwise. It also builds a cart from a list written in plain English. It never pays: checkout stays in the app. The demo uses sample data.",
    numbers: [
      { value: "7 of 12", label: "of our orders were under ₹300" },
      { value: "₹324", label: "in fees over 16 days, before discounts" },
    ],
    stack: ["Claude"],
    liveUrl: "https://claude.ai/artifact/FV5HRnK2pk4XddsbvDNFoM",
  },
  {
    id: "guide-mode",
    title: "Guide Mode for WhatsApp",
    tagline: "A concept for pointing at things on a parent's screen during a video call",
    problem:
      "It's hard to explain an app to a parent when you can't point at their screen. In this concept you can mark, point an arrow at or highlight a button on their screen while you talk. The parent still does every tap. My own concept, not affiliated with WhatsApp or Meta.",
    numbers: [
      { value: "Every tap", label: "stays with the parent" },
      { value: "Off", label: "during payments and one-time passwords" },
    ],
    stack: [],
    postUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7534100358168768512/",
  },
  {
    id: "cook-of-the-house",
    title: "Cook of the House",
    tagline: "A Swiggy Instamart feature concept for the household cook",
    problem:
      "Built for homes where the cook knows what the kitchen needs and the householder places the order. A feature concept, not an official release: both people get the same Instamart-style shop. The householder shops as usual and has a Kitchen tab for the cook. The cook gets a big voice button, seven languages, and the householder's limits. Two phones can share one kitchen through an invite link. Catalogue and prices are samples, and no real order or payment is made.",
    numbers: [
      { value: "7", label: "languages for the cook" },
      { value: "2", label: "phones sharing one kitchen" },
    ],
    stack: ["React Native (Expo)", "Neon Postgres", "Voice input", "Vercel"],
    liveUrl: "https://cook-of-the-house.vercel.app",
  },
  {
    id: "gwalior-sawari",
    title: "Gwalior Sawari",
    tagline: "Request a tempo, auto or e-rickshaw in Gwalior without sharing your number",
    problem:
      "Booking a ride usually means handing over your name and phone number. Riders pick a pickup and a destination from 21 city stops, ride now or later, and drivers see only the passenger count. It has a one-tap call to 112 that works without internet, a place to note the vehicle's number plate, incident reporting, and a driver login. Hindi first, with English.",
    numbers: [
      { value: "21", label: "stops across Gwalior" },
      { value: "112", label: "one-tap emergency call, works offline" },
    ],
    stack: ["Next.js", "TypeScript", "Maps", "Hindi + English"],
    liveUrl: "https://gwalior-sawari.vercel.app",
  },
  {
    id: "chukta",
    title: "Chukta",
    tagline: "Split trip costs with friends as you pay",
    problem:
      "Keeping track of who paid for what on a group trip gets messy. Add what you spent, scan a payment screenshot, and see who pays whom. Friends join the trip through a shared link and pick their name to get in.",
    numbers: [
      { value: "1 link", label: "to join the trip group" },
      { value: "Scan", label: "a payment screenshot to log it" },
    ],
    stack: ["Web app", "Vercel"],
    liveUrl: "https://chukta-trips.vercel.app",
  },
  {
    id: "skillaxy",
    title: "Skillaxy",
    tagline: "Career moves worked out from O*NET and BLS data",
    problem:
      "The first version asked an LLM for career advice, and it invented skills and roles that don't exist. I replaced it with scores computed from O*NET job data and BLS salaries. Pick two careers and it shows how much they overlap and which roles sit between them.",
    numbers: [
      { value: "460+", label: "careers mapped, with BLS salaries" },
      { value: "0", label: "skills written by an LLM" },
    ],
    stack: ["React", "TypeScript", "Supabase", "Python", "O*NET data"],
    liveUrl: "https://galaxy-zeta-brown.vercel.app",
  },
  {
    id: "oauth-setup-guides",
    title: "OAuth Setup Guides",
    tagline: "What it takes to register your own OAuth app",
    problem:
      "Registering an OAuth app can be a 10-minute form or a review that takes weeks, and the answer is scattered across each provider's docs. I built a library of guides, plus a pipeline that researches, drafts and checks a guide for any app you name. Claims it can't verify are marked \"not specified\".",
    numbers: [
      { value: "14", label: "provider guides ready to read" },
      { value: "4", label: "pipeline stages, including a fact check" },
    ],
    stack: ["Next.js", "TypeScript", "Readability", "DuckDuckGo search"],
    githubUrl: "https://github.com/deep195/oauth-setup-guides",
    liveUrl: "https://oauth-setup-guides-one.vercel.app",
  },
  {
    id: "voice-agent",
    title: "Local Voice Agent",
    tagline: "A voice assistant with no API keys and no per-token bill",
    problem:
      "Cloud voice assistants need an API key, an account and a budget per token. This push-to-talk agent runs on a laptop: faster-whisper transcribes, a local Ollama model answers and Kokoro speaks. A dashboard changes pacing, pauses and breath without a restart.",
    numbers: [
      { value: "$0", label: "per-token cost, runs locally" },
      { value: "25+/27", label: "behaviour checks passed in each of 3 eval runs" },
    ],
    stack: ["Python", "faster-whisper", "Ollama", "Kokoro TTS"],
    githubUrl: "https://github.com/deep195/voice-agent",
  },
  {
    id: "project-chat",
    title: "Project Chat",
    tagline: "A Slack mirror that hides sensitive messages from freelancers",
    problem:
      "Sharing a Slack channel with a freelancer shares everything in it, including rates, credentials and client names. This read-only mirror blocks sensitive messages before they publish, holds anything flagged for review, and can send approved messages on to WhatsApp.",
    numbers: [
      { value: "<3s", label: "to verify and acknowledge a Slack event" },
      { value: "4s", label: "feed refresh interval" },
    ],
    stack: ["Next.js", "Supabase", "Slack API", "WhatsApp Cloud API"],
    liveUrl: "https://slack-relay-inky.vercel.app",
  },
  {
    id: "fridge-chef",
    title: "Fridge Chef",
    tagline: "Suggests three recipes from what's in your fridge",
    problem:
      "Type in what's in your fridge and get three recipes, ranked by how few extra ingredients you'd need to buy.",
    numbers: [
      { value: "3", label: "recipes, ranked by fewest extra buys" },
    ],
    stack: ["Lovable", "AI recipe ranking"],
    liveUrl: "https://fridge-chef-ai-05.lovable.app",
  },
];

// Product teardowns and practice case studies from the Notion portfolio:
// scoped exercises (1–2 weeks each), not shipped software, so no GitHub/live
// product link, but real problem statements worth showing, with whatever
// reference link each one has (a deck, or external recognition).
export type Teardown = {
  id: string;
  /** What the link opens. */
  kind: "deck" | "case study";
  name: string;
  category: string;
  problem: string;
  timeToComplete: string;
  link?: string;
};

export const teardowns: Teardown[] = [
  {
    id: "trendtreasure",
    kind: "deck",
    name: "TrendTreasure × Onboarding",
    category: "Teardown, Top 100",
    problem:
      "A personalised onboarding flow for one retail platform serving three different audiences at once: logistics partners (B2B), shoppers (B2C), and store owners (B2B & B2C). UX by Simran Vazirani.",
    timeToComplete: "2 weeks",
    link: "https://www.theproductfolks.com/teardown-winners/simran-vazirani-deepdev-vyas",
  },
  {
    id: "urban-company",
    kind: "case study",
    name: "Urban Company × Cooks",
    category: "Teardown",
    problem:
      "Extending Urban Company into everyday home food: a service for booking a local cook, designed around how people decide what's for dinner.",
    timeToComplete: "2 weeks",
    link: "https://drive.google.com/file/d/19jTpLwNPN-zQK9C7zeA-iOt-aiuUVnn9/view?usp=drive_link",
  },
  {
    id: "zepto",
    kind: "deck",
    name: "Improving Zepto's Retention",
    category: "Teardown",
    problem:
      "A built-in cost-splitting feature for group orders, based on the idea that splitting the bill is what puts people off ordering as a group again.",
    timeToComplete: "1 week",
    link: "https://drive.google.com/file/d/17hrCfHnF5dHpJipDU9yi0l37JOHg1kFL/view?usp=drive_link",
  },
  {
    id: "swiggy",
    kind: "case study",
    name: "Improving Swiggy's Order Volume",
    category: "Teardown",
    problem:
      "Five ideas for getting more orders on Swiggy, scored against each other. AI-powered search came first, so I drew the wireframes for it.",
    timeToComplete: "1 week",
    link: "https://drive.google.com/file/d/11Y15D7ZMug_BMf2AAHA_C4eTS6Q1vXvW/view?usp=drive_link",
  },
  {
    id: "rapido",
    kind: "case study",
    name: "Rapido × Metro",
    category: "Academic",
    problem:
      "The case for selling metro tickets inside the Rapido app, with an estimate of what it could earn and the numbers to judge it by.",
    timeToComplete: "1 week",
    link: "https://drive.google.com/file/d/1UDdrE2UhDQDUx7jmnigkZ_84i7-hmVTj/view",
  },
  {
    id: "makemytrip",
    kind: "case study",
    name: "MakeMyTrip × AI",
    category: "Academic",
    problem:
      "Three ideas for turning more hotel searches into bookings. I picked a search that takes a plain-English request and drew the wireframes.",
    timeToComplete: "1 week",
    link: "https://drive.google.com/file/d/1p43bJsJZH_hUzA0PKpiLNA4I0xUhczWV/view?usp=sharing",
  },
];

/** Decks from The Product Folks' 2024 course. Each link opens the LinkedIn post that holds the deck. */
export const courseDecks = [
  {
    id: "irctc",
    name: "IRCTC onboarding",
    problem: "A shorter sign-up for India's railway booking site, with separate paths for passengers and agents.",
    pages: 9,
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7161067294004060161/",
  },
  {
    id: "whatsapp-payments",
    name: "WhatsApp Payments",
    problem: "Getting to five times as many payments with bill splitting in group chats, scan and pay, and bots.",
    pages: 7,
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7164339076085612544/",
  },
  {
    id: "amazon-prime",
    name: "Amazon Prime",
    problem: "Prime in India next to Netflix, Hotstar and Flipkart Plus, with a cheaper basic plan and a premium one.",
    pages: 12,
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7170156965757640705/",
  },
  {
    id: "linkedin-changes",
    name: "LinkedIn",
    problem: "A check on whether a job's level matches its description, awards for companies and a section for blue-collar jobs.",
    pages: 6,
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7163960648526225410/",
  },
];

export const awards = [
  {
    title: "3rd place",
    name: "Product Folks × Descope hackathon",
    detail: "48 hours, March 2024. Insurjo, an AI insurance concept.",
    action: "See the certificate",
    href: "https://drive.google.com/file/d/1Mq5hQF6aQkkp5v2Jc0Z8MLoTk0Q83Nha/view",
  },
  {
    title: "Top 100",
    name: "Product teardown decks",
    detail: "Picked by The Product Folks.",
    action: "See the deck",
    href: "https://www.theproductfolks.com/teardown-winners/simran-vazirani-deepdev-vyas",
  },
  {
    title: "Team of the Quarter",
    name: "GenAI adoption at Adobe",
    detail: "My team's award, November 2024.",
    action: "See the award",
    href: "https://drive.google.com/file/d/1hvzkDQOVdJUMZFkjAhSz_StAhpzq081Z/view",
  },
];

export const certifications: { name: string; href?: string }[] = [
  { name: "Machine Learning Fundamentals" },
  { name: "Upraised Product Management" },
  {
    name: "Silver IoT Domain Specialist, Level 8",
    href: "https://drive.google.com/file/d/1k0ACjFumnEauGkjzI1bHyXExMktundwM/view",
  },
  { name: "Neural Networks and Deep Learning" },
];

/**
 * The introduction near the top of the page.
 * While this is null, the four career drawings play there.
 * To use a recording: put the files in /public and fill this in, for example
 *   { src: "/intro.mp4", poster: "/intro.webp", captions: "/intro.vtt", text: "Who I am and how I work, in about a minute." }
 * Record sideways (16:9).
 */
export const introVideo: { src: string; poster: string; captions: string; text: string } | null = null;

/**
 * How I approach a problem, in the words of the voice note. While it plays, the line being spoken lights up:
 * `at` is the second each line starts. A new recording needs new lines and times here.
 */
type Line = { at: number; text: string };

export const approach: {
  hello: Line;
  steps: { title: string; lines: Line[]; link?: { label: string; href: string } }[];
  goodbye: Line;
} = {
  hello: { at: 0, text: "Hi, my name is Deepdev Vyas. I am an AI Product Manager at BeGig, and before that I was at Adobe." },
  steps: [
    {
      title: "Start from what people already know",
      lines: [
        {
          at: 8.3,
          text: "Picture a traveller landing in India centuries ago. No shared language, no dictionary, no translation app.",
        },
        { at: 14.4, text: "A local points at a house and says, “Yeh ghar hai.” And he gets it. That means home." },
        {
          at: 20.4,
          text: "Nobody gave him a grammar lesson. He took something he already knew and attached a new word to it.",
        },
        {
          at: 26,
          text: "I treat hard problems the same way. I look for a piece I already understand, and I start there.",
        },
      ],
    },
    {
      title: "Take it piece by piece",
      lines: [
        {
          at: 32.3,
          text: "It's how people buy a house in Bangalore. The full price is terrifying, but one month's EMI, that you can plan for.",
        },
        {
          at: 40.2,
          text: "At BeGig, I scoped a travel operations platform. Five systems, more than 52,000 booking records, five weeks. All at once, that's terrifying too. So we took it piece by piece.",
        },
      ],
      link: { label: "See the travel project", href: "#travel-ops" },
    },
    {
      title: "Find where it broke",
      lines: [
        {
          at: 53.1,
          text: "Some pieces fail. When one does, I ask where it broke: the user, the process or the system. I fix that part and try again.",
        },
      ],
    },
    {
      title: "Measure every round",
      lines: [{ at: 63.4, text: "And I measure every round, because if I can't measure it, I can't improve it." }],
    },
    {
      title: "Explain it simply",
      lines: [
        { at: 68.1, text: "Then I explain it simply, because people won't use what they don't understand." },
        {
          at: 72.5,
          text: "Even Einstein didn't get his Nobel Prize for relativity. People were still arguing about it, so he won for different work. A great answer only counts once people get it.",
        },
      ],
    },
  ],
  goodbye: { at: 83.2, text: "Thanks for listening." },
};

/** The recording that reads the steps above. Set it to null to show the steps without a player. */
export const voiceNote: { src: string; seconds: number } | null = { src: "/voice-note.mp3", seconds: 84 };
