import { Component, lazy, Suspense, useState, type ReactNode } from 'react';

const LazyHomeQueenCanvas = lazy(() => import('./HomeQueenCanvas'));

class QueenBgErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Atmospheric 3D Queen Background — Home Page Hero Only.
 * Renders cleanly behind all Hero text, buttons, and portrait elements
 * with pointer-events disabled so it never obstructs interaction.
 */
export function HeroQueenBackdrop() {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <div className="hero-queen-bg" aria-hidden="true">
      <div className="hero-queen-bg__glow" />
      <div className="hero-queen-bg__stage">
        <QueenBgErrorBoundary>
          <Suspense fallback={null}>
            <LazyHomeQueenCanvas onLoadError={() => setFailed(true)} />
          </Suspense>
        </QueenBgErrorBoundary>
      </div>
    </div>
  );
}
