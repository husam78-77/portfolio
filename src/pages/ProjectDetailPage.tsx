import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../data/projectsData';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { ProjectVisualPlaceholder } from '../components/ProjectVisualPlaceholder';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <PageTransition>
        <section className="page-section">
          <div className="container container--narrow" style={{ textAlign: 'center' }}>
            <span className="eyebrow" style={{ marginBottom: '1rem' }}>
              Project Not Found
            </span>
            <h1
              className="serif-title"
              style={{ fontSize: 'var(--text-3xl)', marginBottom: '1rem' }}
            >
              Case Study Unavailable
            </h1>
            <p className="body-copy" style={{ marginBottom: '2rem' }}>
              The requested project case study could not be located. Return to
              the Projects page to explore available works.
            </p>
            <Link to="/projects" className="btn btn--primary">
              <ArrowLeft size={15} />
              <span>Back to Projects</span>
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const completedOrInteractive = PROJECTS.filter(
    (p) => p.status !== 'coming-soon'
  );
  const currentIndex = completedOrInteractive.findIndex(
    (p) => p.slug === project.slug
  );
  const previousProject =
    currentIndex >= 0
      ? completedOrInteractive[
          (currentIndex - 1 + completedOrInteractive.length) %
            completedOrInteractive.length
        ]
      : completedOrInteractive[0];
  const nextProject =
    currentIndex >= 0
      ? completedOrInteractive[(currentIndex + 1) % completedOrInteractive.length]
      : completedOrInteractive[0];

  return (
    <PageTransition>
      {/* Detail Masthead */}
      <section className="page-header">
        <div className="container">
          <div className="page-header__top">
            <Link to="/projects" className="btn btn--ghost">
              <ArrowLeft size={15} />
              <span>All Projects</span>
            </Link>

            <span className="page-header__badge">
              <span>
                {project.indexLabel} · {project.category}
              </span>
            </span>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--lavender)',
              marginBottom: '0.65rem',
            }}
          >
            {project.context}
          </p>

          <h1 className="serif-title page-header__title">{project.title}</h1>
          <p className="body-lead page-header__subtitle">{project.subtitle}</p>
        </div>
      </section>

      {/* Primary Visual: Real Screenshot if Available, Otherwise Architectural Header */}
      <section className="page-section page-section--tight">
        <div className="container">
          <Reveal>
            {project.screenshots.length > 0 ? (
              <figure className="detail-lead-shot">
                <img
                  src={project.screenshots[0].src}
                  alt={`${project.title} — ${project.screenshots[0].title}`}
                  className="detail-lead-shot__img"
                />
                <figcaption className="project-showcase__caption">
                  <strong>{project.screenshots[0].title}</strong>
                  <span>{project.screenshots[0].caption}</span>
                </figcaption>
              </figure>
            ) : (
              <div
                style={{
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                }}
              >
                <ProjectVisualPlaceholder project={project} />
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Main Content + Technical Dossier Sidebar */}
      <section className="page-section page-section--tight">
        <div className="container">
          <div className="project-detail__grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.75rem' }}>
              <Reveal>
                <div>
                  <span className="eyebrow">01 · Overview</span>
                  <h2
                    className="serif-heading"
                    style={{
                      fontSize: 'var(--text-2xl)',
                      marginTop: '0.55rem',
                      marginBottom: '1rem',
                    }}
                  >
                    Project Summary
                  </h2>
                  <p className="body-copy">{project.overview}</p>
                  {project.problemStatement && (
                    <p className="body-copy" style={{ marginTop: '1rem' }}>
                      <strong style={{ color: 'var(--ivory)' }}>
                        Problem Addressed:{' '}
                      </strong>
                      {project.problemStatement}
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <span className="eyebrow">02 · Objectives</span>
                  <h2
                    className="serif-heading"
                    style={{
                      fontSize: 'var(--text-2xl)',
                      marginTop: '0.55rem',
                      marginBottom: '1.15rem',
                    }}
                  >
                    Core Goals &amp; Design Focus
                  </h2>
                  <ul className="detail-list">
                    {project.objectives.map((objective, idx) => (
                      <li key={idx} className="detail-list__item">
                        <span className="detail-list__marker">0{idx + 1}</span>
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <span className="eyebrow">03 · Contributions</span>
                  <h2
                    className="serif-heading"
                    style={{
                      fontSize: 'var(--text-2xl)',
                      marginTop: '0.55rem',
                      marginBottom: '1.15rem',
                    }}
                  >
                    Engineering Responsibilities
                  </h2>
                  {project.roleSummary && (
                    <p className="body-copy" style={{ marginBottom: '1rem' }}>
                      {project.roleSummary}
                    </p>
                  )}
                  <ul className="detail-list">
                    {project.contributions.map((contribution, idx) => (
                      <li key={idx} className="detail-list__item">
                        <span className="detail-list__marker">—</span>
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {project.screenshots.length > 1 && (
                <Reveal>
                  <div>
                    <span className="eyebrow">04 · Application Screenshots</span>
                    <h2
                      className="serif-heading"
                      style={{
                        fontSize: 'var(--text-2xl)',
                        marginTop: '0.55rem',
                        marginBottom: '1.25rem',
                      }}
                    >
                      Documented Interface Screens
                    </h2>
                    <div className="detail-shots-grid">
                      {project.screenshots.map((shot) => (
                        <figure key={shot.src} className="detail-shot-card">
                          <div className="detail-shot-card__media">
                            <img
                              src={shot.src}
                              alt={`${project.title} — ${shot.title}`}
                              loading="lazy"
                            />
                          </div>
                          <figcaption className="project-showcase__caption">
                            <strong>{shot.title}</strong>
                            <span>{shot.caption}</span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              <Reveal>
                <div>
                  <span className="eyebrow">
                    {project.screenshots.length > 1
                      ? '05 · System Architecture'
                      : '04 · System Architecture'}
                  </span>
                  <h2
                    className="serif-heading"
                    style={{
                      fontSize: 'var(--text-2xl)',
                      marginTop: '0.55rem',
                      marginBottom: '1.25rem',
                    }}
                  >
                    Technical Layers
                  </h2>

                  <div className="skills-grid">
                    {project.architecture.map((block, idx) => (
                      <article key={block.layer} className="editorial-card">
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '0.75rem',
                          }}
                        >
                          <span className="tag tag--sage">Layer 0{idx + 1}</span>
                          <Layers
                            size={16}
                            style={{ color: 'var(--lavender)' }}
                            aria-hidden="true"
                          />
                        </div>
                        <h3
                          className="serif-heading"
                          style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}
                        >
                          {block.layer}
                        </h3>
                        <p className="body-copy">{block.summary}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </Reveal>

              {project.limitations && project.limitations.length > 0 && (
                <Reveal>
                  <div>
                    <span className="eyebrow">Documented Scope &amp; Limitations</span>
                    <h2
                      className="serif-heading"
                      style={{
                        fontSize: 'var(--text-2xl)',
                        marginTop: '0.55rem',
                        marginBottom: '1.1rem',
                      }}
                    >
                      Known Constraints
                    </h2>
                    <ul className="detail-list">
                      {project.limitations.map((limit, idx) => (
                        <li key={idx} className="detail-list__item">
                          <span className="detail-list__marker">—</span>
                          <span>{limit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>

            {/* Sidebar Dossier */}
            <aside
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                position: 'sticky',
                top: 'calc(var(--header-height) + 1.5rem)',
              }}
            >
              <div className="editorial-card">
                <span className="eyebrow">Technologies</span>
                <h3
                  className="serif-heading"
                  style={{
                    fontSize: '1.35rem',
                    marginTop: '0.55rem',
                    marginBottom: '1rem',
                  }}
                >
                  Stack &amp; Tooling
                </h3>
                <div className="skill-list">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="skill-item">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="editorial-card">
                <span className="eyebrow">Key Highlights</span>
                <h3
                  className="serif-heading"
                  style={{
                    fontSize: '1.3rem',
                    marginTop: '0.55rem',
                    marginBottom: '0.95rem',
                  }}
                >
                  Architectural Scope
                </h3>
                <ul className="detail-list" style={{ marginBottom: '1.35rem' }}>
                  {project.previewHighlights.map((item) => (
                    <li key={item} className="detail-list__item">
                      <span className="detail-list__marker">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {project.slug === 'kinetic-breach' ? (
                  <Link
                    to="/projects#kinetic-breach-live-demo"
                    className="btn btn--primary"
                    style={{ width: '100%' }}
                  >
                    <span>Launch Live Mini Demo</span>
                    <ArrowUpRight size={14} />
                  </Link>
                ) : (
                  <Link
                    to="/contact"
                    className="btn btn--secondary"
                    style={{ width: '100%' }}
                  >
                    <span>Request Walkthrough</span>
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Next / Previous Project Navigation */}
      <section className="page-section page-section--tight">
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem',
            }}
          >
            <Link
              to={`/projects/${previousProject.slug}`}
              className="btn btn--secondary"
            >
              <ArrowLeft size={15} />
              <span>{previousProject.title}</span>
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="btn btn--secondary"
            >
              <span>{nextProject.title}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
