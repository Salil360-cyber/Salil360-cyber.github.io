/* =========================================================================
   resume.js — single source for the resume.
   Used by:
     • the "View Resume" panel on the site (js/app.js)
     • scripts/build-resume.js, which generates the ATS-friendly
       assets/Salil_Gokhale_AI_Generalist_Resume.docx and .pdf
   Keep the object below valid JSON (double quotes, no trailing commas,
   no comments inside it) so the build script can read it.
   After editing, rebuild the files:  node scripts/build-resume.js
   ========================================================================= */
window.SITE = window.SITE || {};

SITE.resume = {
  "name": "Salil Gokhale",
  "headline": "AI Generalist | AI Research & Applications | Generative AI | Prompt Engineering | AI-Powered Analytics",
  "contact": {
    "location": "Gondia, Maharashtra, India",
    "phone": "+91-7558463422",
    "email": "gokhalesalil28@gmail.com",
    "linkedin": "linkedin.com/in/salil-gokhale-analytics",
    "github": "github.com/Salil360-cyber",
    "portfolio": "salil360-cyber.github.io"
  },
  "summary": "AI Generalist who builds and tests AI-assisted business applications and checks their numbers before trusting them. Certified through the Google AI Professional Certificate and the be10x AI Career Accelerator Program (AI Generalist, Project Management with AI, AI in Healthcare). Built SBMA AI, a published AI data analysis command center, and AirOps Intelligence, a live airline operations dashboard where code calculates every KPI and Gemini only explains them. Pursuing a weekend MBA in Data Science & Business Analytics.",
  "skills": [
    { "label": "AI & Generative AI", "items": ["Generative AI", "Prompt Engineering", "AI Output Verification", "Workflow Automation (Make, n8n)"] },
    { "label": "AI Tools", "items": ["ChatGPT", "Claude", "Gemini", "Google AI Studio", "NotebookLM", "Microsoft Copilot", "Perplexity"] },
    { "label": "Data & Analytics", "items": ["Excel (VBA, PivotTables, AI-assisted formulas)", "SQL (PostgreSQL)", "Power BI", "Tableau", "Python (Pandas)"] },
    { "label": "Web & Deployment (AI-assisted)", "items": ["React", "TypeScript", "Node.js / Express", "HTML", "CSS", "JavaScript", "GitHub"] },
    { "label": "Ways of Working", "items": ["Agile / Scrum basics", "Requirements & user stories", "Process mapping", "Documentation", "Stakeholder communication", "Time management"] }
  ],
  "experience": [
    {
      "title": "BPS Trainee (Corporate Training)",
      "company": "Tata Consultancy Services (TCS)",
      "location": "",
      "dates": "Dec 2025 – Jan 2026 (6 weeks)",
      "bullets": [
        "Cleared the TCS Initial Learning Program (ILP) and was selected for a US investment bank's wealth management account (BFSI), a client-facing role with most of the day on client calls."
      ]
    }
  ],
  "projects": [
    {
      "name": "SBMA AI — AI-Powered Business Intelligence Command Center",
      "context": "Published AI application",
      "date": "2026",
      "bullets": [
        "Built and published an AI data analysis command center (React, TypeScript, Express, Gemini API) where a deterministic engine computes every metric and Gemini only interprets pre-calculated results, so the AI cannot invent numbers.",
        "Delivered data intake, quality scoring, a plain-language query planner, AI Analyst, charts and reports; 11/11 automated diagnostics pass, including an 8,000-row benchmark."
      ]
    },
    {
      "name": "AirOps Intelligence — Airline Operations Analytics Dashboard",
      "context": "Live demo, Google AI Studio",
      "date": "2026",
      "bullets": [
        "Built an airline operations dashboard in Google AI Studio (on-time, delay and route KPIs, AI Copilot, ROI ideas) on 300 synthetic flights: 75.3% on time, two delay reasons behind about two-thirds of delays.",
        "Had the AI-built code audited before publishing: found delay-reason shares adding up to 111% and mismatched KPI bases, fixed both, and added 34 automated checks."
      ]
    },
    {
      "name": "FinPilot AI — AI-Assisted Financial Operations Platform",
      "context": "Portfolio prototype",
      "date": "2026",
      "bullets": [
        "Designed and built a 12-module finance app (invoice OCR, ledger, bank reconciliation, forecasting, reporting) over 12 phases with AI-assisted development; calculations are deterministic and AI commentary is optional.",
        "Added review-and-approve steps so extracted invoices and bank rows never post silently; 285 in-app checks pass when re-run from the source code."
      ]
    },
    {
      "name": "FirstFlight — AI Boarding Assistant for First-Time Flyers",
      "context": "In progress, BA + AI case study",
      "date": "2026",
      "bullets": [
        "Turned my airline survey finding (first-time flyers 24.0% vs 50.6% satisfied) into an AI assistant design: process maps, user stories, prompt library, 54-question AI tool benchmark and SQL analysis of a simulated pilot."
      ]
    }
  ],
  "certifications": [
    {
      "title": "Google AI Professional Certificate",
      "issuer": "Google",
      "date": "Oct 2026",
      "detail": "8-course program: Generative AI, prompt engineering, AI research, AI for data analysis, AI app building, responsible AI. Tools: Gemini, NotebookLM, Google AI Studio.",
      "bullets": []
    },
    {
      "title": "AI Career Accelerator Program: AI Generalist (Certificate of Mastery)",
      "issuer": "be10x",
      "date": "Feb – Aug 2026",
      "detail": "AI product building, AI in data analytics (Excel, Power BI), AI agents, workflow automation (Make, n8n), AI storytelling; plus Project Management with AI (Nov 2026: Agile, Scrum, Kanban, Jira) and Introduction to AI in Healthcare (Dec 2026).",
      "bullets": []
    },
    {
      "title": "Vista Equity Partners AI in Action Job Simulation",
      "issuer": "Forage",
      "date": "Feb 2026",
      "detail": "",
      "bullets": [
        "Used a four-part prompt framework (Ask, Context, Examples, Desired Output) to turn customer NPS feedback into executive-ready insights, improving AI output clarity and relevance by more than 50% through iterative refinement.",
        "Designed and tested GenAI workflows for news aggregation, data reconciliation and insight summarization in ChatGPT and Microsoft Copilot, with checks for accuracy and reliability."
      ]
    }
  ],
  "education": [
    { "degree": "MBA, Data Science and Business Analytics (weekend, online)", "school": "Dr. DY Patil University (Online), Navi Mumbai, Maharashtra", "date": "Aug 2026 – Expected 2028" },
    { "degree": "B.Sc., Microbiology (First Class)", "school": "Dhote Bandhu Science College, Gondia, Maharashtra", "date": "2024" }
  ],
  "languages": ["English", "Hindi", "Marathi", "Gujarati", "Telugu (beginner)", "Kannada (beginner)"],
  "files": {
    "pdf": "assets/Salil_Gokhale_AI_Generalist_Resume.pdf",
    "docx": "assets/Salil_Gokhale_AI_Generalist_Resume.docx"
  }
};
