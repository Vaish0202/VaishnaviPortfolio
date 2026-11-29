/* ------------------------------------------------------------------
   All site content lives here. Update this file when your CV changes;
   index.html and app.js render everything from it.
------------------------------------------------------------------- */
window.PORTFOLIO = {
  name: "Vaishnavi Likhe",
  headline: "Agentic AI & GenAI engineer",
  roles: [
    "Agentic AI engineer",
    "RAG pipeline builder",
    "Multi-agent systems in LangGraph & MCP",
    "LLM evaluation, from a tester's eye",
  ],
  intro:
    "I design, build and ship production LLM applications: RAG pipelines over enterprise data and multi-agent workflows that plan, call tools, keep state and heal themselves. 2.5+ years at Endava, a testing background that makes evaluation non-negotiable, and two published papers on hybrid ML + LLM systems.",
  status: "Open to AI engineer roles · Pune, open to relocation",
  photo: "assets/hero.webp",
  aboutPhoto: "assets/vaish profile 2.jpeg",
  cv: "assets/Vaishnavi_Likhe_CV.pdf",
  email: "vaishnavilikhe0000@gmail.com",
  links: {
    github: "https://github.com/Vaish0202",
    linkedin: "https://www.linkedin.com/in/vaishnavi-likhe-9b52a022a/",
    leetcode: "https://leetcode.com/Vaish_99/",
  },
  githubUser: "Vaish0202",

  orbit: ["LangGraph", "RAG", "MCP", "pgvector", "FastAPI", "AWS", "XGBoost", "Playwright"],
  marquee: ["LangGraph", "LangChain", "MCP", "OpenAI", "Llama 3.2", "Groq", "pgvector", "ChromaDB", "LangSmith", "n8n", "XGBoost", "PyTorch", "FastAPI", "Spring Boot", "React", "PostgreSQL", "Redis", "Docker", "AWS", "Playwright", "GitLab CI/CD"],

  stats: [
    { value: 2.5, suffix: "+", decimals: 1, label: "years at Endava" },
    { value: 76.7, suffix: "%", decimals: 1, label: "hybrid ML+LLM accuracy, up from 60%" },
    { value: 2, label: "research preprints" },
    { value: 3, label: "cloud & GenAI certifications" },
  ],

  about: {
    paragraphs: [
      "I started as a developer intern during GalaxE's move into Endava, spent time as a hands-on tester across functional, API and automation work, and grew into building the AI systems QA teams now use.",
      "That path is why I build agents the way I do: plan, act, check, recover. Every workflow I ship has validation, approval gates and a way to measure whether the model actually helped.",
    ],
    facts: [
      { k: "Based in", v: "Pune, open to relocation" },
      { k: "Focus", v: "Agents, RAG, LLM evaluation" },
      { k: "Languages", v: "English, Hindi, Marathi" },
      { k: "Currently", v: "Looking for AI engineer roles" },
    ],
  },

  capabilities: [
    { title: "Agentic workflows", text: "State machines with approval gates, retries and resumable runs, not one-shot prompts.", tools: ["LangGraph", "LangChain", "n8n", "MCP"] },
    { title: "Retrieval & LLM engineering", text: "Grounding models in a team's own standards, with structured outputs and safe fallbacks.", tools: ["RAG", "pgvector", "ChromaDB", "OpenAI", "Llama 3.2"] },
    { title: "Applied ML", text: "Picking the right model for the job and measuring it honestly.", tools: ["XGBoost", "scikit-learn", "Feature engineering", "Cohen's Kappa"] },
    { title: "Backend & product", text: "APIs, persistence and interfaces that make AI usable by real teams.", tools: ["FastAPI", "Spring Boot", "PostgreSQL", "React", "Docker", "AWS"] },
    { title: "Quality engineering", text: "Years in testing mean validation and evaluation are built in from the start.", tools: ["Playwright", "Selenium", "Cypress", "pytest"] },
  ],

  experience: [
    {
      role: "Software Tester (Agentic AI / GenAI)",
      org: "Endava Solutions, Bangalore (formerly GalaxE Solutions)",
      dates: "Aug 2024 – Sep 2026",
      points: [
        "Designed, built and deployed LLM-powered multi-agent systems in Python for enterprise QA teams, turning loosely defined stakeholder needs into production designs with automated evaluation metrics and human-in-the-loop review.",
        "Built RAG pipelines (OpenAI embeddings, pgvector, ChromaDB, semantic search) over Jira user stories, repository metadata and test assets to ground agent output and reuse existing code.",
        "Added production governance and observability: output validation, approval gates, token and cost tracking, artifact auditing.",
        "Functional, API, database and automation testing with Selenium, Playwright, REST Assured and Cypress; that hands-on QA knowledge shaped the AI tools above.",
      ],
    },
    {
      role: "Associate Developer (Intern)",
      org: "Endava Solutions",
      dates: "Jan 2024 – Jul 2024",
      points: ["Joined development during GalaxE Solutions' acquisition by Endava, then converted to a full-time role."],
    },
  ],

  /* tags drive the project filter; run drives the live agent trace */
  projects: [
    {
      id: "automation",
      title: "AI-Powered Test Automation Platform",
      short: "Test automation",
      context: "Endava · Jan–May 2026",
      summary: "A multi-agent platform that takes a Jira story to reviewed Playwright automation, with people approving at the key steps.",
      points: [
        "Agents analyse requirements, plan test design, retrieve reusable assets via RAG and semantic search, and generate Playwright code through MCP tool calling.",
        "Shipped as a full-stack product (FastAPI, React, PostgreSQL) used by QA teams, with approval gates, output validation and GitLab CI/CD releases.",
      ],
      stack: ["LangGraph", "OpenAI", "MCP", "pgvector", "FastAPI", "React", "PostgreSQL"],
      tags: ["Agentic", "RAG", "Full-stack"],
      pipeline: ["Jira story", "Plan", "Retrieve", "Generate", "Validate", "Approve"],
      run: [
        ["read_story", "QA-482 · promo code applies at checkout", 0.4],
        ["plan_tests", "5 scenarios planned, 2 edge cases", 1.2],
        ["retrieve", "RAG · 3 page objects reused from pgvector", 0.6],
        ["generate", "Playwright spec written via MCP tool call", 3.1],
        ["validate", "schema ok · lint ok · no duplicated steps", 0.5],
        ["execute", "1 failed · locator #promo-input not found", 4.2, "fail"],
        ["heal", "failure classified as locator drift, repaired", 1.4, "heal"],
        ["execute", "5 / 5 passed", 3.9],
        ["approve", "waiting for a human reviewer", null, "wait"],
      ],
    },
    {
      id: "migration",
      title: "AI-Assisted Framework Migration Platform",
      short: "Framework migration",
      context: "Endava · May–Sep 2026",
      summary: "Migrates Selenium/Cucumber (Java) and Cypress suites to Playwright frameworks that actually run.",
      points: [
        "Repository parsing into intermediate representations and dependency graphs, with deterministic task planning.",
        "LangGraph code-generation agents with Redis-backed state, ChromaDB retrieval and target-framework validation.",
        "Self-healing loops run generated code in isolated Docker sandboxes, classify failures, apply deterministic or LLM repairs and verify with full regression runs.",
      ],
      stack: ["LangGraph", "OpenAI", "ChromaDB", "Redis", "Docker"],
      tags: ["Agentic", "RAG"],
      pipeline: ["Parse repo", "Plan", "Generate", "Run in sandbox", "Heal", "Regress"],
      run: [
        ["parse_repo", "Selenium/Cucumber suite → intermediate representation", 2.8],
        ["dep_graph", "page objects, steps and hooks linked", 0.9],
        ["plan", "deterministic task order", 0.3],
        ["retrieve", "ChromaDB · Playwright target patterns", 0.5],
        ["generate", "LangGraph agents · state in Redis", 6.4],
        ["sandbox_run", "Docker · 3 failures · missing async wait", 12.1, "fail"],
        ["heal", "2 deterministic fixes, 1 LLM-assisted repair", 3.3, "heal"],
        ["regression", "full suite green", 14.8],
        ["report", "migration report ready for review", null, "wait"],
      ],
    },
    {
      id: "qa-assistant",
      title: "QA Assistant: hybrid ML + LLM multi-agent system",
      short: "QA Assistant",
      context: "Personal project · 2026 · published",
      summary: "Decides whether a failing test is an application bug or a test-code problem, then drafts the Jira ticket or the fix.",
      points: [
        "Five LangGraph agents orchestrate an XGBoost classifier (52 engineered features, <1 ms inference) and Llama 3.2 (Ollama locally, Groq API in deployment).",
        "Accuracy rose from a 60% LLM-only baseline to 76.7% with the hybrid pipeline. A follow-up study found XGBoost at 90% on Selenium vs 33% on API tests, so model choice is now framework-aware.",
      ],
      stack: ["LangGraph", "XGBoost", "Llama 3.2", "Groq", "FastAPI", "React"],
      tags: ["Agentic", "ML", "Full-stack"],
      pipeline: ["Failure log", "Features", "XGBoost", "Llama 3.2", "Human check", "Jira"],
      run: [
        ["ingest", "failed test · stack trace and logs", 0.1],
        ["features", "52 engineered features extracted", 0.2],
        ["classify", "XGBoost · app bug · under 1 ms", 0.001],
        ["explain", "Llama 3.2 drafts root cause and repro steps", 2.6],
        ["validate", "ticket fields checked against schema", 0.1],
        ["review", "waiting for a human before Jira is touched", null, "wait"],
      ],
      links: [
        { label: "Code", href: "https://github.com/Vaish0202/qa-assistant" },
        { label: "Paper", href: "https://doi.org/10.5281/zenodo.22793445" },
      ],
    },
    {
      title: "RAG-Based Test Generation Agent",
      context: "Endava · Nov–Dec 2025",
      summary: "An n8n AI-agent workflow that converts Excel test cases into Cypress + TypeScript code without duplicating logic.",
      points: ["RAG over existing specs and page objects so generated tests reuse what the team already has."],
      stack: ["n8n AI Agent", "OpenAI embeddings", "Vector store", "Cypress", "TypeScript"],
      tags: ["RAG", "Agentic"],
      pipeline: ["Excel cases", "Embed", "Retrieve specs", "Generate", "Cypress"],
    },
    {
      title: "BEE: consent-based banking platform",
      context: "Personal project · 2024 – 2026",
      summary: "Java/Spring Boot microservices with an ML fraud-scoring service and an admin dashboard for operations users.",
      points: ["Spring Cloud Gateway, JWT and RBAC across services; XGBoost / Random Forest fraud scoring on transaction data; React admin dashboard."],
      stack: ["Java", "Spring Boot", "Spring Cloud Gateway", "XGBoost", "React"],
      tags: ["ML", "Full-stack"],
      links: [{ label: "Code", href: "https://github.com/Vaish0202/bee-banking" }],
    },
  ],

  research: [
    {
      title: "QA Assistant: An Agentic AI System for Intelligent Test Failure Classification and Automated Bug Diagnosis",
      date: "Sep 2026",
      venue: "Zenodo preprint",
      doi: "10.5281/zenodo.22793445",
      finding: "A hybrid XGBoost + Llama 3.2 system reaches 76.7% accuracy on 30 labelled test failures, against a 60% LLM-only baseline.",
    },
    {
      title: "When to Use ML, LLM, or Hybrid Approaches for Software Test Failure Classification: A Framework-Aware Comparative Study",
      date: "Sep 2026",
      venue: "Zenodo preprint",
      doi: "10.5281/zenodo.22902516",
      finding: "Pure ML, pure LLM and hybrid pipelines compared across four testing frameworks: no single method wins everywhere.",
    },
  ],

  skills: [
    { group: "GenAI & RAG", items: ["RAG pipelines", "Embeddings", "pgvector", "ChromaDB", "Semantic search", "OpenAI API", "Groq API", "Llama 3.2 (Ollama)", "Structured outputs", "LangSmith", "Prompt engineering", "LLM evaluation"] },
    { group: "Agentic AI", items: ["LangGraph", "LangChain", "Multi-agent orchestration", "Planning", "Tool calling", "MCP", "Agent state & memory", "Self-healing loops", "Human-in-the-loop", "n8n AI agents"] },
    { group: "ML & data", items: ["PyTorch", "scikit-learn", "XGBoost", "Random Forest", "Pandas", "NumPy", "Feature engineering", "Statistical evaluation", "Hybrid ML+LLM"] },
    { group: "Backend", items: ["Python", "Java", "SQL", "TypeScript", "FastAPI", "Spring Boot", "Microservices", "JWT/RBAC", "PostgreSQL", "Redis", "DynamoDB"] },
    { group: "Cloud & MLOps", items: ["AWS EC2, S3, Lambda", "Docker", "Git", "GitLab CI/CD", "Token & cost tracking"] },
    { group: "Frontend & testing", items: ["React", "Vite", "Tailwind CSS", "Playwright", "Selenium", "Cypress", "REST Assured", "pytest"] },
    { group: "AI-assisted dev", items: ["Claude Code", "Cursor", "GitHub Copilot", "AI code review", "AI test generation"] },
  ],

  /* Add href: "<your Credly link>" to show a Verify link,
     or img: "assets/<badge>.png" once you download the official badge images. */
  certifications: [
    { name: "Generative AI Engineer Associate", issuer: "Databricks", year: "2026", short: "GenAI" },
    { name: "Certified AI Practitioner", issuer: "AWS", year: "2026", short: "AI" },
    { name: "Certified Cloud Practitioner", issuer: "AWS", year: "2026", short: "CLF" },
  ],
  badges: [
    { name: "AWS Academy Graduate: Cloud Practitioner", img: "assets/img/badge-aws-academy-cp.webp", href: "https://www.credly.com/badges/f929ead2-bbfe-4771-b5d3-a9b1ba2855b2/linked_in_profile" },
    { name: "AWS Academy Graduate: Cloud Architecting", img: "assets/img/badge-aws-academy-arch.webp", href: "https://www.credly.com/badges/20f2ca09-4166-4fce-a3d2-ce44b107a4e2/public_url" },
    { name: "Cisco Networking Essentials", img: "assets/img/badge-cisco-net.webp", href: "https://www.credly.com/badges/b57aee02-3e4f-4432-ab2b-decc15e9e0f9/linked_in_profile" },
    { name: "Google Cloud Career Readiness", img: "assets/img/badge-gcp-readiness.webp", href: "https://www.cloudskillsboost.google/public_profiles/2417acb5-5c84-4d19-a963-b77b5262a05c" },
  ],

  education: {
    degree: "B.Tech, Computer Science & Engineering",
    school: "MIT Academy of Engineering (MITAOE), Alandi, Pune",
    dates: "2020 – 2024",
    img: "assets/img/mitaoe.webp",
    notes: ["CGPA 8.4 / 10", "Minor in Cloud Computing", "Kiran Girls Scholarship, Persistent Foundation", "Veritas Cloud Hackathon finalist"],
    earlier: [
      { name: "Bharat New English School & Jr College, Pune", result: "HSC 84%" },
      { name: "Navin Madhyamik Vidyalaya, Markal, Pune", result: "SSC 92%" },
    ],
  },

  hobbies: [
    { name: "Reading", img: "assets/img/reading.webp" },
    { name: "Cooking", img: "assets/img/cooking.webp" },
    { name: "Sketching", img: "assets/img/sketching.webp" },
    { name: "Music", img: "assets/img/music.webp" },
  ],
};
