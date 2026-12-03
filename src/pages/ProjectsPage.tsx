import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '../data/projectsData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { ProjectVisualPlaceholder } from '../components/ProjectVisualPlaceholder';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Game Dev', 'Systems'];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Projects"
        title="Selected Software & Game Works"
        subtitle="Academic, collaborative, and independent builds spanning full-stack web systems, gamified log investigation, relational database applications, and Godot game architecture."
        glyph="♖&#xFE0E;"
        coordinate="f5"
        pieceName="Rook"
      />

      <section className="page-section">
        <div className="container">
          <div
            className="filter-bar"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${
                    isActive ? 'filter-pill--active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.slug}
                  layout
                  className="project-card"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.38,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <ProjectVisualPlaceholder project={project} />

                  <div className="project-card__body">
                    <span className="project-card__context">
                      {project.context}
                    </span>

                    <h2 className="serif-heading project-card__title">
                      {project.title}
                    </h2>

                    <p
                      className="muted-note"
                      style={{ marginBottom: '0.75rem', fontSize: '0.88rem' }}
                    >
                      {project.subtitle}
                    </p>

                    <p className="body-copy project-card__desc">
                      {project.shortDescription}
                    </p>

                    <div className="project-card__tags">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-card__footer">
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          color: 'var(--muted-grey)',
                          letterSpacing: '0.08em',
                        }}
                      >
                        CASE STUDY · {project.coordinate.toUpperCase()}
                      </span>

                      <Link
                        to={`/projects/${project.slug}`}
                        className="btn btn--ghost"
                      >
                        <span>View Details</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
