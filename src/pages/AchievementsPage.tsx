import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, BookOpen } from 'lucide-react';
import awardDuoPhoto from '../assets/Academic Award Presentation Duo.png';
import { ACHIEVEMENTS_CONTENT } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function AchievementsPage() {
  const { award, publication, projectMilestones } = ACHIEVEMENTS_CONTENT;

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Achievements"
        title="Academic Recognition, Publication & Milestones"
        subtitle="Genuine milestones from my software development journey at Universiti Teknikal Malaysia Melaka (UTeM), including academic award recognition and an accepted research publication."
        badgeLabel="e3 · Honors & Research"
      />

      {/* 1. Academic Award Photograph Feature (Full Uncropped Two-Person Photo) */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <article className="award-feature">
              <figure className="award-feature__photo-wrap">
                <img
                  src={awardDuoPhoto}
                  alt="Husam Abdulatef Ahmed Yousef Harpah receiving an academic award certificate from a Universiti Teknikal Malaysia Melaka representative"
                  className="award-feature__photo"
                  loading="eager"
                />
              </figure>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <span className="tag tag--sage">
                    <Award size={13} strokeWidth={1.8} />
                    <span>{award.tag}</span>
                  </span>
                  <span className="tag">{award.institutionShort}</span>
                </div>

                <h2
                  className="serif-heading"
                  style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)' }}
                >
                  {award.title}
                </h2>

                <p className="body-copy">{award.description}</p>

                <ul className="detail-list">
                  {award.highlights.map((point, idx) => (
                    <li key={idx} className="detail-list__item">
                      <span className="detail-list__marker">0{idx + 1}</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <hr className="section-divider" />

      {/* 2. Accepted Research Publication — KINETIC BREACH */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Research Publication</span>
                <h2 className="serif-heading section-head__title">
                  Accepted Academic Paper
                </h2>
              </div>
              <Link to="/projects/kinetic-breach" className="btn btn--ghost">
                <span>View KINETIC BREACH System</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <article className="publication-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                }}
              >
                <span className="tag tag--sage">
                  <BookOpen size={13} strokeWidth={1.8} />
                  <span>{publication.status}</span>
                </span>
                <span className="tag">Final-Year Research · UTeM</span>
              </div>

              <h3
                className="serif-heading"
                style={{
                  fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)',
                  marginBottom: '0.75rem',
                  maxWidth: '44ch',
                }}
              >
                {publication.title}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--lavender)',
                  marginBottom: '1rem',
                }}
              >
                {publication.author} · {publication.affiliation}
              </p>

              <p className="body-copy" style={{ maxWidth: '74ch' }}>
                {publication.abstractNote}
              </p>

              <div className="publication-meta-grid">
                <div>
                  <p className="meta-datum__label">Publication Status</p>
                  <p className="meta-datum__value">{publication.status}</p>
                </div>
                <div>
                  <p className="meta-datum__label">Research Focus</p>
                  <p className="meta-datum__value">{publication.focusArea}</p>
                </div>
                <div>
                  <p className="meta-datum__label">Associated System</p>
                  <p className="meta-datum__value">{publication.systemStack}</p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <hr className="section-divider" />

      {/* 3. Key Software & Project Milestones */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Engineering Track</span>
                <h2 className="serif-heading section-head__title">
                  Key Software Milestones
                </h2>
              </div>
              <Link to="/projects" className="btn btn--secondary">
                <span>Browse Projects</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="skills-grid">
            {projectMilestones.map((milestone, idx) => (
              <Reveal key={milestone.title} delay={idx * 0.06}>
                <article
                  className="editorial-card editorial-card--interactive"
                  style={{ height: '100%' }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <span className="tag tag--sage">{milestone.tag}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--muted-grey)',
                      }}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <h3
                    className="serif-heading"
                    style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}
                  >
                    {milestone.title}
                  </h3>
                  <p className="body-copy">{milestone.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
