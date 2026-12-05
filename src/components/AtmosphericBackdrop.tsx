import { Component, lazy, Suspense, useState, type ReactNode } from 'react';

const LazyParticleBackground = lazy(() => import('./ParticleBackground'));

class ParticleErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticParticleFallback() {
  return <div className="atmosphere-particles-fallback" />;
}

/**
 * Layered Atmospheric Background — Royal Purple Edition
 * Dark obsidian-charcoal base, subtle royal-purple & deep-violet lighting,
 * lazy-loaded 3D floating particle field (with static fallback), subtle
 * geometric texture, editorial grain, and quiet edge vignette.
 */
export function AtmosphericBackdrop() {
  const [webglFailed, setWebglFailed] = useState(false);

  return (
    <div className="atmosphere-root" aria-hidden="true">
      <div className="atmosphere-glow" />
      <div className="atmosphere-hairlines" />
      {webglFailed ? (
        <StaticParticleFallback />
      ) : (
        <ParticleErrorBoundary fallback={<StaticParticleFallback />}>
          <Suspense fallback={<StaticParticleFallback />}>
            <LazyParticleBackground onWebGLError={() => setWebglFailed(true)} />
          </Suspense>
        </ParticleErrorBoundary>
      )}
      <div className="atmosphere-grain" />
      <div className="atmosphere-vignette" />
    </div>
  );
}
