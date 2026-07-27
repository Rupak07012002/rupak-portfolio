// ──────────────────────────────────────────────────────────────
// Single source of truth for portfolio content.
// Update CONTACT.github + each project.repo once GitHub URLs are known.
// ──────────────────────────────────────────────────────────────

export const CONTACT = {
  name: "Rupak Narayana Sohan",
  role: "Data Scientist & AI Engineer",
  tagline: "Turning complex data into business decisions.",
  location: "United States",
  email: "rupaksohanreddy@gmail.com",
  phone: "+1 (945) 241-5672",
  linkedin: "https://www.linkedin.com/in/rupak-narayana-sohan",
  github: "https://github.com/Rupak07012002",
  resume: "/files/Rupak_Narayana_Sohan_Resume.pdf",
  status: "Open to full-time roles",
};

export const STATS = [
  { value: "3+", label: "Years industry experience" },
  { value: "8", label: "Engineered projects" },
  { value: "2", label: "Peer-reviewed publications" },
  { value: "27.5%", label: "Threat-classification lift" },
];

export const ABOUT = {
  lead: "Business Analytics & AI graduate (Summa Cum Laude) from UT Dallas, building at the intersection of data science, machine learning, and AI-driven automation.",
  body: [
    "I design and ship the full lifecycle — from messy real-world data through ETL pipelines, predictive models, and deep-learning architectures, all the way to deployed, usable products. My work spans cybersecurity analytics, healthcare AI, computer vision, and distributed systems.",
    "I've boosted cyber-threat classification accuracy by 27.5%, automated workflows processing 100k+ records, and published research in IEEE and Springer. I care about the part most projects skip: getting a model out of the notebook and in front of a user.",
  ],
  education: [
    {
      school: "The University of Texas at Dallas",
      degree: "M.S. Business Analytics & Artificial Intelligence",
      detail: "Summa Cum Laude · Beta Gamma Sigma Honor Society",
      period: "2024 — 2026",
    },
    {
      school: "Amrita School of Engineering, Bangalore",
      degree: "B.E. Computer Science",
      detail: "Summa Cum Laude",
      period: "2020 — 2024",
    },
  ],
  certifications: [
    "AWS Certified Cloud Practitioner",
    "AWS Academy Cloud Foundations",
    "Google Analytics",
  ],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    company: "ThIRU Labs Pty. Ltd.",
    role: "Data Engineer",
    period: "May 2025 — Oct 2025",
    location: "Dallas, TX",
    bullets: [
      "Boosted cyber-threat classification accuracy by 27.5% by engineering features and training ML models on data aggregated from 5+ global threat-intelligence sources.",
      "Automated ETL workflows and validation in KNIME, reliably processing security datasets of 100,000+ records.",
      "Built cyber-risk analytics models using the ThIRU Blast Radius framework and R-based statistical techniques to strengthen data governance and security.",
    ],
  },
  {
    company: "Unbox2Learn Pvt. Ltd.",
    role: "Business Analyst",
    period: "Dec 2021 — May 2024",
    location: "Remote",
    bullets: [
      "Optimized operational efficiency by 20% by leading AI-adoption initiatives and building tailored implementation strategies for cross-functional teams.",
      "Integrated AI-driven ideation into a PwC Design Thinking Workshop, accelerating conversion of stakeholder ideas into actionable insights.",
      "Drove stakeholder alignment across design-thinking workshops to develop client-focused AI solutions.",
    ],
  },
  {
    company: "Darena Health",
    role: "Data Analyst",
    period: "Dec 2020 — Nov 2021",
    location: "St. Louis, MO",
    bullets: [
      "Cut provider onboarding and patient-support turnaround from 3–4 days to near-instant by building OpenAI-powered chatbots for service inquiries and specialist recommendations.",
      "Integrated cloud-hosted MeldRx data into conversational AI for context-aware patient and client interactions.",
      "Built and maintained Power BI dashboards tracking provider performance and patient-outcome KPIs for multiple care teams.",
    ],
  },
];

