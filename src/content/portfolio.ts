export const site = {
  url: "https://abhinavmaurya.vercel.app",
  name: "Abhinav Maurya",
  title: "Abhinav Maurya | AI Lead, LLM Agents & Document AI",
  description:
    "AI Lead in Noida building LLM agents and Document AI in production. About 4.5 years in machine learning. Open to remote roles; notice ends 30 December 2026.",
  email: "abhinavmaurya747@gmail.com",
  phoneDisplay: "+91 82991 42953",
  phoneTel: "+918299142953",
  location: "Noida, India",
  linkedin: "https://linkedin.com/in/acidentlgenius",
  github: "https://github.com/acidentlgenius",
  orcid: "https://orcid.org/0000-0001-5898-4928",
  noticeEnds: "30 December 2026",
} as const;

export const nav = [
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#research", id: "research", label: "Research" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;

export type Role = {
  title: string;
  org: string;
  place?: string;
  dates: string;
  current?: boolean;
  summary: string;
  bullets: string[];
};

export const roles: Role[] = [
  {
    title: "AI Lead",
    org: "Qualtech Edge",
    place: "Noida",
    dates: "Mar 2026 – Present",
    current: true,
    summary:
      "Qualtech Edge builds miFIN, lending software for banks and NBFCs in India. On top of it, the AI team ships document AI (IRIS), credit-rule checks (Damian), knowledge-base Q&A (Cherie), and text-to-SQL (Atlas). I lead 5 engineers and architected IRIS: in production with 3 BFSI clients (two insurers and a lending NBFC), ~10K loan applications a month, hours of manual review to a verdict in seconds.",
    bullets: [
      "A skill-based ReAct agent (Azure OpenAI, Gemini vision, Azure Document Intelligence) extracts validated data from 16 Indian KYC and financial document types, with dedicated bank-statement parsers for SBI, HDFC, Axis, Kotak, and PNB.",
      "Multi-tenant verification engine isolates each client with Postgres row-level security, shadow-compares rule changes against the legacy engine, and tracks LLM cost per run. Cross-document fraud checks reconcile facts across a loan's files, and a 3-vote self-consistency step stopped classifications from flipping between runs.",
      "Replaced spreadsheet OCR with a sandboxed DuckDB SQL tool the agent queries directly. On large sheets, prompt tokens fell by up to 81% (12.1k to 2.3k) and sessions ran 40× faster (2.9 to 114 per second). It passed a 43-file stress corpus and refused all 22 dangerous queries.",
      "Self-hosted Bonsai 9B, 2-bit quantized, is in production behind FastAPI for short KYC documents, matching GPT-4o mini extraction accuracy with the data kept on Qualtech's own infrastructure.",
      "Load-tested the platform with 122K+ requests. Lightweight endpoints held 730 req/s at 120 ms p95 with zero server errors. Observability is Prometheus, Grafana, and Langfuse, with traces from the API through to the workers.",
      "Built a multi-agent Responsible AI orchestrator. Answers come back with checkable citations or an explicit not-found, behind per-agent tool allow-lists and a human-review hold on financial figures.",
      "Video-KYC liveness (SyncNet, ECAPA-TDNN) runs on GPU workers and checks that the person on camera is the one speaking. Speech-separation preprocessing was cutting SyncNet confidence by up to half (4.74 to 2.39 on the same clip). The fix is in production.",
    ],
  },
  {
    title: "Machine Learning Engineer",
    org: "Tata Consultancy Services",
    dates: "Jul 2022 – Jan 2026",
    summary:
      "Designed and operated LLM systems, retrieval, and the production path around them: APIs, evaluation, cost, and release.",
    bullets: [
      "Owned the design and production deployment of LLM pipelines on AWS Bedrock, supporting 100K+ monthly requests with 99.9% uptime and a 500ms p95 time-to-first-token.",
      "Built end-to-end retrieval-augmented generation systems using embeddings, semantic chunking, ranking, and vector databases, improving answer grounding accuracy by 35% on internal evaluation datasets.",
      "Architected multi-agent workflows with LangChain and LangGraph for tool use, memory, and parallel task execution, reducing complex task completion time by 40%.",
      "Optimized inference with batching, caching, prompt compression, and context-window management, reducing average inference cost by 45% while keeping response quality.",
      "Ran prompt evaluation with A/B tests and offline benchmarks, improving task-level accuracy by 18% and reducing hallucination rates by 30%.",
      "Shipped streaming AI APIs with rate limiting and observability, handling 1K+ concurrent sessions under enterprise security constraints.",
      "Containerized GenAI services with Docker and Kubernetes, and wired CI/CD, monitoring, retraining, and drift detection, cutting release cycles from days to under 1 hour.",
      "Generated SQL from prompts and streamed Redshift results to the UI, reducing manual analysis effort by 60%.",
      "Led ML-driven automation for 4G/5G node deployment in Python and Flask, reducing deployment time from 2 hours to 20 minutes.",
      "Built anomaly detection and resource prediction with scikit-learn, XGBoost, and Isolation Forest, reducing downtime incidents by 22%.",
      "Built cloud orchestration modules supporting 10,000+ virtual instances, improving provisioning efficiency by 30% in multi-tenant environments.",
      "Instrumented monitoring, alerting, and retraining with Prometheus and Grafana, improving reliability SLAs by 25%.",
    ],
  },
  {
    title: "Machine Learning Intern",
    org: "ResoluteAI.in",
    dates: "Jul 2021 – Oct 2021",
    summary: "Early production-style ML work: prediction pipelines and a vision prototype.",
    bullets: [
      "Built end-to-end ML pipelines for analytics and prediction with gradient boosting, reporting an R² of 99.8% and a 60% improvement in analysis efficiency.",
      "Built a computer vision pipeline that generates 3D models from 2D photographs with open-source tools.",
    ],
  },
];

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  kind: "Live product" | "Open source" | "Prototype";
  summary: string;
  points: string[];
  stack: string[];
  links: ProjectLink[];
};

