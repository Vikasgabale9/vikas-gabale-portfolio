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
  { id: "freelance", index: "05", label: "Services" },
  { id: "contact", index: "06", label: "Contact" },
];

export const blueprintLayers = [
  {
    id: "frontend",
    code: "L01",
    title: "Frontend Application",
    shortTitle: "CLIENT / REACT UI",
    summary: "React.js, HTML5, CSS3, responsive interfaces & client state",
  },
  {
    id: "gateway",
    code: "L02",
    title: "API Gateway",
    shortTitle: "API GATEWAY",
    summary: "Request routing, path predicates, service lookup & edge boundaries",
  },
  {
    id: "auth",
    code: "L03",
    title: "Authentication Layer",
    shortTitle: "SECURITY / JWT",
    summary: "Spring Security, JWT verification, OAuth2 & role-based access control",
  },
  {
    id: "backend",
    code: "L04",
    title: "Backend Services",
    shortTitle: "SPRING BOOT CORE",
    summary: "Java domain logic, REST controllers, validation & transactional services",
  },
  {
    id: "messaging",
    code: "L05",
    title: "Messaging & Events",
    shortTitle: "KAFKA / OUTBOX",
    summary: "Apache Kafka, Transactional Outbox, idempotency & Dead Letter Topics",
  },
  {
    id: "database",
    code: "L06",
    title: "Database Layer",
    shortTitle: "SQL / NOSQL STORE",
    summary: "MySQL, PostgreSQL, MongoDB, Flyway migrations & ACID persistence",
  },
  {
    id: "infra",
    code: "L07",
    title: "Infrastructure",
    shortTitle: "DOCKER / CI-CD",
    summary: "Docker containers, GitHub Actions verification & cloud hosting",
  },
];

export const profileSpecs = [
  {
    iconName: "GraduationCap",
    label: "UNDERGRADUATE DEGREE",
    title: "Bachelor of Computer Science",
    detail: "SRTM University · Completed 2025 · CGPA 8.0 / 10",
  },
  {
    iconName: "BookOpen",
    label: "POSTGRADUATE DEGREE",
    title: "Master of Computer Applications (MCA)",
    detail: "Kurukshetra University · Pursuing Online (2025–2027)",
  },
  {
    iconName: "Server",
    label: "CORE ENGINEERING FOCUS",
    title: "Backend & Full-Stack Development",
    detail: "Java · Spring Boot · REST APIs · Microservices · React.js",
  },
  {
    iconName: "BriefcaseBusiness",
    label: "TECHNICAL TRAINING",
    title: "Java Developer Trainee",
    detail: "Naresh IT Technologies · Hyderabad · Dec 2025 – May 2026",
  },
  {
    iconName: "Workflow",
    label: "ENGINEERING APPROACH",
    title: "Build practical, dependable systems",
    detail: "Clear contracts · Data integrity · Security · Maintainable code",
  },
  {
    iconName: "FileCode2",
    label: "CERTIFICATIONS & PROBLEM SOLVING",
    title: "3 HackerRank certifications · DSA practice",
    detail: "Software Engineer Intern · Java · SQL · TCS NQT Programming: 100%",
  },
];

export const coreSkillOverview = {
  indexLabel: "CORE / 00",
  title: "Software Engineering Stack",
  description:
    "Technologies organized from inspected project source code, Maven dependencies, frontend manifests, and container configs—distinguishing implemented stack items from areas of ongoing exploration.",
  items: [
    { name: "Java & Spring Boot", status: "primary" },
    { name: "REST APIs & Microservices", status: "primary" },
    { name: "React.js & JavaScript", status: "primary" },
    { name: "PostgreSQL, MySQL & MongoDB", status: "primary" },
    { name: "Apache Kafka & Outbox", status: "primary" },
    { name: "Docker & GitHub Actions", status: "implemented" },
  ],
  repos: ["HourBook", "StockGuard", "ShadowBase", "Hotel-Microservices"],
};

