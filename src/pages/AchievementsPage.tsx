import { ACHIEVEMENTS_CONTENT } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function AchievementsPage() {
  const { publication, academicAccomplishments, certifications, projectMilestones } =
    ACHIEVEMENTS_CONTENT;

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Achievements"
        title="Research, Milestones & Recognition"
        subtitle="Key project milestones alongside editable entries for the KINETIC BREACH research publication, academic honors, and technical certifications."
        glyph="♚&#xFE0E;"
        coordinate="e3"
        pieceName="King"
      />

      {/* Featured Editable Research Publication */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Publications</span>
                <h2 className="serif-heading section-head__title">
                  Research Output
                </h2>
              </div>
              <span className="tag tag--editable">Editable Publication Entry</span>
            </div>

            <article className="publication-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                }}
              >
                <span className="tag tag--sage">Final-Year Research · UTeM</span>
                <span className="tag tag--editable">{publication.status}</span>
              </div>

              <h3
                className="serif-heading"
                style={{
                  fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)',
                  marginBottom: '0.75rem',
                  maxWidth: '42ch',
                }}
              >
                {publication.title}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--ivory-muted)',
                  marginBottom: '1rem',
                }}
              >
                {publication.authors}
              </p>

              <p className="body-copy" style={{ maxWidth: '72ch' }}>
                {publication.abstractNote}
              </p>

              <div className="publication-meta-grid">
                <div>
                  <p className="meta-datum__label">Venue / Journal</p>
                  <p className="meta-datum__value--placeholder">
                    {publication.venue}
                  </p>
                </div>
                <div>
                  <p className="meta-datum__label">Publication Date</p>
                  <p className="meta-datum__value--placeholder">
                    {publication.date}
                  </p>
                </div>
                <div>
                  <p className="meta-datum__label">Volume / Issue</p>
                  <p className="meta-datum__value--placeholder">
                    {publication.volumeIssue}
                  </p>
                </div>
                <div>
                  <p className="meta-datum__label">DOI</p>
                  <p className="meta-datum__value--placeholder">
                    {publication.doi}
                  </p>
                </div>
                <div>
                  <p className="meta-datum__label">Publication URL</p>
                  <p className="meta-datum__value--placeholder">
                    {publication.url}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Relevant Project Milestones */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Engineering Track</span>
                <h2 className="serif-heading section-head__title">
                  Relevant Project Milestones
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="skills-grid">
            {projectMilestones.map((milestone, idx) => (
              <Reveal key={milestone.title} delay={idx * 0.06}>
                <article className="editorial-card" style={{ height: '100%' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <span className="tag tag--sage">{milestone.tag}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--muted-grey)',
                      }}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <h3
                    className="serif-heading"
                    style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}
                  >
                    {milestone.title}
                  </h3>
                  <p className="body-copy">{milestone.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Academic Accomplishments & Certifications Placeholders */}
      <section className="page-section">
        <div className="container">
          <div className="skills-grid">
            <Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <span className="eyebrow">Academic Accomplishments</span>
                    <h2
                      className="serif-heading"
                      style={{ fontSize: 'var(--text-2xl)', marginTop: '0.45rem' }}
                    >
                      Honors &amp; Awards
                    </h2>
                  </div>
                </div>

                {academicAccomplishments.map((item, idx) => (
                  <article key={idx} className="placeholder-panel">
                    <div className="placeholder-panel__header">
                      <span className="tag tag--editable">Editable Slot</span>
                      <span className="muted-note" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
                        {item.meta}
                      </span>
                    </div>
                    <h3
                      className="serif-heading"
                      style={{ fontSize: '1.3rem', marginBottom: '0.45rem' }}
                    >
                      {item.title}
                    </h3>
                    <p className="body-copy">{item.detail}</p>
                  </article>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div>
                  <span className="eyebrow">Credentials</span>
                  <h2
                    className="serif-heading"
                    style={{ fontSize: 'var(--text-2xl)', marginTop: '0.45rem' }}
                  >
                    Certifications
                  </h2>
                </div>

                {certifications.map((cert, idx) => (
                  <article key={idx} className="placeholder-panel">
                    <div className="placeholder-panel__header">
                      <span className="tag tag--editable">Editable Slot</span>
                      <span className="muted-note" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
                        {cert.meta}
                      </span>
                    </div>
                    <h3
                      className="serif-heading"
                      style={{ fontSize: '1.3rem', marginBottom: '0.35rem' }}
                    >
                      {cert.title}
                    </h3>
                    <p className="body-copy">{cert.issuer}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
