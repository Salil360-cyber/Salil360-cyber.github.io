/* =========================================================================
   projects.js — AI Projects & Experiments, plus detailed Case Studies.

   status (shown as a pill; grouped for the filter chips):
     "Live" | "Published" | "Completed" → Built
     "Prototype" | "In development"    → In progress
     "Experiment"                    → Experiments
     "Planned"                       → hidden from visitors (grid, search, topic
                                       counts, AI Desk) unless SITE.showPlannedProjects
   links: only REAL destinations. Every field is optional; a button appears
   only when its value is set. Never add placeholder or "#" links.
     github      repository URL
     demo        live demo URL
     caseStudy   slug of a case study below
     internal    { label, href } for an in-page destination (e.g. "#desk")
   evidence:    short factual proof points shown in the project detail
   screenshots: [{ src, alt, caption, width?, height? }] — real images in /assets only
   featured:    true on ONE real project shows it in the Featured AI Work slot
   Open a project's detail at  yoursite.com/#project-<slug>
   ========================================================================= */
window.SITE = window.SITE || {};

SITE.showPlannedProjects = false;

SITE.projects = [
  {
    slug: "corporate-data-analyzer",
    name: "AI-Powered Corporate Data Analyzer",
    status: "Completed",
    tagline: "No-code desktop data analysis app · guided course project",
    problem: "Non-technical users need to analyze data and create charts without writing code.",
    solution: "Built a no-code desktop app in Python that analyzes data, creates charts and exports to Excel, CSV and PNG, using prompt engineering and AI-assisted coding.",
    ai: ["AI-assisted development (prompt engineering)"],
    role: "Built as a guided course project: followed the course steps, using prompt engineering and AI-assisted coding to build and test the app",
    outcome: "Packaged as a standalone executable, with export to Excel, CSV and PNG.",
    evidence: [
      "Desktop interface in Tkinter; data handling in Pandas; charts in Matplotlib",
      "Exports results to Excel, CSV and PNG",
      "Packaged as a standalone executable"
    ],
    tools: ["Python", "Pandas", "Tkinter", "Matplotlib"],
    links: { github: null, demo: null },
    screenshots: [],
    topics: ["business", "tools", "ai"]
  },
  {
    slug: "sbma-ai",
    name: "SBMA AI — AI-Powered Business Intelligence Command Center",
    status: "Published",
    featured: true,
    date: "2026",
    tagline: "Published · functional AI data analysis and decision-support application",
    problem: "AI chat tools often approximate or invent numbers when asked to calculate over spreadsheet data, and sending whole files to an AI model exposes raw records.",
    solution: "Built an AI-powered data analysis command center: CSV, Excel and JSON intake, data profiling, data quality scoring, a query planner that turns plain-language questions into exact calculations, an AI Analyst, grounded AI insights, interactive charts, executive reports, workflows, alerts and system monitoring.",
    featuredSummary: "A published AI data analysis and decision-support command center. A deterministic TypeScript engine computes every number; Gemini only interprets the pre-calculated results.",
    ai: ["Gemini (narrative insights from pre-calculated results, via a server-side proxy)", "AI-assisted development"],
    role: "Directed the product concept, designed the workflow and analytical experience, built and tested the application, evaluated AI behavior and iterated, using AI tools for development assistance",
    outcome: "Published and deployed as a functional AI application. It runs in memory for a single user and is a portfolio and demonstration project, not a commercial product.",
    evidence: [
      "Deterministic analytics + AI-assisted interpretation: a TypeScript engine computes every count, rate, average and grouping; Gemini only writes the narrative from those results",
      "Query planner maps plain-language questions to exact measures, filters and groupings, and stops ID columns from being summed or averaged",
      "Automated diagnostics: 11/11 self-tests pass, runnable in the app's System Monitor, including an 8-metric benchmark over an 8,000-row aviation dataset",
      "Group-by reconciliation: flight distance by status (5,510,208 + 2,581,318 + 141,757 km) matches the 8,233,283 km total exactly",
      "AI fallback: up to 3 retries with backoff and a backup Gemini model; if AI is unavailable, the deterministic results stay on screen with a clear notice",
      "Security: Gemini API key kept server-side behind an Express proxy; raw data rows are never sent to Gemini; 20 MB request limit; no eval() or unsafe HTML injection",
      "TypeScript check passes with 0 errors and the production build succeeds"
    ],
    tools: ["React", "TypeScript", "Tailwind CSS", "Vite", "Node.js / Express", "Gemini API", "PapaParse", "SheetJS", "Google Cloud Run"],
    links: { github: "https://github.com/Salil360-cyber/SBMA-COMMAND-ZONE", demo: null, caseStudy: "case-sbma" }, // demo: add the final SBMA Command Zone URL once it is set
    screenshots: [
      {
        src: "assets/sbma-command-center.jpg",
        width: 1600, height: 766,
        alt: "SBMA AI Command Center showing a Hospital Emergency Room dataset with data quality, AI insight and KPI cards, and a sidebar for data intake, data quality, AI insights, visualizations, reports, workflows, alerts and system monitoring.",
        caption: "Command Center · Hospital Emergency Room Operations dataset loaded"
      }
    ],
    topics: ["business", "tools", "genai"]
  },
  {
    slug: "brandforge-ai",
    name: "BrandForge AI",
    status: "Completed",
    date: "2026",
    tagline: "9-step pipeline · 3-tier AI fallback · ₹0 running cost",
    featuredSummary: "An AI brand identity studio that turns a business idea into a complete brand kit in minutes, built 100% on free-tier AI.",
    problem: "Building a brand identity takes weeks and costs thousands at an agency, and the original course workflow needed 6+ separate tools.",
    solution: "An AI brand identity studio that turns a business idea into a complete brand kit in minutes, built 100% on free-tier AI.",
    ai: ["Gemini API (free tier)", "Prompt engineering", "Google AI Studio (Build mode)"],
    role: "Solo builder: product idea, prompt design, architecture decisions, testing and iteration",
    outcome: "A 9-step app: brief, names, palette, logo, mockups, motion reel, content calendar, landing page and a downloadable brand kit. Built and bug-fixed over 2 days.",
    evidence: [
      "9-step flow from a short brief to PDF guidelines and a ZIP of all assets",
      "3-tier image fallback: Gemini → Pollinations.ai → rendered SVG mockups, with a badge showing the source",
      "Runs on free-tier AI only (₹0 running cost); quota errors are caught and switched to a backup",
      "Step 6 is a browser-rendered Motion Reel (HTML Canvas + MediaRecorder), not AI-generated video"
    ],
    tools: ["Gemini API", "Prompt Engineering", "Google AI Studio", "React", "TypeScript", "Canvas API"],
    links: { github: null, demo: null, caseStudy: "case-brandforge" }, // demo: add the Google AI Studio share link
    screenshots: [
      {
        src: "assets/brandforge/03-names.jpg",
        width: 1600, height: 703,
        alt: "BrandForge AI Step 2, Curated Brand Names: six AI-suggested names with taglines and strategic rationale, Jolly Beans Coffee selected.",
        caption: "Step 2 · Brand Names for the Jolly Beans Coffee preset"
      }
    ],
    topics: ["creativity", "genai", "tools"]
  },
  {
    slug: "recondesk",
    name: "ReconDesk — AI-Assisted Daily Reconciliation Check",
    status: "Completed",
    date: "2026",
    tagline: "244 records checked · 35/35 breaks found · 0 false alerts",
    featuredSummary: "A daily reconciliation check that finds every mismatch between a bank's records and the custodian's records, and tells the team what to fix first.",
    problem: "Banks compare their internal records with the custodian's every day. Any mismatch (a \"break\") can mean missing money or a wrong client report, and checking thousands of lines by hand is slow and error-prone.",
    solution: "A daily reconciliation check that finds every mismatch between a bank's records and the custodian's records, and tells the team what to fix first.",
    ai: ["Gemini, then Claude (code and review)", "AI explains breaks in clearer words; matching uses fixed rules"],
    role: "Decided what the tool had to check, directed the AI and tested every result before accepting it",
    outcome: "Checks 199 cash movements and 45 share positions, sorts 35 breaks by age and priority, and produces an Excel report with a daily sign-off checklist. Synthetic data.",
    evidence: [
      "An AI review flagged a 3% tolerance in the first version; checked on test data with known answers, 10 of 20 test breaks were being marked as matched (83.3% reported vs 66.7% real)",
      "Rebuilt with a near-zero tolerance (0.01, rounding only) and automated tests so the problem can't come back",
      "Test data contains 35 breaks added on purpose: automated tests confirm all 35 are found with the right type and cause, and 0 false alerts",
      "AI is used only to explain breaks; the matching uses fixed rules, so results are repeatable and easy to audit"
    ],
    tools: ["Python", "Excel", "Claude", "Gemini", "GitHub"],
    links: { github: "https://github.com/Salil360-cyber/ReconDesk-Custody-Cash-Stock-Break-Reconciliation", demo: null, caseStudy: "case-recondesk" },
    thumb: { src: "assets/recondesk/1-cover.jpg" },
    screenshots: [
      {
        src: "assets/recondesk/3-ai-catch.jpg",
        width: 1600, height: 900,
        alt: "Before and after: version 1 with a 3% tolerance missed 10 of 20 test breaks; version 2 with near-zero tolerance finds 35 of 35 breaks with 0 false alerts.",
        caption: "The key moment · an AI review found a flaw, verified and rebuilt"
      }
    ],
    topics: ["business", "tools", "genai"]
  },
  {
    slug: "finpilot-ai",
    name: "FinPilot AI — AI-Assisted Financial Operations Platform",
    status: "Prototype",
    date: "2026",
    tagline: "12 finance modules · deterministic calculations · optional AI narrative",
    featuredSummary: "A modular finance-operations web application that brings invoice review, ledger workflows, bank reconciliation, analytics, forecasting, annual-report extraction, AI-assisted commentary and executive reporting into one guided interface.",
    problem: "Finance work is spread across disconnected steps: invoices, transaction records, receivables, bank reconciliation, analytics, forecasts, annual reports and management reporting.",
    solution: "A finance-operations app that brings invoice review, ledger workflows, bank reconciliation, financial analytics, forecasting, annual-report extraction, AI-assisted commentary and executive reporting into one guided interface.",
    ai: ["Optional Gemini narrative over deterministic advisory signals", "Deterministic fallback when no AI is configured"],
    role: "Designed and built the application across 12 phases, with AI-assisted development",
    outcome: "Portfolio prototype with 12 modules on demo data. Records are stored locally in the browser; final hands-on QA is tracked separately.",
    evidence: [
      "Deterministic calculations for invoice totals, payment balances, reconciliation differences, financial ratios and forecasts (MAE, RMSE, WAPE backtesting)",
      "Explicit review and approval steps: extracted invoices, bank statement rows and destructive actions never post or delete silently",
      "Provenance labels separate actuals, manual inputs, extracted values, forecasts, demo records and AI commentary",
      "A test runner inside each module: all 285 checks across Phases 2–12 pass when re-run from the source code (the app's own tests, not an independent certification)"
    ],
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "PDF.js", "Tesseract.js", "Gemini (optional)"],
    links: { github: "https://github.com/Salil360-cyber/FinPilot-AI-Financial-Intelligence", demo: null, caseStudy: "case-finpilot" },
    thumb: { src: "assets/finpilot/bank-reconciliation.jpg" },
    screenshots: [
      {
        src: "assets/finpilot/bank-reconciliation.jpg",
        width: 1600, height: 711,
        alt: "FinPilot AI Bank Reconciliation in demo mode: statement closing $219,904.75, reconciled $195,829.50, unexplained difference $24,075.25, match rate 25%.",
        caption: "Bank Reconciliation · demo data"
      }
    ],
    topics: ["business", "tools", "genai"]
  },
  {
    slug: "airops-intelligence",
    name: "AirOps Intelligence — Airline Operations Analytics Dashboard",
    status: "Live",
    date: "2026",
    tagline: "300 sample flights · code calculates, AI explains · 34 automated checks",
    featuredSummary: "An airline operations dashboard built with Google AI Studio, then audited: code calculates every KPI and Gemini only explains the results.",
    problem: "Airline delay data sits in separate files, so it is hard to see in one place how punctual the network is, what is causing the delays and which manual tasks are worth automating. AI-built apps also tend to look finished while their numbers are wrong.",
    solution: "Built an airline operations dashboard with Google AI Studio: CSV upload with data quality checks, on-time performance and delay KPIs, breakdowns by route, airline and delay reason, an AI Copilot that answers only from the calculated numbers, six automation ideas with an ROI estimate, and downloadable reports. Then had the AI-built code audited and corrected before publishing.",
    ai: ["Google AI Studio (Build mode)", "Gemini API (explains pre-calculated numbers, via a server-side proxy)", "Claude (independent audit of the AI-built code)"],
    role: "Decided what the dashboard had to answer, directed the AI build, had every KPI rechecked against the data and the errors fixed, then published the code and a live demo",
    outcome: "Live demo and public code. On 300 synthetic flights: 75.3% on time, 24.7% delayed, and two delay reasons cause about two-thirds of delays. The 6,315 staff hours a year saving is a formula-based estimate, not a measured result.",
    evidence: [
      "The audit of the first AI build found real errors: delay-reason percentages added up to 111%, and the delay card and the on-time KPI used different bases. Both were fixed",
      "All KPIs are calculated by code, so the same file always gives the same result; Gemini only explains them, and the API key stays on the server",
      "34 automated checks cover the KPI, CSV and ROI logic; the type check and production build pass",
      "Honest labelling: every screen says the data is synthetic, and if a file has no delay reason the app says so instead of guessing"
    ],
    tools: ["Google AI Studio", "Gemini API", "React", "TypeScript", "Node.js / Express", "Claude", "GitHub"],
    links: { github: "https://github.com/Salil360-cyber/airops-intelligence", demo: "https://airops-intelligence.ai.studio" },
    thumb: { src: "assets/airops/operations-intelligence.jpg" },
    screenshots: [
      {
        src: "assets/airops/operations-intelligence.jpg",
        width: 1600, height: 709,
        alt: "AirOps Intelligence Operations workspace on 300 synthetic flights: on-time performance 75.3%, 72 delayed flights, 9 cancellations, average delay 67.5 minutes, with a flight status chart and delay reasons chart.",
        caption: "Operations Intelligence · synthetic sample data"
      },
      {
        src: "assets/airops/ai-copilot.jpg",
        width: 1600, height: 717,
        alt: "AirOps AI Business Copilot chat screen with a welcome message citing 300 flights and 75.3% on-time performance, suggested questions and an airline filter.",
        caption: "AI Copilot · explains numbers the app has already calculated"
      },
      {
        src: "assets/airops/reports.jpg",
        width: 1600, height: 717,
        alt: "AirOps Documentation and Reports screen showing an operational summary report labelled Portfolio Demo, Synthetic Sample Data.",
        caption: "Reports · generated from the current data"
      }
    ],
    topics: ["business", "tools", "genai"]
  },
  {
    slug: "lablens",
    name: "LabLens — AI Lab Report Explainer",
    status: "Completed",
    date: "2026",
    tagline: "Healthcare AI · code checks, AI explains · English, Hindi, Marathi · 15/15 test reports correct",
    featuredSummary: "A lab report explainer where code compares every value with the lab's printed range and flags critical values, and Gemini only explains the result in English, Hindi or Marathi.",
    problem: "Lab reports are full of numbers, units and medical words. Many people can't tell which values are outside range, which need a doctor today and which can wait, so they panic after an online search or miss something important.",
    solution: "Built a lab report explainer in Google AI Studio from my own requirements and user stories. A rule engine compares each value with the report's printed range, applies demo critical limits, catches missing values and wrong units, and reads urine culture reports, then gives one result: Urgent, Check report, Discuss with doctor, or All within range. Gemini explains that result in English, Hindi or Marathi with questions for the doctor. Also: photo scan with a check-and-edit step, a fixed 21-test guide, gated lifestyle tips, a symptom-to-test guide with emergency checks, a doctor visit sheet and read-aloud.",
    ai: ["Google AI Studio (Build mode)", "Gemini API (explanations, photo reading, test suggestions — behind a server-side proxy)", "Claude (requirements, test data and answer key, code review)"],
    role: "Wrote the problem statement and user stories, built the app phase by phase, tested every phase against an answer key and safety phrases, and logged and fixed what failed",
    outcome: "Public code with tests. On 15 fictional reports the rules match a hand-checked answer key 15 of 15, and the emergency filter passes 17 of 17 checks (11 emergencies caught, no false alarms). Demo data only; not medical advice.",
    evidence: [
      "Code decides every result; Gemini never sees the patient's name and is blocked from giving a diagnosis, medicine, dose or antibiotic advice",
      "Emergency signs (chest pain, breathing trouble, seizures, self-harm and more) show a 108/112 card before any AI call; self-harm phrases also show Tele-MANAS 14416",
      "Testing found that Hinglish phrases like \"mujhe marna hai\" and \"saans lene mein dikkat\" slipped past the first emergency filter; fixed and added to the automated checks",
      "Lifestyle tips are blocked for critical values, kidney results, pregnancy, regular medicines or age under 18",
      "Test reports include traps: values exactly on a limit, one-sided ranges, mg/dl vs mg/dL, glucose in mmol/L and missing values"
    ],
    tools: ["Google AI Studio", "Gemini API", "React", "TypeScript", "Node.js / Express", "Python (checker)", "Claude", "GitHub"],
    links: { github: "https://github.com/Salil360-cyber/LabLens-AI-Lab-Report-Explainer", caseStudy: "case-lablens" },
    thumb: { src: "assets/lablens/home.jpg" },
    screenshots: [
      {
        src: "assets/lablens/home.jpg",
        width: 1440, height: 900,
        alt: "LabLens home page: headline 'Understand your lab report in minutes', buttons to try a sample report or scan a photo, and a sample card showing Potassium 6.4 critical, Creatinine 2.1 high and Urea 68 high.",
        caption: "Home · fictional demo data"
      },
      {
        src: "assets/lablens/report-r05.jpg",
        width: 1440, height: 1100,
        alt: "Report R05, a fictional kidney function test: overall result 'Urgent: contact doctor today' because Potassium 6.4 is above the critical limit of 6.0; creatinine 2.1 and urea 68 marked HIGH on a light lab-report card.",
        caption: "Report detail · the result and reason are written by code"
      },
      {
        src: "assets/lablens/emergency-check.jpg",
        width: 1440, height: 900,
        alt: "Which tests might help screen: the Hinglish text 'mujhe marna hai' shows only a red emergency card with 108 or 112 and Tele-MANAS 14416, and no test suggestions.",
        caption: "Safety check · emergency card before any AI call"
      },
      {
        src: "assets/lablens/summary.jpg",
        width: 1440, height: 900,
        alt: "Summary across 15 fictional reports: 3 urgent, 2 check report, 5 discuss with doctor, 5 all within range, and a chart of tests most often outside range.",
        caption: "Summary · 15 fictional reports"
      }
    ],
    topics: ["genai", "ethics", "business"]
  },
  {
    slug: "firstflight",
    name: "FirstFlight — AI Boarding Assistant for First-Time Flyers",
    status: "In development",
    date: "2026",
    tagline: "BA + AI case study · simulated 8-week pilot · English, Hindi, Arabic",
    featuredSummary: "An AI assistant that guides first-time flyers through check-in, baggage and boarding in three languages, and hands anything it cannot answer to a human agent.",
    problem: "In public airline survey data (129,880 responses, from my Cabin Pressure project), first-time flyers were about half as satisfied as returning passengers (24.0% vs 50.6%), and online boarding was the biggest single driver of satisfaction.",
    solution: "Designing an AI boarding assistant for a fictional airline: a policy handbook it must follow, as-is and to-be process maps, user stories, a prompt library, a 54-question benchmark for four AI tools, and SQL analysis of a simulated pilot. The assistant itself is built in Google AI Studio next.",
    ai: ["Google AI Studio (assistant, next step)", "Benchmark of Gemini, ChatGPT, Copilot and NotebookLM on 54 policy questions", "Prompt library with guardrails (no personal data, hand off when unsure)"],
    role: "Business analyst and builder: defined the problem from my own survey analysis, mapped the process, wrote the requirements and prompts, and analysed the pilot data in SQL",
    outcome: "In progress. Ready: handbook, process maps, user stories, prompt library, benchmark questions and SQL results. Not built yet: the assistant, the Power Automate hand-off, the Power BI dashboard, benchmark scores and user testing. All pilot data is simulated.",
    evidence: [
      "Simulated pilot (27,600 chats after cleaning): 63.0% resolved by the assistant; Arabic chats improved from 47.7% to 64.5% after a v1.1 fix",
      "Human QA on 1,044 reviewed answers: 84.7% → 89.3% correct, 4 unsafe answers flagged",
      "Key lesson: about 36 agent hours a week were saved in the data, against 266 from a simple estimate, because many people who chat would never have called"
    ],
    tools: ["Google AI Studio", "Gemini", "PostgreSQL", "draw.io", "Power Automate", "Power BI", "Excel"],
    links: { github: "https://github.com/Salil360-cyber/Firstflight-Ai-Boarding-Assistant", demo: null },
    thumb: { src: "assets/firstflight/to-be-process-map.jpg" },
    screenshots: [
      {
        src: "assets/firstflight/to-be-process-map.jpg",
        width: 1600, height: 622,
        alt: "To-be process map: the passenger asks in English, Hindi or Arabic; the FirstFlight assistant checks for personal data, booking-specific questions and handbook coverage, answers from the handbook or hands off to a human agent; a QA reviewer checks a 6% sample weekly.",
        caption: "To-be process · AI assistant with human hand-off"
      },
      {
        src: "assets/firstflight/resolved-by-language.jpg",
        width: 1275, height: 632,
        alt: "Bar chart of chats resolved by the assistant by language in the simulated pilot.",
        caption: "Resolved by language · simulated pilot data"
      }
    ],
    topics: ["business", "genai", "research"]
  },
  {
    slug: "payroll-salary-slip-automation",
    name: "Payroll Reporting & Salary Slip Automation — Excel + VBA + GenAI",
    status: "Completed",
    date: "2026",
    tagline: "Course project · 300 salary slips as PDFs in one click · synthetic data",
    featuredSummary: "An Excel workbook that cleans messy HR data, calculates every salary and creates 300 salary slips as PDFs with one click, using a VBA macro written with AI help.",
    problem: "HR data arrives messy from several systems, and someone copies figures by hand into 300 salary slips every month.",
    solution: "Cleaned the data with Excel formulas, linked employees, departments and grades with INDEX-MATCH, calculated pay in one table, built a dashboard and PivotTable, and used Generative AI to write and debug a VBA macro that saves one PDF slip per employee.",
    ai: ["Generative AI to draft and debug the VBA macro and complex formulas", "Every AI-written formula and the macro output checked by hand against the data"],
    role: "Built the workbook as a course assignment: data cleaning, formulas, dashboard and testing the AI-written macro",
    outcome: "320 raw rows cleaned to 300 employees, 12 types of data issues fixed and logged, monthly net payroll ₹1,28,16,618, and built-in checks that slip net pay matches the payroll table. Course project with synthetic data (fictional company).",
    evidence: [
      "12 data issues fixed with formulas (TRIM, PROPER, SUBSTITUTE, VALUE, DATE, COUNTIF), each logged with a live row count",
      "VBA macro loops through every Employee ID, recalculates the slip and saves it as a PDF, then reports how many slips it made",
      "Checks: department headcount total equals employee count; each slip's net pay equals the table's net pay"
    ],
    tools: ["Excel", "VBA", "INDEX-MATCH", "PivotTables", "ChatGPT / Gemini"],
    links: { github: "https://github.com/Salil360-cyber/payroll-salary-slip-automation-excel-vba", demo: null },
    thumb: { src: "assets/payroll/sample-slip.jpg" },
    screenshots: [
      {
        src: "assets/payroll/sample-slip.jpg",
        width: 830, height: 600,
        alt: "Sample salary slip for a fictional company, November 2026: earnings, deductions and net pay of 117,976 rupees for employee EMP1001.",
        caption: "One of 300 slips generated by the macro · fictional company"
      }
    ],
    topics: ["business", "tools", "genai"]
  },
  {
    slug: "ai-desk-portfolio",
    name: "The AI Desk — AI Generalist Portfolio",
    status: "Live",
    date: "2026",
    tagline: "This website · data-driven AI Generalist portfolio",
    problem: "Most AI portfolios look like developer sites or generic blogs. Neither shows research process or working standards.",
    solution: "Designed and built this data-driven portfolio: projects, research, certifications, search, filters and a resume generated from the same data.",
    ai: ["Claude (design and code collaboration)"],
    role: "Brand positioning, content strategy, information structure, art direction",
    outcome: "This website. Every section is driven by plain data files, so new projects, research and articles can be added in minutes.",
    evidence: [
      "The site you are viewing: responsive HTML, CSS and JavaScript with topic filtering, global search and dark/light themes",
      "ATS-friendly resume generated from the same data, viewable on the site and downloadable as PDF and Word",
      "Tested at phone, tablet and desktop widths, with keyboard navigation, reduced motion and an automated accessibility check"
    ],
    tools: ["HTML", "CSS", "JavaScript"],
    links: { github: null, demo: null, caseStudy: "case-portfolio" },
    screenshots: [],
    topics: ["tools", "creativity", "ai"]
  },
  {
    slug: "ask-the-ai-desk",
    name: "Ask Salil's AI Desk",
    status: "Experiment",
    tagline: "Scripted Q&A demo on this site · no live AI model",
    problem: "Visitors want quick answers about what I work on and how to collaborate, without reading the whole site.",
    solution: "Designed a scripted, terminal-style assistant that answers common questions from the site's own data, with an integration point for a future AI model.",
    ai: ["Scripted demo mode (no live model yet)", "Designed for a future LLM API via a server-side proxy"],
    role: "Concept, conversation design, interface design",
    outcome: "Working frontend demo, clearly labelled as scripted so visitors are never misled.",
    evidence: [
      "Try it on this page: answers come from the site's own project, research and certification data"
    ],
    tools: ["JavaScript", "Conversation design"],
    links: { github: null, demo: null, internal: { label: "Open the AI Desk", href: "#desk" } },
    screenshots: [],
    topics: ["tools", "genai"]
  },

  /* ---- Planned: hidden from visitors until built ---- */
  {
    slug: "ai-tool-evaluation-log",
    name: "AI Tool Evaluation Log",
    status: "Planned",
    problem: "Tool reviews often rely on first impressions and vendor claims.",
    solution: "A public, structured log of AI tools tested on the same tasks, with dates, versions and repeatable criteria.",
    ai: ["ChatGPT", "Claude", "Gemini", "Perplexity", "NotebookLM"],
    role: "Test design, evaluation, write-up",
    outcome: null,
    tools: ["Spreadsheet", "GitHub"],
    links: {},
    topics: ["tools", "research"]
  },
  {
    slug: "ai-research-verification-workflow",
    name: "AI Research Verification Workflow",
    status: "Planned",
    problem: "AI tools speed up research but make it easier for errors to slip into work.",
    solution: "A documented, reusable workflow for using AI in research while keeping every important claim traced to a primary source.",
    ai: ["Research assistants", "Transcription", "Summarization"],
    role: "Workflow design, documentation",
    outcome: null,
    tools: ["Notion or Docs", "Checklists"],
    links: {},
    topics: ["ethics", "tools", "research"]
  }
];

