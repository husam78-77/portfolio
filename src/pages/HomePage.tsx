import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  Layers,
  Terminal,
} from 'lucide-react';
import { HOME_PILLARS, IDENTITY } from '../data/portfolioData';
import { PROJECTS } from '../data/projectsData';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { HeroPortraitStage } from '../components/HeroPortraitStage';
import { HeroQueenBackdrop } from '../components/HeroQueenBackdrop';
import { useRoyalBoard } from '../components/Layout';

const PILLAR_ICONS = [Layers, Database, Terminal] as const;

const HERO_FOCUS_AREAS = [
  'Full-Stack Applications',
  'Backend APIs',
  'PostgreSQL & MySQL',
  'System Development',
];

export function HomePage() {
  const { openBoard } = useRoyalBoard();
  const flagship = PROJECTS[0];

  return (
    <PageTransition>
      {/* Hero Section — Identity First + Real Portrait + Atmospheric 3D Queen Background */}
      <section className="hero hero--with-queen">
        <HeroQueenBackdrop />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero__grid">
            <div>
              <motion.div
                className="hero__meta-row"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="eyebrow">Software Developer · UTeM</span>
              </motion.div>

              <motion.h1
                className="serif-title hero__headline"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                Think <em>Strategically.</em>
                <br />
                Build <em>Creatively.</em>
              </motion.h1>

              <motion.div
                className="hero__identity"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <p className="hero__name">{IDENTITY.fullName}</p>
                <p className="hero__role">
                  {IDENTITY.university}
                </p>
              </motion.div>

              <motion.p
                className="body-lead hero__intro"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {IDENTITY.heroIntro}
              </motion.p>

              <motion.div
                className="hero__actions"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link to="/projects" className="btn btn--primary">
                  <span>Explore Projects</span>
                  <ArrowRight size={16} strokeWidth={1.75} />
                </Link>
                <Link to="/cv" className="btn btn--secondary">
                  <span>View CV</span>
                </Link>
                <Link to="/contact" className="btn btn--secondary">
                  <span>Contact Me</span>
                </Link>
              </motion.div>

              <motion.div
                className="hero__focus-tags"
                aria-label="Core focus areas"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.36 }}
              >
                {HERO_FOCUS_AREAS.map((area) => (
                  <span key={area} className="tag">
                    {area}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right Column: Preserved Cinematic Hero Portrait */}
            <HeroPortraitStage />
          </div>
        </div>
      </section>

      {/* Featured Project Preview — KINETIC BREACH */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Featured Project · Final-Year System</span>
                <h2 className="serif-heading section-head__title">
                  Flagship Software Build
                </h2>
              </div>
              <Link to="/projects" className="btn btn--secondary">
                <span>View All Projects ({PROJECTS.length})</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <article className="flagship-card">
              <div className="flagship-card__visual">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  <span className="tag tag--sage">{flagship.category}</span>
                  <span className="tag">f5 · 01</span>
                </div>

                {/* Authentic Architectural Terminal Preview */}
                <div className="terminal-preview" aria-label="KINETIC BREACH terminal architecture overview">
                  <div className="terminal-preview__bar">
                    <span className="terminal-preview__dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                    <span>xterm.js · ssh-bruteforce-scenario</span>
                  </div>
                  <div className="terminal-preview__lines">
                    <div>
                      <span className="terminal-preview__prompt">$</span>{' '}
                      cat /var/log/auth.log
                    </div>
                    <div className="terminal-preview__muted">
                      [evidence] Repeated Failed SSH Logins discovered (+20 pts)
                    </div>
                    <div className="terminal-preview__muted">
                      [aria] Adaptive guidance &amp; mechanical scoring active
                    </div>
                    <div>
                      <span className="terminal-preview__prompt">&gt;</span>{' '}
                      Interactive desktop mini demo available on Projects page
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: '1.15rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    color: 'var(--muted-grey)',
                  }}
                >
                  <span>{flagship.context}</span>
                  <span>Published in IJRISS (Sept 2026)</span>
                </div>
              </div>

              <div className="flagship-card__body">
                <div>
                  <span className="project-card__context">
                    Final-Year Project · UTeM
                  </span>
                  <h3
                    className="serif-heading"
                    style={{
                      fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {flagship.title}
                  </h3>
                  <p
                    style={{
                      color: 'var(--lavender)',
                      fontSize: '0.94rem',
                      fontWeight: 500,
                    }}
                  >
                    {flagship.subtitle}
                  </p>
                </div>

                <p className="body-copy">{flagship.shortDescription}</p>

                <div className="project-card__tags" style={{ marginBottom: '0.4rem' }}>
                  {flagship.technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    paddingTop: '0.6rem',
                  }}
                >
                  <Link
                    to="/projects#kinetic-breach-live-demo"
                    className="btn btn--primary"
                  >
                    <span>Try Interactive Showcase</span>
                    <ArrowUpRight size={15} />
                  </Link>
                  <Link
                    to={`/projects/${flagship.slug}`}
                    className="btn btn--secondary"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={14} />
                  </Link>
                  <Link to="/achievements" className="btn btn--ghost">
                    <span>Published Paper</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Core Engineering Focus */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Engineering Focus</span>
                <h2 className="serif-heading section-head__title">
                  How I Design &amp; Build Software
                </h2>
              </div>
              <Link to="/skills" className="btn btn--ghost">
                <span>View Technical Stack</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="pillars-grid">
            {HOME_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <Reveal key={pillar.index} delay={index * 0.07}>
                  <article
                    className="editorial-card editorial-card--interactive"
                    style={{ height: '100%' }}
                  >
                    <div className="pillar-card__index">
                      <span>{pillar.index}</span>
                      <Icon
                        size={18}
                        strokeWidth={1.65}
                        style={{ color: 'var(--lavender)' }}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="serif-heading pillar-card__title">
                      {pillar.title}
                    </h3>
                    <p className="body-copy">{pillar.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Closing Callout */}
      <section className="page-section page-section--tight">
        <div className="container">
          <Reveal>
            <div
              className="editorial-card editorial-card--ivory"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1.75rem',
              }}
            >
              <div style={{ maxWidth: '58ch' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#5b21b6',
                    marginBottom: '0.55rem',
                  }}
                >
                  Open to Internships &amp; Software Developer Roles
                </p>
                <h2
                  className="serif-heading"
                  style={{ fontSize: 'var(--text-2xl)', marginBottom: '0.6rem' }}
                >
                  Looking for a dedicated software developer?
                </h2>
                <p className="body-copy">
                  Explore my projects, technical stack, development experience,
                  and academic achievements—or get in touch directly regarding
                  software engineering opportunities.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
                <Link
                  to="/contact"
                  className="btn"
                  style={{
                    background: '#14111d',
                    color: 'var(--ivory)',
                    border: '1px solid #14111d',
                  }}
                >
                  <span>Contact Me</span>
                  <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  onClick={openBoard}
                  className="btn"
                  style={{
                    background: 'transparent',
                    color: '#14111d',
                    border: '1px solid rgba(20, 17, 29, 0.35)',
                  }}
                >
                  <span className="chess-glyph" aria-hidden="true">
                    ♕&#xFE0E;
                  </span>
                  <span>Royal Board</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
