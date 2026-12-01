export const PROFILE = {
  handle: "rhishika.n.pavithran",
  fullName: "Rhishika N Pavithran",
  eyebrow: "HELLO, I'M RHISHIKA N PAVITHRAN",
  headlineStart: "Crafting reliable",
  headlineAccent: "backend systems.",
  availability: "OPEN TO OPPORTUNITIES · INDIA & UAE",
  roleLine: ["Java Backend Developer", "Spring Boot", "Hibernate", "MySQL"],
  description:
    "A detail-driven Software Developer building production backend architectures for retail ERP and fintech platforms. I translate complex business workflows—from inventory and billing to live financial ledgers—into clean, transactional Java services and dependable REST APIs.",
  location: "Kannur, Kerala, India",
  relocation: "Open to relocation",
  email: "rhishikanpavithran@gmail.com",
  phone: "+91 90727 63653",
  phoneHref: "tel:+919072763653",
  resumePath: "assets/resume.pdf",
  github: "https://github.com/Rhishika-N-Pavithran",
  linkedin: "https://linkedin.com/in/rhishika-n-pavithran"
};

export const RECRUITER_HIGHLIGHTS = [
  {
    label: "CURRENT ROLE",
    title: "Software Developer",
    detail: "Ignosi Enterprises · Apr 2025 – Present"
  },
  {
    label: "CORE STACK",
    title: "Java · Spring Boot",
    detail: "Spring MVC, JPA / Hibernate, MySQL"
  },
  {
    label: "PRODUCTION DOMAINS",
    title: "ERP & Fintech",
    detail: "Billing, stock, purchasing & live balances"
  },
  {
    label: "EDUCATION",
    title: "MCA · BCA 84%",
    detail: "Pursuing MCA (IGNOU) · 90% Plus Two"
  }
];

