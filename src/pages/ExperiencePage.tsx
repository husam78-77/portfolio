import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function ExperiencePage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Experience"
        title="Applied & Practical Development"
        subtitle="Hands-on software engineering experience gained through final-year full-stack research development, collaborative team platforms, and database-driven systems."
        badgeLabel="f4 · Practical Experience"
      />

      {/* Practical & Academic Engineering Timeline */}
      <section className="page-section">
        <div className="container container--narrow">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Development Track</span>
                <h2 className="serif-heading section-head__title">
                  Applied Software Engineering Experience
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="timeline">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <div className="timeline__item">
                  <span className="timeline__node" aria-hidden="true" />
                  <article className="editorial-card">
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                        marginBottom: '0.85rem',
                      }}
                    >
                      <div>
                        <p
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: 'var(--lavender)',
                            marginBottom: '0.3rem',
                          }}
                        >
                          {item.organization}
                        </p>
                        <h3
                          className="serif-heading"
                          style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.7rem)' }}
                        >
                          {item.role}
                        </h3>
                      </div>
                      <span className="tag tag--sage">{item.period}</span>
                    </div>

                    <p className="body-copy" style={{ marginBottom: '1.15rem' }}>
                      {item.summary}
                    </p>

                    <ul className="detail-list" style={{ marginBottom: '1.25rem' }}>
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx} className="detail-list__item">
                          <span className="detail-list__marker">—</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="project-card__tags" style={{ marginBottom: 0 }}>
                      {item.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Current Availability */}
      <section className="page-section page-section--tight">
        <div className="container container--narrow">
          <Reveal>
            <div
              className="editorial-card"
              style={{
                borderColor: 'var(--sage-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1.5rem',
              }}
            >
              <div style={{ maxWidth: '54ch' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.65rem',
                  }}
                >
                  <span className="tag tag--sage">
                    <Briefcase size={13} strokeWidth={1.8} />
                    <span>Open to Opportunities</span>
                  </span>
                </div>
                <h2
                  className="serif-heading"
                  style={{ fontSize: '1.65rem', marginBottom: '0.55rem' }}
                >
                  Seeking Software Engineering Internships &amp; Developer Roles
                </h2>
                <p className="body-copy">
                  Ready to contribute to full-stack web applications, backend
                  APIs, and relational database systems within a collaborative
                  engineering team.
                </p>
              </div>

              <Link to="/contact" className="btn btn--primary">
                <span>Start a Conversation</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
