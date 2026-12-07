export const OWNER = "Richard Anthony Spencer Best";
export const EMAIL = "richardanthonyspencer@gmail.com";

export const ROLES = [
  "AI & Automation Practitioner",
  "AI Agent Developer",
  "Prompt Engineer",
  "Data Analyst",
  "Cybersecurity & GRC",
];

export const IMAGES = {
  wordmark:
    "https://customer-assets-39nsmqrw.emergentagent.net/job_9cb9b0d1-13f8-48fa-b02f-c9f325b17147/artifacts/6605a1a93e0d8cf6_agentic%20angels%20image.png",
  impact:
    "https://customer-assets-39nsmqrw.emergentagent.net/job_9cb9b0d1-13f8-48fa-b02f-c9f325b17147/artifacts/e8583d56613ce70b_Agentic%20Angels_%20AI%20for%20Impact.png",
  control:
    "https://customer-assets-39nsmqrw.emergentagent.net/job_9cb9b0d1-13f8-48fa-b02f-c9f325b17147/artifacts/44f5e3e6c3c50365_Agentic%20Angels_%20AI%20Under%20Control.png",
};

export const NAV_LINKS = [
  { label: "Home", hash: "#home", id: "navbar-link-home" },
  { label: "Profile", hash: "#profile", id: "navbar-link-profile" },
  { label: "Skills", hash: "#skills", id: "navbar-link-skills" },
  { label: "Projects", hash: "#projects", id: "navbar-link-projects" },
  { label: "Contact", hash: "#contact", id: "navbar-link-contact" },
];

export const MARQUEE_ITEMS = [
  "AI Agents",
  "Automation",
  "Prompt Engineering",
  "Data Analysis",
  "Cybersecurity",
  "Governance · Risk · Compliance",
  "Human Oversight",
  "Turning Complexity Into Clarity",
];

export const PROFILE = {
  paragraphs: [
    "I'm Richard Anthony Spencer Best, an AI and automation practitioner. I build and work with AI agents end to end — from prompt design through to deployed, monitored systems that do real work.",
    "My practice spans five connected disciplines: agentic AI development, prompt engineering, data analysis, cybersecurity and governance, risk & compliance (GRC) thinking that keeps autonomous systems accountable.",
    "The approach behind my work is simple: capable AI agents, paired with human oversight. Automation earns its place when people stay firmly in control.",
  ],
  pillars: [
    {
      n: "01",
      title: "AI Agent Development",
      body: "Designing and building AI agents that take on real tasks — with boundaries, monitoring and human oversight built in from the start.",
    },
    {
      n: "02",
      title: "Prompt Engineering",
      body: "Structured, tested prompting that makes language models reliable: clear instructions, safe use, repeatable outputs.",
    },
    {
      n: "03",
      title: "Data Analysis",
      body: "Turning raw data into decisions — analysis, reporting and data quality work that people can act on with confidence.",
    },
    {
      n: "04",
      title: "Cybersecurity & GRC",
      body: "Governance, risk and compliance experience applied to AI: knowing what agents may touch, what they must never do, and how to prove it.",
    },
  ],
};

export const SKILL_GROUPS = [
  {
    color: "#2979ff",
    domain: "AI Agents & Automation",
    items: [
      "Agent design & orchestration",
      "Task automation workflows",
      "Human-in-the-loop oversight",
      "Agent monitoring & boundaries",
    ],
  },
  {
    color: "#f59e0b",
    domain: "Prompt Engineering",
    items: [
      "Prompt architecture & structure",
      "Iterative testing & refinement",
      "Structured, reliable outputs",
      "Safe LLM use",
    ],
  },
  {
    color: "#00f0ff",
    domain: "Data Analysis",
    items: [
      "Analysis & reporting",
      "Data quality review",
      "Decision support",
      "Dashboards & visualisation",
    ],
  },
  {
    color: "#10b981",
    domain: "Cybersecurity & GRC",
    items: [
      "Governance, risk & compliance",
      "AI risk awareness",
      "Access & control boundaries",
      "Safeguarding & policy support",
    ],
  },
];

export const PROJECTS = [
  {
    id: "agentic-angels",
    name: "Agentic Angels",
    tag: "AI Agents · Human Oversight",
    accent: "#f59e0b",
    short:
      "An AI initiative for philanthropic thinkers — charities, NGOs, social enterprises, education and communities. Practical AI agents paired with human oversight, turning complexity into clarity.",
    detail:
      "Agentic Angels pairs practical, people-first AI agents with human oversight. Its solutions span a knowledge assistant, opportunity research, data quality & reporting, social enterprise support, and a policy & safeguarding assistant — built on safe LLM use, simple learning and sustainable impact. The core is open source, with optional professional support for teams that need more.",
    featured: true,
    gallery: [
      { src: IMAGES.wordmark, label: "01 — Brand mark" },
      { src: IMAGES.impact, label: "02 — AI for Impact" },
      { src: IMAGES.control, label: "03 — AI Under Control" },
    ],
  },
  {
    id: "decisioniq",
    name: "DecisionIQ Business Growth Scanner",
    tag: "Data Analysis",
    accent: "#2979ff",
    short:
      "A scanning tool that turns business data into growth decisions — surfacing the signals that matter and the actions that follow.",
    detail:
      "DecisionIQ scans a business's own numbers and lays out where growth is coming from and where it is stalling — a decision-support scanner built on data analysis.",
    featured: false,
  },
  {
    id: "agentic-commons",
    name: "Agentic Commons",
    tag: "AI Agents · Governance",
    accent: "#00f0ff",
    short:
      "A shared foundation for agentic AI — common ground that agents and the people governing them can both work from.",
    detail:
      "Agentic Commons explores shared foundations for agentic AI: common ground that agents, developers and the people governing them can all build on.",
    featured: false,
  },
  {
    id: "adaptive-buyer-seller-agent",
    name: "Adaptive Buyer-Seller Agent",
    tag: "AI Agents",
    accent: "#2979ff",
    short:
      "An adaptive agent that models the buyer–seller conversation — adjusting its approach as terms, context and constraints change.",
    detail:
      "The Adaptive Buyer-Seller Agent models the buyer–seller conversation and adapts as terms, context and constraints change — negotiation-shaped automation with guardrails.",
    featured: false,
  },
  {
    id: "rate-compass",
    name: "Rate Compass Guesthouse Pricing Tool",
    tag: "Data Analysis · Automation",
    accent: "#f59e0b",
    short:
      "A pricing tool for guesthouses — a compass for rate decisions, pointing at the right price at the right time.",
    detail:
      "Rate Compass is a pricing tool for guesthouses: a compass for rate decisions that points at the right price at the right time, built on data analysis and automation.",
    featured: false,
  },
];
