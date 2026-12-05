import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import { IDENTITY } from '../data/portfolioData';
import { getProjectBySlug } from '../data/projectsData';
import {
  getSquareForPath,
  PRIMARY_NAV_LINKS,
} from '../data/navigationData';
import { AtmosphericBackdrop } from './AtmosphericBackdrop';
import { RoyalBoardNav } from './RoyalBoardNav';

interface RoyalBoardContextValue {
  isOpen: boolean;
  openBoard: () => void;
  closeBoard: () => void;
}

const RoyalBoardContext = createContext<RoyalBoardContextValue>({
  isOpen: false,
  openBoard: () => {},
  closeBoard: () => {},
});

export function useRoyalBoard() {
  return useContext(RoyalBoardContext);
}

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Husam Harpah — Software Developer',
  '/about': 'About & Education — Husam Harpah',
  '/cv': 'CV / Resume — Husam Harpah',
  '/projects': 'Projects — Husam Harpah',
  '/skills': 'Skills — Husam Harpah',
  '/experience': 'Experience — Husam Harpah',
  '/achievements': 'Achievements & Certifications — Husam Harpah',
  '/contact': 'Contact — Husam Harpah',
};

function resolveDocumentTitle(pathname: string): string {
  if (ROUTE_TITLES[pathname]) {
    return ROUTE_TITLES[pathname];
  }
  if (pathname.startsWith('/projects/')) {
    const slug = pathname.slice('/projects/'.length);
    const project = getProjectBySlug(slug);
    if (project) {
      return `${project.title} — Husam Harpah`;
    }
  }
  return '404 Page Not Found — Husam Harpah';
}

export function Layout({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const activeSection = getSquareForPath(location.pathname, location.hash);

  const openBoard = useCallback(() => setIsOpen(true), []);
  const closeBoard = useCallback(() => setIsOpen(false), []);

  // Dynamic document title per route
  useEffect(() => {
    document.title = resolveDocumentTitle(location.pathname);
  }, [location.pathname]);

  // Smooth hash-anchor scrolling (with top reset when no hash is present)
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace(/^#/, '');
      let attempts = 0;
      const tryScroll = () => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        attempts += 1;
        if (attempts < 10) {
          window.setTimeout(tryScroll, 80);
        }
      };
      const timer = window.setTimeout(tryScroll, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    return undefined;
  }, [location.pathname, location.hash]);

  const isNavLinkActive = (path: string) => {
    if (path === '/projects') {
      return location.pathname.startsWith('/projects');
    }
    return location.pathname === path;
  };

  return (
    <RoyalBoardContext.Provider value={{ isOpen, openBoard, closeBoard }}>
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <AtmosphericBackdrop />

        <header className="site-header">
          <div className="container site-header__inner">
            <Link to="/" className="brand-mark" aria-label="Return to Home">
              <span className="brand-mark__crest" aria-hidden="true">
                ♕&#xFE0E;
              </span>
              <span className="brand-mark__text">
                <span className="brand-mark__name">{IDENTITY.shortName}</span>
                <span className="brand-mark__role">{IDENTITY.title}</span>
              </span>
            </Link>

            {/* Discoverable Primary Desktop Navigation */}
            <nav aria-label="Primary navigation" className="header-nav">
              {PRIMARY_NAV_LINKS.map((item) => {
                const active = isNavLinkActive(item.path);
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`header-nav__link ${
                      active ? 'header-nav__link--active' : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="header-meta">
              <div className="header-coordinate" aria-label="Current section">
                <span className="header-coordinate__square">
                  {activeSection.coordinate}
                </span>
                <span>{activeSection.label}</span>
              </div>

              <button
                type="button"
                className="header-board-btn"
                onClick={openBoard}
                aria-label="Open Royal Board navigation menu"
                aria-haspopup="dialog"
                aria-expanded={isOpen}
              >
                <span className="header-board-btn__glyph" aria-hidden="true">
                  ♕&#xFE0E;
                </span>
                <span>Royal Board</span>
              </button>
            </div>
          </div>
        </header>

        <RoyalBoardNav isOpen={isOpen} onOpen={openBoard} onClose={closeBoard} />

        <main id="main-content" tabIndex={-1} className="main-stage">
          {children}
        </main>

        <footer className="site-footer">
          <div className="container">
            <div className="site-footer__grid">
              <div>
                <p className="site-footer__brand">{IDENTITY.fullName}</p>
                <p className="muted-note">
                  {IDENTITY.degree} · {IDENTITY.universityShort}
                </p>
                <div className="site-footer__social">
                  <a
                    href={`mailto:${IDENTITY.email}`}
                    className="site-footer__social-link"
                    aria-label="Email Husam Harpah"
                  >
                    <Mail size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>{IDENTITY.email}</span>
                  </a>
                  <a
                    href={IDENTITY.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__social-link"
                    aria-label="Husam Harpah LinkedIn profile"
                  >
                    <Linkedin size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={IDENTITY.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__social-link"
                    aria-label="Husam Harpah GitHub profile"
                  >
                    <Github size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <nav aria-label="Footer navigation" className="site-footer__links">
                <Link to="/" className="site-footer__link">
                  Home
                </Link>
                {PRIMARY_NAV_LINKS.map((square) => (
                  <Link
                    key={square.id}
                    to={square.path}
                    className="site-footer__link"
                  >
                    {square.label}
                  </Link>
                ))}
              </nav>

              <div>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={openBoard}
                  aria-label="Open Royal Board from footer"
                >
                  <span className="chess-glyph" aria-hidden="true">
                    ♕&#xFE0E;
                  </span>
                  <span>Royal Board</span>
                </button>
              </div>
            </div>

            <div className="site-footer__bottom">
              <span>HUSAM HARPAH · SOFTWARE DEVELOPER · UTeM</span>
              <span>
                {IDENTITY.headline} · 3D Queen by Amine Hosseini (CC-BY-4.0)
              </span>
            </div>
          </div>
        </footer>
      </div>
    </RoyalBoardContext.Provider>
  );
}