export const featuredProjects: Project[] = [
  {
    name: "ultimateSD",
    kind: "Live product",
    summary:
      "A system design interview platform. Candidates work a real problem, draw the design, and get an AI interviewer that stays with them through the round.",
    points: [
      "87 problems with their own curricula, and 47 in-browser simulations (rate limiting, flash sales, consistent hashing, RAG, and others).",
      "A five-phase session: requirements, high-level design, low-level design, trade-offs, then scalability. LangGraph runs evaluation and Socratic help. Excalidraw is the diagram canvas. Voice routes cover a spoken round.",
      "Progress lives in PostgreSQL. Auth is NextAuth. Razorpay covers India pricing. Shipped on Vercel, with Vitest and Playwright in CI.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "LangGraph",
      "PostgreSQL",
      "Prisma",
      "Excalidraw",
      "Gemini",
      "Razorpay",
    ],
    links: [
      { label: "Live", href: "https://ultimate-sd.vercel.app" },
      { label: "Code", href: "https://github.com/acidentlgenius/ultimateSD" },
    ],
  },
  {
    name: "LoanAgent",
    kind: "Open source",
    summary:
      "A LangGraph loan-application agent. The model collects and checks fields. A deterministic router, not the model, decides the next step.",
    points: [
      "Typed journey state, a hard step guard, and a rule-based router. Verification can interrupt the happy path when a document result lands.",
      "Document work is kicked off in the background so the conversation continues. The worker in the repo returns sample payloads, so the graph can be exercised without a live OCR service.",
      "Gemini does the language. FastAPI and Streamlit are the interfaces. LangSmith tracing is optional.",
    ],
    stack: ["Python", "LangGraph", "LangChain", "Gemini", "FastAPI", "Pydantic", "Streamlit"],
    links: [{ label: "Code", href: "https://github.com/acidentlgenius/LoanAgent" }],
  },
  {
    name: "Prompt Architect",
    kind: "Open source",
    summary:
      "An MCP server that turns a vague coding request into a structured plan before an assistant starts writing code.",
    points: [
      "Exposes architect_prompt and analyze_complexity to Cursor, Windsurf, Cline, and similar clients.",
      "Cloud mode calls Gemini, OpenAI, or Groq. Local mode stays on Ollama so the prompt never leaves the machine.",
    ],
    stack: ["Python", "MCP", "Pydantic", "Gemini", "Ollama"],
    links: [{ label: "Code", href: "https://github.com/acidentlgenius/prompt-architect" }],
  },
  {
    name: "traffic-vision",
    kind: "Prototype",
    summary:
      "A self-correcting detection loop: serve a vision model, notice when the input distribution shifts, retrain, and swap the weights without restarting the process.",
    points: [
      "FastAPI serves YOLOv8 exported to ONNX, with a reload path for a hot swap.",
      "Drift detection wakes an Airflow retrain. DVC versions the data. Prometheus and Grafana sit on the service.",
      "Packaged as Docker Compose. It is a prototype of the production loop, not a deployed traffic system.",
    ],
    stack: ["Python", "YOLOv8", "ONNX", "FastAPI", "Airflow", "DVC", "Docker", "Prometheus"],
    links: [{ label: "Code", href: "https://github.com/acidentlgenius/traffic-vision" }],
  },
];

