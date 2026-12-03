import {
  EDUCATION_ACHIEVEMENTS_PLACEHOLDERS,
  EDUCATION_TIMELINE,
  RELEVANT_COURSEWORK,
} from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function EducationPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Education"
        title="Academic Foundation & Coursework"
        subtitle="Academic history centered on Software Development at Universiti Teknikal Malaysia Melaka (UTeM), with editable placeholders reserved for verified prior institutions, dates, and honors."
        glyph="♝&#xFE0E;"
        coordinate="e5"
        pieceName="Bishop"
      />

      {/* Timeline Section */}
      <section className="page-section">
        <div className="container container--narrow">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Academic Timeline</span>
                <h2 className="serif-heading section-head__title">
                  Formal Studies
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="timeline">
            {EDUCATION_TIMELINE.map((entry, idx) => (
              <Reveal key={entry.id} delay={idx * 0.08}>
                <div className="timeline__item">
                  <span
                    className={`timeline__node ${
                      entry.isPlaceholder ? 'timeline__node--placeholder' : ''
                    }`}
                    aria-hidden="true"
                  />

                  <article
                    className={
                      entry.isPlaceholder
                        ? 'placeholder-panel'
                        : 'editorial-card'
                    }
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                        marginBottom: '0.9rem',
                      }}
                    >
                      <div>
                        <p
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: 'var(--sage)',
                            marginBottom: '0.35rem',
                          }}
                        >
                          {entry.program}
                        </p>
                        <h3
                          className="serif-heading"
                          style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.85rem)' }}
                        >
                          {entry.institution}
                        </h3>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-end',
                          gap: '0.35rem',
                        }}
                      >
                        {entry.isPlaceholder && (
                          <span className="tag tag--editable">
                            Editable Placeholder
                          </span>
                        )}
                        <span className="tag">{entry.period}</span>
                      </div>
                    </div>

                    <p
                      className="muted-note"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        marginBottom: '1rem',
                      }}
                    >
                      {entry.location}
                    </p>

                    <p className="body-copy" style={{ marginBottom: '1.2rem' }}>
                      {entry.summary}
                    </p>

                    <ul className="detail-list">
                      {entry.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="detail-list__item">
                          <span className="detail-list__marker">—</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Coursework & Academic Honors */}
      <section className="page-section">
        <div className="container">
          <div className="editorial-two-col">
            <Reveal>
              <div className="editorial-card">
                <span className="eyebrow">Curriculum</span>
                <h2
                  className="serif-heading"
                  style={{
                    fontSize: 'var(--text-2xl)',
                    marginTop: '0.6rem',
                    marginBottom: '1.35rem',
                  }}
                >
                  Relevant Coursework
                </h2>
                <div className="skill-list">
                  {RELEVANT_COURSEWORK.map((course) => (
                    <span
                      key={course}
                      className={
                        course.startsWith('[Editable')
                          ? 'tag tag--editable'
                          : 'skill-item'
                      }
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="placeholder-panel">
                <div className="placeholder-panel__header">
                  <span className="eyebrow">Academic Distinctions</span>
                  <span className="tag tag--editable">Editable Section</span>
                </div>
                <h2
                  className="serif-heading"
                  style={{ fontSize: 'var(--text-2xl)', marginBottom: '1.2rem' }}
                >
                  Honors &amp; Scholarships
                </h2>
                <ul className="detail-list">
                  {EDUCATION_ACHIEVEMENTS_PLACEHOLDERS.map((item, idx) => (
                    <li key={idx} className="detail-list__item">
                      <span className="detail-list__marker">0{idx + 1}</span>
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