export const PROJECTS = [
  {
    id: "jewellery-erp",
    number: "01",
    featured: true,
    category: "PROFESSIONAL PROJECT",
    visualTag: "01 / PROFESSIONAL EXPERIENCE",
    title: "Jewellery ERP System",
    shortDescription:
      "A production business management platform supporting jewellery operations, inventory, purchasing, billing, and financial workflows.",
    technologies: ["Java", "Spring Boot", "Hibernate", "MySQL"],
    note: "Proprietary professional project · Source code not public",
    previewType: "erp",
    previewData: {
      headerLeft: "BUSINESS MANAGEMENT",
      headerRight: "ERP SYSTEM",
      blocks: [
        { label: "STOCK", title: "Management" },
        { label: "SALES", title: "Workflows" },
        { label: "FINANCE", title: "Operations" }
      ],
      footer: "Jewellery ERP · Backend Development"
    },
    details: {
      overview:
        "A live, production enterprise resource planning platform built for retail jewellery businesses, unifying day-to-day store operations with backend financial accuracy.",
      purposeAndProblem:
        "Jewellery operations involve tightly coupled inventory movement, purchases, sales billing, customer investment schemes, and financial reporting that must remain accurate across every transaction.",
      keyFeatures: [
        "Spring Boot backend modules covering stock management, purchase tracking, and sales workflows",
        "Customer investment scheme workflows and billing enhancements",
        "Inventory and financial reporting backed by JPA/Hibernate and MySQL",
        "Production bug resolution and transactional workflow stability"
      ],
      roleAndResponsibilities:
        "Backend Developer on the Core Team at Ignosi Enterprises (June 2025 – Present). Responsible for backend feature development, requirement analysis, database operations, bug fixing, and collaborating with the lead developer on architecture and code quality.",
      challengesAndSolutions:
        "Ensuring transactional integrity across interdependent modules such as stock updates, billing, and financial reporting—addressed by structuring clean JPA/Hibernate service workflows and validating database operations closely with the lead developer.",
      contributionsAndOutcomes:
        "Delivered production backend features and enhancements for a live ERP platform while strengthening hands-on engineering skills in Java, Spring Boot, Hibernate, and MySQL transactional systems."
    }
  },
  {
    id: "resort-booking",
    number: "02",
    featured: false,
    category: "FULL STACK DEVELOPMENT",
    visualTag: "02 / FULL STACK PROJECT",
    title: "Resort Booking Management System",
    shortDescription:
      "Developed a 24-hour online room booking system for a hospitality use case in Ramakkalmedu.",
    technologies: ["Server-Side Logic", "MySQL", "HTML", "CSS", "JavaScript"],
    note: "Full-stack academic / practical hospitality web application",
    previewType: "resort",
    previewData: {
      eyebrow: "RAMAKKALMEDU",
      titleLines: ["Resort", "Booking"],
      subtitle: "24-HOUR ONLINE BOOKING SYSTEM"
    },
    details: {
      overview:
        "An end-to-end online room reservation web application designed to allow guests to browse and book resort stays around the clock.",
      purposeAndProblem:
        "Hospitality guests need a straightforward, always-available way to check room availability and place bookings online without relying on manual phone coordination.",
      keyFeatures: [
        "Relational MySQL database schema for rooms and booking records",
        "Responsive frontend interface built with HTML, CSS, and JavaScript",
        "24-hour online booking flow connecting user requests to persistent server-side storage"
      ],
      roleAndResponsibilities:
        "Designed the relational database schema, built the responsive frontend interface, and implemented the full-stack application structure.",
      challengesAndSolutions:
        "Structuring clear relational tables and connecting frontend booking inputs reliably to backend persistence—solved by modeling clean database relationships and validating user-facing booking flows end to end.",
      contributionsAndOutcomes:
        "Built a complete full-stack web solution from schema design to UI implementation, gaining practical experience bridging frontend usability with relational database operations."
    }
  },
  {
    id: "fintech-live-data",
    number: "03",
    featured: false,
    category: "ANDROID FEATURE DEVELOPMENT",
    visualTag: "03 / INTERNSHIP PROJECT",
    title: "Fintech Live Data Feature",
    shortDescription:
      "Developed a feature for a fintech Android application to retrieve and display live financial information.",
    technologies: ["Android", "Database Integration", "Live Data"],
    note: "Android Development Internship Project · February 2025",
    previewType: "fintech",
    previewData: {
      label: "FINANCIAL OVERVIEW",
      title: "Live Balance",
      subtitle: "Real-time Data",
      tiles: ["Cash in Hand", "Fintech Balance", "Customer Data"]
    },
    details: {
      overview:
        "A dedicated real-time financial summary feature built during my Android Development Internship to surface up-to-date cash and account balances inside a fintech mobile app.",
      purposeAndProblem:
        "Users and staff interacting with fintech workflows need immediate visibility into current cash-in-hand and fintech account balances without stale or manually reconciled figures.",
      keyFeatures: [
        "Real-time retrieval of in-hand cash figures from a live database",
        "Live fintech balance display synchronized with operational records",
        "Clean mobile UI presentation alongside customer financial data"
      ],
      roleAndResponsibilities:
        "Android Development Intern (February 2025). Implemented the live database data retrieval integration and connected financial records to the mobile application display.",
      challengesAndSolutions:
        "Retrieving live financial values reliably into an Android interface—addressed by integrating direct live database queries and verifying accurate display across cash-in-hand and fintech balances.",
      contributionsAndOutcomes:
        "Delivered a functional live-data fintech feature during the internship, establishing hands-on experience with real-time database integration and financial data workflows."
    }
  }
];

export const EXPERIENCES = [
  {
    id: "ignosi",
    period: "APRIL 2025 — PRESENT",
    isCurrent: true,
    role: "Software Developer",
    company: "IGNOSI ENTERPRISES",
    location: "Technopark, Trivandrum, Kerala",
    subroles: [
      {
        title: "Jewellery ERP — Backend Developer · Core Team",
        period: "June 2025 — Present",
        bullets: [
          "Contribute to backend feature development and requirement implementation for a live jewellery ERP platform.",
          "Develop and maintain Spring Boot modules covering stock management, purchase tracking, sales workflows and investment schemes.",
          "Implement enhancements across billing, inventory and financial reporting using JPA/Hibernate and MySQL.",
          "Collaborate with the lead developer on architecture, code quality and transactional integrity.",
          "Identify and resolve bugs and production issues to keep live business operations smooth."
        ]
      },
      {
        title: "Fintech Platform — Backend & Application Developer",
        period: "April 2025 — Present",
        bullets: [
          "Contributed to a fintech product through feature development, transactional logic, and bug fixes.",
          "Studied product architecture and financial business workflows to support ongoing releases."
        ]
      }
    ],
    tech: ["Java", "Spring Boot", "Spring MVC", "JPA", "Hibernate", "MySQL"]
  },
  {
    id: "internship",
    period: "FEBRUARY 2025",
    isCurrent: false,
    role: "Android Development Intern",
    company: "INTERNSHIP PROJECT",
    location: null,
    description:
      "Developed a feature for an Android application to display real-time in-hand cash and fintech account balances by retrieving financial information from a live database.",
    tech: ["Android", "Database Integration", "Live Data Retrieval"]
  }
];

