import { PERSONAL_QUALITIES } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function QualitiesPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Personal Qualities"
        title="Character & Engineering Discipline"
        subtitle="Technical skill builds the system; character sustains its quality. These six principles shape how I analyze problems, collaborate with teammates, and refine my work."
        glyph="♙&#xFE0E;"
        coordinate="d3"
        pieceName="Pawn"
      />

      <section className="page-section">
        <div className="container">
          <div className="qualities-list">
            {PERSONAL_QUALITIES.map((quality, index) => (
              <Reveal key={quality.number} delay={index * 0.05}>
                <article className="quality-row">
                  <div className="quality-row__num">
                    <span>{quality.number}</span>
                    <span
                      className="chess-glyph"
                      style={{ fontSize: '1.25rem', color: 'var(--ivory)' }}
                      aria-hidden="true"
                    >
                      {quality.glyph}
                    </span>
                  </div>

                  <div>
                    <h2 className="serif-heading quality-row__title">
                      {quality.title}
                    </h2>
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        fontSize: '1.05rem',
                        color: 'var(--sage)',
                        marginTop: '0.35rem',
                      }}
                    >
                      {quality.principle}
                    </p>
                  </div>

                  <p className="body-copy">{quality.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--tight">
        <div className="container container--narrow">
          <Reveal>
            <blockquote
              className="editorial-card"
              style={{
                textAlign: 'center',
                paddingBlock: 'clamp(2rem, 4vw, 3.25rem)',
                borderColor: 'var(--sage-border)',
              }}
            >
              <span
                className="chess-glyph"
                style={{
                  fontSize: '2rem',
                  color: 'var(--sage)',
                  display: 'block',
                  marginBottom: '0.85rem',
                }}
                aria-hidden="true"
              >
                ♕&#xFE0E;
              </span>
              <p
                className="serif-heading"
                style={{
                  fontSize: 'clamp(1.45rem, 2.8vw, 2.1rem)',
                  fontStyle: 'italic',
                  maxWidth: '34ch',
                  marginInline: 'auto',
                  marginBottom: '0.9rem',
                }}
              >
                “Good software, like a strong endgame, is rarely accidental—it is
                the quiet result of patient structure and deliberate choices.”
              </p>
              <footer className="muted-note" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Working Ethos · Software Development
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
