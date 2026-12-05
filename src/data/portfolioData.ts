/**
 * Centralized Portfolio Content — Royal Purple Edition
 */

export const IDENTITY = {
  fullName: 'Husam Abdulatef Ahmed Yousef Harpah',
  shortName: 'Husam Harpah',
  monogram: 'HH',
  title: 'Software Developer',
  university: 'Universiti Teknikal Malaysia Melaka (UTeM)',
  universityShort: 'UTeM',
  program: 'Software Development',
  headline: 'Think Strategically. Build Creatively.',
  heroIntro:
    'Software Developer studying at Universiti Teknikal Malaysia Melaka (UTeM), specializing in full-stack web applications, backend APIs, relational databases, and system development engineered for clarity and reliability.',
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
    'I am Husam Abdulatef Ahmed Yousef Harpah, a Software Developer pursuing Software Development at Universiti Teknikal Malaysia Melaka (UTeM).',
  paragraphs: [
    'I approach software engineering with structured foresight—analyzing requirements, data flow, and system constraints carefully before committing to an implementation so every application remains clean and dependable as it scales.',
    'Across my academic and independent projects, I work across the full development lifecycle: designing relational schemas in PostgreSQL and MySQL, building Express REST APIs, developing responsive React interfaces and interactive browser terminals (xterm.js), implementing C++ management systems, and architecting turn-based game systems in Godot.',
    'Whether collaborating on a group reporting platform or building an individual final-year research system, I prioritize maintainable architecture, thoughtful user interaction, and reliable engineering execution.',
  ],
  interests: [
    {
      title: 'Full-Stack Web Engineering',
      detail:
        'Connecting clean React and TypeScript interfaces with well-structured Node.js/Express backends and relational databases.',
    },
    {
      title: 'Log & System Investigation Tools',
      detail:
        'Designing interactive terminal environments and gamified training workflows that strengthen practical diagnostic reasoning.',
    },
    {
      title: 'Database & Backend Architecture',
      detail:
        'Structuring normalized relational schemas in PostgreSQL and MySQL alongside clean server-side validation and C++ logic.',
    },
    {
      title: 'Interactive Game Systems',
      detail:
        'Translating complex rulesets, modular turn states, and card mechanics into playable systems in the Godot Engine.',
    },
  ],
  aspirations: [
    'Contributing to production engineering teams through software engineering internships and graduate developer roles.',
    'Growing as a versatile full-stack and backend developer capable of owning APIs, database schemas, and user interfaces with equal care.',
    'Building software products where technical rigor and clean, memorable user experience reinforce one another.',
  ],
};

