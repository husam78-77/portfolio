import { Component, lazy, Suspense, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

const LazyHeroQueenCanvas = lazy(() => import('./HeroQueenCanvas'));

interface HeroQueenStageProps {
  onOpenBoard: () => void;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function QueenSculpturalFallback() {
  return (
    <div className="hero-queen-fallback" aria-label="Sculptural chess Queen emblem">
      <svg
        className="hero-queen-fallback__silhouette"
        viewBox="0 0 180 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="obsidianGrad" x1="25" y1="20" x2="155" y2="235" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2a2d2b" />
            <stop offset="46%" stopColor="#141615" />
            <stop offset="100%" stopColor="#0c0d0c" />
          </linearGradient>
          <linearGradient id="sageRim" x1="150" y1="30" x2="90" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A6C49A" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#EAE6DA" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#A6C49A" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle cx="90" cy="24" r="9" fill="url(#obsidianGrad)" stroke="url(#sageRim)" strokeWidth="1.2" />
        <path
          d="M52 72 L62 46 L76 66 L90 38 L104 66 L118 46 L128 72 L120 96 H60 L52 72 Z"
          fill="url(#obsidianGrad)"
          stroke="url(#sageRim)"
          strokeWidth="1.2"
        />
        <rect x="61" y="98" width="58" height="10" rx="5" fill="url(#obsidianGrad)" stroke="#A6C49A" strokeOpacity="0.45" />
        <path
          d="M68 108 C67 142 58 176 46 204 H134 C122 176 113 142 112 108 H68 Z"
          fill="url(#obsidianGrad)"
          stroke="url(#sageRim)"
          strokeWidth="1.2"
        />
        <rect x="36" y="206" width="108" height="16" rx="4" fill="url(#obsidianGrad)" stroke="url(#sageRim)" strokeWidth="1.2" />
        <rect x="28" y="224" width="124" height="14" rx="3" fill="#101211" stroke="#EAE6DA" strokeOpacity="0.22" />
      </svg>
    </div>
  );
}

export function HeroQueenStage({ onOpenBoard }: HeroQueenStageProps) {
  const [webglFailed, setWebglFailed] = useState(false);

  return (
    <motion.div
      className="hero-queen-stage"
      initial={{ opacity: 0, scale: 0.965, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.72,
        delay: 0.14,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="hero-queen-stage__top">
        <span>Sculptural Study · e4</span>
        <span>Black Marble · ♕&#xFE0E;</span>
      </div>

      <div className="hero-queen-stage__viewport">
        <div className="hero-queen-stage__halo" aria-hidden="true" />
        <div className="hero-queen-stage__ring" aria-hidden="true" />

        {webglFailed ? (
          <QueenSculpturalFallback />
        ) : (
          <WebGLErrorBoundary fallback={<QueenSculpturalFallback />}>
            <Suspense fallback={<QueenSculpturalFallback />}>
              <LazyHeroQueenCanvas onWebGLError={() => setWebglFailed(true)} />
            </Suspense>
          </WebGLErrorBoundary>
        )}
      </div>

      <div className="hero-queen-stage__footer">
        <span className="hero-queen-stage__caption">
          1. e4 — Clarity of structure, precision in execution.
        </span>
        <button
          type="button"
          className="hero-queen-stage__board-btn"
          onClick={onOpenBoard}
        >
          <span>Royal Board</span>
          <span className="chess-glyph" aria-hidden="true">
            ♕&#xFE0E;
          </span>
        </button>
      </div>
    </motion.div>
  );
}
