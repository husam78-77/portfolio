import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  BOARD_FILES,
  BOARD_RANKS,
  ROYAL_BOARD_SQUARES,
  type ActiveBoardSquare,
} from '../data/navigationData';

interface RoyalBoardNavProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const MINI_DOTS = [
  'dark',
  'empty',
  'dark',
  'light',
  'center',
  'light',
  'empty',
  'light',
  'dark',
] as const;

export function RoyalBoardNav({ isOpen, onOpen, onClose }: RoyalBoardNavProps) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
        return;
      }

      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable ||
        Boolean(target?.closest('.xterm, .kb-demo'));

      if (!isTyping && (event.key === 'b' || event.key === 'B')) {
        if (isOpen) {
          onClose();
        } else {
          onOpen();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const isSquareActive = (square: ActiveBoardSquare): boolean => {
    if (square.path === '/') {
      return location.pathname === '/';
    }
    if (square.path === '/projects') {
      return location.pathname.startsWith('/projects');
    }
    return location.pathname === square.path;
  };

  const handleSelectSquare = (square: ActiveBoardSquare) => {
    navigate(square.path);
    onClose();
  };

  return (
    <>
      {/* Signature Floating Side Trigger */}
      <motion.button
        type="button"
        className="royal-side-trigger"
        onClick={onOpen}
        aria-label="Open The Royal Board navigation"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="royal-side-trigger__queen" aria-hidden="true">
          ♕&#xFE0E;
        </span>
        <span className="royal-side-trigger__grid" aria-hidden="true">
          {MINI_DOTS.map((variant, idx) => (
            <span
              key={idx}
              className={`royal-side-trigger__dot ${
                variant === 'light'
                  ? 'royal-side-trigger__dot--light'
                  : variant === 'center'
                    ? 'royal-side-trigger__dot--center'
                    : variant === 'empty'
                      ? 'royal-side-trigger__dot--empty'
                      : ''
              }`}
            />
          ))}
        </span>
        <span className="royal-side-trigger__label">Board</span>
      </motion.button>

      {/* Animated Dimensional 3×3 Chessboard Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="royal-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="The Royal Board Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
          >
            <motion.div
              className="royal-dialog"
              initial={{ opacity: 0, scale: 0.93, y: 20, rotateX: 7 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14, rotateX: 4 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="royal-dialog__header">
                <div>
                  <p className="royal-dialog__kicker">
                    Portfolio Navigation · 3×3 Board
                  </p>
                  <h2 className="royal-dialog__title">The Royal Board</h2>
                </div>

                <motion.button
                  type="button"
                  className="royal-close-btn"
                  onClick={onClose}
                  aria-label="Close The Royal Board"
                  whileTap={{ scale: 0.96 }}
                >
                  <X size={14} strokeWidth={1.75} />
                  <span>Close</span>
                </motion.button>
              </div>

              <div className="royal-board-frame">
                <div className="royal-board-inner">
                  <div className="royal-ranks" aria-hidden="true">
                    {BOARD_RANKS.map((rank) => (
                      <span key={rank}>{rank}</span>
                    ))}
                  </div>

                  <div
                    className="royal-grid"
                    role="navigation"
                    aria-label="Portfolio pages"
                  >
                    {ROYAL_BOARD_SQUARES.map((square, index) => {
                      if (square.isEmpty) {
                        const emptyClasses = [
                          'royal-square',
                          'royal-square--empty',
                          square.tone === 'dark'
                            ? 'royal-square--dark'
                            : 'royal-square--light',
                        ].join(' ');

                        return (
                          <div
                            key={square.id}
                            className={emptyClasses}
                            aria-hidden="true"
                          />
                        );
                      }

                      const active = isSquareActive(square);
                      const classes = [
                        'royal-square',
                        square.tone === 'dark'
                          ? 'royal-square--dark'
                          : 'royal-square--light',
                        square.isCenter ? 'royal-square--center' : '',
                        active ? 'royal-square--active' : '',
                      ]
                        .filter(Boolean)
                        .join(' ');

                      return (
                        <motion.button
                          key={square.id}
                          type="button"
                          className={classes}
                          onClick={() => handleSelectSquare(square)}
                          aria-current={active ? 'page' : undefined}
                          aria-label={`${square.label} (${square.pieceName}, square ${square.coordinate})`}
                          initial={{ opacity: 0, scale: 0.93 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            delay: 0.04 + index * 0.026,
                            duration: 0.34,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileTap={{ scale: 0.96 }}
                        >
                          <span className="royal-square__coord" aria-hidden="true">
                            {square.coordinate}
                          </span>
                          {active && (
                            <span
                              className="royal-square__active-badge"
                              title="Current page"
                            >
                              <span className="royal-square__active-text">Here</span>
                              <span className="royal-square__active-dot" />
                            </span>
                          )}
                          <span className="royal-square__glyph" aria-hidden="true">
                            {square.glyph}
                          </span>
                          <span className="royal-square__label">{square.label}</span>
                          <span className="royal-square__sub">{square.sublabel}</span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="royal-files" aria-hidden="true">
                    {BOARD_FILES.map((file) => (
                      <span key={file}>{file}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="royal-dialog__footer">
                <span>Select any square to navigate · Queen (e4) returns Home</span>
                <span>
                  <span className="royal-dialog__hint-key">B</span> toggle ·{' '}
                  <span className="royal-dialog__hint-key">ESC</span> close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
