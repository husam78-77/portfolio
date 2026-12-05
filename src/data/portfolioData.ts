/**
 * Centralized Portfolio Content — Royal Purple Edition
 */

export const IDENTITY = {
  fullName: 'Husam Abdulatef Ahmed Yousef Harpah',
  shortName: 'Husam Harpah',
  monogram: 'HH',
  title: 'Software Developer',
  degree: 'Bachelor of Computer Science (Software Development) with Honours',
  university: 'Universiti Teknikal Malaysia Melaka (UTeM)',
  universityShort: 'UTeM',
  program: 'Software Development',
  location: 'Melaka, Malaysia',
  email: 'husamharpah@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/husam-harpah-6283a1379/',
  linkedinHandle: 'linkedin.com/in/husam-harpah-6283a1379',
  githubUrl: 'https://github.com/husam78-77',
  githubHandle: 'github.com/husam78-77',
  headline: 'Think Strategically. Build Creatively.',
  heroIntro:
    'Software Development undergraduate at Universiti Teknikal Malaysia Melaka (UTeM), specializing in full-stack web applications, backend APIs, relational databases, and system development engineered for clarity and reliability.',
};

export const HOME_PILLARS = [
  {
    index: '01',
    title: 'Full-Stack Application Development',
    description:
      'Building cohesive web applications from responsive React and TypeScript interfaces down to structured Node.js and Express backend services.',
  },
  {
    index: '02',
    title: 'Backend APIs & Database Systems',
    description:
      'Designing normalized PostgreSQL and MySQL schemas, dependable REST endpoints, and object-oriented C++ applications focused on data integrity.',
  },
  {
    index: '03',
    title: 'System & Analytical Problem Solving',
    description:
      'Approaching system logs, edge cases, and architectural trade-offs with methodical reasoning and maintainable software structure.',
  },
];

export const ABOUT_CONTENT = {
  lead:
    'I am Husam Abdulatef Ahmed Yousef Harpah, a Software Development undergraduate at Universiti Teknikal Malaysia Melaka (UTeM) focused on backend engineering, web applications, and database-driven software.',
  paragraphs: [
    'I approach software engineering with structured foresight—analyzing requirements, data flow, and system constraints carefully before committing to an implementation so every application remains clean and dependable as it evolves.',
    'Across my academic and personal projects, I work across the full development lifecycle: designing relational schemas in PostgreSQL and MySQL, building Node.js and Express.js REST APIs, developing React interfaces and interactive browser terminals (xterm.js), implementing C++ management systems, and exploring personal game development with Godot and GDScript.',
    'Whether contributing the Activity Log Module within a collaborative group platform or delivering an individual final-year system and published research paper, I prioritize maintainable architecture, clear user experience, and dependable engineering execution.',
  ],
  interests: [
    {
      title: 'Backend & API Engineering',
      detail:
        'Structuring Node.js and Express.js services, REST endpoints, authentication, and server-side business logic for clarity and reliability.',
    },
    {
      title: 'Relational Databases & Data Integrity',
      detail:
        'Designing normalized PostgreSQL and MySQL schemas, parameterized SQL queries, audit logging, and reporting workflows.',
    },
    {
      title: 'Full-Stack Web & Interactive Tools',
      detail:
        'Connecting responsive React and TypeScript interfaces with browser-based investigation tools such as xterm.js.',
    },
    {
      title: 'Personal Game Development',
      detail:
        'Exploring turn-based strategy concepts and modular game rulesets using Godot and GDScript in ongoing personal projects.',
    },
  ],
  aspirations: [
    'Contributing to production engineering teams through software engineering internships and graduate backend or full-stack developer roles.',
    'Deepening backend engineering depth across APIs, relational databases, testing, and maintainable system design.',
    'Building practical software products where engineering rigor and clear user experience reinforce one another.',
  ],
};

