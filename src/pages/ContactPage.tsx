import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_CHANNELS, IDENTITY } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

const CHANNEL_ICONS = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  location: MapPin,
} as const;

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please enter your name, email address, and message.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
    setCopied(false);
  };

  const formattedBody = `From: ${name.trim()} (${email.trim()})\nSubject: ${
    subject.trim() || 'Portfolio Inquiry'
  }\n\n${message.trim()}`;

  const mailtoDraftHref = `mailto:${IDENTITY.email}?subject=${encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${name.trim()}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setFormError(null);
    setSubmitted(false);
    setCopied(false);
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="Available for software engineering internships, graduate developer roles, and technical collaborations. Connect via the channels below or compose a direct inquiry."
        badgeLabel="f3 · Direct Channels"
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
                    {IDENTITY.degree}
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
                    <span className="eyebrow">Connect</span>
                  </div>

                  <div className="contact-channels">
                    {CONTACT_CHANNELS.map((channel) => {
                      const Icon = CHANNEL_ICONS[channel.id];
                      const isExternal =
                        channel.href && channel.href.startsWith('http');

                      const content = (
                        <>
                          <div>
                            <p
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.68rem',
                                letterSpacing: '0.14em',
                                textTransform: 'uppercase',
                                color: 'var(--lavender)',
                                marginBottom: '0.25rem',
                              }}
                            >
                              {channel.label}
                            </p>
                            <p
                              style={{
                                fontSize: '0.95rem',
                                fontWeight: 500,
                                color: 'var(--ivory)',
                                marginBottom: '0.3rem',
                                wordBreak: 'break-word',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.35rem',
                              }}
                            >
                              <span>{channel.value}</span>
                              {channel.href && (
                                <ArrowUpRight
                                  size={14}
                                  style={{ color: 'var(--lavender)' }}
                                  aria-hidden="true"
                                />
                              )}
                            </p>
                            <p className="muted-note" style={{ fontSize: '0.82rem' }}>
                              {channel.note}
                            </p>
                          </div>

                          <span
                            aria-hidden="true"
                            style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: 'var(--radius-sm)',
                              border: '1px solid var(--sage-border)',
                              background: 'var(--sage-soft)',
                              color: 'var(--lavender)',
                              display: 'grid',
                              placeItems: 'center',
                              flexShrink: 0,
                            }}
                          >
                            <Icon size={18} strokeWidth={1.7} />
                          </span>
                        </>
                      );

                      if (channel.href) {
                        return (
                          <a
                            key={channel.id}
                            href={channel.href}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                            className="contact-channel"
                          >
                            {content}
                          </a>
                        );
                      }

                      return (
                        <div key={channel.id} className="contact-channel">
                          {content}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Interactive Draft Message Form (Client-Side Demo) */}
            <Reveal delay={0.1}>
              <div id="inquiry-form" className="editorial-card">
                <div style={{ marginBottom: '1.35rem' }}>
                  <span className="eyebrow">Interactive Draft · Demo</span>
                  <h2
                    className="serif-heading"
                    style={{ fontSize: '1.65rem', marginTop: '0.45rem' }}
                  >
                    Compose an Inquiry
                  </h2>
                  <p className="muted-note" style={{ marginTop: '0.45rem', fontSize: '0.84rem' }}>
                    Client-side draft helper—validates and formats your message locally
                    (does not send automatically). Use the direct email link to reach me
                    directly.
                  </p>
                </div>

                {submitted ? (
                  <div
                    className="editorial-card"
                    style={{
                      borderColor: 'var(--sage-border)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.65rem',
                        color: 'var(--lavender)',
                      }}
                    >
                      <CheckCircle2 size={20} strokeWidth={1.75} />
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.74rem',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Draft Formatted (Not Sent)
                      </span>
                    </div>
                    <h3 className="serif-heading" style={{ fontSize: '1.45rem' }}>
                      Draft ready, {name.trim()}.
                    </h3>
                    <p className="body-copy">
                      This form is a local demo and has not transmitted an email. Copy
                      the formatted inquiry below or open it in your mail client to
                      send directly to{' '}
                      <strong style={{ color: 'var(--ivory)' }}>
                        {IDENTITY.email}
                      </strong>
                      .
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <a href={mailtoDraftHref} className="btn btn--primary">
                        <Mail size={15} />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        className="btn btn--secondary"
                        onClick={handleCopyMessage}
                      >
                        <Copy size={15} />
                        <span>{copied ? 'Copied to Clipboard' : 'Copy Message'}</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn--ghost"
                        onClick={handleReset}
                      >
                        Compose Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    {formError && (
                      <p
                        role="alert"
                        style={{
                          marginBottom: '1rem',
                          padding: '0.65rem 0.85rem',
                          borderRadius: 'var(--radius-xs)',
                          border: '1px solid rgba(248, 113, 113, 0.45)',
                          background: 'rgba(127, 29, 29, 0.25)',
                          color: '#fecaca',
                          fontSize: '0.84rem',
                        }}
                      >
                        {formError}
                      </p>
                    )}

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
                        placeholder="Internship, developer role, or inquiry"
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
                      <span>Prepare Draft</span>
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
