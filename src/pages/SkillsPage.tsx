import { Code2, Cpu, Database, Gamepad2, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
  other: Gamepad2,
  engineering: Cpu,
};

export function SkillsPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Skills"
        title="Technical Stack & Engineering Capabilities"
        subtitle="An organized overview of the programming languages, frontend and backend frameworks, relational databases, development tools, and software engineering practices I work with."
        badgeLabel="d4 · Technical Stack"
      />

      <section className="page-section">
        <div className="container">
          <div className="skills-grid">
            {SKILL_CATEGORIES.map((category, index) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              return (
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
                            color: 'var(--lavender)',
                            marginBottom: '0.35rem',
                          }}
                        >
                          Category 0{index + 1}
                        </p>
                        <h2
                          className="serif-heading"
                          style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.7rem)' }}
                        >
                          {category.title}
                        </h2>
                      </div>

                      <span
                        aria-hidden="true"
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--sage-border)',
                          background: 'var(--sage-soft)',
                          color: 'var(--lavender)',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={18} strokeWidth={1.7} />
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
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
