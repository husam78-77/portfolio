import { Link } from 'react-router-dom';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import awardDuoPhoto from '../assets/Academic Award Presentation Duo.png';
import {
  ABOUT_CONTENT,
  ACADEMIC_BACKGROUND,
  DEVELOPMENT_PHILOSOPHY,
  IDENTITY,
} from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function AboutPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="About"
        title="Biography, Academic Foundation & Craft"
        subtitle={ABOUT_CONTENT.lead}
        badgeLabel="d5 · Developer Profile"
      />

      {/* Biography & Real Portrait */}
      <section className="page-section">
        <div className="container">
          <div className="editorial-two-col">
            <Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                <span className="eyebrow">Professional Biography</span>
                <h2
                  className="serif-heading"
                  style={{ fontSize: 'var(--text-2xl)' }}
                >
                  Deliberate Architecture Meets Practical Software Engineering
                </h2>

                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="body-copy">
                    {paragraph}
                  </p>
                ))}

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.85rem',
                    marginTop: '0.5rem',
                  }}
                >
                  <Link to="/projects" className="btn btn--primary">
                    <span>Explore Projects</span>
                    <ArrowUpRight size={15} />
                  </Link>
                  <Link to="/achievements" className="btn btn--secondary">
                    <span>View Achievements</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <figure className="about-award-card">
                <div className="about-award-card__aura" aria-hidden="true" />
                <div className="about-award-card__media">
                  <img
                    src={awardDuoPhoto}
                    alt="Husam Abdulatef Ahmed Yousef Harpah receiving an academic award certificate alongside an academic representative at Universiti Teknikal Malaysia Melaka (UTeM)"
                    className="about-award-card__img"
                    loading="eager"
                  />
                </div>
                <figcaption className="about-award-card__caption">
                  <p className="hero-portrait-caption__name">
                    {IDENTITY.fullName}
                  </p>
                  <p className="hero-portrait-caption__meta">
                    Academic Award Presentation · {IDENTITY.university}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Academic Background (integrated cleanly into About) */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="editorial-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  marginBottom: '1.25rem',
                }}
              >
                <div>
                  <span className="eyebrow">Academic Background</span>
                  <h2
                    className="serif-heading"
                    style={{
                      fontSize: 'var(--text-2xl)',
                      marginTop: '0.55rem',
                    }}
                  >
                    {ACADEMIC_BACKGROUND.institution}
                  </h2>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--lavender)',
                      marginTop: '0.35rem',
                    }}
                  >
                    {ACADEMIC_BACKGROUND.program} · {ACADEMIC_BACKGROUND.location}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--sage-border)',
                    background: 'var(--sage-soft)',
                    color: 'var(--lavender)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <GraduationCap size={20} strokeWidth={1.7} />
                </span>
              </div>

              <p className="body-copy" style={{ marginBottom: '1.5rem', maxWidth: '72ch' }}>
                {ACADEMIC_BACKGROUND.summary}
              </p>

              <div className="skill-list" aria-label="Core software development coursework">
                {ACADEMIC_BACKGROUND.coursework.map((course) => (
                  <span key={course} className="skill-item">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Interests in Software & Technology */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Technical Focus</span>
                <h2 className="serif-heading section-head__title">
                  Interests in Software Development
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="skills-grid">
            {ABOUT_CONTENT.interests.map((interest, idx) => (
              <Reveal key={interest.title} delay={idx * 0.06}>
                <article
                  className="editorial-card editorial-card--interactive"
                  style={{ height: '100%' }}
                >
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.14em',
                      color: 'var(--lavender)',
                      marginBottom: '0.65rem',
                    }}
                  >
                    0{idx + 1}
                  </p>
                  <h3
                    className="serif-heading"
                    style={{ fontSize: '1.4rem', marginBottom: '0.65rem' }}
                  >
                    {interest.title}
                  </h3>
                  <p className="body-copy">{interest.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Development Philosophy & Career Direction */}
      <section className="page-section">
        <div className="container">
          <div className="editorial-two-col">
            <Reveal>
              <div>
                <span className="eyebrow">Development Philosophy</span>
                <h2
                  className="serif-heading"
                  style={{
                    fontSize: 'var(--text-2xl)',
                    marginTop: '0.6rem',
                    marginBottom: '1.4rem',
                  }}
                >
                  Principles That Guide My Work
                </h2>
                <ul className="detail-list">
                  {DEVELOPMENT_PHILOSOPHY.map((item) => (
                    <li key={item.number} className="detail-list__item">
                      <span className="detail-list__marker">{item.number}</span>
                      <span>
                        <strong style={{ color: 'var(--ivory)', fontWeight: 600 }}>
                          {item.title}:
                        </strong>{' '}
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="editorial-card">
                <span className="eyebrow">Career Aspirations</span>
                <h3
                  className="serif-heading"
                  style={{
                    fontSize: '1.5rem',
                    marginTop: '0.55rem',
                    marginBottom: '1.15rem',
                  }}
                >
                  Where I Am Headed
                </h3>
                <ul className="detail-list">
                  {ABOUT_CONTENT.aspirations.map((item, idx) => (
                    <li key={idx} className="detail-list__item">
                      <span className="detail-list__marker">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