export const otherProjects: Project[] = [
  {
    name: "Live Health Plus",
    kind: "Live product",
    summary:
      "Outbreak monitoring that pulls public health signals, extracts structured events with Gemini 2.5 Pro, and serves maps and charts from FastAPI.",
    points: [
      "Reported reach: 50k+ articles processed, 10k+ API requests a month, across 200+ countries and 50+ diseases.",
      "PostgreSQL for the normalized records, Milvus for disease metadata, and Google Cloud App Engine for the deploy.",
    ],
    stack: ["Python", "FastAPI", "Gemini", "PostgreSQL", "Milvus", "Google Cloud"],
    links: [{ label: "Live", href: "https://outbreaknow.org/" }],
  },
  {
    name: "Code Smart",
    kind: "Live product",
    summary:
      "A coding assistant for hints, approaches, and solutions, with a web app and a Chrome extension. Built with a team of five.",
    points: [
      "React, TypeScript, and Tailwind on the front. PostgreSQL for the service. Firebase Auth. Razorpay for payments. GPT-4 and Gemini for the assistance.",
      "100+ user logins and 50+ extension users.",
    ],
    stack: ["React", "TypeScript", "PostgreSQL", "Firebase", "Razorpay", "GPT-4", "Gemini"],
    links: [{ label: "Site", href: "https://www.codesmart.in" }],
  },
  {
    name: "Desktop control MCP",
    kind: "Open source",
    summary:
      "An MCP server that gives an agent a screenshot plus mouse and keyboard control on the machine it runs on.",
    points: [
      "Tools cover screen capture, pointer move, click, drag, scroll, and key input. Built with Node.js for local MCP clients.",
    ],
    stack: ["Node.js", "MCP"],
    links: [
      {
        label: "Code",
        href: "https://github.com/acidentlgenius/mcp_watch_screen_and_interact_with_keyboard_mouse",
      },
    ],
  },
  {
    name: "DealerADO",
    kind: "Open source",
    summary:
      "A B2B console for car dealers: API access through a credit wallet, with an admin side for users, services, and transactions.",
    points: ["Next.js on the front, Django REST on the back, PostgreSQL for the ledger and history."],
    stack: ["Next.js", "Django", "PostgreSQL"],
    links: [{ label: "Code", href: "https://github.com/acidentlgenius/DealerADO" }],
  },
];

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "LLMs and agents",
    items: [
      "LangGraph",
      "LangChain",
      "AWS Bedrock",
      "Gemini",
      "MCP",
      "Multi-agent workflows",
      "Prompt evaluation",
      "Tool use and memory",
    ],
  },
  {
    title: "RAG",
    items: [
      "Retrieval-augmented generation",
      "Embeddings",
      "Semantic chunking",
      "Ranking",
      "Vector databases",
      "Milvus",
    ],
  },
  {
    title: "Document AI",
    items: [
      "Document AI in production",
      "Structured extraction flows",
      "Async document pipelines",
      "Verification interrupts",
    ],
  },
  {
    title: "MLOps and deployment",
    items: [
      "Docker",
      "Kubernetes",
      "CI/CD",
      "FastAPI",
      "Airflow",
      "DVC",
      "Prometheus",
      "Grafana",
      "Drift detection",
      "ONNX serving",
    ],
  },
  {
    title: "ML and vision",
    items: [
      "scikit-learn",
      "XGBoost",
      "Isolation Forest",
      "Gradient boosting",
      "YOLOv8",
      "Computer vision",
    ],
  },
  {
    title: "Languages and applications",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "PostgreSQL",
      "Amazon Redshift",
      "Next.js",
      "React",
      "Prisma",
      "Django REST",
    ],
  },
];

export const publication = {
  title: "A Regularization Factor-Based Approach to Anomaly Detection Using Contrastive Learning",
  authors: "Abhinav Maurya, Mainejar Yadav, Geetanjali Yadav, Peehu Saxena, and Saksham Giri",
  venue: "Arabian Journal for Science and Engineering",
  details: "49(3), 3371–3381. Published online 16 June 2023.",
  href: "https://doi.org/10.1007/s13369-023-07959-7",
  doi: "10.1007/s13369-023-07959-7",
  summary:
    "First and corresponding author. The paper adds a regularization factor to contrastive anomaly detection so training does not stall when noisy image features circle a normalized center. Reported AUROC is 98.6% on CIFAR-100 and 97.6% on CIFAR-10.",
} as const;

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Rajkiya Engineering College Sonbhadra",
  dates: "Aug 2018 – Jun 2022",
  place: "Uttar Pradesh, India",
  cgpa: "7.87 / 10",
} as const;

export const earlierNotes = [
  "41st in the Emotion Classification hackathon on HackerEarth, organized by Cogito.",
  "500+ data-structures and algorithms problems across GeeksforGeeks, HackerRank, and LeetCode.",
] as const;