export const ABOUT = {
  lead: "I'm a Java Backend and Full Stack Developer passionate about building applications that solve real business problems.",
  paragraphs: [
    "At Ignosi Enterprises, I work on a live jewellery ERP platform, contributing to backend development across stock management, purchasing, sales, billing and financial workflows.",
    "My experience also spans fintech application workflows and real-time financial data integration during my internship, strengthening my foundation in data-driven engineering.",
    "I enjoy understanding how business processes translate into application logic, developing database-driven solutions and improving my backend engineering skills."
  ],
  pillars: [
    {
      number: "01",
      title: "Backend Development",
      description: "Server-side functionality, clean OOP architecture and business logic."
    },
    {
      number: "02",
      title: "Database Workflows",
      description: "Relational database design, JPA/Hibernate queries and transactional workflows."
    },
    {
      number: "03",
      title: "Full Stack Perspective",
      description: "Connecting reliable APIs with responsive, usable frontend interfaces."
    }
  ],
  specializations: [
    {
      number: "01 / 04",
      symbol: "⌘",
      title: "Backend Applications",
      description:
        "Server-side application development, business logic implementation and backend workflows using Java and Spring Boot."
    },
    {
      number: "02 / 04",
      symbol: "{ }",
      title: "REST API Development",
      description:
        "Designing structured application endpoints and connecting backend services cleanly with client interfaces."
    },
    {
      number: "03 / 04",
      symbol: "▤",
      title: "Database-Driven Systems",
      description:
        "Relational schema modeling, JPA/Hibernate integration and consistent business transaction workflows."
    },
    {
      number: "04 / 04",
      symbol: "◈",
      title: "Application Development",
      description:
        "Collaborating across backend and frontend layers to deliver dependable, production-ready business software."
    }
  ]
};

export const SKILLS_LIST = [
  {
    id: "languages",
    index: "01",
    title: "Languages",
    items: ["Java", "SQL", "JavaScript", "HTML", "CSS"]
  },
  {
    id: "frameworks",
    index: "02",
    title: "Frameworks & Libraries",
    items: ["Spring Boot", "Spring MVC", "JPA", "Hibernate"]
  },
  {
    id: "databases",
    index: "03",
    title: "Databases",
    items: ["MySQL", "Relational Database Design"]
  },
  {
    id: "tools",
    index: "04",
    title: "Development Tools",
    items: ["Git", "GitHub", "Postman", "Maven", "VS Code", "Spring Tools Suite"]
  },
  {
    id: "concepts",
    index: "05",
    title: "Core Concepts",
    items: ["OOP", "REST API Design", "MVC Architecture", "Full Stack Development"]
  },
  {
    id: "professional",
    index: "06",
    title: "Professional Skills",
    items: ["Collaboration", "Problem Solving", "Adaptability", "Time Management"]
  }
];

