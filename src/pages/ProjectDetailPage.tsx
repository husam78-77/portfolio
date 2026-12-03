import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Image as ImageIcon } from 'lucide-react';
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
            <h1 className="serif-title" style={{ fontSize: 'var(--text-3xl)', marginBottom: '1rem' }}>
              This Square Is Empty
            </h1>
            <p className="body-copy" style={{ marginBottom: '2rem' }}>
              The requested project case study could not be located. Return to
              the Projects catalog to browse available works.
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

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const previousProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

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
              <span className="page-header__badge-glyph" aria-hidden="true">
                {project.chessGlyph}
              </span>
              <span>
                {project.coordinate} · {project.category}
              </span>
            </span>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--sage)',
              marginBottom: '0.65rem',
            }}
          >
            {project.context}
          </p>

          <h1 className="serif-title page-header__title">{project.title}</h1>
          <p className="body-lead page-header__subtitle">{project.subtitle}</p>
        </div>
      </section>

      {/* Hero Visual Placeholder */}
      <section className="page-section page-section--tight">
        <div className="container">
          <Reveal>
            <div
              style={{
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
              }}
            >
              <ProjectVisualPlaceholder project={project} />
            </div>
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

              <Reveal>
                <div>
                  <span className="eyebrow">04 · Screenshots</span>
                  <h2
                    className="serif-heading"
                    style={{
                      fontSize: 'var(--text-2xl)',
                      marginTop: '0.55rem',
                      marginBottom: '0.6rem',
                    }}
                  >
                    Visual Previews &amp; Screenshots
                  </h2>
                  <p className="muted-note" style={{ marginBottom: '1.4rem' }}>
                    {project.slug === 'crown-and-tribute'
                      ? 'Dedicated gameplay and scene screenshot placeholders ready for captured Godot screenshots.'
                      : 'Editable screenshot frames ready for application captures placed in your public/images directory.'}
                  </p>

                  <div className="screenshots-grid">
                    {project.screenshotSlots.map((slot) => (
                      <figure key={slot.id} className="screenshot-slot">
                        <ImageIcon
                          size={22}
                          strokeWidth={1.5}
                          style={{ color: 'var(--sage)' }}
                        />
                        <span className="tag tag--editable">
                          Screenshot Placeholder
                        </span>
                        <figcaption
                          className="serif-heading"
                          style={{ fontSize: '1.1rem', marginTop: '0.25rem' }}
                        >
                          {slot.label}
                        </figcaption>
                        <p className="muted-note" style={{ fontSize: '0.8rem' }}>
                          {slot.caption}
                        </p>
                        <code
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.68rem',
                            color: 'var(--ivory-muted)',
                            marginTop: '0.25rem',
                          }}
                        >
                          {slot.suggestedFile}
                        </code>
                      </figure>
                    ))}
                  </div>
                </div>
              </Reveal>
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

              <div className="placeholder-panel">
                <div className="placeholder-panel__header">
                  <span className="eyebrow">External Links</span>
                  <span className="tag tag--editable">Editable</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <p className="meta-datum__label">Source Repository</p>
                    <p className="meta-datum__value--placeholder">
                      {project.links.repositoryPlaceholder}
                    </p>
                  </div>
                  <div>
                    <p className="meta-datum__label">Demo / Media</p>
                    <p className="meta-datum__value--placeholder">
                      {project.links.demoPlaceholder}
                    </p>
                  </div>
                </div>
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
