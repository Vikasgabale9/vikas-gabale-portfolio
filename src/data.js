export const links = {
  email: "vikasgabale9@gmail.com",
  github: "https://github.com/Vikasgabale9",
  portfolioRepo: "https://github.com/Vikasgabale9/Portfolio",
  linkedin: "https://www.linkedin.com/in/vikas-gabale",
  leetcode: "https://leetcode.com/u/vikasgabale/",
  hackerrank: "https://www.hackerrank.com/profile/vikasgabale9",
  resume: "/resume.pdf",
};

export const navItems = [
  { id: "about", index: "01", label: "About" },
  { id: "skills", index: "02", label: "Skills" },
  { id: "dsa", index: "03", label: "DSA" },
  { id: "projects", index: "04", label: "Projects" },
  { id: "freelance", index: "05", label: "Freelance" },
  { id: "contact", index: "06", label: "Contact" },
];

export const blueprintNodes = [
  {
    id: "core",
    code: "CORE / 00",
    cx: 310,
    cy: 260,
    labelX: 322,
    labelY: 254,
    summary: "SPRING BOOT SERVICE CORE · BUSINESS LOGIC & DOMAIN BOUNDARIES",
  },
  {
    id: "a1",
    code: "NODE A1",
    cx: 310,
    cy: 78,
    labelX: 322,
    labelY: 72,
    summary: "API GATEWAY & SECURITY · JWT AUTH & OAUTH2 RESOURCE SERVER",
  },
  {
    id: "b2",
    code: "NODE B2",
    cx: 468,
    cy: 169,
    labelX: 479,
    labelY: 166,
    summary: "ASYNC EVENT BUS · KAFKA STREAMS & TRANSACTIONAL OUTBOX",
  },
  {
    id: "base",
    code: "BASE PLANE",
    cx: 310,
    cy: 441,
    labelX: 322,
    labelY: 456,
    summary: "PERSISTENCE LAYER · POSTGRESQL, MYSQL, MONGODB & FLYWAY",
  },
];

export const profileSpecs = [
  {
    iconName: "GraduationCap",
    label: "EDUCATION",
    title: "B.Sc. Computer Science",
    detail: "SRTM University · 2025 · CGPA 8.0 / 10",
  },
  {
    iconName: "Server",
    label: "SPECIALIZATION",
    title: "Backend & API Engineering",
    detail: "Java · Spring Boot · REST APIs · Microservices",
  },
  {
    iconName: "Compass",
    label: "CURRENT FOCUS",
    title: "Software engineering roles",
    detail: "Java Developer · Backend Engineer · SDE-1 · Full-Stack",
  },
  {
    iconName: "Workflow",
    label: "ENGINEERING APPROACH",
    title: "Build with reliability in mind",
    detail: "Clear APIs · Data integrity · Security · Maintainability",
  },
  {
    iconName: "BriefcaseBusiness",
    label: "TECHNICAL TRAINING",
    title: "Java Developer Trainee",
    detail: "Naresh IT Technologies · Hyderabad · Dec 2025 – May 2026",
  },
  {
    iconName: "FileCode2",
    label: "CERTIFICATIONS & PROBLEM SOLVING",
    title: "3 HackerRank certifications · 150+ DSA problems",
    detail: "Software Engineer Intern · Java · SQL · TCS NQT Programming: 100%",
  },
];

export const coreSkillOverview = {
  indexLabel: "CORE / 00",
  title: "Engineering Core",
  description:
    "Technologies extracted directly from source code, Maven POMs, frontend package manifests, Dockerfiles, and CI workflows across active repositories.",
  items: [
    "Java 17 / 21 / 25",
    "Spring Boot 3 & 4",
    "REST & Reactive APIs",
    "PostgreSQL & MySQL",
    "Apache Kafka",
    "React & Vite",
    "Docker & GitHub Actions",
  ],
  repos: [
    "HourBook",
    "StockGuard",
    "ShadowBase",
    "Hotel-Microservices",
    "dentex-mart-backend",
  ],
};