export const SKILLS_MAP_DATA = [
  {
    id: "languages",
    label: "Languages",
    hub: { x: 24, y: 24 },
    note: "Core programming and query languages used across backend services and UI layers.",
    skills: [
      { name: "Java", x: 10, y: 12, note: "Primary backend language powering Jewellery ERP business logic and Core Java modules." },
      { name: "SQL", x: 32, y: 10, note: "Relational querying, reporting, and transactional integrity across MySQL databases." },
      { name: "JavaScript", x: 11, y: 31, note: "Client-side interactivity for full-stack applications and web UIs." },
      { name: "HTML", x: 20, y: 40, note: "Semantic document structure for responsive web interfaces." },
      { name: "CSS", x: 35, y: 36, note: "Responsive layout architecture, theming, and UI styling." }
    ]
  },
  {
    id: "frameworks",
    label: "Frameworks",
    hub: { x: 75, y: 23 },
    note: "Enterprise Java frameworks for RESTful APIs, persistence, and modular backend services.",
    skills: [
      { name: "Spring Boot", x: 66, y: 10, note: "Production Jewellery ERP modules covering stock, purchases, sales, and investment schemes." },
      { name: "Spring MVC", x: 86, y: 12, note: "Structured controller routing and layered MVC web architecture." },
      { name: "JPA", x: 88, y: 30, note: "Entity modeling and repository abstractions for transactional data workflows." },
      { name: "Hibernate", x: 68, y: 37, note: "ORM mapping and relational persistence across billing, inventory, and finance." }
    ]
  },
  {
    id: "databases",
    label: "Databases",
    hub: { x: 18, y: 63 },
    note: "Relational schema architecture and live operational data retrieval.",
    skills: [
      { name: "MySQL", x: 8, y: 54, note: "Production relational database for Jewellery ERP and Resort Booking System." },
      { name: "Relational Database Design", x: 14, y: 76, note: "Normalized tables, foreign keys, and transactional schema design." }
    ]
  },
  {
    id: "tools",
    label: "Dev Tools",
    hub: { x: 81, y: 63 },
    note: "Daily engineering workflow for builds, API testing, version control, and IDEs.",
    skills: [
      { name: "Git", x: 91, y: 49, note: "Branching, commits, and collaborative source version control." },
      { name: "GitHub", x: 91, y: 61, note: "Repository hosting and code collaboration." },
      { name: "Postman", x: 90, y: 74, note: "Testing REST endpoints, payloads, and backend API responses." },
      { name: "Maven", x: 73, y: 75, note: "Java dependency management and project builds." },
      { name: "Spring Tools Suite", x: 65, y: 54, note: "Primary IDE for Spring Boot & Java backend development." },
      { name: "VS Code", x: 77, y: 86, note: "Lightweight editor for frontend, scripts, and documentation." }
    ]
  },
  {
    id: "concepts",
    label: "Concepts",
    hub: { x: 37, y: 82 },
    note: "Architectural principles guiding maintainable, scalable backend software.",
    skills: [
      { name: "OOP", x: 25, y: 89, note: "Object-oriented design for clean, reusable domain modules." },
      { name: "REST API Design", x: 38, y: 92, note: "Structured endpoints connecting Java services with client interfaces." },
      { name: "MVC Architecture", x: 50, y: 86, note: "Clear separation of controllers, business services, and persistence." },
      { name: "Full Stack Development", x: 48, y: 71, note: "End-to-end delivery from relational database to responsive UI." }
    ]
  },
  {
    id: "professional",
    label: "Professional",
    hub: { x: 61, y: 78 },
    note: "Team collaboration and delivery habits demonstrated on live core engineering teams.",
    skills: [
      { name: "Collaboration", x: 57, y: 63, note: "Working closely with lead developers on architecture and code quality." },
      { name: "Problem Solving", x: 64, y: 90, note: "Diagnosing production bugs and translating business rules into code." },
      { name: "Adaptability", x: 52, y: 42, note: "Contributing across ERP, fintech, and Android internship stacks." },
      { name: "Time Management", x: 42, y: 60, note: "Balancing production engineering with ongoing MCA studies." }
    ]
  }
];

export const EDUCATION = [
  {
    step: "01",
    period: "2020 — 2022",
    degree: "Higher Secondary — Plus Two",
    institution: "PRM Kolavalloor HSS",
    status: "90%",
    isCurrent: false
  },
  {
    step: "02",
    period: "2022 — 2025",
    degree: "Bachelor of Computer Applications",
    institution: "NSS College Rajakumari · Mahatma Gandhi University",
    status: "84% · Graduated",
    isCurrent: false
  },
  {
    step: "03",
    period: "JANUARY 2026 — PRESENT",
    degree: "Master of Computer Applications",
    institution: "IGNOU — Indira Gandhi National Open University",
    status: "Currently Pursuing",
    isCurrent: true
  }
];

export const CERTIFICATIONS_AND_ACHIEVEMENTS = [
  {
    id: "atlassian-jira",
    kind: "learning-badge",
    featured: true,
    title: "Get Started Quickly with Jira",
    issuer: "Atlassian",
    status: "Completed Learning Course · Completion Badge Earned",
    badgeSubtitle: "Atlassian Learning Achievement",
    note: "Completed learning course with completion badge (not an official Atlassian professional certification).",
    pdfPath: null
  },
  {
    id: "core-java",
    kind: "course",
    featured: false,
    title: "Core Java — Multithreading and Classes",
    issuer: "LearnKartS",
    status: "Completed Course",
    badgeSubtitle: "Technical Course Completion",
    note: "Focused on Core Java classes, object-oriented fundamentals, and multithreading concepts.",
    pdfPath: null
  },
  {
    id: "docker-fundamentals",
    kind: "course",
    featured: false,
    title: "Docker Fundamentals",
    issuer: "LearnKartS",
    status: "Completed Course",
    badgeSubtitle: "Technical Course Completion",
    note: "Covered containerization fundamentals and developer workflow basics with Docker.",
    pdfPath: null
  }
];
