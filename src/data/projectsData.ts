export type ProjectCategory = 'All' | 'Full-Stack' | 'Game Dev' | 'Systems';

export interface ProjectArchitectureBlock {
  layer: string;
  summary: string;
}

export interface ProjectItem {
  slug: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  context: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  overview: string;
  technologies: string[];
  objectives: string[];
  contributions: string[];
  architecture: ProjectArchitectureBlock[];
  previewLabel: string;
  previewHighlights: string[];
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'kinetic-breach',
    indexLabel: '01',
    title: 'KINETIC BREACH',
    subtitle:
      'A Gamified Training System for Log and System Investigation Skills',
    context: 'Final-Year Project · UTeM · Accepted Publication',
    category: 'Full-Stack',
    shortDescription:
      'An interactive, browser-terminal training system built with React, Node.js, Express, PostgreSQL, and xterm.js to develop practical log analysis and system investigation skills.',
    overview:
      'KINETIC BREACH is my final-year software engineering project at Universiti Teknikal Malaysia Melaka (UTeM) and the basis of an accepted research publication. The platform bridges theoretical cybersecurity and systems administration knowledge with hands-on investigative practice by combining an embedded browser terminal (xterm.js), gamified scenario progression, an Express backend, and PostgreSQL state persistence.',
    technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'xterm.js'],
    objectives: [
      'Provide a structured, accessible environment for learners to practice inspecting system logs and diagnosing simulated incidents.',
      'Incorporate gamified progression mechanics that reward systematic investigative reasoning over guesswork.',
      'Deliver a responsive command-line experience directly inside the browser using xterm.js connected to backend services.',
      'Persist scenario configurations, user progression, and investigation state reliably in PostgreSQL.',
    ],
    contributions: [
      'Architected the full-stack application connecting the React frontend, xterm.js terminal workspace, and Node.js/Express REST APIs.',
      'Designed the PostgreSQL relational schema covering investigation modules, user progression, and session records.',
      'Implemented interactive frontend workflows and backend command/log handling tailored for hands-on investigation scenarios.',
      'Documented the system design and authored the associated accepted research publication.',
    ],
    architecture: [
      {
        layer: 'Frontend & Terminal',
        summary:
          'React SPA integrating xterm.js for live command-line interaction, scenario briefings, and responsive investigation views.',
      },
      {
        layer: 'Backend Services',
        summary:
          'Node.js and Express API layer coordinating investigation workflows, session validation, and structured scenario responses.',
      },
      {
        layer: 'Relational Persistence',
        summary:
          'PostgreSQL database storing user accounts, module metadata, progression tracking, and investigative milestones.',
      },
    ],
    previewLabel: 'Browser Terminal & Log Investigation Architecture',
    previewHighlights: [
      'xterm.js interactive command workspace',
      'Express REST API & session engine',
      'PostgreSQL scenario & progress schema',
    ],
    featured: true,
  },
  {
    slug: 'crown-and-tribute',
    indexLabel: '02',
    title: 'Crown & Tribute',
    subtitle: 'Chess and Card Game Hybrid',
    context: 'Godot Game Development Project',
    category: 'Game Dev',
    shortDescription:
      'A tactical hybrid strategy game built in Godot that merges spatial board positioning with deck-driven card mechanics and modular turn-state architecture.',
    overview:
      'Crown & Tribute explores how classical turn-based board strategy evolves when paired with tactical card plays and resource trade-offs. Developed in the Godot Engine using GDScript, the project focuses on clean rule modularity, deterministic turn sequencing, and readable player feedback.',
    technologies: ['Godot', 'GDScript', 'Game Architecture', 'UI Systems'],
    objectives: [
      'Unite spatial board movement with tactical card effects while maintaining strategic clarity and balance.',
      'Structure modular game-state management in Godot to cleanly coordinate board coordinates, legal moves, turn phases, and card triggers.',
      'Design a clear, atmospheric UI communicating board state and card interactions smoothly.',
    ],
    contributions: [
      'Designed the core hybrid ruleset connecting board positioning with deck-driven tactical abilities.',
      'Implemented board logic, turn state machines, and card interaction workflows in GDScript.',
      'Constructed Godot UI scenes for the board canvas, card hand layout, and gameplay feedback.',
    ],
    architecture: [
      {
        layer: 'Game State & Rules',
        summary:
          'Modular GDScript state controller governing turn phases, legal movement validation, and card effect resolution.',
      },
      {
        layer: 'Scene Hierarchy & UI',
        summary:
          'Godot scene architecture separating board representation, hand/card nodes, and HUD state updates.',
      },
    ],
    previewLabel: 'Modular Turn-State & Card Hybrid System',
    previewHighlights: [
      'Board positioning & move validation',
      'Card hand & tactical trigger pipeline',
      'Godot scene-tree UI architecture',
    ],
    featured: true,
  },
  {
    slug: 'hotel-booking-system',
    indexLabel: '03',
    title: 'Hotel Booking and Management System',
    subtitle: 'Structured Hospitality Operations & Reservation Application',
    context: 'Academic Software Development Project',
    category: 'Systems',
    shortDescription:
      'An object-oriented C++ and MySQL hospitality application designed to manage room inventory, guest bookings, availability checks, and reservation records.',
    overview:
      'Built as an academic software development project, the Hotel Booking and Management System pairs object-oriented C++ application design with a normalized relational MySQL database to handle core hospitality workflows—prioritizing accurate booking state, clean input validation, and dependable SQL execution.',
    technologies: ['C++', 'MySQL', 'SQL', 'Object-Oriented Design'],
    objectives: [
      'Model rooms, guests, bookings, and staff operations using clean object-oriented C++ abstractions.',
      'Connect C++ application logic to a normalized MySQL database for persistent inventory and reservation tracking.',
      'Maintain booking lifecycle integrity across room availability checks, reservation creation, updates, and checkout.',
    ],
    contributions: [
      'Designed the relational MySQL schema representing rooms, guests, and reservation transactions.',
      'Implemented C++ modules for room lookup, booking creation, status modifications, and record management.',
      'Structured SQL queries and input validation to prevent inconsistent booking states.',
    ],
    architecture: [
      {
        layer: 'Application Logic',
        summary:
          'Object-oriented C++ domain classes encapsulating reservation workflows, room availability rules, and validation.',
      },
      {
        layer: 'Database Layer',
        summary:
          'Normalized MySQL relational tables ensuring referential integrity across guests, rooms, and bookings.',
      },
    ],
    previewLabel: 'Object-Oriented C++ & Relational MySQL Stack',
    previewHighlights: [
      'Normalized room & guest schema',
      'Reservation lifecycle management',
      'Structured SQL persistence layer',
    ],
    featured: true,
  },
  {
    slug: 'inspection-report-system',
    indexLabel: '04',
    title: 'Inspection Report System',
    subtitle: 'Collaborative Inspection Documentation & Reporting Platform',
    context: 'Group Software Development Project · UTeM',
    category: 'Full-Stack',
    shortDescription:
      'A collaborative web application built with Node.js, Express, and MySQL to standardize creating, tracking, and reviewing structured inspection reports.',
    overview:
      'Developed as a group software engineering project, the Inspection Report System replaces fragmented manual logs with a centralized Node.js, Express, and MySQL platform for recording inspection findings, maintaining structured report histories, and retrieving records cleanly.',
    technologies: ['Node.js', 'Express', 'MySQL', 'REST APIs'],
    objectives: [
      'Standardize how inspection data is captured, stored, and reviewed through a centralized web workflow.',
      'Build maintainable Express REST endpoints backed by a relational MySQL schema.',
      'Practice collaborative version control, shared API contracts, and team integration testing.',
    ],
    contributions: [
      'Collaborated with teammates on system requirements, database schema design, and API endpoint structure.',
      'Implemented Node.js and Express backend routes and MySQL query logic for inspection report management.',
      'Participated in cross-module integration testing and code refinement.',
    ],
    architecture: [
      {
        layer: 'REST API Layer',
        summary:
          'Node.js and Express routes handling structured report submission, updates, and archive retrieval.',
      },
      {
        layer: 'Relational Storage',
        summary:
          'MySQL database persisting inspection records, findings, and historical reporting data.',
      },
    ],
    previewLabel: 'Node.js, Express & MySQL Reporting Platform',
    previewHighlights: [
      'Centralized inspection record API',
      'Structured MySQL report archive',
      'Collaborative team codebase',
    ],
    featured: true,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
