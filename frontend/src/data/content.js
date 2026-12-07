export const OWNER = "Richard Anthony Spencer Best";
export const EMAIL = "richardanthonyspencer@gmail.com";

export const ROLES = [
  "AI & Automation",
  "Agentic AI & Workflow Design",
  "Prompt Engineering",
  "Data Analysis & Decision Support",
  "AI Governance, Risk & Cybersecurity",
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
    "I'm Richard Anthony Spencer Best, an AI and automation practitioner. I focus on practical uses of AI, automation and structured problem-solving. This portfolio brings together projects and initiatives across agentic AI, workflow design and responsible technology.",
    "My interests and project work span agentic AI, prompt engineering, data analysis, cybersecurity and governance, risk & compliance (GRC). I pay particular attention to how systems are bounded, evaluated and kept accountable.",
    "My approach is practical and people-centred: define the problem, make the workflow understandable, keep appropriate human oversight, and be clear about what a system can and cannot do.",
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
      "A people-first AI initiative exploring practical support for charities, NGOs, social enterprises, education and communities, with human oversight built into the approach.",
    detail:
      "Agentic Angels brings together ideas for knowledge support, opportunity research, data quality and reporting, social enterprise support, and policy and safeguarding assistance. The guiding principles are safe AI use, human oversight, accessible learning and practical impact.",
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
      "A business decision-support project focused on reviewing company data, identifying growth signals and presenting possible next steps.",
    detail:
      "DecisionIQ is conceived as a structured way to examine business performance data and help identify areas that may need attention.",
    featured: false,
  },
  {
    id: "agentic-commons",
    name: "Agentic Commons",
    tag: "AI Agents · Governance",
    accent: "#00f0ff",
    short:
      "An exploration of shared principles and foundations for agentic AI that developers, agents and governance teams can work from.",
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
      "An agent concept exploring how a buyer–seller conversation could adapt as requirements, context and constraints change.",
    detail:
      "The concept examines negotiation workflows, changing requirements and the need for clear boundaries and human review.",
    featured: false,
  },
  {
    id: "rate-compass",
    name: "Rate Compass Guesthouse Pricing Tool",
    tag: "Data Analysis · Automation",
    accent: "#f59e0b",
    short:
      "A pricing decision-support project for guesthouses, focused on helping operators think through rates and changing market conditions.",
    detail:
      "Rate Compass explores how data and simple automation could support more consistent guesthouse pricing decisions.",
    featured: false,
  },
];