export const skills = [
  {
    id: "languages",
    title: "Programming Languages",
    shortLabel: "LANGUAGES",
    iconName: "Terminal",
    x: 50,
    y: 16,
    description:
      "Core programming and query languages used across backend services, database migrations, and browser applications.",
    items: [
      { name: "Java", status: "primary" },
      { name: "JavaScript", status: "primary" },
      { name: "SQL", status: "primary" },
    ],
    repos: ["StockGuard", "ShadowBase", "HourBook", "Portfolio"],
  },
  {
    id: "backend",
    title: "Backend Development",
    shortLabel: "BACKEND",
    iconName: "Server",
    x: 82,
    y: 33,
    description:
      "Server-side frameworks, security modules, and API architectures extracted directly from project Maven configurations.",
    items: [
      { name: "Core Java", status: "primary" },
      { name: "Advanced Java", status: "primary" },
      { name: "Spring Boot", status: "primary" },
      { name: "Spring Data JPA", status: "primary" },
      { name: "Hibernate", status: "primary" },
      { name: "REST APIs", status: "primary" },
      { name: "Spring Security", status: "primary" },
      { name: "Microservices", status: "primary" },
      { name: "Spring WebFlux", status: "implemented" },
      { name: "Node.js", status: "learning" },
    ],
    repos: ["HourBook", "StockGuard", "ShadowBase", "Hotel-Microservices"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    shortLabel: "FRONTEND",
    iconName: "Layers3",
    x: 80,
    y: 72,
    description:
      "Component-driven user interfaces and server-rendered templates connected to backend REST services.",
    items: [
      { name: "React.js", status: "primary" },
      { name: "HTML", status: "primary" },
      { name: "CSS", status: "primary" },
      { name: "Vite", status: "implemented" },
      { name: "Thymeleaf", status: "implemented" },
    ],
    repos: ["Portfolio", "ShadowBase/Frontend", "HourBook", "QuizApp"],
  },
  {
    id: "databases",
    title: "Databases",
    shortLabel: "DATABASES",
    iconName: "Database",
    x: 50,
    y: 86,
    description:
      "Relational and document persistence engines, versioned migrations, and caching concepts.",
    items: [
      { name: "MySQL", status: "primary" },
      { name: "PostgreSQL", status: "primary" },
      { name: "MongoDB", status: "primary" },
      { name: "Flyway", status: "implemented" },
      { name: "Redis", status: "learning" },
    ],
    repos: ["StockGuard", "ShadowBase", "HourBook", "Hotel-Microservices"],
  },
  {
    id: "messaging",
    title: "Messaging & Distributed Systems",
    shortLabel: "DISTRIBUTED",
    iconName: "Network",
    x: 20,
    y: 72,
    description:
      "Asynchronous messaging, reliability patterns, service discovery, and resilience mechanisms implemented in Java backends.",
    items: [
      { name: "Apache Kafka", status: "primary" },
      { name: "Transactional Outbox Pattern", status: "primary" },
      { name: "Idempotency", status: "primary" },
      { name: "Event-driven Architecture", status: "primary" },
      { name: "Netflix Eureka", status: "implemented" },
      { name: "Spring Cloud Gateway", status: "implemented" },
      { name: "Resilience4j", status: "implemented" },
    ],
    repos: ["StockGuard", "ShadowBase", "Hotel-Microservices"],
  },
  {
    id: "tools",
    title: "Tools & Infrastructure",
    shortLabel: "TOOLS & INFRA",
    iconName: "Wrench",
    x: 18,
    y: 33,
    description:
      "Source control, build tooling, API testing, containerization, and cloud platforms.",
    items: [
      { name: "Git", status: "primary" },
      { name: "GitHub", status: "primary" },
      { name: "Maven", status: "primary" },
      { name: "Postman", status: "implemented" },
      { name: "Docker", status: "implemented" },
      { name: "GitHub Actions", status: "implemented" },
      { name: "AWS", status: "learning" },
    ],
    repos: ["StockGuard", "HourBook", "ShadowBase", "Hotel-Microservices"],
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
  verifiedTopicCounts: [
    { name: "Array", count: 57 },
    { name: "String", count: 40 },
    { name: "Math", count: 28 },
    { name: "Hash Table", count: 27 },
    { name: "Two Pointers", count: 23 },
    { name: "Sorting", count: 13 },
    { name: "Binary Search", count: 11 },
    { name: "Tree / Binary Tree", count: 9 },
    { name: "Linked List", count: 9 },
    { name: "Dynamic Programming", count: 7 },
    { name: "Depth-First Search", count: 7 },
    { name: "Sliding Window", count: 6 },
    { name: "Stack", count: 6 },
    { name: "Recursion", count: 6 },
    { name: "Breadth-First Search", count: 4 },
    { name: "Trie", count: 1 },
    { name: "Union-Find", count: 1 },
  ],
  coreTopicAreas: [
    "Arrays and Strings",
    "Hash Maps",
    "Linked Lists",
    "Stacks and Queues",
    "Trees and BST",
    "Graphs",
    "Recursion and Backtracking",
    "Sorting and Searching",
    "Dynamic Programming",
    "Time and Space Complexity",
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
    status: "LIVE ON RENDER",
    summary:
      "A sports ground booking and management platform with separate workflows for administrators, vendors, and users.",
    problem:
      "Coordinating ground discovery, vendor onboarding/KYC, hourly slot reservations, and online payments across three distinct user roles without double-booking or duplicate payment processing.",
    description:
      "Implemented role-based authentication and authorization using Spring Security and JWT alongside Thymeleaf MVC views, vendor KYC verification, ground management, slot validation with pending-booking expiry, and Razorpay payment and webhook verification.",
    stack: [
      "Java 17",
      "Spring Boot 3.5",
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
        label: "USER / VENDOR / ADMIN",
        role: "Role-scoped workflows",
        detail:
          "Separate controllers and authorization rules for Admin KYC review, Vendor ground setup, and User slot booking.",
      },
      {
        label: "SPRING BOOT + JWT",
        role: "Security & booking validation",
        detail:
          "Validates operating hours, slot collisions, and pending-booking expiry via scheduled cleanup.",
      },
      {
        label: "MYSQL + RAZORPAY",
        role: "Persistence & webhook guard",
        detail:
          "Persists bookings in MySQL with Razorpay order verification and idempotent webhook event tracking.",
      },
    ],
    highlights: [
      "Implemented role-based authentication and authorization across Admin, Vendor, and User workflows.",
      "Built admin and vendor management modules including vendor KYC verification and ground setup.",
      "Implemented slot booking validation and scheduled pending-booking expiry.",
      "Integrated Razorpay order creation, signature verification, and webhook validation with idempotent event persistence.",
    ],
    github: "https://github.com/Vikasgabale9/HourBook",
    live: "https://hourbook.onrender.com/",
    featured: true,
  },
  {
    id: "stockguard",
    number: "02",
    name: "StockGuard",
    type: "CONCURRENT INVENTORY RESERVATION SYSTEM",
    status: "LIVE API + CI/CD",
    summary:
      "A backend system built around concurrency-safe inventory reservations, idempotent requests, and reliable Kafka event delivery.",
    problem:
      "Preventing inventory overselling under concurrent requests while ensuring retried API calls remain idempotent and reservation events are published reliably without losing failed messages.",
    description:
      "Combines PostgreSQL transactional locking and atomic stock updates with an Outbox table polled to Kafka on Redpanda Cloud, duplicate-event filtering on the consumer side, and a Dead Letter Topic consumer.",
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
          "Enforces unique request tracking via IdempotencyLockRepository so retried requests never deduct stock twice.",
      },
      {
        label: "POSTGRESQL + OUTBOX",
        role: "Concurrency & atomic outbox",
        detail:
          "Commits inventory deductions atomically alongside OutboxEvent rows inside the same database transaction.",
      },
      {
        label: "KAFKA + DLT",
        role: "Event publishing & recovery",
        detail:
          "OutboxPublisher dispatches to inventory.reserved while consumers guard against duplicates and route failures to DLT.",
      },
    ],
    highlights: [
      "Implemented inventory reservation APIs with persistent idempotency key tracking.",
      "Added PostgreSQL transaction controls and concurrency tests (InventoryConcurrencyTest & IdempotencyConcurrencyTest).",
      "Implemented the Transactional Outbox Pattern with scheduled publishing to Apache Kafka / Redpanda Cloud.",
      "Added consumer-side duplicate-event checks, a Dead Letter Topic consumer, Dockerfile, and GitHub Actions CI.",
    ],
    github: "https://github.com/Vikasgabale9/StockGuard",
    live: "https://stockguard-9xeq.onrender.com/",
    featured: true,
  },
  {
    id: "hotel",
    number: "03",
    name: "Hotel Rating Microservices Platform",
    type: "JAVA MICROSERVICES APPLICATION",
    status: "VERIFIED SOURCE CODE",
    summary:
      "A distributed hotel rating backend decomposed into independent Spring Boot microservices with discovery, gateway routing, and resilience.",
    problem:
      "Coordinating independently deployed domain services (Users, Hotels, Ratings) with centralized configuration, dynamic service discovery, fault tolerance, and mixed database engines.",
    description:
      "Verified across ConfigServer, ServiceRegistry, Gateway, UserService, HotelService, and RatingService: uses Eureka discovery, Git-backed Spring Cloud Config, WebFlux Gateway routing, OpenFeign clients, Resilience4j circuit breakers, and OAuth2 JWT validation.",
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
        label: "WEBFLUX GATEWAY",
        role: "Routing & OAuth2 JWT",
        detail:
          "Routes /api/users/**, /api/hotels/**, and /ratings/** dynamically via lb:// Eureka service IDs.",
      },
      {
        label: "USER & HOTEL (MYSQL)",
        role: "Relational services + Resilience4j",
        detail:
          "Stores user and hotel records in MySQL; UserService aggregates data with @CircuitBreaker fallbacks and rate limiters.",
      },
      {
        label: "RATING SERVICE (MONGODB)",
        role: "Document store + ConfigServer",
        detail:
          "Persists hotel and user ratings in MongoDB while pulling shared Auth0/Eureka YAML from ConfigServer.",
      },
    ],
    highlights: [
      "Decomposed into ConfigServer, ServiceRegistry (Eureka), Gateway, UserService, HotelService, and RatingService.",
      "Configured centralized Git-backed YAML settings via Spring Cloud Config Server.",
      "Integrated MySQL for UserService and HotelService and MongoDB for RatingService.",
      "Implemented Resilience4j circuit breakers, retry, and rate limiter rules plus OAuth2 Resource Server JWT security.",
    ],
    github: "https://github.com/Vikasgabale9/Hotel-Microservices",
    live: null,
    featured: false,
  },
  {
    id: "shadowbase",
    number: "04",
    name: "ShadowBase",
    type: "SCHEMA MIGRATION & SANDBOX PLATFORM",
    status: "ONGOING DEVELOPMENT",
    summary:
      "An ongoing database-focused full-stack project for managing migration drafts, isolated PostgreSQL shadow databases, and schema comparisons.",
    problem:
      "Testing database schema changes safely before applying them to primary databases by provisioning isolated shadow PostgreSQL instances and inspecting schema differences.",
    description:
      "Inspection of implemented backend and frontend source files shows JWT authentication, Flyway-managed PostgreSQL tables, dynamic shadow database provisioning, pg_dump/psql schema initialization, JDBC DatabaseMetaData comparison APIs, and a React 19 management frontend with remaining migration UI views in progress.",
    stack: [
      "Java 21",
      "Spring Boot 4.1",
      "PostgreSQL",
      "Flyway",
      "Spring Security",
      "JWT",
      "React 19",
      "Vite",
      "Axios",
    ],
    architecture: [
      {
        label: "REACT 19 FRONTEND",
        role: "Auth & entity dashboard",
        detail:
          "Implemented AuthPage, ProtectedRoute, Dashboard, Department, Employee, and Project views with Axios JWT interceptors.",
      },
      {
        label: "MIGRATION & SHADOW API",
        role: "Provisioning & comparison",
        detail:
          "Implemented MigrationController, ShadowDatabaseController, SchemaInitialization, Recovery, and SchemaComparison endpoints.",
      },
      {
        label: "POSTGRESQL + FLYWAY",
        role: "Source & shadow DB engine",
        detail:
          "Manages core schema with Flyway SQL migrations and inspects shadow DB tables/columns via JDBC DatabaseMetaData.",
      },
    ],
    highlights: [
      "Implemented Spring Security JWT auth and Flyway-migrated PostgreSQL entities (departments, employees, projects, schema_migrations).",
      "Built backend controllers and services for migration drafts, dynamic shadow database creation, and pg_dump/psql initialization.",
      "Implemented JDBC DatabaseMetaData schema inspection and source-vs-shadow comparison endpoints.",
      "Built the React 19 + Vite frontend foundation (Auth, Dashboard, Department, Employee, Project pages); migration UI modules remain in progress.",
    ],
    github: "https://github.com/Vikasgabale9/ShadowBase",
    live: null,
    featured: false,
  },
];