export type Project = {
  slug: string; // matches /public/demos/<slug>.html
  emoji: string;
  title: string;
  subtitle: string;
  category: string;
  tagline: string;
  blurb: string;
  stats: { value: string; label: string }[];
  stack: string[];
  highlights: string[];
  featured?: boolean;
  repo?: string; // overrides CONTACT.github when known
};

export const PROJECTS: Project[] = [
  {
    slug: "docforge",
    emoji: "🤖",
    title: "DocForge",
    subtitle: "Agentic Docs Platform",
    category: "LLM Platform · RAG + Agents",
    tagline:
      "Self-hosted RAG + LangGraph agents that write, review, and keep docs from drifting.",
    blurb:
      "A pnpm + Turborepo monorepo — Next.js 15 web + FastAPI service over Postgres/pgvector + Redis. Hybrid retrieval (pgvector cosine + Postgres full-text, fused with Reciprocal Rank Fusion) feeds three durable LangGraph agents that generate docs, detect drift, and propose updates — every model call routed through a self-hosted LiteLLM proxy and traced in Langfuse.",
    stats: [
      { value: "3", label: "LangGraph agents" },
      { value: "Hybrid", label: "pgvector + FTS + RRF" },
      { value: "3", label: "Models via LiteLLM" },
    ],
    stack: [
      "Next.js 15",
      "FastAPI",
      "Postgres / pgvector",
      "LangGraph",
      "LiteLLM",
      "Langfuse",
      "Celery / Redis",
      "Turborepo",
    ],
    highlights: [
      "Hybrid retrieval over doc chunks — pgvector cosine (HNSW) + Postgres full-text, merged with Reciprocal Rank Fusion, every result carrying a line-level citation.",
      "Three durable LangGraph agents (Generate / DriftDetect / UpdatePropose) checkpointed in Postgres; drift triage runs Haiku first and escalates to Opus only below 0.75 confidence.",
      "An LLM-as-judge eval gate scores faithfulness / coverage / clarity and verifies every claim has a real citation edge — nothing auto-publishes; a human approves in the review queue.",
    ],
    featured: true,
    repo: "https://github.com/Rupak07012002/docforge",
  },
  {
    slug: "ecanet-yolov8",
    emoji: "🛸",
    title: "ECANet-YOLOv8",
    subtitle: "UAV Person Detection",
    category: "Computer Vision",
    tagline:
      "Efficient Channel Attention on YOLOv8x for small-object aerial detection.",
    blurb:
      "Augmented YOLOv8x with Efficient Channel Attention to suppress aerial clutter and amplify person-shaped activations — mAP@0.5 of 0.847 on the Manipal-UAV dataset at 18 FPS.",
    stats: [
      { value: "0.847", label: "mAP@0.5" },
      { value: "88.1%", label: "Precision" },
      { value: "18 FPS", label: "Inference" },
    ],
    stack: ["PyTorch", "YOLOv8x", "ECA Attention", "Ultralytics", "CUDA / T4", "OpenCV"],
    highlights: [
      "Inserted ECA blocks after each C2f block in the backbone — a single 1D conv (k=3) preserving local channel dependency at small scale.",
      "Trained 100 epochs on the Manipal-UAV benchmark; ~54ms/frame end-to-end (48ms model + 4ms NMS).",
      "Publishable research-grade work, directly comparable to published CV literature.",
    ],
    featured: true,
  },
  {
    slug: "lifi",
    emoji: "💡",
    title: "Li-Fi via Arduino",
    subtitle: "Visible-Light Data Link",
    category: "IoT · Published",
    tagline: "Visible-light communication with OOK encoding — IEEE & Springer published.",
    blurb:
      "A working Li-Fi system from first principles: an Android app modulates a phone flashlight at 1 kbps, an LDR decodes the pulses on an Arduino UNO, and the message renders on a 16×2 LCD in real time.",
    stats: [
      { value: "2", label: "Publications" },
      { value: "1 kbps", label: "Data rate" },
      { value: "₹500", label: "Total BOM" },
    ],
    stack: ["Arduino C++", "ATmega328P", "Android", "LDR / OOK", "HD44780 LCD"],
    highlights: [
      "Implemented On-Off Keying at the bit level — timing, threshold detection, and synchronization from scratch.",
      "Spans mobile app, embedded firmware, and analog sensor interfacing in one working system.",
      "Peer-reviewed and accepted at IEEE and Springer conferences (2024).",
    ],
    featured: true,
  },
  {
    slug: "p112-wsn",
    emoji: "📡",
    title: "P112 — Energy-Optimized MAC",
    subtitle: "WSN Protocol for NS-2.35",
    category: "Systems · Research",
    tagline: "Custom MAC layer with Friis PHY adaptation in the NS-2.35 simulator.",
    blurb:
      "Modified NS-2.35 at the C++ source level to eliminate redundant MAC overhead and dynamically adapt transmit power using physics — 23% better energy efficiency and 7.8% higher packet delivery.",
    stats: [
      { value: "+23%", label: "Energy saved" },
      { value: "+7.8%", label: "Packet delivery" },
      { value: "20", label: "Sensor nodes" },
    ],
    stack: ["NS-2.35", "C++", "TCL/OTcl", "IEEE 802.11", "Friis RF Model"],
    highlights: [
      "Edited mac-802_11.cc and wireless_phy.cc directly — skips DIFS when backoff ≥ DIFS interval.",
      "Applied the Friis Free-Space equation for per-distance adaptive transmit power.",
      "Hybrid CSMA/CA + TDMA: priority nodes for emergency traffic, TDMA slots for standard nodes.",
    ],
    featured: true,
  },
  {
    slug: "ml-energy",
    emoji: "🔋",
    title: "ML Energy Predictor",
    subtitle: "End-to-End Flask App",
    category: "Machine Learning",
    tagline: "Decision-tree regression trained on 19,735 sensor readings, deployed live.",
    blurb:
      "A full-stack ML app: a Decision Tree Regressor trained on 19,735 samples (26 features) and served via Flask. Users enter 26 sensor readings and get an instant Wh prediction.",
    stats: [
      { value: "19,735", label: "Training samples" },
      { value: "26", label: "Input features" },
      { value: "4.5 mo", label: "Real-world data" },
    ],
    stack: ["Python", "Flask", "scikit-learn", "pandas", "NumPy", "Jinja2"],
    highlights: [
      "Fits the scaler once at startup and reuses it at inference — the production ML-serving pattern.",
      "Clean separation of model training, data processing, and presentation layers.",
      "Bridges data science and software engineering: a deployed app, not a notebook.",
    ],
    featured: true,
  },
  {
    slug: "distributed-systems",
    emoji: "⚡",
    title: "Distributed Systems Lab",
    subtitle: "RPC + 13 MPI Programs",
    category: "Distributed Computing",
    tagline: "Transparent RPC and high-performance parallel MPI — built from scratch.",
    blurb:
      "A dual-paradigm lab: a Pyro4 RPC calculator where calc.add(x, y) executes on a remote server transparently, plus 13 MPI programs covering point-to-point, collectives, and speedup measurement.",
    stats: [
      { value: "13", label: "MPI programs" },
      { value: "2", label: "Paradigms" },
      { value: "100%", label: "From source" },
    ],
    stack: ["Python 3", "mpi4py", "Pyro4", "OpenMPI", "NumPy"],
    highlights: [
      "Implemented RPC from scratch — serialization, proxy patterns, and network I/O.",
      "13 MPI programs: process topology, deadlock avoidance, and communication patterns.",
      "Measured speedup and efficiency, applying Amdahl's Law in practice.",
    ],
  },
  {
    slug: "bank-network",
    emoji: "🏦",
    title: "4-Floor Bank Network",
    subtitle: "Packet Tracer + Wireshark",
    category: "Computer Networks",
    tagline: "Hierarchical enterprise network with a Python socket transaction layer.",
    blurb:
      "A complete 4-floor corporate bank network: hierarchical switching, inter-floor routing, and a Python TCP socket transaction layer — with the full TCP handshake captured and analyzed in Wireshark.",
    stats: [
      { value: "4", label: "Floors" },
      { value: "16", label: "Devices" },
      { value: "L2–L7", label: "Stack coverage" },
    ],
    stack: ["Cisco Packet Tracer", "Wireshark", "Python Sockets", "IP Routing"],
    highlights: [
      "3-tier topology: core router → multilayer switch → access switch, 12 workstations across 4 subnets.",
      "Python TCP socket client/server simulating bank transfers over port 12345.",
      "Wireshark trace of SYN, SYN-ACK, ACK, PSH/ACK, and FIN teardown.",
    ],
  },
  {
    slug: "eda-energy",
    emoji: "📊",
    title: "Appliance Energy EDA",
    subtitle: "Statistics, Viz & PCA",
    category: "Data Science",
    tagline: "Turned 4.5 months of raw sensor data into a visual story.",
    blurb:
      "A rigorous EDA on 19,735 readings: uncovered a 29% seasonal energy shift, exposed two perfectly correlated noise columns (r=1.0), and used PCA to separate orthogonal variance from collinear features.",
    stats: [
      { value: "19,735", label: "Observations" },
      { value: "32", label: "Features" },
      { value: "29%", label: "Seasonal rise" },
    ],
    stack: ["Python", "pandas", "NumPy", "matplotlib", "seaborn", "scikit-learn"],
    highlights: [
      "Identified rv1/rv2 as identical noise (r=1.0) and explained why they're not signal.",
      "Six chart types, each chosen for a specific analytical question.",
      "Explained PCA's move from diagonal collinear clustering to orthogonal components.",
    ],
  },
  {
    slug: "mystic-aromen",
    emoji: "🍽️",
    title: "Mystic Aromen",
    subtitle: "Full-Stack Food Platform",
    category: "Full-Stack Web",
    tagline: "A multi-cuisine food discovery platform, designed and built solo.",
    blurb:
      "A complete food blog and ordering platform built from scratch — six cuisine categories, recipe browsing, online ordering, and social integration, with a scroll-driven branded narrative.",
    stats: [
      { value: "6", label: "Cuisines" },
      { value: "100%", label: "Custom design" },
      { value: "1", label: "Developer" },
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Responsive", "UX/UI"],
    highlights: [
      "Scroll-driven narrative communicating a real brand identity — no page builders.",
      "Six cuisine categories with consistent recipe templates and an ordering flow.",
      "Concept to shippable product, solo — product thinking plus front-end delivery.",
    ],
  },
];

export type SkillGroup = { label: string; items: string[] };

export const SKILLS: SkillGroup[] = [
  {
    label: "Languages & ML",
    items: ["Python", "SQL", "R", "Java", "TensorFlow", "PyTorch", "scikit-learn", "Ultralytics YOLO", "CNN / RNN", "LLMs / OpenAI"],
  },
  {
    label: "Data & BI",
    items: ["Tableau", "Power BI", "KNIME", "SAS", "ETL / ELT", "Data Warehousing", "Data Modeling", "KPI Design", "A/B Testing"],
  },
  {
    label: "AWS Cloud",
    items: ["SageMaker", "QuickSight", "Redshift", "DynamoDB", "S3", "Lambda", "ECS", "CloudWatch", "IAM"],
  },
  {
    label: "Engineering & Tools",
    items: ["Git", "Agile / Scrum", "JIRA", "MySQL", "MongoDB", "SDLC", "Excel (VBA / Macros)"],
  },
];

export const PUBLICATIONS = [
  {
    title:
      "An Investigation into YOLO-v8 Model Optimization for Small Object Detection in UAVs using Attention Mechanism",
    venue: "Peer-reviewed publication",
    note: "Efficient Channel Attention applied to YOLOv8x for high-altitude aerial detection.",
  },
  {
    title: "Li-Fi Visible-Light Communication using On-Off Keying",
    venue: "IEEE & Springer Conferences · 2024",
    note: "End-to-end visible-light data link demonstrated on commodity hardware.",
  },
];

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];
