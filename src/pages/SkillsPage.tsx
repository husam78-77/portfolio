import { SKILL_CATEGORIES } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function SkillsPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Skills"
        title="Technical Stack & Engineering Craft"
        subtitle="An organized overview of the languages, frameworks, databases, tools, and software engineering practices I apply across web platforms, database systems, and interactive game development."
        glyph="♞&#xFE0E;"
        coordinate="d4"
        pieceName="Knight"
      />

      <section className="page-section">
        <div className="container">
          <div className="skills-grid">
            {SKILL_CATEGORIES.map((category, index) => (
              <Reveal key={category.id} delay={index * 0.06}>
                <article
                  className="editorial-card editorial-card--interactive"
                  style={{ height: '100%' }}
                >
                  <div className="skill-card__header">
                    <div>
                      <p
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: 'var(--sage)',
                          marginBottom: '0.35rem',
                        }}
                      >
                        {category.coordinate} · Category 0{index + 1}
                      </p>
                      <h2
                        className="serif-heading"
                        style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.7rem)' }}
                      >
                        {category.title}
                      </h2>
                    </div>

                    <span
                      className="chess-glyph"
                      style={{
                        fontSize: '1.75rem',
                        color: 'var(--ivory)',
                        opacity: 0.85,
                      }}
                      aria-hidden="true"
                    >
                      {category.glyph}
                    </span>
                  </div>

                  <p className="body-copy" style={{ marginBottom: '1.35rem' }}>
                    {category.note}
                  </p>

                  <ul className="skill-list" aria-label={category.title}>
                    {category.items.map((skill) => (
                      <li key={skill} className="skill-item">
                        {skill}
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
