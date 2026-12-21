window.portfolioData = Object.freeze({
  supportingProjects: [
    {
      index: "02.1",
      status: "verified",
      statusLabel: "25/25 Tests · Live Sim",
      title: "SmartPark Guardian AI (Non-Commercial Learning Project)",
      description: "A barrier-free, intelligent, and accident-aware Python parking ecosystem with SQLite persistence, explainable space allocation, Guardian Shield security correlation, and A* garage simulation.",
      points: [
        "Implements barrier-free arrival/departure authorization, HMAC-SHA256 privacy badges, and 7-step walk-up digital key verification",
        "Features safety-weighted A* pathfinding, proactive pedestrian crosswalk yielding, and DST-safe Decimal billing backed by SQLite WAL transactions",
        "Verified by 25/25 deterministic unit, concurrency, security, and fail-safe tests alongside a 12-screen Tkinter GUI and interactive web simulator"
      ],
      stack: ["Python 3.12", "SQLite", "A* Pathfinding", "HMAC Security", "25/25 Tests"],
      link: "https://github.com/sibaiali/PMS",
      linkLabel: "Inspect repository",
      external: true
    },
    {
      index: "02.2",
      status: "prototype",
      statusLabel: "Non-Commercial Prototype",
      title: "VoidLumin (Real-Time API Prototype)",
      description: "Interactive web modules integrating the Hume AI REST API for real-time JSON signal processing and state modeling.",
      points: [
        "Connects client-side JavaScript modules to REST endpoints and handles real-time structured JSON responses"
      ],
      stack: ["JavaScript ES6+", "REST API", "JSON", "AI Integration"],
      link: "https://github.com/sibaiali",
      linkLabel: "GitHub profile",
      external: true
    }
  ],
  capabilities: [
    {
      code: "WEB",
      title: "Web apps, code & databases",
      items: [
        "Python 3, JavaScript (ES6+), HTML5, CSS3",
        "SQL (SQLite WAL, queries, PostgreSQL basics)",
        "CRUD internal web applications",
        "REST APIs & JSON integration",
        "C++ & Java (university & project foundations)"
      ]
    },
    {
      code: "SYS",
      title: "Systems, networks & IT support",
      items: [
        "Windows & Linux (administration foundations)",
        "Updates, server maintenance & hardware rollouts",
        "Active Directory (foundations)",
        "Ethernet / TCP/IP & network migration",
        "Currently learning: Microsoft Azure (AZ-900)"
      ]
    },
    {
      code: "AI",
      title: "AI agents, testing & tooling",
      items: [
        "AI agents & LLM API workflows",
        "Unit & integration tests (16/16 & 25/25 suites)",
        "Git & GitHub",
        "Technical documentation"
      ]
    }
  ],
  selectedTraining: [
    {
      name: "Microsoft Azure Fundamentals (AZ-900)",
      provider: "Microsoft Learn",
      detail: "Currently in progress · 2026",
      status: "in-progress"
    },
    {
      name: "Elements of AI",
      provider: "University of Helsinki & MinnaLearn",
      detail: "2 ECTS · Verified Certificate · 2024",
      status: "verified"
    },
    {
      name: "Intermediate SQL",
      provider: "Completed Technical Course",
      detail: "SQL Queries & Relational Databases · 2024",
      status: "verified"
    }
  ]
});
