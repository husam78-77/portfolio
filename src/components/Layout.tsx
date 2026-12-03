import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IDENTITY } from '../data/portfolioData';
import { getSquareForPath, ROYAL_BOARD_SQUARES } from '../data/navigationData';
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

export function Layout({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const activeSquare = getSquareForPath(location.pathname);

  const openBoard = useCallback(() => setIsOpen(true), []);
  const closeBoard = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <RoyalBoardContext.Provider value={{ isOpen, openBoard, closeBoard }}>
      <div className="app-shell">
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

            <div className="header-meta">
              <div className="header-coordinate" aria-label="Current board position">
                <span className="header-coordinate__square">
                  {activeSquare.coordinate}
                </span>
                <span>{activeSquare.label}</span>
              </div>

              <button
                type="button"
                className="header-board-btn"
                onClick={openBoard}
                aria-label="Open The Royal Board"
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

        <main className="main-stage">{children}</main>

        <footer className="site-footer">
          <div className="container">
            <div className="site-footer__grid">
              <div>
                <p className="site-footer__brand">{IDENTITY.fullName}</p>
                <p className="muted-note">
                  {IDENTITY.title} · {IDENTITY.university}
                </p>
              </div>

              <nav aria-label="Footer navigation" className="site-footer__links">
                {ROYAL_BOARD_SQUARES.map((square) => (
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
                >
                  <span className="chess-glyph" aria-hidden="true">
                    ♕&#xFE0E;
                  </span>
                  <span>Open Board</span>
                </button>
              </div>
            </div>

            <div className="site-footer__bottom">
              <span>PORTFOLIO EDITION II · CHESS &amp; SOFTWARE CRAFT</span>
              <span>{IDENTITY.headline}</span>
            </div>
          </div>
        </footer>
      </div>
    </RoyalBoardContext.Provider>
  );
}
