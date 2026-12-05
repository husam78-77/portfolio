import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Printer,
} from 'lucide-react';
import {
  ACADEMIC_BACKGROUND,
  ACHIEVEMENTS_CONTENT,
  IDENTITY,
} from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';

const CV_SKILLS = [
  {
    group: 'Languages',
    items: 'JavaScript, TypeScript, C++, SQL',
  },
  {
    group: 'Frontend',
    items: 'React.js, HTML, CSS',
  },
  {
    group: 'Backend',
    items: 'Node.js, Express.js',
  },
  {
    group: 'Databases',
    items: 'MySQL, PostgreSQL',
  },
  {
    group: 'Tools',
    items: 'Git, GitHub, Vite, xterm.js',
  },
  {
    group: 'Other',
    items: 'Godot, GDScript (personal game development)',
  },
];

export function CVPage() {
  const { publication } = ACHIEVEMENTS_CONTENT;

  const handlePrint = () => {
    window.print();
  };

  return (
    <PageTransition>
      <div className="cv-screen-only">
        <PageHeader
          eyebrow="Curriculum Vitae"
          title="Software Developer Resume"
          subtitle="A concise, recruiter-ready summary of my academic background, software engineering projects, research publication, and verified certifications—formatted for direct browser printing or PDF export."
          badgeLabel="e5 · Resume & Print"
        />
      </div>

      <section className="page-section page-section--tight cv-page-section">
        <div className="container">
          {/* Screen-Only Toolbar */}
          <div className="cv-toolbar cv-screen-only">
            <div className="cv-toolbar__meta">
              <span className="tag tag--sage">Software Development · Backend Focus</span>
              <span className="tag">Print-Optimized A4 Layout</span>
            </div>

            <div className="cv-toolbar__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={handlePrint}
              >
                <Printer size={15} strokeWidth={1.85} />
                <span>Print / Save as PDF</span>
              </button>
              <Link to="/contact" className="btn btn--secondary">
                <span>Contact Page</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          {/* Printable Executive CV Sheet */}
          <article className="cv-sheet" aria-label="Curriculum Vitae of Husam Harpah">
            {/* CV Masthead */}
            <header className="cv-sheet__header">
              <div>
                <h1 className="serif-title cv-sheet__name">{IDENTITY.fullName}</h1>
                <p className="cv-sheet__role">
                  Software Development Undergraduate · Backend &amp; Full-Stack Engineering
                </p>
              </div>

              <div className="cv-contact-strip">
                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="cv-contact-item"
                >
                  <Mail size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{IDENTITY.email}</span>
                </a>
                <a
                  href={IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-contact-item"
                >
                  <Linkedin size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{IDENTITY.linkedinHandle}</span>
                </a>
                <a
                  href={IDENTITY.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-contact-item"
                >
                  <Github size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{IDENTITY.githubHandle}</span>
                </a>
                <span className="cv-contact-item cv-contact-item--static">
                  <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{IDENTITY.location}</span>
                </span>
              </div>
            </header>

            {/* 1. Profile */}
            <section className="cv-section">
              <h2 className="cv-section__heading">Profile</h2>
              <p className="cv-body">
                Software Development undergraduate at Universiti Teknikal Malaysia Melaka
                (UTeM) with hands-on experience developing web applications, backend
                systems, database-driven projects, and interactive software. Focused on
                backend engineering, relational database design, and building practical,
                maintainable software solutions.
              </p>
            </section>

            {/* 2. Education */}
            <section className="cv-section">
              <h2 className="cv-section__heading">Education</h2>
              <div className="cv-entries">
                <div className="cv-entry">
                  <div className="cv-entry__top">
                    <div>
                      <h3 className="cv-entry__title">
                        {ACADEMIC_BACKGROUND.degree}
                      </h3>
                      <p className="cv-entry__sub">
                        {ACADEMIC_BACKGROUND.institution} · {ACADEMIC_BACKGROUND.location}
                      </p>
                    </div>
                    <div className="cv-entry__right">
                      <span className="cv-entry__date">{ACADEMIC_BACKGROUND.period}</span>
                      <span className="cv-entry__metric">
                        Current CGPA: {ACADEMIC_BACKGROUND.cgpa}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="cv-entry">
                  <div className="cv-entry__top">
                    <div>
                      <h3 className="cv-entry__title">
                        {ACADEMIC_BACKGROUND.highSchool.title}
                      </h3>
                    </div>
                    <div className="cv-entry__right">
                      <span className="cv-entry__date">
                        {ACADEMIC_BACKGROUND.highSchool.period}
                      </span>
                      <span className="cv-entry__metric">
                        Final GPA: {ACADEMIC_BACKGROUND.highSchool.gpa}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Technical Skills */}
            <section className="cv-section">
              <h2 className="cv-section__heading">Technical Skills</h2>
              <dl className="cv-skills-grid">
                {CV_SKILLS.map((row) => (
                  <div key={row.group} className="cv-skills-row">
                    <dt className="cv-skills-row__label">{row.group}</dt>
                    <dd className="cv-skills-row__value">{row.items}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* 4. Featured Projects */}
            <section className="cv-section">
              <h2 className="cv-section__heading">Featured Projects</h2>
              <div className="cv-entries">
                <div className="cv-entry">
                  <div className="cv-entry__top">
                    <div>
                      <h3 className="cv-entry__title">
                        KINETIC BREACH — A Gamified Training System for Log and System
                        Investigation Skills
                      </h3>
                      <p className="cv-entry__sub">
                        Final-Year Project (Solo) · React.js, Node.js, Express.js,
                        PostgreSQL, xterm.js
                      </p>
                    </div>
                    <span className="cv-entry__date">2025 – 2026</span>
                  </div>
                  <ul className="cv-bullets">
                    <li>
                      Developed a browser-based investigation training platform with a
                      simulated Linux command-line environment and virtual filesystem
                      generated without requiring virtual machines or containers.
                    </li>
                    <li>
                      Implemented gamified investigation objectives, multi-path evidence
                      discovery, mechanical scoring, progression, PostgreSQL state
                      persistence, and an adaptive AI hint system powered by the OpenAI
                      API (<code>gpt-4o-mini</code>).
                    </li>
                    <li>
                      Published the associated research paper in the International Journal
                      of Research and Innovation in Social Science (IJRISS) in September
                      2026.
                    </li>
                    <li>
                      <em>Portfolio Note:</em> The interactive mini demo embedded on this
                      portfolio is a smaller standalone client-side slice for desktop
                      demonstration and does not include the full PostgreSQL backend or
                      live AI API integration of the original FYP system.
                    </li>
                  </ul>
                </div>

                <div className="cv-entry">
                  <div className="cv-entry__top">
                    <div>
                      <h3 className="cv-entry__title">
                        Inspection Report System — Digital Automation for Pressure Vessel
                        Inspections Reporting
                      </h3>
                      <p className="cv-entry__sub">
                        BITU 3923 Workshop II Group Project (iPetro Case Study 2) ·
                        Node.js, Express.js, MySQL
                      </p>
                    </div>
                    <span className="cv-entry__date">2025</span>
                  </div>
                  <ul className="cv-bullets">
                    <li>
                      Collaborated in a six-member team to digitize API 510 pressure vessel
                      visual inspection reporting with centralized reference data and
                      automated HTML, PDF, and Word report generation.
                    </li>
                    <li>
                      Owned the <strong>Activity Log Module</strong>: implemented secure
                      audit logging across user logins, record updates, and report
                      generation with High/Medium/Low priority levels, multi-criteria
                      filtering, and archive export.
                    </li>
                  </ul>
                </div>

                <div className="cv-entry">
                  <div className="cv-entry__top">
                    <div>
                      <h3 className="cv-entry__title">
                        Hotel Booking Management System
                      </h3>
                      <p className="cv-entry__sub">
                        BITU 2913 Workshop 1 Individual Project · C++, MySQL,
                        MySQL Connector/C++
                      </p>
                    </div>
                    <span className="cv-entry__date">2024</span>
                  </div>
                  <ul className="cv-bullets">
                    <li>
                      Designed a 3NF six-table MySQL database (customer, staff, room,
                      booking, payment, report) and built six modular C++ CRUDS modules
                      using parameterized prepared statements.
                    </li>
                    <li>
                      Implemented role-based console workflows (Customer, Receptionist,
                      Administrator), real-time room availability checks, automated
                      date-based status updates, and formatted booking/financial reports.
                    </li>
                  </ul>
                </div>

                <div className="cv-entry">
                  <div className="cv-entry__top">
                    <div>
                      <h3 className="cv-entry__title">
                        Crown &amp; Tribute{' '}
                        <span className="cv-inline-badge">Ongoing Personal Project</span>
                      </h3>
                      <p className="cv-entry__sub">
                        Chess-Inspired Strategy Card Game Concept · Godot &amp; GDScript
                        (In Development)
                      </p>
                    </div>
                    <span className="cv-entry__date">Ongoing</span>
                  </div>
                  <ul className="cv-bullets">
                    <li>
                      Personal game design concept currently in development, exploring a
                      turn-based strategy hybrid combining chess board positioning with
                      tactical card mechanics.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 5. Research Publication */}
            <section className="cv-section">
              <h2 className="cv-section__heading">Research Publication</h2>
              <div className="cv-entry">
                <a
                  href={publication.paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-pub-link"
                >
                  <span>“{publication.title}”</span>
                  <ExternalLink size={13} strokeWidth={1.9} className="cv-screen-only" />
                </a>
                <p className="cv-entry__sub" style={{ marginTop: '0.35rem' }}>
                  {publication.journal} · {publication.volumeIssue}, {publication.pages} ·{' '}
                  {publication.date} · ISSN {publication.issn}
                </p>
                <p className="cv-doi-line">
                  DOI:{' '}
                  <a
                    href={publication.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {publication.paperUrl}
                  </a>
                </p>
              </div>
            </section>

            {/* 6. Achievements & Certifications */}
            <section className="cv-section">
              <h2 className="cv-section__heading">Achievements &amp; Certifications</h2>
              <ul className="cv-bullets">
                <li>
                  <strong>Academic Award (Three Consecutive Years)</strong> — Universiti
                  Teknikal Malaysia Melaka (UTeM), recognized three years in a row for
                  consistent academic excellence.
                </li>
                <li>
                  <strong>Oracle Certified Foundations Associate, Database</strong> —
                  Oracle Corporation / Oracle University (March 24, 2026 · Credential ID:{' '}
                  <code>326613196ODB12COJA</code>).
                </li>
                <li>
                  <strong>
                    iPetro — Digital Automation for Pressure Vessel Inspections Reporting
                  </strong>{' '}
                  — Certificate of Participation, Workshop II Innovation Competition
                  (Ipetro Services Sdn Bhd &amp; FTMK, UTeM).
                </li>
                <li>
                  <strong>Published Research Paper in IJRISS</strong> — International
                  Journal of Research and Innovation in Social Science (September 2026).
                </li>
              </ul>
            </section>
          </article>
        </div>
      </section>
    </PageTransition>
  );
}
