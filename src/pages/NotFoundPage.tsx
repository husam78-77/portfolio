import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { useRoyalBoard } from '../components/Layout';

export function NotFoundPage() {
  const { openBoard } = useRoyalBoard();

  return (
    <PageTransition>
      <section className="page-section not-found-section">
        <div className="container container--narrow">
          <div className="editorial-card not-found-card">
            <span className="tag tag--sage">
              <Compass size={13} strokeWidth={1.8} />
              <span>404 · Page Not Found</span>
            </span>

            <h1 className="serif-title not-found-card__title">
              That square is off the board.
            </h1>

            <p className="body-copy not-found-card__copy">
              The route you requested does not exist or may have moved. Return
              to the home page, browse my software projects, or open The Royal
              Board to jump directly to any section.
            </p>

            <div className="not-found-card__actions">
              <Link to="/" className="btn btn--primary">
                <ArrowLeft size={15} />
                <span>Return Home</span>
              </Link>
              <Link to="/projects" className="btn btn--secondary">
                <span>View Projects</span>
              </Link>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={openBoard}
              >
                <span className="chess-glyph" aria-hidden="true">
                  ♕&#xFE0E;
                </span>
                <span>Open Royal Board</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