export const skills = [
  {
    id: "languages",
    title: "Programming Languages",
    shortLabel: "LANGUAGES",
    iconName: "Terminal",
    x: 50,
    y: 15,
    description:
      "Core languages used across backend services, relational schema definitions, and modern web interfaces.",
    items: ["Java (17 / 21 / 25)", "JavaScript", "SQL", "HTML5", "CSS3"],
    repos: ["StockGuard", "ShadowBase", "HourBook", "Portfolio"],
  },
  {
    id: "backend",
    title: "Backend Development",
    shortLabel: "BACKEND",
    iconName: "Server",
    x: 80,
    y: 28,
    description:
      "Production Java frameworks, security layers, validation, and external SDK integrations verified in Maven dependencies.",
    items: [
      "Spring Boot",
      "Spring Web / WebMVC",
      "Spring WebFlux",
      "Spring Data JPA",
      "Hibernate",
      "Spring Security",
      "OAuth2 Resource Server",
      "JWT (JJWT)",
      "Spring Mail",
      "Bean Validation",
      "Lombok",
      "Razorpay SDK",
      "Cloudinary SDK",
    ],
    repos: [
      "HourBook",
      "StockGuard",
      "ShadowBase",
      "dentex-mart-backend",
      "redpulse",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    shortLabel: "FRONTEND",
    iconName: "Layers3",
    x: 84,
    y: 59,
    description:
      "Component-driven SPAs and server-rendered templates built with React, Vite, and Thymeleaf.",
    items: [
      "React (18 / 19)",
      "Vite",
      "React Router",
      "Axios",
      "Bootstrap / React-Bootstrap",
      "Recharts",
      "Lucide React",
      "Thymeleaf",
    ],
    repos: ["Portfolio", "ShadowBase/Frontend", "HourBook", "QuizApp"],
  },
  {
    id: "databases",
    title: "Databases",
    shortLabel: "DATABASES",
    iconName: "Database",
    x: 67,
    y: 84,
    description:
      "Relational and document persistence engines, JDBC drivers, and versioned schema migrations.",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Flyway Migrations",
      "H2 Database",
      "Oracle JDBC",
    ],
    repos: [
      "StockGuard",
      "ShadowBase",
      "HourBook",
      "Hotel-Microservices",
      "dentex-mart-backend",
    ],
  },
  {
    id: "distributed",
    title: "Distributed Systems",
    shortLabel: "DISTRIBUTED",
    iconName: "Network",
    x: 33,
    y: 84,
    description:
      "Event-driven messaging, reliability patterns, and Spring Cloud service orchestration across microservices.",
    items: [
      "Apache Kafka",
      "Redpanda Cloud",
      "Transactional Outbox",
      "Dead Letter Topic (DLT)",
      "Idempotency Locks",
      "Spring Cloud Gateway",
      "Spring Cloud Config",
      "Netflix Eureka",
      "Resilience4j",
    ],
    repos: ["StockGuard", "ShadowBase", "Hotel-Microservices"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    shortLabel: "CLOUD & DEVOPS",
    iconName: "CloudCog",
    x: 16,
    y: 59,
    description:
      "Multi-stage container builds, automated CI/CD pipelines, telemetry endpoints, and cloud hosting.",
    items: [
      "Docker (Multi-stage Alpine)",
      "GitHub Actions CI/CD",
      "GitHub Container Registry",
      "Spring Boot Actuator",
      "Aiven Cloud MySQL",
      "Render",
      "AWS EC2 & RDS / Nginx",
    ],
    repos: ["StockGuard", "HourBook", "ShadowBase", "Hotel-Microservices"],
  },
  {
    id: "testing",
    title: "Testing & Dev Tools",
    shortLabel: "TESTING & TOOLS",
    iconName: "Wrench",
    x: 20,
    y: 28,
    description:
      "Automated test suites, concurrency verification, API docs, build wrappers, and linters.",
    items: [
      "Spring Boot Test / JUnit",
      "Spring Security Test",
      "Reactor Test",
      "Springdoc OpenAPI / Swagger",
      "Maven & Maven Wrapper",
      "Oxlint",
      "Git & GitHub",
    ],
    repos: [
      "StockGuard",
      "ShadowBase",
      "lostfound-tracker",
      "Ticket-Booking-Application",
    ],
  },
];

export const dsaProfile = {
  leetcodeUrl: "https://leetcode.com/u/vikasgabale/",
  hackerrankUrl: "https://www.hackerrank.com/profile/vikasgabale9",
  handle: "vikasgabale",
  totalSolved: 125,
  totalSubmissions: 203,
  breakdown: {
    easy: 97,
    medium: 26,
    hard: 2,
  },
  contestRating: null,
  primaryLanguage: {
    name: "Java",
    solved: 123,
    share: "98.4%",
    others: ["MySQL (1)", "JavaScript (1)"],
  },
  topics: [
    { name: "Array", count: 57 },
    { name: "String", count: 40 },
    { name: "Math", count: 28 },
    { name: "Hash Table", count: 27 },
    { name: "Two Pointers", count: 23 },
    { name: "Sorting", count: 13 },
    { name: "Binary Search", count: 11 },
    { name: "Tree / Binary Tree", count: 9 },
    { name: "Linked List", count: 9 },
    { name: "Simulation", count: 9 },
    { name: "Dynamic Programming", count: 7 },
    { name: "Depth-First Search", count: 7 },
    { name: "Sliding Window", count: 6 },
    { name: "Stack", count: 6 },
    { name: "Recursion", count: 6 },
    { name: "Bit Manipulation", count: 6 },
    { name: "Breadth-First Search", count: 4 },
    { name: "Divide & Conquer", count: 4 },
    { name: "Greedy", count: 2 },
    { name: "Trie", count: 1 },
    { name: "Union-Find", count: 1 },
  ],
};

export const algoVisuals = [
  {
    id: "bfs",
    label: "GRAPH BFS",
    complexity: "TIME O(V + E) · SPACE O(V)",
    nodes: [
      { id: "S", label: "S", x: 95, y: 148 },
      { id: "A", label: "A", x: 205, y: 74 },
      { id: "B", label: "B", x: 205, y: 222 },
      { id: "C", label: "C", x: 335, y: 64 },
      { id: "D", label: "D", x: 335, y: 152 },
      { id: "E", label: "E", x: 335, y: 234 },
      { id: "T", label: "T", x: 455, y: 148 },
    ],
    edges: [
      ["S", "A"],
      ["S", "B"],
      ["A", "C"],
      ["A", "D"],
      ["B", "D"],
      ["B", "E"],
      ["C", "T"],
      ["D", "T"],
      ["E", "T"],
    ],
    steps: [
      {
        activeNode: "S",
        visited: ["S"],
        activeEdge: null,
        note: "STEP 01 · Enqueue source vertex S (depth 0) into FIFO queue.",
      },
      {
        activeNode: "A",
        visited: ["S", "A"],
        activeEdge: "S-A",
        note: "STEP 02 · Pop S and visit level-1 neighbor A (depth 1).",
      },
      {
        activeNode: "B",
        visited: ["S", "A", "B"],
        activeEdge: "S-B",
        note: "STEP 03 · Visit remaining level-1 neighbor B before expanding deeper.",
      },
      {
        activeNode: "C",
        visited: ["S", "A", "B", "C"],
        activeEdge: "A-C",
        note: "STEP 04 · Expand A → enqueue unvisited vertex C (depth 2).",
      },
      {
        activeNode: "D",
        visited: ["S", "A", "B", "C", "D"],
        activeEdge: "A-D",
        note: "STEP 05 · Expand A → mark D visited (shared frontier with B).",
      },
      {
        activeNode: "E",
        visited: ["S", "A", "B", "C", "D", "E"],
        activeEdge: "B-E",
        note: "STEP 06 · Expand B → enqueue E; D is skipped (already visited).",
      },
      {
        activeNode: "T",
        visited: ["S", "A", "B", "C", "D", "E", "T"],
        activeEdge: "C-T",
        note: "STEP 07 · Shortest unweighted path S → A → C → T verified in 3 hops.",
      },
    ],
  },
  {
    id: "bst",
    label: "BINARY TREE",
    complexity: "AVG SEARCH O(log N) · SPACE O(H)",
    nodes: [
      { id: "50", label: "50", x: 275, y: 48 },
      { id: "25", label: "25", x: 165, y: 120 },
      { id: "75", label: "75", x: 385, y: 120 },
      { id: "12", label: "12", x: 105, y: 205 },
      { id: "36", label: "36", x: 220, y: 205 },
      { id: "64", label: "64", x: 330, y: 205 },
      { id: "90", label: "90", x: 445, y: 205 },
      { id: "31", label: "31", x: 190, y: 262 },
    ],
    edges: [
      ["50", "25"],
      ["50", "75"],
      ["25", "12"],
      ["25", "36"],
      ["75", "64"],
      ["75", "90"],
      ["36", "31"],
    ],
    steps: [
      {
        activeNode: "50",
        visited: ["50"],
        activeEdge: null,
        note: "STEP 01 · Compare target key 31 against root node 50 (31 < 50 → branch left).",
      },
      {
        activeNode: "25",
        visited: ["50", "25"],
        activeEdge: "50-25",
        note: "STEP 02 · Compare 31 against node 25 (31 > 25 → branch right).",
      },
      {
        activeNode: "36",
        visited: ["50", "25", "36"],
        activeEdge: "25-36",
        note: "STEP 03 · Compare 31 against node 36 (31 < 36 → branch left).",
      },
      {
        activeNode: "31",
        visited: ["50", "25", "36", "31"],
        activeEdge: "36-31",
        note: "STEP 04 · Target key 31 matched at depth 3 without scanning right subtree.",
      },
    ],
  },
  {
    id: "dp",
    label: "DP LATTICE",
    complexity: "TIME O(N) · SPACE O(1)",
    nodes: [
      { id: "0", label: "F0", x: 70, y: 148 },
      { id: "1", label: "F1", x: 152, y: 148 },
      { id: "2", label: "F2", x: 234, y: 148 },
      { id: "3", label: "F3", x: 316, y: 148 },
      { id: "4", label: "F4", x: 398, y: 148 },
      { id: "5", label: "F5", x: 480, y: 148 },
    ],
    edges: [
      ["0", "1"],
      ["1", "2"],
      ["2", "3"],
      ["3", "4"],
      ["4", "5"],
    ],
    steps: [
      {
        activeNode: "1",
        visited: ["0", "1"],
        activeEdge: "0-1",
        note: "STEP 01 · Initialize base states dp[0] = 0, dp[1] = 1 in rolling registers.",
      },
      {
        activeNode: "2",
        visited: ["0", "1", "2"],
        activeEdge: "1-2",
        note: "STEP 02 · Transition dp[2] = dp[1] + dp[0] = 1 via bottom-up memoization.",
      },
      {
        activeNode: "3",
        visited: ["0", "1", "2", "3"],
        activeEdge: "2-3",
        note: "STEP 03 · Transition dp[3] = dp[2] + dp[1] = 2 while sliding state pointers.",
      },
      {
        activeNode: "4",
        visited: ["0", "1", "2", "3", "4"],
        activeEdge: "3-4",
        note: "STEP 04 · Transition dp[4] = dp[3] + dp[2] = 3 with constant memory footprint.",
      },
      {
        activeNode: "5",
        visited: ["0", "1", "2", "3", "4", "5"],
        activeEdge: "4-5",
        note: "STEP 05 · Converge on dp[5] = 5 in linear O(N) time and O(1) space.",
      },
    ],
  },
];

export const projects = [
  {
    id: "hourbook",
    number: "01",
    name: "HourBook",
    type: "SPORTS GROUND BOOKING PLATFORM",
    summary:
      "A sports ground booking and management platform with separate workflows for administrators, vendors and users.",
    description:
      "The project brings together user authentication, vendor onboarding and KYC, ground management, booking workflows and payment processing. The implementation focuses on role-based access, validated booking flows and reliable payment event handling.",
    stack: [
      "Java 17",
      "Spring Boot 3.5.15",
      "Spring Security",
      "Spring Data JPA",
      "MySQL",
      "JWT",
      "Thymeleaf",
      "Razorpay",
      "Cloudinary",
      "Docker",
    ],
    architecture: [
      {
        label: "USER / VENDOR",
        role: "Role-scoped clients",
        detail:
          "Separate authenticated workflows for Admin review, Vendor ground/KYC management, and User slot booking.",
      },
      {
        label: "SPRING BOOT API",
        role: "Security & validation",
        detail:
          "Spring Security + JWT guards endpoints while domain validation enforces conflict-free booking state.",
      },
      {
        label: "MYSQL + RAZORPAY",
        role: "Persistence & webhooks",
        detail:
          "Aiven / RDS MySQL persistence paired with Razorpay order verification and idempotent webhook processing.",
      },
    ],
    highlights: [
      "Implemented authentication and role-based authorization for Admin, Vendor and User workflows.",
      "Built vendor onboarding, KYC and ground management functionality.",
      "Developed booking workflows with validation and persistence.",
      "Integrated Razorpay order and payment verification flows.",
      "Added Razorpay webhook validation and idempotency to avoid processing the same event more than once.",
    ],
    github: "https://github.com/Vikasgabale9/HourBook",
    live: "https://hourbook.vikasgabale.in",
    featured: true,
  },
  {
    id: "stockguard",
    number: "02",
    name: "StockGuard",
    type: "CONCURRENT INVENTORY RESERVATION SYSTEM",
    summary:
      "A backend system designed around concurrency-safe inventory reservations, idempotent requests and reliable event delivery.",
    description:
      "StockGuard explores how to protect inventory from overselling while handling repeated client requests and asynchronous event processing. The implementation combines database transaction controls with Kafka messaging and an outbox-based event flow.",
    stack: [
      "Java 25",
      "Spring Boot 4.1",
      "PostgreSQL",
      "Apache Kafka",
      "Redpanda Cloud",
      "Docker",
      "GitHub Actions",
      "Swagger / OpenAPI",
    ],
    architecture: [
      {
        label: "RESERVATION API",
        role: "Idempotent ingress",
        detail:
          "Tracks request identifiers persistently so retried client calls never double-reserve stock.",
      },
      {
        label: "POSTGRESQL + OUTBOX",
        role: "Atomic state & outbox",
        detail:
          "Transaction controls and atomic stock updates commit reservation state alongside outbox records.",
      },
      {
        label: "KAFKA EVENTS",
        role: "Reliable delivery + DLT",
        detail:
          "Outbox events publish to Kafka/Redpanda with duplicate-event guards and Dead Letter Topic handling.",
      },
    ],
    highlights: [
      "Implemented idempotent reservation requests using persistent event/request tracking.",
      "Used PostgreSQL transaction controls and atomic stock updates to prevent overselling.",
      "Tested concurrent reservation attempts against a finite inventory.",
      "Implemented the Transactional Outbox pattern for reliable event publication.",
      "Added duplicate-event handling, a Dead Letter Topic, and GitHub Actions CI + GHCR Docker publishing.",
    ],
    github: "https://github.com/Vikasgabale9/StockGuard",
    live: "https://stockguard-9xeq.onrender.com/swagger-ui/index.html",
    featured: true,
  },
  {
    id: "hotel",
    number: "03",
    name: "Hotel Rating Microservices Platform",
    type: "JAVA MICROSERVICES APPLICATION",
    summary:
      "A hotel rating application separated into User, Hotel and Rating services.",
    description:
      "The project explores service decomposition and communication across independently running Spring Boot services, with service discovery, centralized config, OAuth2 resource-server security, Resilience4j, and an API gateway layer.",
    stack: [
      "Java 25",
      "Spring Boot 4.1",
      "Spring Cloud Gateway",
      "Config Server",
      "Netflix Eureka",
      "Resilience4j",
      "OAuth2 JWT",
      "MySQL",
      "MongoDB",
    ],
    architecture: [
      {
        label: "API GATEWAY",
        role: "Routing & Auth0 JWT",
        detail:
          "Routes external requests dynamically via Eureka while enforcing OAuth2 Resource Server JWT validation.",
      },
      {
        label: "USER / HOTEL SERVICES",
        role: "MySQL + Resilience4j",
        detail:
          "Manages user and hotel records in MySQL with circuit breakers, retries, and rate limiters.",
      },
      {
        label: "RATING SERVICE",
        role: "Document store (MongoDB)",
        detail:
          "Stores and aggregates hotel ratings in MongoDB, combined with hotel details on request.",
      },
    ],
    highlights: [
      "Structured the application into ConfigServer, ServiceRegistry, Gateway, User, Hotel, and Rating services.",
      "Integrated Netflix Eureka for service registration and discovery.",
      "Configured Spring Cloud Config Server backed by a dedicated Git configuration repository.",
      "Used MySQL for User and Hotel data and MongoDB for Rating service data.",
      "Added Resilience4j circuit breakers, retries, and rate limiters alongside Auth0 OAuth2 JWT validation.",
    ],
    github: "https://github.com/Vikasgabale9/Hotel-Microservices",
    live: null,
    featured: false,
  },
];

export const services = [
  {
    title: "Java Backend Development",
    iconName: "Code2",
    items: [
      "Java & Spring Boot applications",
      "REST API development",
      "Authentication & authorization",
      "Backend business logic",
    ],
  },
  {
    title: "Full-Stack Web Development",
    iconName: "Layers3",
    items: [
      "React.js frontend development",
      "Spring Boot backend integration",
      "Responsive web applications",
      "Frontend / backend integration",
    ],
  },
  {
    title: "REST API Development & Integration",
    iconName: "GitBranch",
    items: [
      "API design and implementation",
      "Third-party API integration",
      "Request validation and error handling",
      "API documentation",
    ],
  },
  {
    title: "Database Design & Optimization",
    iconName: "Database",
    items: [
      "MySQL & PostgreSQL integration",
      "Schema and entity design",
      "Query and data access improvements",
      "Data management solutions",
    ],
  },
  {
    title: "Application Debugging & Maintenance",
    iconName: "Wrench",
    items: [
      "Backend bug fixing",
      "API debugging",
      "Code maintenance",
      "Feature enhancements",
    ],
  },
  {
    title: "Third-Party & Payment Integrations",
    iconName: "ShieldCheck",
    items: [
      "Payment gateway integration",
      "Email and notification integration",
      "External service integration",
      "Webhook handling",
    ],
  },
];

export const deliveryPhases = [
  {
    step: "01",
    title: "DISCOVERY",
    description: "Understand requirements, goals and project scope.",
  },
  {
    step: "02",
    title: "PLANNING",
    description: "Define technical requirements, deliverables and milestones.",
  },
  {
    step: "03",
    title: "DEVELOPMENT",
    description: "Build, test and refine the solution.",
  },
  {
    step: "04",
    title: "DELIVERY",
    description: "Hand over the completed work with documentation.",
  },
];
