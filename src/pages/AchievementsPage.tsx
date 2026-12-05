import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import awardDuoPhoto from '../assets/Academic Award Presentation Duo.png';
import { ACHIEVEMENTS_CONTENT } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface LightboxState {
  src: string;
  title: string;
  subtitle: string;
  caption: string;
}

export function AchievementsPage() {
  const { award, publication, certifications, projectMilestones } =
    ACHIEVEMENTS_CONTENT;
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  useModalFocusTrap(Boolean(lightbox), dialogRef, closeLightbox);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Achievements"
        title="Academic Recognition, Publication & Certifications"
        subtitle="Verified academic honors, a peer-published research paper, and professional certifications earned during my software development journey at Universiti Teknikal Malaysia Melaka (UTeM)."
        badgeLabel="e3 · Honors & Credentials"
      />

      {/* 1. Academic Award — Three Consecutive Years (Original Photograph Preserved) */}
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

      {/* 2. Research Publication & Certificate — IJRISS */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Research Publication</span>
                <h2 className="serif-heading section-head__title">
                  Published Academic Paper
                </h2>
              </div>
              <Link to="/projects/kinetic-breach" className="btn btn--ghost">
                <span>View KINETIC BREACH System</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <article className="publication-card">
              <div className="publication-card__grid">
                {/* Left: Verified Bibliographic Details & Direct Paper Link */}
                <div className="publication-card__content">
                  <div className="project-showcase__badges" style={{ marginBottom: 0 }}>
                    <span className="tag tag--sage">
                      <BookOpen size={13} strokeWidth={1.8} />
                      <span>{publication.status}</span>
                    </span>
                    <span className="tag">{publication.journalShort}</span>
                    <span className="tag">ISSN {publication.issn}</span>
                  </div>

                  <h3 className="serif-heading publication-card__title">
                    {publication.title}
                  </h3>

                  <p className="publication-card__author">
                    {publication.author} · {publication.affiliation}
                  </p>

                  <p className="body-copy">{publication.abstractNote}</p>

                  <div className="publication-card__actions">
                    <a
                      href={publication.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <span>Read Research Paper</span>
                      <ExternalLink size={15} strokeWidth={1.9} />
                    </a>

                    <button
                      type="button"
                      className="btn btn--secondary"
                      onClick={() =>
                        setLightbox({
                          src: publication.certificateSrc,
                          title: 'IJRISS Research Publication Certificate',
                          subtitle: `${publication.journal} · ISSN ${publication.issn}`,
                          caption: `${publication.title} (${publication.volumeIssue}, ${publication.pages}, ${publication.date}).`,
                        })
                      }
                    >
                      <Maximize2 size={14} strokeWidth={1.8} />
                      <span>Inspect Certificate</span>
                    </button>
                  </div>
                </div>

                {/* Right: Framed Publication Certificate Preview */}
                <div className="cert-preview">
                  <button
                    type="button"
                    className="cert-preview__frame cert-preview__frame--landscape"
                    onClick={() =>
                      setLightbox({
                        src: publication.certificateSrc,
                        title: 'IJRISS Research Publication Certificate',
                        subtitle: `${publication.journal} · ISSN ${publication.issn}`,
                        caption: `${publication.title} (${publication.volumeIssue}, ${publication.pages}, ${publication.date}).`,
                      })
                    }
                    aria-label="Open full-size IJRISS research publication certificate"
                  >
                    <img
                      src={publication.certificateSrc}
                      alt={publication.certificateAlt}
                      className="cert-preview__img"
                      loading="lazy"
                    />
                    <span className="cert-preview__zoom">
                      <Maximize2 size={13} strokeWidth={1.8} />
                      <span>Inspect</span>
                    </span>
                  </button>
                  <p className="cert-preview__caption">
                    Official publication certificate issued to {publication.author} by{' '}
                    {publication.journalShort}.
                  </p>
                </div>
              </div>

              <div className="publication-meta-grid">
                <div>
                  <p className="meta-datum__label">Journal</p>
                  <p className="meta-datum__value">{publication.journal}</p>
                </div>
                <div>
                  <p className="meta-datum__label">Volume &amp; Pages</p>
                  <p className="meta-datum__value">
                    {publication.volumeIssue} · {publication.pages}
                  </p>
                </div>
                <div>
                  <p className="meta-datum__label">Publication Date</p>
                  <p className="meta-datum__value">{publication.date}</p>
                </div>
                <div>
                  <p className="meta-datum__label">DOI</p>
                  <p className="meta-datum__value" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                    {publication.doi}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <hr className="section-divider" />

      {/* 3. Professional Certifications & Industry Recognition — Oracle & iPetro */}
      <section className="page-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Certifications</span>
                <h2 className="serif-heading section-head__title">
                  Professional Credentials &amp; Industry Recognition
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="certifications-grid">
            {certifications.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.08}>
                <article className="editorial-card cert-card">
                  <button
                    type="button"
                    className="cert-preview__frame cert-preview__frame--card"
                    onClick={() =>
                      setLightbox({
                        src: cert.imageSrc,
                        title: cert.title,
                        subtitle: cert.issuer,
                        caption: `${cert.dateOrEvent} · ${cert.metaLabel}: ${cert.metaValue}`,
                      })
                    }
                    aria-label={`Open full-size certificate for ${cert.title}`}
                  >
                    <img
                      src={cert.imageSrc}
                      alt={cert.imageAlt}
                      className="cert-preview__img"
                      loading="lazy"
                    />
                    <span className="cert-preview__zoom">
                      <Maximize2 size={13} strokeWidth={1.8} />
                      <span>Inspect</span>
                    </span>
                  </button>

                  <div className="cert-card__body">
                    <div className="project-showcase__badges" style={{ marginBottom: 0 }}>
                      <span className="tag tag--sage">
                        <BadgeCheck size={13} strokeWidth={1.8} />
                        <span>{cert.badge}</span>
                      </span>
                      <span className="tag">{cert.dateOrEvent}</span>
                    </div>

                    <h3 className="serif-heading cert-card__title">
                      {cert.title}
                    </h3>

                    <p className="cert-card__issuer">{cert.issuer}</p>

                    <p className="body-copy" style={{ fontSize: '0.92rem' }}>
                      {cert.summary}
                    </p>

                    <div className="cert-card__meta">
                      <div>
                        <p className="meta-datum__label">{cert.metaLabel}</p>
                        <p
                          className="meta-datum__value"
                          style={{
                            fontFamily:
                              cert.metaLabel === 'Credential ID'
                                ? 'var(--font-mono)'
                                : 'inherit',
                            fontSize:
                              cert.metaLabel === 'Credential ID'
                                ? '0.82rem'
                                : '0.88rem',
                          }}
                        >
                          {cert.metaValue}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* 4. Key Software & Project Milestones */}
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

      {/* Full-Resolution Certificate Lightbox Modal */}
      {lightbox && (
        <div
          className="screenshot-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            className="screenshot-lightbox__dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="screenshot-lightbox__bar">
              <div>
                <p className="screenshot-lightbox__title">{lightbox.title}</p>
                <p className="screenshot-lightbox__sub">{lightbox.subtitle}</p>
              </div>
              <button
                type="button"
                className="royal-close-btn"
                onClick={() => setLightbox(null)}
                aria-label="Close full-size certificate"
              >
                <X size={15} />
                <span>Close</span>
              </button>
            </div>

            <div className="screenshot-lightbox__stage">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="screenshot-lightbox__img"
              />
            </div>

            <p className="screenshot-lightbox__caption">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </PageTransition>
  );
}