export const ACADEMIC_BACKGROUND = {
  institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
  degree: 'Bachelor of Computer Science (Software Development) with Honours',
  program: 'Software Development',
  period: '2023 – 2027 (Expected)',
  cgpa: '3.49',
  location: 'Melaka, Malaysia',
  summary:
    'Undergraduate training in software engineering, full-stack web development, relational database systems, object-oriented programming, and applied system design—recognized with the Academic Award for three consecutive years and culminating in my KINETIC BREACH final-year project and published IJRISS research paper.',
  coursework: [
    'Software Engineering & System Design',
    'Web Application Development',
    'Database Management Systems (PostgreSQL & MySQL)',
    'Object-Oriented Programming (C++)',
    'Data Structures & Problem Solving',
    'Final-Year Project & Technical Research',
  ],
  highSchool: {
    title: 'High School',
    period: '2020 – 2022',
    gpa: '99.53%',
    summary:
      'Completed high school education with a final GPA of 99.53%, building the quantitative and analytical discipline carried forward into undergraduate software engineering studies.',
  },
};

export const PERSONAL_QUALITIES = [
  {
    number: '01',
    title: 'Analytical Problem-Solving',
    detail:
      'Breaks unfamiliar bugs, log trails, and multi-module requirements into structured, testable steps before committing to an implementation.',
  },
  {
    number: '02',
    title: 'Consistency & Academic Discipline',
    detail:
      'Demonstrated sustained academic focus across university and high school—earning the UTeM Academic Award for three consecutive years (CGPA 3.49) and a 99.53% High School GPA.',
  },
  {
    number: '03',
    title: 'Collaborative Teamwork',
    detail:
      'Works reliably inside shared team codebases, owning dedicated modules such as the Activity Log Module in the iPetro Workshop II group project while aligning with team APIs and test suites.',
  },
  {
    number: '04',
    title: 'Self-Directed Learning & Ownership',
    detail:
      'Takes full end-to-end ownership of complex individual systems (KINETIC BREACH FYP, C++ Hotel Booking System) and validates core fundamentals through credentials such as Oracle Certified Foundations Associate, Database.',
  },
];

