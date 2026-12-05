import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Monitor, Terminal } from 'lucide-react';
import { getProjectBySlug } from '../data/projectsData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { ProjectScreenshotShowcase } from '../components/ProjectScreenshotShowcase';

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

function useIsDesktopViewport(minWidthPx = 768) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia(`(min-width: ${minWidthPx}px)`).matches
      : true
  );

  useEffect(() => {
    const media = window.matchMedia(`(min-width: ${minWidthPx}px)`);
    const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    setIsDesktop(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [minWidthPx]);

  return isDesktop;
}

export function ProjectsPage() {
  const isDesktop = useIsDesktopViewport(768);
  const kineticBreach = getProjectBySlug('kinetic-breach')!;
  const inspectionSystem = getProjectBySlug('inspection-report-system')!;
  const hotelSystem = getProjectBySlug('hotel-booking-system')!;
  const crownAndTribute = getProjectBySlug('crown-and-tribute')!;

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Projects"
        title="Software Engineering & System Showcases"
        subtitle="Led by KINETIC BREACH (interactive desktop mini demo plus full FYP platform visuals), followed by documented software engineering systems and an ongoing personal game concept."
        badgeLabel="f5 · Selected Works"
      />

      {/* 01. KINETIC BREACH — Featured Interactive Project (Desktop) + Full FYP Platform Showcase */}
      <section className="page-section page-section--tight" id={kineticBreach.slug}>
        <div className="container">
          <div className="kb-showcase-intro">
            <div className="kb-showcase-intro__main">
              <div className="kb-showcase-intro__badges">
                <span className="tag tag--sage">
                  <span className="kb-live-dot" aria-hidden="true" />
                  <span>
                    {isDesktop
                      ? 'Live Interactive Mini Demo'
                      : 'Interactive Mini Demo · Desktop'}
                  </span>
                </span>
                <span className="tag">Project {kineticBreach.indexLabel}</span>
                <span className="tag">{kineticBreach.context}</span>
              </div>

              <h2 className="serif-heading kb-showcase-intro__title">
                {kineticBreach.title}
              </h2>
              <p className="kb-showcase-intro__subtitle">
                {kineticBreach.subtitle}
              </p>

              <p className="body-copy kb-showcase-intro__desc">
                {kineticBreach.overview}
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

            {isDesktop && (
              <div className="kb-showcase-intro__prompt">
                <Terminal
                  size={16}
                  strokeWidth={1.8}
                  style={{ color: 'var(--lavender)', flexShrink: 0 }}
                  aria-hidden="true"
                />
                <p>
                  <strong>Try the standalone mini demo below:</strong> investigate a
                  simulated SSH brute-force incident directly in your browser. Type
                  commands like <code>help</code> or <code>ls /var/log</code>, use
                  quick-try chips, unlock evidence, request hints, or restart anytime.
                  (This client-side preview runs without the full FYP PostgreSQL
                  backend or live AI API.)
                </p>
              </div>
            )}
          </div>

          <div className="kb-showcase-stage" id="kinetic-breach-live-demo">
            {isDesktop ? (
              <Suspense fallback={<DemoLoadingState />}>
                <LazyKineticBreachDemo
                  embedded
                  className="kb-demo-portfolio-theme"
                />
              </Suspense>
            ) : (
              <div className="kb-mobile-notice" role="note">
                <div className="kb-mobile-notice__icon" aria-hidden="true">
                  <Monitor size={20} strokeWidth={1.7} />
                </div>
                <div className="kb-mobile-notice__body">
                  <p className="project-showcase__label" style={{ marginBottom: '0.3rem' }}>
                    Interactive Terminal · Available on Desktop
                  </p>
                  <h3 className="serif-heading kb-mobile-notice__title">
                    Open on a desktop browser to run the interactive forensic shell
                  </h3>
                  <p className="body-copy" style={{ fontSize: '0.92rem' }}>
                    The KINETIC BREACH mini demo features a live command-line
                    terminal, SSH log analysis, evidence discovery, and hint
                    progression tailored for desktop keyboards. Full platform
                    screenshots and technical details are available right below.
                  </p>
                </div>
              </div>
            )}
          </div>

          <Reveal>
            <ProjectScreenshotShowcase
              project={kineticBreach}
              embeddedComplement
            />
          </Reveal>
        </div>
      </section>

      <hr className="section-divider" />

      {/* 02. Inspection Report System — Documented Report Showcase */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <ProjectScreenshotShowcase project={inspectionSystem} />
          </Reveal>
        </div>
      </section>

      <hr className="section-divider" />

      {/* 03. Hotel Booking Management System — Documented Report Showcase */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <ProjectScreenshotShowcase project={hotelSystem} />
          </Reveal>
        </div>
      </section>

      <hr className="section-divider" />

      {/* 04. Crown & Tribute — Minimal Coming Soon Concept Showcase */}
      <section className="page-section page-section--tight">
        <div className="container">
          <Reveal>
            <article className="coming-soon-showcase" id={crownAndTribute.slug}>
              <div className="coming-soon-showcase__top">
                <div className="project-showcase__badges">
                  <span className="tag tag--coming-soon">
                    <Clock size={12} strokeWidth={2} />
                    <span>Coming Soon</span>
                  </span>
                  <span className="tag">Project {crownAndTribute.indexLabel}</span>
                  <span className="tag">{crownAndTribute.category}</span>
                </div>
              </div>

              <div className="coming-soon-showcase__body">
                <div>
                  <h2 className="serif-heading project-showcase__title">
                    {crownAndTribute.title}
                  </h2>
                  <p className="project-showcase__subtitle">
                    {crownAndTribute.subtitle}
                  </p>
                </div>

                <div className="coming-soon-showcase__copy">
                  <p className="body-copy">{crownAndTribute.shortDescription}</p>
                  <p className="body-copy">{crownAndTribute.overview}</p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
