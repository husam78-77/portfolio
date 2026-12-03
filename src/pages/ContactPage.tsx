import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { CONTACT_CHANNELS, IDENTITY } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Contact"
        title="Begin a Conversation"
        subtitle="Open to software engineering internships, academic collaborations, and graduate developer opportunities. Replace the editable placeholders below with your verified links."
        glyph="♗&#xFE0E;"
        coordinate="f3"
        pieceName="Bishop"
      />

      <section className="page-section">
        <div className="container">
          <div className="contact-grid">
            {/* Left Column: Channels & Affiliation */}
            <Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="editorial-card">
                  <span className="eyebrow">Academic Affiliation</span>
                  <h2
                    className="serif-heading"
                    style={{
                      fontSize: '1.55rem',
                      marginTop: '0.55rem',
                      marginBottom: '0.45rem',
                    }}
                  >
                    {IDENTITY.fullName}
                  </h2>
                  <p className="body-copy">
                    {IDENTITY.title} · {IDENTITY.program}
                    <br />
                    {IDENTITY.university}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.9rem',
                    }}
                  >
                    <span className="eyebrow">Direct Channels</span>
                    <span className="tag tag--editable">Editable Links</span>
                  </div>

                  <div className="contact-channels">
                    {CONTACT_CHANNELS.map((channel) => (
                      <div key={channel.id} className="contact-channel">
                        <div>
                          <p
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.68rem',
                              letterSpacing: '0.14em',
                              textTransform: 'uppercase',
                              color: 'var(--sage)',
                              marginBottom: '0.25rem',
                            }}
                          >
                            {channel.label}
                          </p>
                          <p
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.84rem',
                              color: 'var(--ivory)',
                              marginBottom: '0.35rem',
                              wordBreak: 'break-word',
                            }}
                          >
                            {channel.placeholderValue}
                          </p>
                          <p className="muted-note" style={{ fontSize: '0.82rem' }}>
                            {channel.note}
                          </p>
                        </div>

                        <span
                          className="chess-glyph"
                          style={{
                            fontSize: '1.7rem',
                            color: 'var(--ivory)',
                            opacity: 0.72,
                            flexShrink: 0,
                          }}
                          aria-hidden="true"
                        >
                          {channel.glyph}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Editorial Inquiry Form */}
            <Reveal delay={0.1}>
              <div className="editorial-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    marginBottom: '1.35rem',
                  }}
                >
                  <div>
                    <span className="eyebrow">Message Form</span>
                    <h2
                      className="serif-heading"
                      style={{ fontSize: '1.65rem', marginTop: '0.45rem' }}
                    >
                      Send an Inquiry
                    </h2>
                  </div>
                </div>

                {submitted ? (
                  <div
                    className="placeholder-panel"
                    style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--sage)' }}>
                      <CheckCircle2 size={20} strokeWidth={1.75} />
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Draft Validated (Frontend Preview)
                      </span>
                    </div>
                    <h3 className="serif-heading" style={{ fontSize: '1.45rem' }}>
                      Thank you, {name}.
                    </h3>
                    <p className="body-copy">
                      Your message has been validated locally in this portfolio
                      preview. Connect this form to your preferred backend or
                      form endpoint once your email address is added in{' '}
                      <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--sage)' }}>
                        src/data/portfolioData.ts
                      </code>
                      .
                    </p>
                    <div>
                      <button
                        type="button"
                        className="btn btn--secondary"
                        onClick={handleReset}
                      >
                        Compose Another Note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="form-field">
                      <label htmlFor="contact-name" className="form-label">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        className="form-input"
                        placeholder="Full name or organization"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-email" className="form-label">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        className="form-input"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-subject" className="form-label">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        className="form-input"
                        placeholder="Internship opportunity, collaboration, or inquiry"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-message" className="form-label">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        className="form-textarea"
                        placeholder="Share details regarding the role, project, or inquiry..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>

                    <button type="submit" className="btn btn--primary">
                      <span>Prepare Message</span>
                      <Send size={15} strokeWidth={1.75} />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
