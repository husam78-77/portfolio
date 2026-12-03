import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HOME_PILLARS, IDENTITY } from '../data/portfolioData';
import { PROJECTS } from '../data/projectsData';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { ProjectVisualPlaceholder } from '../components/ProjectVisualPlaceholder';
import { HeroQueenStage } from '../components/HeroQueenStage';
import { useRoyalBoard } from '../components/Layout';

export function HomePage() {
  const { openBoard } = useRoyalBoard();
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero__grid">
            <div>
              <motion.div
                className="hero__meta-row"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="eyebrow">Portfolio · Edition II</span>
                <span className="hero__uni-pill">{IDENTITY.university}</span>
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
                  {IDENTITY.title} · {IDENTITY.program}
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
                <Link to="/contact" className="btn btn--secondary">
                  <span>Contact Me</span>
                </Link>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={openBoard}
                >
                  <span className="chess-glyph" aria-hidden="true">
                    ♕&#xFE0E;
                  </span>
                  <span>The Royal Board</span>
                </button>
              </motion.div>
            </div>

            {/* 3D Black Marble Chess Queen Centerpiece */}
            <HeroQueenStage onOpenBoard={openBoard} />
          </div>
        </div>
      </section>

      {/* Strategic Pillars */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Engineering Philosophy</span>
                <h2 className="serif-heading section-head__title">
                  Structure Behind Every Line of Code
                </h2>
              </div>
              <Link to="/about" className="btn btn--ghost">
                <span>Read Full Profile</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="pillars-grid">
            {HOME_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.index} delay={index * 0.08}>
                <article
                  className="editorial-card editorial-card--interactive"
                  style={{ height: '100%' }}
                >
                  <div className="pillar-card__index">
                    <span>{pillar.index}</span>
                    <span
                      className="chess-glyph"
                      style={{ fontSize: '1.35rem', color: 'var(--ivory)' }}
                      aria-hidden="true"
                    >
                      {pillar.glyph}
                    </span>
                  </div>
                  <h3 className="serif-heading pillar-card__title">
                    {pillar.title}
                  </h3>
                  <p className="body-copy">{pillar.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Featured Projects */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Selected Works</span>
                <h2 className="serif-heading section-head__title">
                  Featured Projects
                </h2>
              </div>
              <Link to="/projects" className="btn btn--secondary">
                <span>View All Projects ({PROJECTS.length})</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="projects-grid">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.08}>
                <article className="project-card" style={{ height: '100%' }}>
                  <ProjectVisualPlaceholder project={project} />
                  <div className="project-card__body">
                    <span className="project-card__context">
                      {project.context}
                    </span>
                    <h3 className="serif-heading project-card__title">
                      {project.title}
                    </h3>
                    <p className="body-copy project-card__desc">
                      {project.shortDescription}
                    </p>
                    <div className="project-card__tags">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="project-card__footer">
                      <span className="muted-note">{project.subtitle}</span>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="btn btn--ghost"
                      >
                        <span>View Details</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Editorial Navigation Band */}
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
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#4e6b44',
                    marginBottom: '0.55rem',
                  }}
                >
                  Open to Internships &amp; Software Opportunities
                </p>
                <h2
                  className="serif-heading"
                  style={{ fontSize: 'var(--text-2xl)', marginBottom: '0.6rem' }}
                >
                  Ready to explore the rest of the board?
                </h2>
                <p className="body-copy">
                  Open The Royal Board on the right edge at any time to move
                  across Education, Skills, Experience, Personal Qualities,
                  Achievements, and Contact.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={openBoard}
                  className="btn"
                  style={{
                    background: 'var(--charcoal)',
                    color: 'var(--ivory)',
                    border: '1px solid var(--charcoal)',
                  }}
                >
                  <span className="chess-glyph" aria-hidden="true">
                    ♕&#xFE0E;
                  </span>
                  <span>Open Royal Board</span>
                </button>
                <Link
                  to="/contact"
                  className="btn"
                  style={{
                    background: 'transparent',
                    color: 'var(--charcoal)',
                    border: '1px solid rgba(23, 24, 23, 0.35)',
                  }}
                >
                  <span>Get in Touch</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
