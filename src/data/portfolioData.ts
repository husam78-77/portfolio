/**
 * Centralized Portfolio Content — Version 1
 * Update any editable placeholder values in this file as your details evolve.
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
    'Software Development undergraduate at Universiti Teknikal Malaysia Melaka (UTeM), crafting structured full-stack applications, database-driven systems, and interactive digital experiences with analytical clarity and deliberate design.',
};

export const HOME_PILLARS = [
  {
    index: '01',
    glyph: '♖\uFE0E',
    title: 'Architectural Clarity',
    description:
      'Building software with clean separation of concerns, dependable relational data modeling, and maintainable code structure from the ground up.',
  },
  {
    index: '02',
    glyph: '♞\uFE0E',
    title: 'Analytical Problem Solving',
    description:
      'Approaching complex bugs, system logs, and application requirements with methodical reasoning—evaluating constraints several moves ahead.',
  },
  {
    index: '03',
    glyph: '♕\uFE0E',
    title: 'Purposeful Craft',
    description:
      'Bridging engineering discipline with refined user interfaces and interactive mechanics—from web-based investigation tools to hybrid strategy games.',
  },
];

export const ABOUT_CONTENT = {
  lead:
    'I am Husam Abdulatef Ahmed Yousef Harpah, a Software Developer pursuing my studies in Software Development at Universiti Teknikal Malaysia Melaka (UTeM).',
  paragraphs: [
    'My approach to software engineering draws closely from the discipline of chess: understanding the underlying structure of a problem before committing to a move, weighing trade-offs calmly, and designing solutions that remain resilient as complexity grows.',
    'Across my academic and personal projects, I enjoy working across the full software lifecycle—from designing relational schemas in PostgreSQL and MySQL and building Express APIs, to creating responsive React interfaces, interactive browser terminals, and custom game systems in Godot.',
    'Whether collaborating on a team reporting platform or architecting an individual final-year project, I value clarity, reliability, and thoughtful attention to how real users interact with the software I build.',
  ],
  editablePersonalNote:
    '[Editable Placeholder: Add a brief personal paragraph about your background, hometown, or what initially inspired your interest in computing.]',
  interests: [
    {
      title: 'Full-Stack Web Engineering',
      detail:
        'Designing cohesive web applications where clean frontend interfaces connect seamlessly to well-structured REST APIs and relational databases.',
    },
    {
      title: 'Systems & Log Investigation',
      detail:
        'Exploring terminal interfaces, diagnostic workflows, and gamified learning systems that sharpen practical investigative thinking.',
    },
    {
      title: 'Interactive Game Systems',
      detail:
        'Translating rulesets, state machines, and strategic mechanics into engaging playable prototypes using Godot.',
    },
    {
      title: 'Database & Software Architecture',
      detail:
        'Structuring normalized relational models and clean object-oriented foundations that support long-term maintainability.',
    },
  ],
  aspirations: [
    'Securing a software engineering internship where I can contribute to production systems, learn from experienced engineers, and strengthen real-world engineering practices.',
    'Growing into a versatile Software Developer capable of owning backend services, frontend interfaces, and database design with equal care.',
    'Continuing to build thoughtful, reliable software tools that combine technical rigor with intuitive human-centered interaction.',
  ],
};

export interface EducationEntry {
  id: string;
  institution: string;
  program: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'utem',
    institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    program: 'Software Development',
    period: '[Editable: Start Year – Expected Graduation Year]',
    location: 'Melaka, Malaysia',
    summary:
      'Focused on software engineering principles, full-stack web development, relational database systems, object-oriented programming, and applied system design—culminating in the KINETIC BREACH final-year project.',
    highlights: [
      'Final-Year Project: KINETIC BREACH — Gamified Training System for Log and System Investigation Skills.',
      'Applied coursework spanning full-stack web engineering (React, Node.js, Express), C++ systems programming, and relational databases (PostgreSQL, MySQL).',
      '[Editable: Add degree title, faculty name, CGPA, or academic honors if desired.]',
    ],
  },
  {
    id: 'previous-education-placeholder',
    institution: '[Editable: Previous Institution / Pre-University / Foundation]',
    program: '[Editable: Qualification / Track Name]',
    period: '[Editable: Start Year – End Year]',
    location: '[Editable: City, Country]',
    summary:
      'Editable placeholder reserved for your prior academic qualification (e.g., Foundation, Diploma, Matriculation, or Secondary School). Replace with verified dates and details.',
    highlights: [
      '[Editable: Add relevant subjects, academic distinction, or co-curricular leadership.]',
    ],
    isPlaceholder: true,
  },
];

export const RELEVANT_COURSEWORK = [
  'Software Engineering & System Design',
  'Web Application Development',
  'Database Management Systems (SQL / Relational Modeling)',
  'Object-Oriented Programming (C++)',
  'Data Structures & Problem Solving',
  'Final-Year Project & Technical Research',
  '[Editable: Add Specific UTeM Course Titles]',
];

export const EDUCATION_ACHIEVEMENTS_PLACEHOLDERS = [
  '[Editable: Add Dean’s List semesters, scholarship awards, or academic commendations]',
  '[Editable: Add university hackathons, coding competitions, or student society roles]',
];

export interface SkillCategory {
  id: string;
  title: string;
  glyph: string;
  coordinate: string;
  note: string;
  items: string[];
}

/**
 * Organized strictly into the 6 requested categories.
 * No invented percentages, ratings, or proficiency bars.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    glyph: '♔\uFE0E',
    coordinate: 'd5',
    note: 'Core languages used across web applications, desktop systems, relational queries, and game logic.',
    items: ['TypeScript', 'JavaScript', 'C++', 'SQL', 'GDScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    glyph: '♕\uFE0E',
    coordinate: 'e4',
    note: 'Building structured, responsive, and interactive browser interfaces.',
    items: [
      'React',
      'Vite',
      'React Router',
      'Framer Motion',
      'xterm.js',
      'Responsive UI Design',
      'Component Architecture',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    glyph: '♖\uFE0E',
    coordinate: 'f5',
    note: 'Server-side application logic, routing, and API architecture.',
    items: [
      'Node.js',
      'Express.js',
      'RESTful API Design',
      'Server-Side Validation',
      'Session & State Handling',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    glyph: '♝\uFE0E',
    coordinate: 'e5',
    note: 'Relational modeling, persistent data workflows, and structured querying.',
    items: [
      'PostgreSQL',
      'MySQL',
      'Relational Schema Design',
      'Entity-Relationship Modeling',
      'CRUD & Query Optimization',
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    glyph: '♞\uFE0E',
    coordinate: 'd4',
    note: 'Daily environment, version control, and specialized engines.',
    items: [
      'Git & GitHub',
      'Visual Studio Code',
      'Godot Engine',
      'npm / Node Tooling',
      'Command-Line / Terminal',
    ],
  },
  {
    id: 'engineering',
    title: 'Software Engineering',
    glyph: '♙\uFE0E',
    coordinate: 'd3',
    note: 'Practices guiding system reliability, collaboration, and clarity.',
    items: [
      'Object-Oriented Programming',
      'Requirements Analysis',
      'System Architecture',
      'Debugging & Log Analysis',
      'Team Collaboration',
      'Technical Documentation',
    ],
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: 'Academic & Practical' | 'Editable Placeholder';
  period: string;
  summary: string;
  points: string[];
  isPlaceholder?: boolean;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'fyp-kinetic-breach',
    role: 'Final-Year Project Developer — KINETIC BREACH',
    organization: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    type: 'Academic & Practical',
    period: 'Academic Final-Year Project',
    summary:
      'Designed and built a full-stack gamified training platform for log and system investigation skills using React, Node.js, Express, PostgreSQL, and xterm.js.',
    points: [
      'Architected frontend-to-backend communication supporting an embedded browser terminal experience.',
      'Structured relational database tables in PostgreSQL to track training modules and learner progress.',
      'Prepared academic documentation and research outputs aligned with the project objectives.',
    ],
  },
  {
    id: 'group-inspection-report',
    role: 'Software Developer — Inspection Report System',
    organization: 'Group Software Development Project · UTeM',
    type: 'Academic & Practical',
    period: 'Academic Group Project',
    summary:
      'Collaborated within a student engineering team to build a Node.js, Express, and MySQL reporting platform for structured inspection records.',
    points: [
      'Contributed to backend API design, MySQL persistence, and feature integration across team members.',
      'Aligned requirements, data structures, and testing workflows collaboratively.',
    ],
  },
  {
    id: 'independent-game-systems',
    role: 'Game & Systems Developer — Crown & Tribute / Hotel Booking System',
    organization: 'Practical & Academic Development',
    type: 'Academic & Practical',
    period: 'Project-Based Development',
    summary:
      'Applied modular state design and object-oriented programming across both an original Godot chess-card hybrid game and a C++/MySQL hotel management application.',
    points: [
      'Built custom turn-based rulesets and UI workflows in Godot for Crown & Tribute.',
      'Developed structured C++ application logic integrated with MySQL for hospitality reservation management.',
    ],
  },
  {
    id: 'internship-placeholder',
    role: '[Editable: Software Engineering Intern]',
    organization: '[Editable: Company / Organization Name]',
    type: 'Editable Placeholder',
    period: '[Editable: Month Year – Month Year]',
    summary:
      'Reserved placeholder for upcoming or completed industrial training / software engineering internship experience. Replace with verified company details and deliverables.',
    points: [
      '[Editable: Describe core systems, features, or APIs you contributed to.]',
      '[Editable: Note engineering practices, code reviews, or cross-functional collaboration.]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'freelance-placeholder',
    role: '[Editable: Freelance / Part-Time Developer]',
    organization: '[Editable: Client / Independent Practice]',
    type: 'Editable Placeholder',
    period: '[Editable: Dates / Project Duration]',
    summary:
      'Reserved placeholder for freelance engagements, open-source contributions, or future industry employment.',
    points: [
      '[Editable: Outline project scope, technologies used, and outcomes delivered.]',
    ],
    isPlaceholder: true,
  },
];

export interface PersonalQuality {
  number: string;
  glyph: string;
  title: string;
  principle: string;
  description: string;
}

export const PERSONAL_QUALITIES: PersonalQuality[] = [
  {
    number: '01',
    glyph: '♔\uFE0E',
    title: 'Analytical Thinking',
    principle: 'Read the position before moving.',
    description:
      'I break complex software requirements and unfamiliar system behavior into clear, testable parts—understanding root causes and architectural dependencies before writing code.',
  },
  {
    number: '02',
    glyph: '♞\uFE0E',
    title: 'Problem Solving',
    principle: 'Structured reasoning under constraints.',
    description:
      'Whether tracing system logs, resolving database integration issues, or balancing game mechanics, I iterate methodically until the solution is both sound and clean.',
  },
  {
    number: '03',
    glyph: '♝\uFE0E',
    title: 'Adaptability',
    principle: 'Composure across unfamiliar terrain.',
    description:
      'Working across web frameworks (React, Express), low-level C++, relational databases, and the Godot Engine has trained me to learn new stacks and shift context smoothly.',
  },
  {
    number: '04',
    glyph: '♙\uFE0E',
    title: 'Continuous Learning',
    principle: 'Every game leaves a lesson.',
    description:
      'I actively treat every academic build, technical paper, and code review as an opportunity to sharpen engineering fundamentals and adopt cleaner patterns.',
  },
  {
    number: '05',
    glyph: '♜\uFE0E',
    title: 'Team Collaboration',
    principle: 'Coordinated pieces win the board.',
    description:
      'In group engineering projects such as the Inspection Report System, I prioritize clear communication, shared conventions, and reliable ownership of assigned modules.',
  },
  {
    number: '06',
    glyph: '♕\uFE0E',
    title: 'Attention to Detail',
    principle: 'Precision in logic and presentation.',
    description:
      'From schema constraints and edge-case validation to typography, spacing, and visual alignment, I care deeply about the small decisions that elevate software quality.',
  },
];

export const ACHIEVEMENTS_CONTENT = {
  publication: {
    title:
      'KINETIC BREACH: Gamified Training System for Log and System Investigation Skills',
    authors: 'Husam Abdulatef Ahmed Yousef Harpah [Editable: Add Co-Authors / Supervisor]',
    status: '[Editable: Publication Status — e.g., Submitted / Accepted / Published]',
    venue: '[Editable: Journal or Conference Name]',
    date: '[Editable: Publication Date]',
    volumeIssue: '[Editable: Volume / Issue / Pages]',
    doi: '[Editable: DOI Identifier]',
    url: '[Editable: Official Publication URL]',
    abstractNote:
      'Research publication associated with the KINETIC BREACH final-year project, examining gamified approaches to developing practical log analysis and system investigation skills.',
  },
  academicAccomplishments: [
    {
      title: '[Editable: Academic Honor / Dean’s List Entry]',
      detail:
        'Reserved placeholder for UTeM academic honors, GPA milestones, or faculty commendations.',
      meta: '[Editable: Semester / Year]',
    },
    {
      title: '[Editable: Competition / Hackathon Recognition]',
      detail:
        'Reserved placeholder for university or national software engineering competitions and innovation showcases.',
      meta: '[Editable: Event / Date]',
    },
  ],
  certifications: [
    {
      title: '[Editable: Technical Certification Title]',
      issuer: '[Editable: Issuing Organization]',
      meta: '[Editable: Date & Credential ID]',
    },
    {
      title: '[Editable: Additional Course / Professional Certificate]',
      issuer: '[Editable: Issuing Organization]',
      meta: '[Editable: Date & Credential ID]',
    },
  ],
  projectMilestones: [
    {
      title: 'KINETIC BREACH — Final-Year Project Architecture & Implementation',
      detail:
        'Engineered a full-stack browser-based investigation training system integrating React, Node.js, Express, PostgreSQL, and xterm.js.',
      tag: 'Final-Year Project',
    },
    {
      title: 'Crown & Tribute — Hybrid Strategy Game Prototype',
      detail:
        'Designed and implemented a Godot game combining classical chess spatial strategy with card-based tactical play.',
      tag: 'Game Development',
    },
    {
      title: 'Inspection Report System — Collaborative Web Platform',
      detail:
        'Delivered a group-built Node.js, Express, and MySQL inspection reporting platform.',
      tag: 'Team Milestone',
    },
    {
      title: 'Hotel Booking and Management System — C++ & MySQL Application',
      detail:
        'Completed a database-backed hospitality management system applying object-oriented C++ and relational SQL.',
      tag: 'Systems Milestone',
    },
  ],
};

export interface ContactChannel {
  id: string;
  label: string;
  placeholderValue: string;
  href: string | null;
  note: string;
  glyph: string;
}

/**
 * Editable Contact Placeholders — Replace placeholderValue & href with your real links.
 */
export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    placeholderValue: '[Editable: your.email@example.com]',
    href: null,
    note: 'Preferred channel for internship inquiries, academic correspondence, and software opportunities.',
    glyph: '♗\uFE0E',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    placeholderValue: '[Editable: linkedin.com/in/your-profile]',
    href: null,
    note: 'Professional profile, academic background, and career updates.',
    glyph: '♔\uFE0E',
  },
  {
    id: 'github',
    label: 'GitHub',
    placeholderValue: '[Editable: github.com/your-username]',
    href: null,
    note: 'Source code repositories, academic projects, and active development.',
    glyph: '♖\uFE0E',
  },
  {
    id: 'other',
    label: 'Other Professional Links',
    placeholderValue: '[Editable: Resume PDF / ORCID / Itch.io / Research Profile]',
    href: null,
    note: 'Add your downloadable CV, publication profile, or Godot game portfolio page.',
    glyph: '♕\uFE0E',
  },
];
