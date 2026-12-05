import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ParticleBackgroundProps {
  onWebGLError?: () => void;
}

const VERTEX_SHADER = `
  attribute float aScale;
  attribute float aAlpha;
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReducedMotion;

  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec3 pos = position;
    if (uReducedMotion < 0.5) {
      float driftY = mod(pos.y + uTime * (0.045 + aScale * 0.018) + 6.0, 12.0) - 6.0;
      pos.y = driftY;
      pos.x += sin(uTime * 0.24 + aPhase) * 0.14;
      pos.z += cos(uTime * 0.19 + aPhase * 1.3) * 0.1;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthScale = 16.0 / max(-mvPosition.z, 1.0);
    gl_PointSize = aScale * depthScale * uPixelRatio;

    float pulse = uReducedMotion < 0.5
      ? (0.78 + 0.22 * sin(uTime * 0.8 + aPhase))
      : 0.9;
    vAlpha = aAlpha * pulse;
    vColor = aColor;
  }
`;

const FRAGMENT_SHADER = `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    if (dist > 0.5) discard;

    float core = smoothstep(0.5, 0.04, dist);
    float alpha = pow(core, 1.85) * vAlpha;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

export default function ParticleBackground({
  onWebGLError,
}: ParticleBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      onWebGLError?.();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      40
    );
    camera.position.set(0, 0, 10.5);

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 56 : 120;

    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const alphas = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#c4b5fd'), // soft lavender
      new THREE.Color('#a78bfa'), // lilac
      new THREE.Color('#8b5cf6'), // royal violet
      new THREE.Color('#6d28d9'), // deep purple
      new THREE.Color('#f3efe6'), // warm ivory dust mote
    ];

    // Deterministic seeded distribution for consistent balanced composition
    const rand = (seed: number) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    for (let i = 0; i < count; i++) {
      const r1 = rand(i * 3 + 1);
      const r2 = rand(i * 3 + 2);
      const r3 = rand(i * 3 + 3);
      const r4 = rand(i * 3 + 4);

      const spreadX = isMobile ? 10 : 18;
      positions[i * 3] = (r1 - 0.5) * spreadX;
      positions[i * 3 + 1] = (r2 - 0.5) * 12;
      // Depth layers from far (-6.5) to near (+3.2)
      positions[i * 3 + 2] = -6.5 + r3 * 9.7;

      const isNear = positions[i * 3 + 2] > 0.8;
      scales[i] = isNear ? 2.4 + r4 * 2.4 : 1.0 + r4 * 1.9;
      alphas[i] = isNear ? 0.24 + r4 * 0.22 : 0.14 + r4 * 0.22;
      phases[i] = r1 * Math.PI * 2;

      const colorIndex =
        r4 > 0.84 ? 4 : Math.floor(rand(i * 7 + 5) * 4);
      const col = palette[colorIndex];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uReducedMotion: { value: prefersReducedMotion ? 1.0 : 0.0 },
      },
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let rafId = 0;
    let isPageVisible = document.visibilityState === 'visible';
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = () => {
      renderer.render(scene, camera);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion || isMobile) return;
      pointerTarget.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const animate = (now: number) => {
      if (!isPageVisible || prefersReducedMotion) {
        rafId = 0;
        return;
      }

      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += delta;

      material.uniforms.uTime.value = elapsed;

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.032;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.032;

      camera.position.x = pointerCurrent.x * 0.42;
      camera.position.y = -pointerCurrent.y * 0.28;
      camera.lookAt(0, 0, 0);

      renderFrame();
      rafId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderFrame();
        return;
      }
      if (!rafId && isPageVisible) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibilityChange = () => {
      isPageVisible = document.visibilityState === 'visible';
      if (isPageVisible) startLoop();
      else stopLoop();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      material.uniforms.uReducedMotion.value = prefersReducedMotion ? 1.0 : 0.0;
      if (prefersReducedMotion) {
        stopLoop();
        camera.position.set(0, 0, 10.5);
        camera.lookAt(0, 0, 0);
        renderFrame();
      } else {
        startLoop();
      }
    };

    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const w = window.innerWidth;
        const h = Math.max(window.innerHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
        renderer.setPixelRatio(nextDpr);
        renderer.setSize(w, h);
        material.uniforms.uPixelRatio.value = nextDpr;
        renderFrame();
      }, 120);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    renderFrame();
    startLoop();

    return () => {
      stopLoop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLError]);

  return <div ref={containerRef} className="atmosphere-particles" />;
}
