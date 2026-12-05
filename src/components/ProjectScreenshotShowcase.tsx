import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import type { ProjectItem } from '../data/projectsData';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface ProjectScreenshotShowcaseProps {
  project: ProjectItem;
  /** When true, omits the top title/overview/tech-tag header (already shown above an interactive demo) to avoid duplication. */
  embeddedComplement?: boolean;
}

export function ProjectScreenshotShowcase({
  project,
  embeddedComplement = false,
}: ProjectScreenshotShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const activeShot = project.screenshots[activeIndex] ?? project.screenshots[0];
  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  useModalFocusTrap(lightboxOpen, dialogRef, closeLightbox);

  return (
    <article
      className={`project-showcase ${
        embeddedComplement ? 'kb-platform-complement' : ''
      }`}
      id={embeddedComplement ? `${project.slug}-platform` : project.slug}
    >
      {/* Showcase Header */}
      {embeddedComplement ? (
        <div className="kb-platform-complement__head">
          <div>
            <p className="project-showcase__label" style={{ marginBottom: '0.35rem' }}>
              Full FYP Platform · Application Screenshots &amp; Engineering Breakdown
            </p>
            <p className="body-copy" style={{ fontSize: '0.94rem', maxWidth: '68ch' }}>
              The interactive terminal above demonstrates a self-contained browser slice.
              Below are documented screens from the full React, Express, PostgreSQL, and
              OpenAI platform.
            </p>
          </div>

          <Link to={`/projects/${project.slug}`} className="btn btn--ghost">
            <span>Full Technical Details</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      ) : (
        <div className="project-showcase__head">
          <div>
            <div className="project-showcase__badges">
              <span className="tag tag--sage">Project {project.indexLabel}</span>
              <span className="tag">{project.category}</span>
              <span className="tag">{project.context}</span>
            </div>

            <h2 className="serif-heading project-showcase__title">
              {project.title}
            </h2>
            <p className="project-showcase__subtitle">{project.subtitle}</p>
          </div>

          <Link to={`/projects/${project.slug}`} className="btn btn--ghost">
            <span>Full Technical Details</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      )}

      {/* Main Editorial Grid: Real Application Screenshots + Concise System Details */}
      <div className="project-showcase__grid">
        {/* Left: Screenshot Gallery with Aspect-Ratio-Preserving Viewer */}
        {activeShot && (
          <div className="project-showcase__media">
            <div className="project-showcase__viewport">
              <img
                src={activeShot.src}
                alt={`${project.title} — ${activeShot.title}`}
                className="project-showcase__img"
                loading="lazy"
              />
              <button
                type="button"
                className="project-showcase__expand"
                onClick={() => setLightboxOpen(true)}
                aria-label={`View ${activeShot.title} full size`}
              >
                <Maximize2 size={14} strokeWidth={1.8} />
                <span>Inspect</span>
              </button>
            </div>

            <div className="project-showcase__caption">
              <strong>{activeShot.title}</strong>
              <span>{activeShot.caption}</span>
            </div>

            {project.screenshots.length > 1 && (
              <div
                className="project-showcase__thumbs"
                role="tablist"
                aria-label={`${project.title} screenshots`}
              >
                {project.screenshots.map((shot, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`project-showcase__thumb ${
                        isActive ? 'project-showcase__thumb--active' : ''
                      }`}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <span className="project-showcase__thumb-num">
                        0{idx + 1}
                      </span>
                      <span className="project-showcase__thumb-title">
                        {shot.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Right: Verified Engineering Breakdown (avoids duplicating intro/stack when complementing live demo) */}
        <div className="project-showcase__details">
          {embeddedComplement ? (
            project.problemStatement && (
              <div>
                <p className="project-showcase__label">Problem Addressed</p>
                <p className="body-copy">{project.problemStatement}</p>
              </div>
            )
          ) : (
            <div>
              <p className="project-showcase__label">Overview</p>
              <p className="body-copy">{project.overview}</p>
            </div>
          )}

          {project.roleSummary && (
            <div className="project-showcase__role">
              <p className="project-showcase__label">Role &amp; Contribution</p>
              <p className="body-copy" style={{ fontSize: '0.92rem' }}>
                {project.roleSummary}
              </p>
            </div>
          )}

          <div>
            <p className="project-showcase__label">
              {embeddedComplement ? 'Implemented Capabilities' : 'Main Features'}
            </p>
            <ul className="detail-list">
              {project.features.map((feature, idx) => (
                <li key={idx} className="detail-list__item">
                  <span className="detail-list__marker">—</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {!embeddedComplement && (
            <div>
              <p className="project-showcase__label">Technology Stack</p>
              <div className="project-card__tags" style={{ marginBottom: 0 }}>
                {project.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightweight Accessible Lightbox for Full-Resolution Screenshot Inspection */}
      {lightboxOpen && activeShot && (
        <div
          className="screenshot-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — ${activeShot.title}`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            className="screenshot-lightbox__dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="screenshot-lightbox__bar">
              <div>
                <p className="screenshot-lightbox__title">{activeShot.title}</p>
                <p className="screenshot-lightbox__sub">{project.title}</p>
              </div>
              <button
                type="button"
                className="royal-close-btn"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close full-size screenshot"
              >
                <X size={15} />
                <span>Close</span>
              </button>
            </div>

            <div className="screenshot-lightbox__stage">
              <img
                src={activeShot.src}
                alt={`${project.title} — ${activeShot.title}`}
                className="screenshot-lightbox__img"
              />
            </div>

            <p className="screenshot-lightbox__caption">{activeShot.caption}</p>
          </div>
        </div>
      )}
    </article>
  );
}
