import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function ExperiencePage() {
  const academicExperience = EXPERIENCE_ITEMS.filter(
    (item) => !item.isPlaceholder
  );
  const editablePlaceholders = EXPERIENCE_ITEMS.filter(
    (item) => item.isPlaceholder
  );

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Experience"
        title="Applied & Academic Development"
        subtitle="Hands-on engineering experience gained through final-year research development, collaborative university software builds, and independent game systems—paired with editable slots reserved for upcoming internships and industry roles."
        glyph="♜&#xFE0E;"
        coordinate="f4"
        pieceName="Rook"
      />

      {/* Academic & Practical Experience */}
      <section className="page-section">
        <div className="container container--narrow">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Hands-On Practice</span>
                <h2 className="serif-heading section-head__title">
                  Academic &amp; Project Experience
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="timeline">
            {academicExperience.map((item, idx) => (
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
                            color: 'var(--sage)',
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

                    <ul className="detail-list">
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx} className="detail-list__item">
                          <span className="detail-list__marker">—</span>
                          <span>{point}</span>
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

      {/* Editable Industry / Internship / Freelance Placeholders */}
      <section className="page-section">
        <div className="container container--narrow">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Future &amp; Industry Slots</span>
                <h2 className="serif-heading section-head__title">
                  Internships, Freelance &amp; Employment
                </h2>
              </div>
              <span className="tag tag--editable">Editable Placeholders</span>
            </div>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
            {editablePlaceholders.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <article className="placeholder-panel">
                  <div className="placeholder-panel__header">
                    <div>
                      <p
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'var(--muted-grey)',
                          marginBottom: '0.3rem',
                        }}
                      >
                        {item.organization}
                      </p>
                      <h3
                        className="serif-heading"
                        style={{ fontSize: '1.45rem' }}
                      >
                        {item.role}
                      </h3>
                    </div>
                    <span className="tag tag--editable">{item.period}</span>
                  </div>

                  <p className="body-copy" style={{ marginBottom: '1.1rem' }}>
                    {item.summary}
                  </p>

                  <ul className="detail-list">
                    {item.points.map((point, pIdx) => (
                      <li key={pIdx} className="detail-list__item">
                        <span className="detail-list__marker">0{pIdx + 1}</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
