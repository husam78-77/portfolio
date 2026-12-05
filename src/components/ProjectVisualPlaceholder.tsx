import { ClipboardCheck, Database, Gamepad2, Terminal } from 'lucide-react';
import type { ProjectItem } from '../data/projectsData';

interface ProjectVisualPlaceholderProps {
  project: ProjectItem;
}

function getDomainIcon(slug: string) {
  switch (slug) {
    case 'kinetic-breach':
      return Terminal;
    case 'crown-and-tribute':
      return Gamepad2;
    case 'hotel-booking-system':
      return Database;
    case 'inspection-report-system':
    default:
      return ClipboardCheck;
  }
}

export function ProjectVisualPlaceholder({
  project,
}: ProjectVisualPlaceholderProps) {
  const DomainIcon = getDomainIcon(project.slug);

  return (
    <div className="project-visual">
      {/* Subtle geometric grid backdrop in royal violet */}
      <svg
        className="project-visual__pattern"
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${project.slug}`}
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 36 0 L 0 0 0 36"
              fill="none"
              stroke="#A78BFA"
              strokeWidth="0.55"
              strokeOpacity="0.34"
            />
          </pattern>
        </defs>
        <rect width="320" height="200" fill={`url(#grid-${project.slug})`} />
      </svg>

      <div className="project-visual__top">
        <span className="tag tag--sage">{project.category}</span>
        <span className="tag">{project.indexLabel}</span>
      </div>

      <div className="project-visual__center">
        <div
          className="project-visual__emblem"
          aria-hidden="true"
          style={{
            width: '46px',
            height: '46px',
            marginInline: 'auto',
            marginBottom: '0.65rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--sage-border)',
            background: 'var(--sage-soft)',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--lavender)',
          }}
        >
          <DomainIcon size={20} strokeWidth={1.7} />
        </div>
        <span className="project-visual__caption">{project.previewLabel}</span>
      </div>

      <div className="project-visual__hint">
        <span>{project.previewHighlights[0]}</span>
        <span>{project.technologies.slice(0, 2).join(' · ')}</span>
      </div>
    </div>
  );
}