export const ACADEMIC_BACKGROUND = {
  institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
  program: 'Software Development',
  location: 'Melaka, Malaysia',
  summary:
    'Formal academic training in software engineering, full-stack web development, relational database systems, object-oriented programming, and applied system design—culminating in my final-year project and accepted research publication for KINETIC BREACH.',
  coursework: [
    'Software Engineering & System Design',
    'Web Application Development',
    'Database Management Systems (PostgreSQL & MySQL)',
    'Object-Oriented Programming (C++)',
    'Data Structures & Problem Solving',
    'Final-Year Project & Technical Research',
  ],
};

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
    note: 'Core languages applied across full-stack web apps, C++ desktop systems, relational SQL, and game scripts.',
    items: ['TypeScript', 'JavaScript', 'C++', 'SQL', 'GDScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    note: 'Building responsive, accessible, and interactive browser interfaces.',
    items: [
      'React',
      'Vite',
      'React Router',
      'Framer Motion',
      'xterm.js',
      'Three.js',
      'Responsive CSS',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    note: 'Server-side logic, RESTful routing, and structured application APIs.',
    items: [
      'Node.js',
      'Express.js',
      'RESTful API Design',
      'Server-Side Validation',
      'Session & State Management',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    note: 'Relational modeling, schema normalization, and structured querying.',
    items: [
      'PostgreSQL',
      'MySQL',
      'Relational Schema Design',
      'Entity-Relationship Modeling',
      'SQL Querying & Optimization',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    note: 'Daily development workflow, version control, and specialized engines.',
    items: [
      'Git & GitHub',
      'Visual Studio Code',
      'Godot Engine',
      'npm & Node Tooling',
      'Command-Line / Terminal',
    ],
  },
  {
    id: 'engineering',
    title: 'Software Engineering',
    note: 'Foundational practices guiding reliability, collaboration, and clarity.',
    items: [
      'Object-Oriented Programming',
      'System Architecture',
      'Requirements Analysis',
      'Log Analysis & Debugging',
      'Team Collaboration',
      'Technical Documentation',
    ],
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
    period: 'Final-Year Project',
    summary:
      'Architected and developed a full-stack gamified training system for log and system investigation skills using React, Node.js, Express, PostgreSQL, and xterm.js.',
    points: [
      'Designed end-to-end communication connecting a browser-embedded xterm.js terminal with Express API endpoints.',
      'Modeled PostgreSQL schemas to persist investigation scenarios, session state, and learner progress.',
      'Authored technical documentation and an accepted research publication based on the system architecture.',
    ],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'xterm.js'],
  },
  {
    id: 'group-inspection-report',
    role: 'Backend & Full-Stack Developer — Inspection Report System',
    organization: 'Group Software Development Project · UTeM',
    period: 'Team Engineering Project',
    summary:
      'Collaborated within a university software engineering team to deliver a structured web reporting platform built with Node.js, Express, and MySQL.',
    points: [
      'Built Express REST routes and relational MySQL queries to standardize inspection record creation and retrieval.',
      'Coordinated API contracts, schema structure, and integration testing across team modules.',
    ],
    stack: ['Node.js', 'Express', 'MySQL', 'REST APIs'],
  },
  {
    id: 'independent-game-systems',
    role: 'Systems & Game Developer — Crown & Tribute / Hotel Booking System',
    organization: 'Academic & Independent Development',
    period: 'Applied Software Builds',
    summary:
      'Engineered modular software architectures across both an original Godot hybrid strategy game and an object-oriented C++ and MySQL hospitality management system.',
    points: [
      'Implemented board state transitions, turn sequencing, and card interaction rules in Godot for Crown & Tribute.',
      'Developed C++ application modules backed by normalized MySQL tables for hotel room inventory and booking workflows.',
    ],
    stack: ['Godot', 'GDScript', 'C++', 'MySQL'],
  },
];

export const ACHIEVEMENTS_CONTENT = {
  award: {
    tag: 'Academic Award',
    institutionShort: 'UTeM · Melaka',
    title: 'Academic Award Presentation',
    description:
      'Recognized at Universiti Teknikal Malaysia Melaka (UTeM) during an official academic award presentation, reflecting consistent dedication to software development studies and technical excellence.',
    highlights: [
      'Presented in person by an academic representative of Universiti Teknikal Malaysia Melaka (UTeM).',
      'Reflects sustained commitment to software engineering rigor, project delivery, and academic performance.',
    ],
  },
  publication: {
    title:
      'KINETIC BREACH: A Gamified Training System for Log and System Investigation Skills',
    author: 'Husam Abdulatef Ahmed Yousef Harpah',
    affiliation: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    status: 'Accepted Research Publication',
    focusArea: 'Gamified Log & System Investigation Training',
    systemStack: 'React · Node.js · Express · PostgreSQL · xterm.js',
    abstractNote:
      'Accepted research publication stemming from my final-year software engineering project, investigating how gamified scenario design paired with an interactive browser terminal strengthens practical log analysis and system investigation skills.',
  },
  projectMilestones: [
    {
      title: 'KINETIC BREACH — Full-Stack Investigation Platform',
      detail:
        'Delivered a complete final-year project combining React, Node.js, Express, PostgreSQL, and xterm.js into an interactive investigation training workspace.',
      tag: 'Final-Year Project',
    },
    {
      title: 'Crown & Tribute — Hybrid Strategy Game Architecture',
      detail:
        'Designed and implemented a Godot game combining board strategy rules with modular card-based tactical mechanics.',
      tag: 'Game Development',
    },
    {
      title: 'Inspection Report System — Collaborative Web Platform',
      detail:
        'Built and integrated a team-developed Node.js, Express, and MySQL inspection documentation system.',
      tag: 'Team Delivery',
    },
    {
      title: 'Hotel Booking & Management System — C++ & MySQL',
      detail:
        'Engineered a relational database-backed hospitality management system using object-oriented C++ and SQL.',
      tag: 'Systems Engineering',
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

/**
 * Update href & value with your direct email, LinkedIn, and GitHub URLs
 * when ready to publish live links.
 */
export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Direct Email',
    value: 'Available via direct inquiry form',
    href: '#inquiry-form',
    note: 'Preferred for internship inquiries, software roles, and academic correspondence.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Husam Abdulatef Ahmed Yousef Harpah',
    href: 'https://www.linkedin.com',
    note: 'Connect for professional networking, software engineering opportunities, and career updates.',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'Software Repositories & Code',
    href: 'https://github.com',
    note: 'Explore source code, technical experiments, and ongoing software development projects.',
  },
  {
    id: 'location',
    label: 'Affiliation & Location',
    value: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    href: null,
    note: 'Melaka, Malaysia · Open to onsite, hybrid, and remote software engineering internships.',
  },
];
