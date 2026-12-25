/**
 * Portfolio Data & Easy Configuration
 * -----------------------------------
 * Update your social profile URLs in SITE_CONFIG.socials below.
 * Everything on the page (hero, experience, projects, research,
 * leadership, achievements, and contact) reads from this file.
 */

const SITE_CONFIG = {
  name: "Khushi",
  fullName: "Khushi",
  monogram: "Khushi.",
  roleHeadline: "CSE & AI Engineer · Full-Stack & ML Researcher",
  location: "Delhi, India",
  availability: "Open to 2027 SWE & AI/ML Roles",
  email: "khushi811514@gmail.com",
  resumePdfUrl: "", // Optional: place your PDF in this folder (e.g. "./Khushi_Resume.pdf")
  socials: {
    // Replace empty URLs with your exact profile links
    linkedin: "",
    github: "https://github.com/Khushiatgithub",
    leetcode: "",
    codechef: "https://www.codechef.com/users/khushi_28363",
  },
  heroStats: [
    { value: "203K+", label: "Bitcoin txns benchmarked", sub: "Springer LNNS · ICAIN 2026" },
    { value: "2.07M", label: "Readings audited", sub: "333/333 audits · 61/61 tests" },
    { value: "900+", label: "Students mentored", sub: "DSA Circle Manager" },
    { value: "88.5%", label: "Macro F1 · < 1.2 ms", sub: "SupportPilot intent router" },
    { value: "8.44/10", label: "B.Tech CSE-AI CGPA", sub: "IGDTUW · 2023 – 2027" },
  ],
  education: [
    {
      institution: "Indira Gandhi Delhi Technical University for Women",
      shortName: "IGDTUW",
      degree: "Bachelor of Technology — Computer Science & Engineering with Artificial Intelligence",
      score: "8.44 / 10",
      period: "2023 – 2027",
      location: "Delhi, India",
      current: true,
    },
    {
      institution: "Army Public School Jhansi",
      shortName: "APS Jhansi",
      degree: "High School — Physics, Chemistry, Mathematics, Biology (PCMB)",
      score: "95.2%",
      period: "2021 – 2022",
      location: "Jhansi, India",
      current: false,
    },
    {
      institution: "Army Public School Jhansi",
      shortName: "APS Jhansi",
      degree: "Class 10",
      score: "93.2%",
      period: "2019 – 2020",
      location: "Jhansi, India",
      current: false,
    },
  ],
  skills: [
    { name: "Python", group: "Languages" },
    { name: "Java", group: "Languages" },
    { name: "C++", group: "Languages" },
    { name: "JavaScript", group: "Languages" },
    { name: "TypeScript", group: "Languages" },
    { name: "SQL", group: "Languages" },
    { name: "R", group: "Languages" },
    { name: "Dart", group: "Languages" },
    { name: "HTML / CSS", group: "Languages" },

    { name: "PyTorch", group: "AI & ML" },
    { name: "PyTorch Geometric", group: "AI & ML" },
    { name: "TensorFlow / Keras", group: "AI & ML" },
    { name: "Scikit-learn", group: "AI & ML" },
    { name: "TreeSHAP", group: "AI & ML" },
    { name: "Grounded RAG", group: "AI & ML" },
    { name: "LLM-as-Judge", group: "AI & ML" },
    { name: "GNNs & Tabular ML", group: "AI & ML" },
    { name: "LSTM & Isolation Forest", group: "AI & ML" },
    { name: "CNNs & Computer Vision", group: "AI & ML" },

    { name: "Angular 17", group: "Full-Stack" },
    { name: "React", group: "Full-Stack" },
    { name: "Spring Boot", group: "Full-Stack" },
    { name: "FastAPI", group: "Full-Stack" },
    { name: "Node.js", group: "Full-Stack" },
    { name: "MongoDB", group: "Full-Stack" },
    { name: "REST APIs & RBAC", group: "Full-Stack" },
    { name: "XSS Prevention", group: "Full-Stack" },

    { name: "Tableau", group: "Data & Tools" },
    { name: "CSV Export & Pipelines", group: "Data & Tools" },

    { name: "Data Structures", group: "Core CS" },
    { name: "Algorithms", group: "Core CS" },
    { name: "Object-Oriented Programming", group: "Core CS" },
    { name: "Database Management Systems", group: "Core CS" },

    { name: "Effective Teamwork", group: "Leadership" },
    { name: "Strategic Planning", group: "Leadership" },
    { name: "Articulate Communication", group: "Leadership" },
    { name: "Rational Deduction", group: "Leadership" },
  ],
  experience: [
    {
      id: "bny",
      role: "Summer Intern",
      company: "BNY (Bank of New York Mellon)",
      period: "June 2026 – Aug 2026",
      badge: "Enterprise Full-Stack",
      summary:
        "Built compliance-critical full-stack tooling for an internal payments administration platform used across institutional portfolios.",
      bullets: [
        "Developed a full-stack Template Usage Dashboard using Angular 17, Spring Boot, and MongoDB for an internal payments administration platform, enabling compliance teams to monitor payment template health across portfolios.",
        "Built and integrated Spring Boot REST APIs for compliance metrics and template management, while implementing role-based access control (RBAC), CSV export, and XSS prevention across the application.",
      ],
      stack: ["Angular 17", "Spring Boot", "MongoDB", "REST APIs", "RBAC", "XSS Prevention"],
    },
    {
      id: "igdtuw-cv",
      role: "CV and Deep Learning Intern",
      company: "Indira Gandhi Delhi Technical University for Women",
      period: "June 2025 – July 2025",
      badge: "Computer Vision",
      summary:
        "Designed and optimized a real-time deep learning classifier for agricultural plant disease detection across tens of thousands of leaf images.",
      bullets: [
        "Implemented a CNN plant disease classifier on 54,000+ images, achieving 88.28% validation accuracy.",
        "Used data augmentation and optimized a 7-layer TensorFlow/Keras model for real-time prediction.",
      ],
      stack: ["Python", "TensorFlow", "Keras", "CNN", "Data Augmentation", "Computer Vision"],
    },
  ],
  projects: [
    {
      id: "supportpilot",
      index: "01",
      title: "SupportPilot",
      subtitle: "AI Customer Support Platform & Grounded RAG Triage Engine",
      year: "2026",
      category: "ai-rag",
      categoryLabel: "AI & RAG",
      highlight: "88.5% Macro F1 · < 1.2 ms latency",
      stack: ["React", "TypeScript", "Node.js", "Grounded RAG", "LLM-as-Judge"],
      summary:
        "End-to-end AI customer support platform combining ultra-fast intent classification, hallucination-free grounded retrieval, and a human-in-the-loop escalation triage dashboard.",
      metrics: [
        { value: "88.5%", label: "Macro F1" },
        { value: "< 1.2 ms", label: "Routing Latency" },
        { value: "8", label: "Classified Intents" },
      ],
      bullets: [
        "Designed an AI customer support platform classifying queries across 8 intents with 88.5% Macro F1 and < 1.2 ms latency, paired with a Grounded RAG engine generating brand-aligned, hallucination-free replies.",
        "Architected a full-stack triage dashboard with a multi-factor escalation engine that routes high-risk tickets to human agents using calibrated confidence, sentiment analysis, and an LLM-as-Judge evaluation framework.",
      ],
      architecture: [
        { step: "01", title: "Intent Classifier", detail: "8-class query routing achieving 88.5% Macro F1 in under 1.2 ms." },
        { step: "02", title: "Grounded RAG Engine", detail: "Retrieves verified knowledge chunks to draft brand-aligned, citation-grounded replies." },
        { step: "03", title: "Multi-Factor Escalation", detail: "Combines calibrated confidence, sentiment signals, and risk heuristics to route high-risk tickets to humans." },
        { step: "04", title: "LLM-as-Judge Evaluation", detail: "Continuous evaluation framework checking reply quality and grounding before release." },
      ],
      visualType: "supportpilot",
    },
    {
      id: "ellipticgnn",
      index: "02",
      title: "EllipticGNN",
      subtitle: "Benchmarking GNNs vs. Tabular ML on 203K+ Bitcoin Transactions",
      year: "2026",
      category: "research",
      categoryLabel: "Research · GNN",
      featuredTag: "Accepted · Springer LNNS (ICAIN 2026)",
      highlight: "0.72 F1 · 203K+ Bitcoin transactions",
      stack: ["PyTorch", "PyTorch Geometric", "Scikit-learn", "FastAPI", "React"],
      summary:
        "Peer-reviewed comparative research benchmarking graph neural networks against classical tabular models for illicit transaction detection on the Elliptic Bitcoin dataset, served via FastAPI & React.",
      metrics: [
        { value: "203K+", label: "Transactions" },
        { value: "0.72", label: "RF F1-Score" },
        { value: "7", label: "Models Benchmarked" },
      ],
      bullets: [
        "Accepted for publication in Springer Lecture Notes in Networks and Systems (LNNS), ICAIN 2026; benchmarked GNNs vs. Tabular ML on 203K+ Bitcoin transactions.",
        "Achieved 0.72 F1-score with Random Forest and systematically evaluated GCN, GraphSAGE, GAT, XGBoost, MLP, and Logistic Regression.",
      ],
      architecture: [
        { step: "01", title: "Graph Construction", detail: "Structured 203K+ Bitcoin transactions and directed payment flows into temporal graph snapshots." },
        { step: "02", title: "GNN Architectures", detail: "Implemented and trained GCN, GraphSAGE, and GAT models with PyTorch Geometric." },
        { step: "03", title: "Tabular Baselines", detail: "Benchmarked Random Forest (0.72 F1), XGBoost, MLP, and Logistic Regression for fair comparison." },
        { step: "04", title: "Interactive Serving", detail: "Exposed model inference and benchmarking outputs through a FastAPI backend and React UI." },
      ],
      visualType: "ellipticgnn",
    },
    {
      id: "electricity-xai",
      index: "03",
      title: "Context-Aware Electricity Anomaly Detection",
      subtitle: "Zero-Leakage Pipeline & Audited XAI Engine on 2.07M Readings",
      year: "2026",
      category: "xai",
      categoryLabel: "XAI & Time-Series",
      highlight: "0.0026 kW MAE · 333/333 audits passed",
      stack: ["Python", "TensorFlow", "Scikit-learn", "TreeSHAP"],
      summary:
        "Production-grade zero-leakage anomaly detection system over 2.07 million electricity readings, paired with a verifiable explainability engine that produces grounded natural-language audit reports.",
      metrics: [
        { value: "2.07M", label: "Readings Processed" },
        { value: "0.0026 kW", label: "LSTM MAE" },
        { value: "333/333", label: "Audits Passed" },
      ],
      bullets: [
        "Engineered a zero-leakage anomaly pipeline on 2.07M readings using Isolation Forest and LSTM models (0.0026 kW MAE), flagging 333 candidate alerts.",
        "Built a Context-Aware XAI engine with Historical Twin Matching (-19.4% deviation), TreeSHAP feature attribution, and grounded NLG, passing 333/333 audits and 61/61 tests.",
      ],
      architecture: [
        { step: "01", title: "Zero-Leakage Ingestion", detail: "Temporal splitting and scaling across 2.07M readings to prevent look-ahead leakage." },
        { step: "02", title: "Hybrid Anomaly Detection", detail: "Combined Isolation Forest with LSTM forecasting (0.0026 kW MAE) to flag 333 candidate alerts." },
        { step: "03", title: "Historical Twin Matching", detail: "Contextualizes each alert against comparable historical baselines (e.g., −19.4% deviation)." },
        { step: "04", title: "Verified XAI & NLG", detail: "TreeSHAP explanations rendered into grounded NLG, passing 333/333 audits and 61/61 automated tests." },
      ],
      visualType: "anomaly",
    },
  ],
  research: {
    status: "Accepted for Publication",
    venue: "Springer LNNS — ICAIN 2026",
    venueFull: "Springer Lecture Notes in Networks and Systems (International Conference on Artificial Intelligence and Networking, 2026)",
    title: "EllipticGNN: Benchmarking Graph Neural Networks vs. Tabular ML on 203K+ Bitcoin Transactions",
    authors: "Khushi",
    summary:
      "A rigorous empirical benchmark evaluating message-passing graph neural networks (GCN, GraphSAGE, GAT) against classical tabular learners (Random Forest, XGBoost, MLP, Logistic Regression) across more than 203,000 Bitcoin transactions, with Random Forest achieving a 0.72 F1-score.",
    modelsEvaluated: ["Random Forest (0.72 F1)", "XGBoost", "GCN", "GraphSAGE", "GAT", "MLP", "Logistic Regression"],
    bibtex: `@inproceedings{khushi2026ellipticgnn,
  author    = {Khushi},
  title     = {EllipticGNN: Benchmarking Graph Neural Networks vs. Tabular ML on 203K+ Bitcoin Transactions},
  booktitle = {Proceedings of ICAIN 2026 — Lecture Notes in Networks and Systems (LNNS)},
  publisher = {Springer},
  year      = {2026},
  note      = {Accepted for publication; DOI/pages pending proceedings release}
}`,
  },
  leadership: [
    {
      role: "DSA Circle Manager",
      org: "Aspiring Dreamers in Tech and Code",
      period: "2024 – Present",
      metric: "900+",
      metricLabel: "students mentored",
      description:
        "Mentored 900+ students in Data Structures and Algorithms, boosting problem-solving skills and structured thinking for technical interviews.",
    },
    {
      role: "Social Media Head",
      org: "Aspiring Dreamers in Tech and Code",
      period: "2024 – Present",
      metric: "+30%",
      metricLabel: "engagement growth",
      description:
        "Managed the society’s online presence, boosting engagement by 30% with innovative content strategies and community campaigns.",
    },
  ],
  achievements: [
    {
      year: "2023",
      title: "PMSS Scholarship",
      org: "Prime Minister’s Scholarship Scheme",
      detail: "Selected among 5,500 students nationwide; received a certificate signed by the Hon’ble Prime Minister.",
      highlight: "National Honor",
    },
    {
      year: "2023",
      title: "Reliance Foundation Undergraduate Scholarship",
      org: "Reliance Foundation",
      detail: "Awarded undergraduate scholarship recognizing academic excellence and leadership potential.",
      highlight: "Scholarship",
    },
    {
      year: "2023",
      title: "Pragati Scholarship (Merit-Based)",
      org: "AICTE",
      detail: "Merit-based scholarship supporting women pursuing technical education.",
      highlight: "Merit Award",
    },
    {
      year: "JEE",
      title: "Top 4% in JEE",
      org: "Joint Entrance Examination",
      detail: "Ranked in the Top 4% nationwide in JEE.",
      highlight: "Top 4%",
    },
    {
      year: "NPTEL",
      title: "Top 2% — Soft Skills Course",
      org: "IIT Kanpur",
      detail: "Ranked in the Top 2% nationwide among certified learners in the NPTEL Soft Skills course conducted by IIT Kanpur.",
      highlight: "Top 2%",
    },
    {
      year: "2019",
      title: "SOF International Mathematics Olympiad",
      org: "Science Olympiad Foundation",
      detail: "Merit Certificate — International Rank 4234 · Zonal Rank 457 (Uttar Pradesh & Uttarakhand).",
      highlight: "Merit Certificate",
    },
  ],
};
