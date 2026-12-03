export type ProjectCategory = 'All' | 'Full-Stack' | 'Game Dev' | 'Systems';

export interface ProjectScreenshotSlot {
  id: string;
  label: string;
  caption: string;
  suggestedFile: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  context: string;
  category: Exclude<ProjectCategory, 'All'>;
  chessGlyph: string;
  coordinate: string;
  shortDescription: string;
  overview: string;
  technologies: string[];
  objectives: string[];
  contributions: string[];
  screenshotSlots: ProjectScreenshotSlot[];
  coverImagePlaceholder: {
    label: string;
    suggestedPath: string;
  };
  links: {
    repositoryPlaceholder: string;
    demoPlaceholder: string;
  };
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'kinetic-breach',
    title: 'KINETIC BREACH',
    subtitle: 'Gamified Training System for Log and System Investigation Skills',
    context: 'Academic Final-Year Project · UTeM',
    category: 'Full-Stack',
    chessGlyph: '♖\uFE0E',
    coordinate: 'f5',
    shortDescription:
      'An interactive, terminal-driven gamified training platform built to strengthen practical log analysis and system investigation skills through structured scenarios.',
    overview:
      'KINETIC BREACH is my academic final-year project at Universiti Teknikal Malaysia Melaka (UTeM). The system bridges theoretical cybersecurity and systems concepts with hands-on investigation workflows by pairing a browser-based terminal environment (xterm.js) with structured, gamified investigation scenarios backed by a full-stack web architecture.',
    technologies: [
      'React',
      'Node.js',
      'Express',
      'PostgreSQL',
      'xterm.js',
    ],
    objectives: [
      'Provide a structured, accessible environment for learners to practice inspecting system logs and diagnosing simulated incidents.',
      'Integrate gamified progression mechanics to encourage systematic investigative thinking rather than trial-and-error.',
      'Deliver an authentic command-line experience directly in the web browser using xterm.js connected to backend services.',
      'Persist scenario configurations, investigative progress, and user session records reliably in PostgreSQL.',
    ],
    contributions: [
      'Designed the end-to-end system architecture linking the React frontend, xterm.js terminal interface, and Node.js/Express backend APIs.',
      'Modeled the PostgreSQL relational schema for training modules, user progression, and investigation state.',
      'Implemented interactive scenario workflows and frontend interface components supporting focused log analysis.',
      'Documented system design, implementation, and research findings as part of the UTeM final-year project and related publication effort. [Editable: refine specific module highlights]',
    ],
    screenshotSlots: [
      {
        id: 'kb-1',
        label: 'Interactive Terminal Investigation View',
        caption:
          'Placeholder for xterm.js terminal workspace and live log inspection interface.',
        suggestedFile: 'public/images/kinetic-breach-terminal.png',
      },
      {
        id: 'kb-2',
        label: 'Mission Briefing & Progression Dashboard',
        caption:
          'Placeholder for gamified scenario selection and learner status overview.',
        suggestedFile: 'public/images/kinetic-breach-dashboard.png',
      },
    ],
    coverImagePlaceholder: {
      label: 'Cover Preview — Terminal & Investigation UI',
      suggestedPath: 'public/images/kinetic-breach-cover.png',
    },
    links: {
      repositoryPlaceholder: '[Editable: Add KINETIC BREACH GitHub Repository URL]',
      demoPlaceholder: '[Editable: Add Demo Video or Live Preview URL]',
    },
    featured: true,
  },
  {
    slug: 'crown-and-tribute',
    title: 'Crown & Tribute',
    subtitle: 'Chess and Card Game Hybrid',
    context: 'Godot Game Development Project',
    category: 'Game Dev',
    chessGlyph: '♕\uFE0E',
    coordinate: 'e4',
    shortDescription:
      'A tactical hybrid game merging the positional clarity of chess with the strategic resource management and adaptability of card-based mechanics in Godot.',
    overview:
      'Crown & Tribute explores how classical board strategy evolves when paired with deck-driven tactical decisions. Built with the Godot Engine, the project focuses on clean game-state architecture, rule modularity, turn sequencing, and responsive player feedback.',
    technologies: ['Godot', 'GDScript', 'Game Architecture', 'UI Systems'],
    objectives: [
      'Combine classical chess spatial reasoning with tactical card effects without sacrificing readability or balance.',
      'Structure modular game-state management in Godot to handle board positions, legal moves, turn phases, and card interactions cleanly.',
      'Create an atmospheric, readable visual presentation that communicates board state and card triggers clearly to the player.',
    ],
    contributions: [
      'Designed the core hybrid ruleset uniting board-based movement with card-driven tactical plays.',
      'Implemented board logic, turn state transitions, and card interaction systems in Godot.',
      'Built custom UI layouts for the board canvas, card hand presentation, and gameplay feedback. [Editable: add further mechanics or collaborator credits]',
    ],
    screenshotSlots: [
      {
        id: 'ct-1',
        label: 'Gameplay Screenshot — Board & Card Hand',
        caption:
          'Placeholder for in-match gameplay screenshot showing board state and active cards.',
        suggestedFile: 'public/images/crown-tribute-gameplay-1.png',
      },
      {
        id: 'ct-2',
        label: 'Gameplay Screenshot — Tactical Card Play',
        caption:
          'Placeholder for card interaction, turn resolution, or visual effects preview.',
        suggestedFile: 'public/images/crown-tribute-gameplay-2.png',
      },
      {
        id: 'ct-3',
        label: 'Gameplay Screenshot — Title / Match Setup',
        caption:
          'Placeholder for main menu, deck selection, or match setup screen.',
        suggestedFile: 'public/images/crown-tribute-menu.png',
      },
      {
        id: 'ct-4',
        label: 'Architecture / Scene Tree Preview',
        caption:
          'Placeholder for Godot scene layout or gameplay mechanics diagram.',
        suggestedFile: 'public/images/crown-tribute-architecture.png',
      },
    ],
    coverImagePlaceholder: {
      label: 'Gameplay Preview — Chess & Card Hybrid Board',
      suggestedPath: 'public/images/crown-tribute-cover.png',
    },
    links: {
      repositoryPlaceholder: '[Editable: Add Crown & Tribute Repository URL]',
      demoPlaceholder: '[Editable: Add Itch.io Build or Gameplay Reel URL]',
    },
    featured: true,
  },
  {
    slug: 'hotel-booking-system',
    title: 'Hotel Booking and Management System',
    subtitle: 'Structured Hospitality Operations & Reservation Application',
    context: 'Academic Software Development Project',
    category: 'Systems',
    chessGlyph: '♞\uFE0E',
    coordinate: 'd4',
    shortDescription:
      'A C++ and MySQL hospitality application designed to manage room inventory, guest bookings, check-in records, and structured database operations.',
    overview:
      'Developed as an academic software engineering project, the Hotel Booking and Management System applies object-oriented C++ programming alongside a relational MySQL backend to support core hospitality workflows—ensuring consistent booking state, clean data validation, and reliable query execution.',
    technologies: ['C++', 'MySQL', 'SQL', 'Object-Oriented Design'],
    objectives: [
      'Apply object-oriented C++ principles to model rooms, guests, bookings, and staff operations cleanly.',
      'Integrate C++ application logic with a normalized MySQL database for persistent storage and availability checks.',
      'Ensure accurate booking lifecycle handling, from room reservation and updates to checkout records.',
    ],
    contributions: [
      'Designed the relational MySQL schema covering rooms, reservations, and guest entities.',
      'Implemented core C++ application modules for reservation creation, availability lookup, and record updates.',
      'Validated input handling and structured database queries for reliable day-to-day operational flows. [Editable: refine individual or team split]',
    ],
    screenshotSlots: [
      {
        id: 'hb-1',
        label: 'Booking & Availability Interface',
        caption:
          'Placeholder for application interface showing room availability and reservation entry.',
        suggestedFile: 'public/images/hotel-booking-main.png',
      },
      {
        id: 'hb-2',
        label: 'Database Schema & Management View',
        caption:
          'Placeholder for MySQL ERD or administrative management screen.',
        suggestedFile: 'public/images/hotel-booking-schema.png',
      },
    ],
    coverImagePlaceholder: {
      label: 'System Preview — C++ & MySQL Architecture',
      suggestedPath: 'public/images/hotel-booking-cover.png',
    },
    links: {
      repositoryPlaceholder: '[Editable: Add Hotel Booking System Repository URL]',
      demoPlaceholder: '[Editable: Add Documentation or Walkthrough Link]',
    },
    featured: true,
  },
  {
    slug: 'inspection-report-system',
    title: 'Inspection Report System',
    subtitle: 'Collaborative Inspection Documentation & Reporting Platform',
    context: 'Group Software Development Project',
    category: 'Full-Stack',
    chessGlyph: '♜\uFE0E',
    coordinate: 'f4',
    shortDescription:
      'A collaborative web application built with Node.js, Express, and MySQL to standardize creating, tracking, and reviewing structured inspection reports.',
    overview:
      'Built as a group software development project, the Inspection Report System streamlines how teams record inspection findings, maintain structured report histories, and retrieve documentation through a clean Node.js, Express, and MySQL backend.',
    technologies: ['Node.js', 'Express', 'MySQL', 'REST APIs'],
    objectives: [
      'Replace fragmented manual inspection logs with a centralized, structured reporting workflow.',
      'Build clean Express REST endpoints backed by a relational MySQL database for reliable record storage and retrieval.',
      'Practice collaborative version control, API contract alignment, and modular software engineering in a team setting.',
    ],
    contributions: [
      'Collaborated with project teammates on system requirements, database table structure, and API endpoint planning.',
      'Developed backend routes and MySQL query logic using Node.js and Express to manage inspection report records.',
      'Participated in integration testing and code refinement across team modules. [Editable: specify exact assigned modules]',
    ],
    screenshotSlots: [
      {
        id: 'ir-1',
        label: 'Inspection Report Entry & Review View',
        caption:
          'Placeholder for structured inspection form and report summary layout.',
        suggestedFile: 'public/images/inspection-report-view.png',
      },
      {
        id: 'ir-2',
        label: 'Report Archive & Records Table',
        caption:
          'Placeholder for searchable report history and status overview.',
        suggestedFile: 'public/images/inspection-report-list.png',
      },
    ],
    coverImagePlaceholder: {
      label: 'Platform Preview — Reporting Workflow',
      suggestedPath: 'public/images/inspection-report-cover.png',
    },
    links: {
      repositoryPlaceholder: '[Editable: Add Inspection Report System Repository URL]',
      demoPlaceholder: '[Editable: Add Team Presentation or Demo Link]',
    },
    featured: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
