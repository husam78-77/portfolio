import type { ProjectItem } from '../data/projectsData';

interface ProjectVisualPlaceholderProps {
  project: ProjectItem;
}

export function ProjectVisualPlaceholder({
  project,
}: ProjectVisualPlaceholderProps) {
  return (
    <div className="project-visual">
      {/* Subtle architectural chessboard wireframe backdrop */}
      <svg
        className="project-visual__pattern"
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${project.slug}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <rect width="20" height="20" fill="#EAE6DA" fillOpacity="0.16" />
            <rect
              x="20"
              y="20"
              width="20"
              height="20"
              fill="#EAE6DA"
              fillOpacity="0.16"
            />
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#A6C49A"
              strokeWidth="0.6"
              strokeOpacity="0.55"
            />
          </pattern>
        </defs>
        <rect width="320" height="200" fill={`url(#grid-${project.slug})`} />
        <line
          x1="0"
          y1="200"
          x2="320"
          y2="0"
          stroke="#A6C49A"
          strokeOpacity="0.45"
          strokeWidth="0.75"
        />
      </svg>

      <div className="project-visual__top">
        <span className="tag tag--sage">{project.category}</span>
        <span className="tag">{project.coordinate}</span>
      </div>

      <div className="project-visual__center">
        <span className="project-visual__emblem" aria-hidden="true">
          {project.chessGlyph}
        </span>
        <span className="project-visual__caption">
          {project.coverImagePlaceholder.label}
        </span>
      </div>

      <div className="project-visual__hint">
        <span>Image Placeholder</span>
        <span>{project.coverImagePlaceholder.suggestedPath}</span>
      </div>
    </div>
  );
}