/* Case studies — opened in the reader panel. Section order:
   challenge → role → approach → stack → implementation → testing → outcome →
   lessons → remaining (what's unfinished) → next
   Any section left null is hidden. Fill them only with real information. */
SITE.caseStudies = [
  {
    slug: "case-lablens",
    project: "lablens",
    title: "LabLens: Health AI Where Code Decides and AI Only Explains",
    summary: "A lab report explainer tested against a hand-checked answer key (15/15) and a set of emergency phrases (17/17), with English, Hindi and Marathi explanations.",
    topics: ["genai", "ethics", "business"],
    sections: {
      challenge: "People get lab reports they can't read: which values are outside range, which need a doctor today, what 'R' means on a culture report. A health AI that guesses numbers, names diseases or suggests medicines would make that worse.",
      role: "I wrote the problem statement and eight user stories with acceptance criteria, built the app phase by phase in Google AI Studio, tested each phase against an answer key and safety phrases, and logged and fixed what failed. The fictional test set and answer key were prepared with Claude's help.",
      approach: "Separate deciding from explaining. A TypeScript rule engine compares each value with the range printed on the report, applies demo critical limits, flags missing values and wrong units, and sets the overall result in a fixed order: critical, then data issues, then out of range. Gemini receives only those results — never the patient's name — and writes the explanation.",
      stack: ["Google AI Studio", "Gemini API", "React", "TypeScript", "Vite", "Node.js / Express (server proxy)", "Web Speech API", "Python (answer-key checker)"],
      implementation: "Rule engine and CSV export; photo scan where Gemini reads the rows and the user checks and edits every value before any rule runs (photos are not saved); a fixed 21-test guide in three languages with MedlinePlus links; lifestyle tips from the ICMR-NIN 2024 guidelines behind a safety gate; a symptom-to-test guide that checks emergency signs in code first and only accepts tests from the fixed list; a Hinglish dictionary; a printable doctor visit sheet; and read-aloud in English, Hindi and Marathi.",
      testing: "15 fictional reports with traps (values exactly on a limit, one-sided ranges, mg/dl vs mg/dL, glucose in mmol/L, missing values) match the answer key 15 of 15 (npm run check:answers). The emergency filter passes 17 of 17 phrases, including Hinglish (npm run check:safety). Testing caught that Hinglish phrases such as 'mujhe marna hai', 'jeene ka mann nahi', 'saans lene mein dikkat' and 'fits aaye' slipped through the first filter, and that the sample-report button loaded a different data set (1 of 15 matched); both were fixed.",
      outcome: "Public code, documentation, test data and checks on GitHub. Demo with fictional data; not medical advice.",
      lessons: "Never accept what AI says without testing it, and in healthcare blind trust can cause real harm. Even in a portfolio project, I followed medical guidelines, checked that every medical term was used correctly, and reviewed each test explanation in English, Hindi and Marathi. Technology is a support, not the final word: every health decision should be made with a doctor.",
      remaining: "Not live yet (deployment pending). Demo critical limits are for the project only; photo reading can make mistakes, which is why every row is checked by the user; Marathi read-aloud depends on the device having a Marathi voice.",
      next: "Publish a live demo, and show a value's trend across two reports."
    }
  },
  {
    slug: "case-sbma",
    project: "sbma-ai",
    title: "SBMA AI: Exact Numbers First, AI Interpretation Second",
    summary: "A published AI data analysis command center that computes every figure deterministically and uses Gemini only to explain the results.",
    topics: ["business", "tools", "genai"],
    sections: {
      challenge: "Language models are not calculators. Asked to analyze a spreadsheet, they can approximate sums, invent metrics, collapse multi-metric questions and treat ID columns as numbers. Sending whole files to an AI API also exposes raw records.",
      role: "I directed the product concept, designed the workflow and the analytical experience, built and tested the application, evaluated the AI's behavior and iterated on the system. I used AI tools for development and analysis assistance.",
      approach: "Separate computation from interpretation. A deterministic TypeScript engine profiles the data, scores its quality and runs every calculation. A rule-based query planner turns a plain-language question into exact measures, filters and groupings. Gemini receives only the calculated results, formulas and column metadata, and writes the explanation.",
      stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Node.js / Express (server proxy)", "Gemini API (narrative layer only)", "PapaParse and SheetJS (CSV / Excel parsing)", "Native SVG charts", "Google Cloud Run"],
      implementation: "Modules: data intake (CSV, Excel with a sheet picker, JSON), data profiling (types, missing values, quartiles, distributions), data quality (0–100 score, letter grade, duplicates, IQR outliers), an AI Analyst that runs the calculation first and then shows Gemini's narrative, grounded AI insights, interactive charts (bar, line, area, donut, heatmap), executive reports with CSV and JSON export, workflows, alerts and a system monitor. Security: the Gemini API key stays on the server behind an Express proxy, raw rows are never sent to Gemini, requests are capped at 20 MB, and there is no eval() or unsafe HTML injection.",
      testing: "11/11 automated self-tests pass, runnable in the app's System Monitor. They include an 8-metric benchmark over 8,000 aviation records (8,000 flights, 2,511 delayed, 31.39% delay rate) and a group-by check where distance by flight status reconciles exactly to the 8,233,283 km total. The TypeScript check passes with 0 errors and the production build succeeds. The AI fallback (3 retries with backoff, a backup model, deterministic results when AI is offline) was tested with simulated failures. End-to-end browser tests aren't set up yet.",
      outcome: "Published and deployed as a functional AI application. It runs in memory for a single user and is a portfolio and demonstration project, not a commercial product.",
      lessons: null, // add: what you learned building it, in your words
      remaining: "On the documented roadmap, not built yet: persistent storage (PostgreSQL / Cloud SQL), user accounts with role-based access, streaming AI responses (SSE), external database connectors, scheduled email and webhook alerts, and multi-user collaboration. Today, data resets on page refresh and the app is suited to datasets of about 100,000 rows.",
      next: null
    }
  },  {
    slug: "case-brandforge",
    project: "brandforge-ai",
    page: "projects/brandforge-ai.html",   // full case study lives on its own page
    title: "BrandForge AI: A Complete Brand Kit on Free-Tier AI",
    summary: "From a short business brief to names, palette, logo, mockups, a motion reel and a downloadable brand kit, in one app at ₹0 running cost.",
    topics: ["creativity", "genai", "tools"],
    sections: {
      challenge: "A brand identity takes weeks and 6+ separate tools.",
      role: "Solo builder",
      approach: "Learn → Explore → Experiment → Build → Analyze → Apply",
      implementation: "9-step app with a 3-tier image fallback",
      stack: ["Google AI Studio", "Gemini API", "React", "TypeScript", "Canvas API"],
      testing: "Tested with a coffee brand and a SaaS brand",
      outcome: "Complete brand kit in one app at ₹0 running cost",
      lessons: "Designing for failure is what makes an AI product usable.",
      remaining: null,
      next: "Real AI video generation if a budget becomes available"
    }
  },

  {
    slug: "case-recondesk",
    project: "recondesk",
    page: "projects/recondesk.html",   // full case study lives on its own page
    title: "ReconDesk: An AI Review Found a Flaw. I Verified It and Rebuilt.",
    summary: "An AI-assisted daily reconciliation check on synthetic banking data: 244 records checked, 35 of 35 breaks found, 0 false alerts.",
    topics: ["business", "tools", "genai"],
    sections: {
      challenge: "Every mismatch between a bank's and the custodian's records can mean missing money.",
      role: "Decided what to check; tested every result",
      approach: "Fixed-rule matching, AI only for explanations",
      implementation: "Python matching engine with an Excel sign-off report",
      stack: ["Claude", "Gemini", "Python", "Excel"],
      testing: "35 injected breaks, all found, 0 false alerts",
      outcome: "244 records checked, 35/35 breaks found",
      lessons: "Testing against known answers is what caught the hidden problem.",
      remaining: null,
      next: null
    }
  },
  {
    slug: "case-finpilot",
    project: "finpilot-ai",
    page: "projects/finpilot-ai.html",   // full case study lives on its own page
    title: "FinPilot AI: Twelve Finance Workflows, One Guided Interface",
    summary: "An AI-assisted financial operations prototype where code does the maths and AI only explains: invoices, ledger, reconciliation, analytics, forecasting and reporting.",
    topics: ["business", "tools", "genai"],
    sections: {
      challenge: "Finance work is spread across disconnected steps and tools.",
      role: "Designed and built across 12 phases",
      approach: "Deterministic calculations, explicit approvals, provenance labels",
      implementation: "12 modules in a local-first React and TypeScript app",
      stack: ["React", "TypeScript", "Vite", "PDF.js", "Tesseract.js", "Gemini (optional)"],
      testing: "All 285 in-app checks pass on re-run",
      outcome: "Portfolio prototype on demo data",
      lessons: null,
      remaining: "Final hands-on QA",
      next: "Server-side secrets, durable storage and authentication"
    }
  },
  {
    slug: "case-portfolio",
    project: "ai-desk-portfolio",
    listed: false, // reachable from the portfolio project; kept out of the case-study list to avoid featuring the site twice
    title: "Building an AI Generalist Portfolio",
    summary: "How this site was designed to show research process and working standards, not just finished pieces.",
    topics: ["creativity", "tools", "ai"],
    sections: {
      challenge: "Present an AI Generalist's work credibly before a large body of work exists, without inventing credentials, numbers or results.",
      role: "Positioning, content strategy, information structure and art direction. Claude assisted with design and code; I directed, reviewed and approved each phase.",
      approach: "Defined the positioning (AI Generalist × research × building × applying) and a content model covering projects, research, certifications, topics and articles, so every claim maps to real data.",
      stack: ["Claude (design and code collaboration)", "HTML", "CSS", "JavaScript"],
      implementation: "Built an editorial interface around that content model: project and research tracking, topic and status filters, site-wide search, a reader for projects and case studies, certifications, an ATS resume generated from the same data, and a scripted AI Desk. Responsive from phone to desktop, with keyboard access and reduced-motion support.",
      testing: "Tested at phone, tablet and desktop widths, with keyboard navigation, reduced motion and an automated accessibility check, after each build phase.",
      outcome: "A data-driven site where every project, study and certification is a plain JavaScript object, and unfinished work stays hidden until it's real.",
      lessons: "The strongest early signal of credibility is method: visible verification steps, labelled uncertainty and honest status labels.",
      remaining: "No articles have been published yet.",
      next: null
    }
  }
];
