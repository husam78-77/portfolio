import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { PROJECTS } from '../data/projectsData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';

const LazyKineticBreachDemo = lazy(
  () => import('../components/projects/KineticBreachDemo/KineticBreachDemo')
);

function DemoLoadingState() {
  return (
    <div className="kb-demo-loading" role="status" aria-live="polite">
      <Terminal size={20} strokeWidth={1.7} />
      <span>Initializing KINETIC BREACH forensic shell...</span>
    </div>
  );
}

export function ProjectsPage() {
  const kineticBreach = PROJECTS[0];

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Projects"
        title="Featured Interactive Project"
        subtitle="Hands-on software engineering showcased directly in the browser—starting with my final-year system, KINETIC BREACH."
        badgeLabel="f5 · Live Interactive Demo"
      />

      {/* KINETIC BREACH — Concise Editorial Introduction + Live Interactive Mini Demo */}
      <section className="page-section page-section--tight">
        <div className="container">
          <div className="kb-showcase-intro">
            <div className="kb-showcase-intro__main">
              <div className="kb-showcase-intro__badges">
                <span className="tag tag--sage">
                  <span className="kb-live-dot" aria-hidden="true" />
                  <span>Live Interactive Mini Demo</span>
                </span>
                <span className="tag">Final-Year Project · UTeM</span>
                <span className="tag">Accepted Research Publication</span>
              </div>

              <h2 className="serif-heading kb-showcase-intro__title">
                {kineticBreach.title}
              </h2>
              <p className="kb-showcase-intro__subtitle">
                {kineticBreach.subtitle}
              </p>

              <p className="body-copy kb-showcase-intro__desc">
                Built to bridge classroom cybersecurity theory and practical
                incident response, KINETIC BREACH helps beginners practice
                Linux command-line investigation, authentication log analysis,
                IP and timeline correlation, and structured evidence triage
                through guided, gamified scenarios.
              </p>

              <div className="kb-showcase-intro__meta-row">
                <div className="project-card__tags" style={{ marginBottom: 0 }}>
                  {kineticBreach.technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/projects/${kineticBreach.slug}`}
                  className="btn btn--ghost"
                >
                  <span>Architecture &amp; Case Study</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            <div className="kb-showcase-intro__prompt">
              <Terminal
                size={16}
                strokeWidth={1.8}
                style={{ color: 'var(--lavender)', flexShrink: 0 }}
                aria-hidden="true"
              />
              <p>
                <strong>Try the interactive demo below:</strong> investigate a
                simulated SSH brute-force incident directly in your browser.
                Type commands like <code>help</code> or{' '}
                <code>ls /var/log</code>, use quick-try chips, unlock evidence,
                request ARIA hints, or restart anytime—no login or backend
                required.
              </p>
            </div>
          </div>

          <div className="kb-showcase-stage" id="kinetic-breach-live-demo">
            <Suspense fallback={<DemoLoadingState />}>
              <LazyKineticBreachDemo
                embedded
                className="kb-demo-portfolio-theme"
              />
            </Suspense>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