export const services = [
  {
    title: "Java and Spring Boot Backend Development",
    iconName: "Code2",
    description:
      "Designing maintainable server-side business logic, validation, and data persistence layers.",
    tech: "Java · Spring Boot · JPA",
  },
  {
    title: "Full-Stack Web Application Development",
    iconName: "Layers3",
    description:
      "Connecting responsive React frontends with structured Spring Boot REST backends.",
    tech: "React.js · Spring Boot · SQL",
  },
  {
    title: "React Frontend Development",
    iconName: "LayoutGrid",
    description:
      "Building clean, accessible browser interfaces, dashboards, and interactive workflows.",
    tech: "React.js · JavaScript · CSS",
  },
  {
    title: "REST API Development and Integration",
    iconName: "GitBranch",
    description:
      "Structured endpoints, DTO validation, error handling, OpenAPI docs, and external API consumption.",
    tech: "REST · Swagger · Axios",
  },
  {
    title: "Database Design and Integration",
    iconName: "Database",
    description:
      "Relational schema modeling, Flyway migrations, query tuning, and NoSQL integration.",
    tech: "MySQL · PostgreSQL · MongoDB",
  },
  {
    title: "Microservices Development",
    iconName: "Network",
    description:
      "Service decomposition with discovery, API gateway routing, and fault-tolerant communication.",
    tech: "Spring Cloud · Eureka · Resilience4j",
  },
  {
    title: "Authentication and Authorization",
    iconName: "Lock",
    description:
      "Securing endpoints using JWT tokens, OAuth2 resource servers, and role-based access control.",
    tech: "Spring Security · JWT · OAuth2",
  },
  {
    title: "Payment Gateway Integration",
    iconName: "ShieldCheck",
    description:
      "Order creation, server-side payment signature verification, and idempotent webhook handling.",
    tech: "Razorpay · HMAC · Webhooks",
  },
  {
    title: "Existing Application Debugging and Maintenance",
    iconName: "Wrench",
    description:
      "Diagnosing backend issues, fixing API edge cases, adding tests, and shipping incremental features.",
    tech: "JUnit · Postman · Git",
  },
];

export const deliveryPhases = [
  {
    step: "01",
    title: "DISCOVERY",
    description: "Understand requirements, constraints, and project scope.",
  },
  {
    step: "02",
    title: "ARCHITECTURE",
    description: "Define data models, API contracts, and technical milestones.",
  },
  {
    step: "03",
    title: "IMPLEMENTATION",
    description: "Build, test, and refine the software iteratively.",
  },
  {
    step: "04",
    title: "HANDOVER",
    description: "Deliver clean source code with clear setup documentation.",
  },
];
