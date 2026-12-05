export type ProjectCategory = 'All' | 'Full-Stack' | 'Game Dev' | 'Systems';

export type ProjectStatus = 'interactive' | 'completed' | 'coming-soon';

export interface ProjectArchitectureBlock {
  layer: string;
  summary: string;
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  indexLabel: string;
  status: ProjectStatus;
  title: string;
  subtitle: string;
  context: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  overview: string;
  problemStatement?: string;
  roleSummary?: string;
  technologies: string[];
  features: string[];
  objectives: string[];
  contributions: string[];
  limitations?: string[];
  architecture: ProjectArchitectureBlock[];
  screenshots: ProjectScreenshot[];
  previewLabel: string;
  previewHighlights: string[];
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'kinetic-breach',
    indexLabel: '01',
    status: 'interactive',
    title: 'KINETIC BREACH',
    subtitle:
      'A Gamified Training System for Log and System Investigation Skills',
    context: 'Final-Year Project (2025/2026) · BSc Software Development · UTeM',
    category: 'Full-Stack',
    shortDescription:
      'A browser-based gamified cybersecurity training platform built with React, Node.js, Express, PostgreSQL, xterm.js, and OpenAI (ARIA) for hands-on Linux log analysis and incident investigation.',
    overview:
      'Developed as my Final Year Project in Software Development at Universiti Teknikal Malaysia Melaka (UTeM), KINETIC BREACH is a browser-based simulated incident-investigation workstation. Instead of requiring virtual machines or live cyber ranges, the Node.js backend constructs a content-driven virtual Linux filesystem at request time, pairs an xterm.js terminal with multi-window desktop tools, persists learner telemetry across a 21-table PostgreSQL schema, and integrates ARIA—an adaptive OpenAI tutor that guides learners without revealing answers.',
    problemStatement:
      'Beginner IT and software development students rarely get practical log-analysis and incident-investigation experience because traditional courses stay theoretical while VM-based cyber ranges demand heavy setup and offer little contextual guidance when learners get stuck.',
    roleSummary:
      'Sole Full-Stack Developer (Final-Year Project, UTeM): designed and implemented the React 18 / Vite 5 simulated desktop and xterm.js terminal, Express 5 REST API and core investigation engines, 21-table PostgreSQL schema with hand-written SQL migrations, decoupled OpenAI ARIA guidance & evaluation pipeline, and 55-test automated QA suite.',
    technologies: [
      'React 18',
      'Vite 5',
      'xterm.js',
      'Node.js',
      'Express 5',
      'PostgreSQL',
      'OpenAI API (gpt-4o-mini)',
      'Google OAuth 2.0',
      'JWT',
      'Vitest',
    ],
    features: [
      'Simulated browser workstation (Terminal, Files, Email, Browser, ARIA, and Report apps) backed by a request-time virtual Linux filesystem with no VM or container overhead',
      'Rule-based Discovery Trigger Engine enabling multiple valid command paths across 6 forensic discoveries and 4 investigation objectives in the playable SSH brute-force scenario',
      'Adaptive ARIA AI assistant (OpenAI gpt-4o-mini) driven by a behavioral Player State Analyzer (0–100 stuck score), auto-trigger safeguards, hint caching, and anti-spoiler response sanitization',
      'Dual assessment pipeline separating deterministic mechanical scoring (Path 50 / Command Efficiency 30 / Objectives 20, −5 per hint) from qualitative AI report review, plus XP, ranks, clearance tiers, and badges',
      '21-table PostgreSQL relational state layer with JWT + Google OAuth 2.0 auth, validated by 55/55 passing automated tests (28 unit, 12 integration, 1 API E2E, 11 security, 3 load benchmarks)',
    ],
    objectives: [
      'Design a realistic, content-driven cybersecurity investigation scenario (SSH brute-force) enabling hands-on log analysis and evidence discovery in a simulated environment extensible to future scenarios.',
      'Build an accessible, gamified browser-based investigation workstation combining a virtual Linux desktop, xterm.js terminal, objective tracking, scoring, XP, badges, and persistent PostgreSQL state.',
      'Implement an AI-assisted adaptive guidance system (ARIA) that evaluates learner activity to deliver progressive contextual hints without directly disclosing solutions.',
    ],
    contributions: [
      'Architected a four-layer client-server system separating the React presentation shell, Express REST controllers, core investigation engines (Terminal, Environment, Discovery, Objective, Player State, Scoring), PostgreSQL state, and version-controlled scenario content.',
      'Engineered the rule-based Discovery Trigger System and weighted Mechanical Evaluation + XP/Progression engine with atomic PostgreSQL updates and dynamic career rank/clearance derivation.',
      'Built the provider-abstracted ARIA AI pipeline (OpenAI gpt-4o-mini) with hint-level resolution, database hint caching, behavioral auto-trigger safeguards, and output sanitization—isolated so AI outages never break core gameplay.',
      'Designed a 21-table PostgreSQL schema with primary/foreign/unique constraints, targeted query indexes, and version-controlled SQL migration scripts without relying on an opaque ORM.',
      'Verified the full lifecycle with 55/55 automated tests—including SQL injection, JWT/session-ownership isolation, 5,000-character command resilience, and local load benchmarks (300 requests across 3 endpoints at ~478.6 req/s, ~20.3 ms avg latency).',
    ],
    limitations: [
      'One fully authored playable scenario (ssh_bruteforce) is implemented; additional mapped scenario IDs remain unauthored.',
      'Simulates a focused set of Linux investigation commands rather than a complete operating system shell, VM, or offensive testing environment.',
      'Automated QA covers unit, integration, API E2E, security, and local load tests, without browser-level UI automation, CI pipelines, or formal external user testing yet.',
      'Four of fifteen defined investigation event types are not yet emitted, and a legacy investigation pipeline remains to be retired in future cleanup.',
    ],
    architecture: [
      {
        layer: 'Presentation Layer (React 18 & xterm.js)',
        summary:
          'React SPA and Vite build delivering authentication, mission selection, a windowed Investigation Desktop (Terminal, Files, Email, Browser, ARIA, Report), session summaries, and the career Progress Dashboard.',
      },
      {
        layer: 'Application & Core Engines (Node.js & Express 5)',
        summary:
          'REST controllers orchestrating the Terminal & Environment Engine, Discovery & Objective Engine, Player State Analyzer, Auto-Trigger Hint Engine, Mechanical Scoring, and XP/Progression services.',
      },
      {
        layer: 'AI Guidance & Review (OpenAI gpt-4o-mini)',
        summary:
          'Decoupled AI adapter powering progressive ARIA hints (with caching and spoiler sanitization) and criterion-level qualitative investigation report reviews kept independent of mechanical scores.',
      },
      {
        layer: 'Data & Content Layer (PostgreSQL + Versioned Files)',
        summary:
          '21-table PostgreSQL database storing users, sessions, command history, discoveries, reports, evaluations, badges, and AI hint logs—paired with version-controlled scenario content files for request-time virtual filesystems.',
      },
    ],
    screenshots: [
      {
        src: '/images/kinetic-breach/active-investigation-desktop.png',
        title: 'Multi-Window Investigation Desktop',
        caption:
          'Active investigation workspace running Report editor, HYPERION-OS xterm.js terminal, virtual Linux Files browser, and ARIA adaptive guidance side-by-side (FYP Report Fig. 4.8).',
      },
      {
        src: '/images/kinetic-breach/ai-evaluation-summary.png',
        title: 'AI Review & Mechanical Evaluation',
        caption:
          'Post-submission summary separating qualitative AI Review Score (98), deterministic Investigation Score (95), +675 XP awarded, criterion breakdown, and ARIA assessment (FYP Report Fig. 4.9).',
      },
      {
        src: '/images/kinetic-breach/learner-progress-dashboard.png',
        title: 'Learner Progress & Telemetry Dashboard',
        caption:
          'Career progression dashboard computing rank (MASTER_NODE), clearance tier (FIELD_CLEARANCE), XP level bar, and 8 behavioral investigation metrics (FYP Report Fig. 4.10).',
      },
      {
        src: '/images/kinetic-breach/workstation-terminal.jpg',
        title: 'Simulated Linux Workstation Shell',
        caption:
          'Sandboxed browser desktop shell with left toolkit dock (Terminal, Email, Browser, Files, ARIA, Report), HYPERION-OS terminal window, and active SSH Bruteforce case HUD (FYP Report Fig. 4.7).',
      },
      {
        src: '/images/kinetic-breach/authentication-portal.png',
        title: 'Authentication Portal (JWT & Google OAuth)',
        caption:
          'Secured operative login portal supporting validated email/password credentials alongside Google OAuth 2.0 authentication (FYP Report Fig. 4.6).',
      },
      {
        src: '/images/kinetic-breach/component-architecture.jpg',
        title: 'System Component Architecture',
        caption:
          'Full-stack architecture connecting React UI, Express REST controllers, core investigation services, PostgreSQL persistent state, versioned scenario content, Google OAuth 2.0, and OpenAI API (FYP Report Fig. 4.3).',
      },
    ],
    previewLabel: 'React, Express, PostgreSQL & OpenAI Investigation Platform',
    previewHighlights: [
      'Windowed browser Linux desktop & xterm.js shell',
      'Decoupled OpenAI ARIA tutor & dual evaluation',
      '21-table PostgreSQL schema · 55/55 tests passing',
    ],
    featured: true,
  },
  {
    slug: 'inspection-report-system',
    indexLabel: '02',
    status: 'completed',
    title: 'Inspection Report System',
    subtitle: 'Digital Automation for Pressure Vessel Inspections Reporting',
    context: 'BITU 3923 Workshop II · Group 34 (iPetro Case Study 2) · UTeM',
    category: 'Full-Stack',
    shortDescription:
      'A three-tier web platform automating API 510 pressure vessel visual inspection workflows—from photo uploads and centralized reference data to automated HTML, PDF, and Word report generation with audit logging.',
    overview:
      'Built collaboratively by Group 34 for the iPetro Case Study 2 at Universiti Teknikal Malaysia Melaka (UTeM), the Digital Automation for Pressure Vessel Inspections Reporting system replaces slow manual Word compilation and informal task coordination with a centralized three-tier Node.js, Express, and MySQL web platform aligned with API 510 standards.',
    problemStatement:
      'Inspectors spent excessive clerical time manually compiling Word reports and inserting photographs, while informal WhatsApp/email coordination, inconsistent layouts and terminology, and delayed notifications slowed turnaround and risked API 510 compliance issues.',
    roleSummary:
      'Developer — Activity Log Module (Group 34): built secure, tamper-resistant audit logging with filtering by date, user, module, and priority level (Low, Medium, High), optimized background logging to avoid performance overhead, and supported system troubleshooting and accountability.',
    technologies: [
      'Node.js',
      'Express.js',
      'MySQL',
      'HTML / CSS / JavaScript',
      'Flyway',
      'JWT',
      'Multer',
      'Puppeteer',
      'DOCX Export',
    ],
    features: [
      'Automated standardized API 510 report generation in HTML, PDF (Puppeteer), and Microsoft Word (.docx) formats',
      'Activity Log Dashboard with priority classification (High/Medium/Low), module & search filters, pagination, and archive export',
      'Photo-based inspection documentation with Multer file validation, image annotation editing, and findings/recommendations entry',
      'Role-Based Access Control (Administrator & Inspector) with JWT authentication, encrypted password hashing, and Mailjet SMTP password recovery',
      'Centralized API 510 References library (equipment tags, areas, internal & external findings), live dashboards, scheduling, and real-time notifications',
    ],
    objectives: [
      'Design and build an automated web platform centered on standardized visual inspection reporting.',
      'Enforce strict API 510 terminology and formatting consistency through centralized reference master data.',
      'Reduce report turnaround time through automated data entry, photo embedding, and instant PDF/Word export.',
    ],
    contributions: [
      'Developed the Activity Log Module to capture system transactions (logins, record creation, updates, deletions, and report generation) with timestamps and importance levels.',
      'Implemented multi-criteria log filtering by module, priority, date, and search query along with archive/export support.',
      'Optimized background logging logic to keep transaction tracing lightweight during routine inspector workflows.',
      'Validated Activity Logging requirements alongside the team’s seven end-to-end test suites (TC_1–TC_7), all passing.',
    ],
    limitations: [
      'Desktop-first browser layout with limited mobile/tablet optimization for field inspections.',
      'Requires active internet connectivity for real-time database synchronization and server communication.',
      'Inspection images rely on server-local file storage, and complex report template changes require HTML template edits.',
      'Security uses JWT and password hashing, without two-factor authentication in the documented version.',
    ],
    architecture: [
      {
        layer: 'Presentation Layer',
        summary:
          'HTML, CSS, and JavaScript web interfaces split into Administrator oversight dashboards, scheduling, reference management, activity logs, and Inspector reporting workflows.',
      },
      {
        layer: 'Application Layer',
        summary:
          'Node.js and Express.js REST API using controller-route separation, JWT middleware, Multer upload validation, Puppeteer PDF rendering, DOCX export, and Mailjet SMTP.',
      },
      {
        layer: 'Database Layer',
        summary:
          'Relational MySQL database (db_inspection) versioned with Flyway migrations and managed via phpMyAdmin/XAMPP across inspection, photo, reference, notification, user, and activity_log tables.',
      },
    ],
    screenshots: [
      {
        src: '/images/inspection-report/activity-log-dashboard.png',
        title: 'Activity Log Dashboard (My Module)',
        caption:
          'Audit trail dashboard displaying priority KPIs (High/Medium/Low), module and priority filters, search, archive export, and paginated transaction logs (Report Fig. 29).',
      },
      {
        src: '/images/inspection-report/inspection-report-list.png',
        title: 'Inspection Report Management',
        caption:
          'Filterable register of pressure vessel inspection reports by report number, date, plant/area, and equipment tag with quick export actions (Report Fig. 32).',
      },
      {
        src: '/images/inspection-report/auto-report-generator.png',
        title: 'Automated Report Generator',
        caption:
          'One-click generation and management of standardized HTML, PDF (Puppeteer), and Word (.docx) inspection reports by inspection ID (Report Fig. 39).',
      },
      {
        src: '/images/inspection-report/inspector-dashboard.png',
        title: 'Inspector Dashboard',
        caption:
          'Real-time task overview showing daily, upcoming, completed, and overdue vessel inspections assigned to inspectors (Report Fig. 28).',
      },
    ],
    previewLabel: 'Node.js, Express & MySQL API 510 Reporting Platform',
    previewHighlights: [
      'Activity Log audit dashboard (my module)',
      'Automated HTML, PDF & Word export',
      'Flyway-migrated MySQL relational schema',
    ],
    featured: true,
  },
  {
    slug: 'hotel-booking-system',
    indexLabel: '03',
    status: 'completed',
    title: 'Hotel Booking Management System',
    subtitle: 'Database-Driven C++ & MySQL Hospitality Operations System',
    context: 'BITU 2913 Workshop 1 · Individual Project · UTeM',
    category: 'Systems',
    shortDescription:
      'A structured C++ and MySQL console application built for small to medium-sized hotels to automate room inventory, reservations, payments, check-in/check-out lifecycles, and operational reporting.',
    overview:
      'Developed as an individual Workshop 1 project at Universiti Teknikal Malaysia Melaka (UTeM), the Hotel Booking Management System replaces error-prone manual logs and Excel spreadsheets with a modular C++ and MySQL application supporting Customers, Receptionists, and Administrators across six CRUDS modules.',
    problemStatement:
      'Small to medium-sized hotels relying on handwritten logs or basic Excel spreadsheets face double bookings, inaccurate room availability statuses, lost records, and billing mismatches without real-time centralized tracking.',
    roleSummary:
      'Sole Developer (BITU 2913 Workshop 1): designed the 3NF MySQL relational schema, implemented all six C++ CRUDS modules with prepared SQL statements, built role-based workflows and input validation, and authored the reporting engine.',
    technologies: [
      'C++',
      'C++ STL (vector)',
      'MySQL',
      'MySQL Connector/C++',
      'SQL (3NF Schema)',
      'Console UI',
    ],
    features: [
      'Six CRUDS modules: Customer, Staff, Room Management, Booking, Payment, and Report generation',
      'Role-Based Access Control separating Customer, Receptionist, and Administrator menus and privileges',
      'Real-time room availability validation (isRoomAvailable) with filtering by date, price, and Single/Double/Suite type',
      'Dynamic total-price calculation by stay duration, plus automated SQL status updates cancelling unpaid bookings 1 day before check-in and completing stays post check-out',
      'Payment workflow supporting Bank Account and Credit Card validation, plus Booking, Financial, and Occupancy console reports',
    ],
    objectives: [
      'Implement six modular CRUDS functionalities (Customer, Staff, Room, Booking, Payment, Report) backed by MySQL.',
      'Enforce dynamic price calculation and automated date-driven booking and room status transitions.',
      'Generate structured booking, financial, and occupancy reports to support staff auditing and decisions.',
    ],
    contributions: [
      'Normalized the six-table MySQL database (customer, staff, room, booking, payment, report) to Third Normal Form (3NF).',
      'Built parameterized MySQL Connector/C++ queries using PreparedStatement and ResultSet with pointer-managed database connections.',
      'Implemented business rules including unique username checks, masked console password input, try-catch input validation, and overlap prevention.',
      'Engineered formatted console analytics for Detailed Booking Reports and Enhanced Financial Reports with payment-method and room-type revenue breakdowns.',
    ],
    limitations: [
      'Console-based desktop UI limits access to desktop terminals rather than web or mobile browsers.',
      'Single-user local execution without concurrent multi-staff session management.',
      'Reports render as plain-text console tables without graphical charts, and runtime errors are not persisted to an external audit log.',
      'No automated email or SMS notifications for booking or payment updates.',
    ],
    architecture: [
      {
        layer: 'C++ Application & Business Logic',
        summary:
          'Modular C++ classes and reusable functions utilizing STL vectors for dynamic availability queries, role-based console menus, masked password entry, and try-catch validation.',
      },
      {
        layer: 'MySQL Connector/C++ Layer',
        summary:
          'Parameterized sql::PreparedStatement queries over shared sql::Connection pointers handling CRUDS operations, daily status updates, and report aggregations.',
      },
      {
        layer: '3NF Relational Database',
        summary:
          'Six normalized MySQL tables (customer, staff, room, booking, payment, report) enforcing enum statuses, foreign keys, and pricing integrity.',
      },
    ],
    screenshots: [
      {
        src: '/images/hotel-booking/detailed-booking-report.png',
        title: 'Detailed Booking Report',
        caption:
          'Console booking analytics summarizing completed reservations, total revenue, average booking value, average stay duration, and status breakdown (Report p. 25).',
      },
      {
        src: '/images/hotel-booking/enhanced-financial-report.png',
        title: 'Enhanced Financial Report',
        caption:
          'Financial report detailing payment records alongside percentage breakdowns by payment method (Bank Account vs. Credit Card) and room type revenue (Report p. 26).',
      },
      {
        src: '/images/hotel-booking/payment-workflow.png',
        title: 'Unpaid Bookings & Payment Flow',
        caption:
          'Interactive payment module listing unpaid reservations, payment method selection (Bank Account / Credit Card), account format validation, and confirmation (Report p. 23).',
      },
      {
        src: '/images/hotel-booking/admin-dashboard.png',
        title: 'Administrator Dashboard',
        caption:
          'Role-restricted Administrator console menu governing bookings, room inventory, report generation, and staff account management (Report p. 20).',
      },
    ],
    previewLabel: 'Object-Oriented C++ & 3NF MySQL Hospitality System',
    previewHighlights: [
      '6 CRUDS modules & 3 user roles',
      'Automated date-based booking status rules',
      'Detailed booking & financial console reports',
    ],
    featured: true,
  },
  {
    slug: 'crown-and-tribute',
    indexLabel: '04',
    status: 'coming-soon',
    title: 'Crown & Tribute',
    subtitle: 'Chess-Inspired Strategy Card Game Concept',
    context: 'Ongoing Personal Project · Game Concept',
    category: 'Game Dev',
    shortDescription:
      'An upcoming tactical strategy concept combining spatial chess board positioning with deck-driven card plays and resource trade-offs.',
    overview:
      'Crown & Tribute is an active game design concept exploring how classical board strategy evolves when paired with card-based tactical decisions. Currently at the concept and early prototype stage, the project focuses on clear board readability, modular turn sequencing, and strategic depth—and will be showcased in full once playable development milestones are complete.',
    technologies: ['Game Concept', 'Turn-Based Strategy', 'Godot Planned'],
    features: [
      'Hybrid gameplay direction uniting positional chess movement with tactical card mechanics',
      'Focus on readable board state, turn sequencing, and meaningful resource trade-offs',
      'Currently in early concept and prototype exploration — full showcase coming soon',
    ],
    objectives: [
      'Blend classical chess spatial reasoning with card-based tactical flexibility while keeping rules clear and balanced.',
      'Design modular turn-state mechanics that support clean iteration during prototype testing.',
    ],
    contributions: [
      'Concept design, hybrid ruleset exploration, and early prototype experimentation.',
    ],
    architecture: [
      {
        layer: 'Concept Direction',
        summary:
          'Turn-based spatial board strategy paired with tactical card plays; full engine implementation and gameplay media are planned for a future release.',
      },
    ],
    screenshots: [],
    previewLabel: 'Early Game Concept — Full Showcase Coming Soon',
    previewHighlights: [
      'Chess & card strategy hybrid concept',
      'Early prototype exploration stage',
    ],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