export const DEVELOPMENT_PHILOSOPHY = [
  {
    number: '01',
    title: 'Analytical Clarity',
    detail:
      'Break unfamiliar system behavior and requirements into clear, testable parts before writing code.',
  },
  {
    number: '02',
    title: 'Disciplined Architecture',
    detail:
      'Keep schemas normalized, API contracts explicit, and UI components modular so codebases stay easy to evolve.',
  },
  {
    number: '03',
    title: 'Collaborative Ownership',
    detail:
      'Communicate clearly across shared repositories, document decisions, and deliver dependable team modules.',
  },
  {
    number: '04',
    title: 'Attention to Detail',
    detail:
      'Sweat edge-case validation, accessibility, visual hierarchy, and performance across every build.',
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  note: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    note: 'Core languages applied across full-stack web apps, C++ desktop systems, relational SQL, and personal game scripts.',
    items: ['JavaScript', 'TypeScript', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    note: 'Building responsive, accessible, and interactive browser interfaces.',
    items: ['React.js', 'Vite', 'React Router', 'xterm.js', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    note: 'Server-side logic, RESTful routing, authentication, and structured application APIs.',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'JWT Authentication',
      'Server-Side Validation',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    note: 'Relational modeling, schema normalization, SQL migrations, and structured querying.',
    items: [
      'MySQL',
      'PostgreSQL',
      'Relational Schema Design (3NF)',
      'SQL Queries & Prepared Statements',
      'Flyway Migrations',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Testing',
    note: 'Version control, local build tooling, browser terminal integration, and automated testing.',
    items: ['Git', 'GitHub', 'Vite', 'xterm.js', 'Visual Studio Code', 'Vitest'],
  },
  {
    id: 'other',
    title: 'Personal Game Development',
    note: 'Ongoing personal game design exploration and ruleset prototyping.',
    items: ['Godot', 'GDScript', 'Turn-Based Strategy Prototyping'],
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'fyp-kinetic-breach',
    role: 'Final-Year Project Developer — KINETIC BREACH',
    organization: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    period: '2025 – 2026 · Final-Year Project',
    summary:
      'Designed and built a browser-based gamified training platform for log and system investigation skills using React.js, Node.js, Express.js, PostgreSQL, and xterm.js.',
    points: [
      'Built a layered full-stack architecture pairing a simulated Linux workstation (xterm.js) with Express REST controllers, core investigation engines, and a 21-table PostgreSQL database.',
      'Implemented rule-based evidence discovery, deterministic mechanical scoring, adaptive AI guidance, and a 55-test automated verification suite (unit, integration, API E2E, security, and local load benchmarks).',
      'Published the associated research paper in the International Journal of Research and Innovation in Social Science (IJRISS), Volume 10, Issue 9 (September 2026).',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'xterm.js'],
  },
  {
    id: 'group-inspection-report',
    role: 'Developer (Activity Log Module) — Inspection Report System',
    organization: 'BITU 3923 Workshop II · Group 34 (iPetro Case Study 2) · UTeM',
    period: '2025 · Collaborative Team Project',
    summary:
      'Collaborated within Group 34 to deliver the Digital Automation for Pressure Vessel Inspections Reporting web platform using Node.js, Express.js, and MySQL in collaboration with Ipetro Services Sdn Bhd.',
    points: [
      'Owned and implemented the Activity Log Module to record tamper-resistant audit trails across logins, record changes, and automated report generation with Low, Medium, and High priority classifications.',
      'Built multi-criteria log filtering (date, module, priority, search), pagination, and archive export while keeping background logging lightweight during inspector workflows.',
      'Participated in the Workshop II Innovation Competition jointly hosted by Ipetro Services Sdn Bhd and FTMK, UTeM.',
    ],
    stack: ['Node.js', 'Express.js', 'MySQL', 'HTML / CSS / JavaScript', 'Flyway'],
  },
  {
    id: 'hotel-booking-and-personal',
    role: 'Solo Developer — Hotel Booking Management System & Personal Game Exploration',
    organization: 'BITU 2913 Workshop 1 (UTeM) & Ongoing Personal Development',
    period: '2024 – Present · Academic & Personal Builds',
    summary:
      'Engineered an individual C++ and MySQL hospitality management system for Workshop 1, alongside ongoing personal game concept exploration for Crown & Tribute.',
    points: [
      'Designed a 3NF six-table MySQL database and implemented all six C++ CRUDS modules (Customer, Staff, Room, Booking, Payment, Report) using MySQL Connector/C++ prepared statements.',
      'Built role-based console workflows (Customer, Receptionist, Administrator), automated date-driven booking status updates, and formatted booking/financial reports.',
      'Currently developing Crown & Tribute as an ongoing personal chess-inspired strategy card game concept exploring Godot and GDScript.',
    ],
    stack: ['C++', 'MySQL', 'SQL (3NF)', 'Godot (Ongoing)', 'GDScript'],
  },
];

export interface CertificateRecord {
  id: string;
  badge: string;
  title: string;
  issuer: string;
  dateOrEvent: string;
  metaLabel: string;
  metaValue: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
}

export const ACHIEVEMENTS_CONTENT = {
  award: {
    tag: 'Academic Award · 3× Consecutive',
    institutionShort: 'UTeM · Melaka',
    title: 'Academic Award — Three Consecutive Years',
    description:
      'Recognized with the Academic Award for three consecutive years in recognition of academic excellence and consistent performance at Universiti Teknikal Malaysia Melaka (UTeM).',
    highlights: [
      'Awarded three years in a row for consistent academic excellence across Software Development studies at UTeM.',
      'Presented in person by an academic representative of Universiti Teknikal Malaysia Melaka (UTeM).',
    ],
  },
  publication: {
    title:
      'Lowering The Infrastructure Barrier To Hands-On Cybersecurity Education: Design And Feasibility Of Kinetic Breach, A Browser-Based Gamified Investigation Simulator',
    author: 'Husam Abdulatef Ahmed Yousef Harpah',
    affiliation: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    status: 'Published Research Paper',
    journal:
      'International Journal of Research and Innovation in Social Science (IJRISS)',
    journalShort: 'IJRISS Online Journal',
    issn: '2454-6186',
    volumeIssue: 'Volume 10, Issue 9',
    pages: 'Pages 3784–3796',
    date: 'September 2026',
    doi: '10.47772/IJRISS.2026.100900253',
    paperUrl: 'https://doi.org/10.47772/IJRISS.2026.100900253',
    certificateSrc: '/images/certificates/ijriss-research-publication.png',
    certificateAlt:
      'IJRISS Publication Certificate awarded to Husam Abdulatef Ahmed Yousef Harpah for Lowering The Infrastructure Barrier To Hands-On Cybersecurity Education: Design And Feasibility Of Kinetic Breach, A Browser-Based Gamified Investigation Simulator',
    abstractNote:
      'Published in the International Journal of Research and Innovation in Social Science (IJRISS), presenting the design and feasibility of KINETIC BREACH—a browser-based gamified investigation simulator built to lower infrastructure barriers in hands-on cybersecurity education.',
  },
  certifications: [
    {
      id: 'oracle-foundations-database',
      badge: 'Professional Certification',
      title: 'Oracle Certified Foundations Associate, Database',
      issuer: 'Oracle Corporation · Oracle University',
      dateOrEvent: 'March 24, 2026',
      metaLabel: 'Credential ID',
      metaValue: '326613196ODB12COJA',
      summary:
        'Certificate of Recognition certifying foundational database certification awarded by Oracle Corporation.',
      imageSrc: '/images/certificates/oracle-foundations-database.png',
      imageAlt:
        'Oracle Certified Foundations Associate, Database Certificate of Recognition awarded to Husam Abdulatef Ahmed Yousef Harpah on March 24, 2026',
    },
    {
      id: 'ipetro-workshop-innovation',
      badge: 'Industry Collaboration',
      title: 'Digital Automation for Pressure Vessel Inspections Reporting',
      issuer: 'Ipetro Services Sdn Bhd & FTMK, UTeM',
      dateOrEvent: 'Workshop II Innovation Competition',
      metaLabel: 'Recognition',
      metaValue: 'Certificate of Participation · Innovation & Design',
      summary:
        'Conferred through a collaborative initiative between Ipetro Services Sdn Bhd and the Faculty of Information and Communication Technology (FTMK), Universiti Teknikal Malaysia Melaka (UTeM).',
      imageSrc: '/images/certificates/ipetro-workshop-innovation.png',
      imageAlt:
        'iPetro and FTMK UTeM Certificate of Participation awarded to Husam Abdulatef Ahmed Yousef Harpah for Digital Automation for Pressure Vessel Inspections Reporting in the Workshop II Innovation Competition',
    },
  ] as CertificateRecord[],
  projectMilestones: [
    {
      title: 'KINETIC BREACH — Full-Stack Investigation Platform',
      detail:
        'Delivered a complete final-year project combining React.js, Node.js, Express.js, PostgreSQL, and xterm.js into a simulated investigation workstation—published in IJRISS (September 2026).',
      tag: 'Final-Year Project',
    },
    {
      title: 'Inspection Report System — Activity Log Module',
      detail:
        'Contributed the Activity Log Module to Group 34’s Node.js, Express.js, and MySQL API 510 reporting platform for the iPetro Workshop II Innovation Competition.',
      tag: 'Team Delivery',
    },
    {
      title: 'Hotel Booking Management System — C++ & MySQL',
      detail:
        'Engineered an individual 3NF MySQL-backed hospitality system in C++ featuring six CRUDS modules, role-based access, and console financial reporting.',
      tag: 'Systems Engineering',
    },
    {
      title: 'Crown & Tribute — Ongoing Strategy Game Concept',
      detail:
        'Ongoing personal project exploring a chess-inspired strategy card game concept with planned Godot and GDScript implementation.',
      tag: 'Ongoing Personal Project',
    },
  ],
};

export interface ContactChannel {
  id: 'email' | 'linkedin' | 'github' | 'location';
  label: string;
  value: string;
  href: string | null;
  note: string;
}

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Direct Email',
    value: 'husamharpah@gmail.com',
    href: 'mailto:husamharpah@gmail.com',
    note: 'Preferred for internship inquiries, software roles, and academic correspondence.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Husam Harpah · LinkedIn Profile',
    href: 'https://www.linkedin.com/in/husam-harpah-6283a1379/',
    note: 'Connect for professional networking, software engineering opportunities, and career updates.',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/husam78-77',
    href: 'https://github.com/husam78-77',
    note: 'Explore source code, technical repositories, and ongoing software development projects.',
  },
  {
    id: 'location',
    label: 'Affiliation & Location',
    value: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    href: null,
    note: 'Melaka, Malaysia · Open to onsite, hybrid, and remote software engineering internships.',
  },
];
