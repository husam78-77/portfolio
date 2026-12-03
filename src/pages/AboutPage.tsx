import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  ABOUT_CONTENT,
  IDENTITY,
  PERSONAL_QUALITIES,
} from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function AboutPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="About"
        title="Mindset, Background & Direction"
        subtitle={ABOUT_CONTENT.lead}
        glyph="♔&#xFE0E;"
        coordinate="d5"
        pieceName="King"
      />

      {/* Introduction & Portrait Frame */}
      <section className="page-section">
        <div className="container">
          <div className="editorial-two-col">
            <Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                <span className="eyebrow">Personal &amp; Professional Profile</span>
                <h2
                  className="serif-heading"
                  style={{ fontSize: 'var(--text-2xl)' }}
                >
                  Deliberate Engineering Meets Creative Problem Solving
                </h2>

                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="body-copy">
                    {paragraph}
                  </p>
                ))}

                <div className="placeholder-panel" style={{ marginTop: '0.5rem' }}>
                  <div className="placeholder-panel__header">
                    <span className="tag tag--editable">Editable Personal Note</span>
                  </div>
                  <p className="body-copy" style={{ color: 'var(--ivory-muted)' }}>
                    {ABOUT_CONTENT.editablePersonalNote}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <aside className="portrait-frame">
                <div className="portrait-frame__canvas">
                  <span
                    className="chess-glyph"
                    style={{ fontSize: '2.2rem', color: 'var(--sage)' }}
                    aria-hidden="true"
                  >
                    ♔&#xFE0E;
                  </span>
                  <span className="portrait-frame__monogram">
                    {IDENTITY.monogram}
                  </span>
                  <span className="tag tag--editable">
                    Portrait Image Placeholder
                  </span>
                  <p className="muted-note" style={{ maxWidth: '28ch' }}>
                    Replace with a professional portrait placed at{' '}
                    <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--ivory-soft)' }}>
                      public/images/portrait.jpg
                    </code>
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem',
                  }}
                >
                  <p
                    className="serif-heading"
                    style={{ fontSize: '1.15rem' }}
                  >
                    {IDENTITY.fullName}
                  </p>
                  <p className="muted-note">
                    {IDENTITY.title} · {IDENTITY.university}
                  </p>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Interests in Software & Technology */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Technical Curiosity</span>
                <h2 className="serif-heading section-head__title">
                  Interests in Software Development &amp; Technology
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="skills-grid">
            {ABOUT_CONTENT.interests.map((interest, idx) => (
              <Reveal key={interest.title} delay={idx * 0.06}>
                <article className="editorial-card" style={{ height: '100%' }}>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.14em',
                      color: 'var(--sage)',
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

      {/* Qualities Snapshot & Career Aspirations */}
      <section className="page-section">
        <div className="container">
          <div className="editorial-two-col">
            <Reveal>
              <div>
                <span className="eyebrow">Career Direction</span>
                <h2
                  className="serif-heading"
                  style={{
                    fontSize: 'var(--text-2xl)',
                    marginTop: '0.6rem',
                    marginBottom: '1.4rem',
                  }}
                >
                  Career Interests &amp; Aspirations
                </h2>
                <ul className="detail-list">
                  {ABOUT_CONTENT.aspirations.map((item, idx) => (
                    <li key={idx} className="detail-list__item">
                      <span className="detail-list__marker">0{idx + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="editorial-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.15rem',
                  }}
                >
                  <span className="eyebrow">Core Qualities</span>
                  <Link to="/qualities" className="btn btn--ghost">
                    <span>Explore All</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                  {PERSONAL_QUALITIES.map((quality) => (
                    <span key={quality.number} className="skill-item">
                      {quality.title}
                    </span>
                  ))}
                </div>

                <p className="muted-note" style={{ marginTop: '1.25rem' }}>
                  Each quality reflects the discipline I bring into academic
                  engineering teams, individual system builds, and upcoming
                  industry roles.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
