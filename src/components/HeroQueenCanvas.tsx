import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroQueenCanvasProps {
  onWebGLError?: () => void;
}

/**
 * Generates procedural Nero Marquina black marble albedo & roughness maps
 * with delicate smoky ivory and faint sage-mineral veining.
 */
function createBlackMarbleTextures() {
  const size = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  if (ctx && rCtx) {
    // Deep obsidian charcoal base
    ctx.fillStyle = '#151716';
    ctx.fillRect(0, 0, size, size);

    // Base smooth roughness (~0.24)
    rCtx.fillStyle = 'rgb(62, 62, 62)';
    rCtx.fillRect(0, 0, size, size);

    // Soft mineral tonal clouds
    for (let i = 0; i < 36; i++) {
      const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * size;
      const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * size;
      const radius = 48 + (i % 7) * 26;
      const grad = ctx.createRadialGradient(x, y, 4, x, y, radius);
      const isSageHint = i % 5 === 0;
      grad.addColorStop(
        0,
        isSageHint
          ? 'rgba(166, 196, 154, 0.045)'
          : 'rgba(234, 230, 218, 0.038)'
      );
      grad.addColorStop(1, 'rgba(21, 23, 22, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }

    // Organic fine marble veins
    const drawVein = (
      startX: number,
      startY: number,
      angle: number,
      steps: number,
      width: number,
      color: string,
      roughColor: string,
      seed: number
    ) => {
      let x = startX;
      let y = startY;
      let a = angle;

      ctx.beginPath();
      ctx.moveTo(x, y);
      rCtx.beginPath();
      rCtx.moveTo(x, y);

      for (let s = 0; s < steps; s++) {
        a += Math.sin(s * 0.27 + seed) * 0.16 + Math.cos(s * 0.13 + seed * 2) * 0.09;
        x += Math.cos(a) * 7.2;
        y += Math.sin(a) * 7.2;
        ctx.lineTo(x, y);
        rCtx.lineTo(x, y);
      }

      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.stroke();

      rCtx.strokeStyle = roughColor;
      rCtx.lineWidth = width * 1.4;
      rCtx.lineCap = 'round';
      rCtx.stroke();
    };

    for (let v = 0; v < 22; v++) {
      const sx = ((v * 73) % size) - 40;
      const sy = ((v * 131) % size) - 40;
      const ang = 0.45 + (v % 4) * 0.35;
      const isSageVein = v % 4 === 0;
      drawVein(
        sx,
        sy,
        ang,
        70,
        v % 3 === 0 ? 1.55 : 0.75,
        isSageVein
          ? 'rgba(166, 196, 154, 0.15)'
          : 'rgba(234, 230, 218, 0.14)',
        'rgb(96, 96, 96)',
        v * 1.93
      );
    }
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.repeat.set(2, 2);
  colorMap.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);

  return { colorMap, roughnessMap };
}

/**
 * Builds a minimal virtual photography studio environment map for crisp
 * dark-marble reflections and subtle sage-green edge highlights.
 */
function createStudioEnvironment(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#0c0d0c');

  // Overhead warm-ivory editorial softbox
  const topBox = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: '#ece7da', side: THREE.DoubleSide })
  );
  topBox.position.set(-2, 9, 3);
  topBox.rotation.x = Math.PI / 2;
  envScene.add(topBox);

  // Left architectural ivory strip reflector
  const leftStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 16),
    new THREE.MeshBasicMaterial({ color: '#d8d3c5', side: THREE.DoubleSide })
  );
  leftStrip.position.set(-9, 2, 4);
  leftStrip.lookAt(0, 2, 0);
  envScene.add(leftStrip);

  // Back-right signature sage green rim softbox
  const sageRimStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 16),
    new THREE.MeshBasicMaterial({ color: '#a6c49a', side: THREE.DoubleSide })
  );
  sageRimStrip.position.set(8.5, 3, -5.5);
  sageRimStrip.lookAt(0, 2, 0);
  envScene.add(sageRimStrip);

  // Subtle front-right low muted fill reflector
  const rightFill = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 10),
    new THREE.MeshBasicMaterial({ color: '#454a46', side: THREE.DoubleSide })
  );
  rightFill.position.set(8, 0, 7);
  rightFill.lookAt(0, 1.5, 0);
  envScene.add(rightFill);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();

  // Dispose temporary env geometries/materials
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material.dispose();
      }
    }
  });

  return envRT;
}

/**
 * Constructs a sculptural Staunton Chess Queen:
 * stepped plinth base, sweeping concave waist, collar moldings,
 * flared coronet bowl, 9 sculpted crown prongs with pearled tips,
 * central dome, and sovereign finial orb.
 */
function buildStauntonQueen(
  marbleMaterial: THREE.MeshPhysicalMaterial,
  metalAccentMaterial: THREE.MeshStandardMaterial
) {
  const queenGroup = new THREE.Group();

  // Refined Staunton Queen silhouette profile (radius, height)
  const profile: [number, number][] = [
    [0.0, 0.0],
    [1.02, 0.0],
    [1.06, 0.05],
    [1.06, 0.16],
    [0.98, 0.24],
    [0.99, 0.3],
    [0.88, 0.4],
    [0.74, 0.56],
    [0.72, 0.64],
    [0.79, 0.72],
    [0.76, 0.8],
    [0.64, 0.9],
    [0.54, 1.28],
    [0.44, 1.76],
    [0.37, 2.25],
    [0.35, 2.55],
    // Sculpted neck collar
    [0.55, 2.66],
    [0.62, 2.75],
    [0.58, 2.84],
    [0.44, 2.91],
    [0.46, 2.98],
    [0.39, 3.06],
    // Flaring coronet cup
    [0.46, 3.24],
    [0.58, 3.44],
    [0.69, 3.62],
    [0.73, 3.72],
    [0.66, 3.76],
    [0.58, 3.68],
    [0.5, 3.56],
    [0.0, 3.56],
  ];

  const lathePoints = profile.map(([r, y]) => new THREE.Vector2(r, y));
  const bodyGeometry = new THREE.LatheGeometry(lathePoints, 72);
  bodyGeometry.computeVertexNormals();

  const bodyMesh = new THREE.Mesh(bodyGeometry, marbleMaterial);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  queenGroup.add(bodyMesh);

  // Ultra-subtle metallic sage-tinted collar inlay rings
  const collarRingGeo = new THREE.TorusGeometry(0.455, 0.014, 16, 64);
  const collarRing = new THREE.Mesh(collarRingGeo, metalAccentMaterial);
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.y = 2.94;
  queenGroup.add(collarRing);

  const baseInlayGeo = new THREE.TorusGeometry(0.96, 0.012, 16, 64);
  const baseInlay = new THREE.Mesh(baseInlayGeo, metalAccentMaterial);
  baseInlay.rotation.x = Math.PI / 2;
  baseInlay.position.y = 0.28;
  queenGroup.add(baseInlay);

  // Sculpted 9-point coronet crown + pearled tips
  const prongCount = 9;
  const prongGeo = new THREE.ConeGeometry(0.115, 0.36, 16);
  const pearlGeo = new THREE.SphereGeometry(0.068, 24, 24);

  for (let i = 0; i < prongCount; i++) {
    const theta = (i / prongCount) * Math.PI * 2;
    const radius = 0.65;

    const prongHolder = new THREE.Group();
    prongHolder.position.set(
      Math.cos(theta) * radius,
      3.72,
      Math.sin(theta) * radius
    );
    prongHolder.rotation.y = -theta;
    prongHolder.rotation.z = -0.22;

    const prong = new THREE.Mesh(prongGeo, marbleMaterial);
    prong.position.y = 0.14;
    prong.castShadow = true;
    prongHolder.add(prong);

    const pearl = new THREE.Mesh(pearlGeo, marbleMaterial);
    pearl.position.y = 0.34;
    pearl.castShadow = true;
    prongHolder.add(pearl);

    queenGroup.add(prongHolder);
  }

  // Central domed cushion inside the coronet
  const domeGeo = new THREE.SphereGeometry(
    0.47,
    40,
    24,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.56
  );
  const dome = new THREE.Mesh(domeGeo, marbleMaterial);
  dome.position.y = 3.52;
  dome.scale.set(1, 0.86, 1);
  dome.castShadow = true;
  queenGroup.add(dome);

  // Delicate finial collar + sovereign orb
  const finialStemGeo = new THREE.CylinderGeometry(0.065, 0.09, 0.12, 24);
  const finialStem = new THREE.Mesh(finialStemGeo, metalAccentMaterial);
  finialStem.position.y = 3.96;
  queenGroup.add(finialStem);

  const finialOrbGeo = new THREE.SphereGeometry(0.155, 32, 32);
  const finialOrb = new THREE.Mesh(finialOrbGeo, marbleMaterial);
  finialOrb.position.y = 4.14;
  finialOrb.castShadow = true;
  queenGroup.add(finialOrb);

  // Center vertically around origin for balanced floating & parallax tilt
  queenGroup.position.y = -2.05;

  return queenGroup;
}

export default function HeroQueenCanvas({ onWebGLError }: HeroQueenCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLError?.();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      40
    );
    camera.position.set(0, 0.55, 8.6);
    camera.lookAt(0, 0.02, 0);

    // Studio environment reflections
    const envRT = createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    // Materials
    const { colorMap, roughnessMap } = createBlackMarbleTextures();

    const marbleMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1c1e1d'),
      map: colorMap,
      roughnessMap,
      roughness: 0.24,
      metalness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.11,
      reflectivity: 0.92,
      envMapIntensity: 1.55,
    });

    const metalAccentMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#97b38c'),
      metalness: 0.82,
      roughness: 0.28,
      envMapIntensity: 1.4,
    });

    // Pivot group for gentle floating + mouse parallax
    const rigGroup = new THREE.Group();
    const queen = buildStauntonQueen(marbleMaterial, metalAccentMaterial);
    rigGroup.add(queen);
    scene.add(rigGroup);

    // Subtle dark architectural shadow plane beneath the floating Queen
    const shadowPlaneGeo = new THREE.CircleGeometry(2.35, 48);
    const shadowPlaneMat = new THREE.ShadowMaterial({
      color: 0x000000,
      opacity: 0.44,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.32;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Subtle architectural pedestal ring on the studio floor
    const floorRingGeo = new THREE.RingGeometry(1.24, 1.27, 64);
    const floorRingMat = new THREE.MeshBasicMaterial({
      color: '#a6c49a',
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -2.31;
    scene.add(floorRing);

    // Cinematic Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight('#dcd7ca', 0.35);
    scene.add(ambientLight);

    // Key light: warm editorial ivory from front-left-top
    const keyLight = new THREE.DirectionalLight('#f4efe2', 2.4);
    keyLight.position.set(-4.5, 6.2, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -3.2;
    keyLight.shadow.camera.right = 3.2;
    keyLight.shadow.camera.top = 3.6;
    keyLight.shadow.camera.bottom = -3.6;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    // Subtle cool-charcoal fill from lower-left
    const fillLight = new THREE.DirectionalLight('#9aa39d', 0.65);
    fillLight.position.set(-5.0, -1.5, 3.0);
    scene.add(fillLight);

    // Signature muted sage green rim light sculpting the silhouette
    const sageRimLight = new THREE.SpotLight('#a6c49a', 34, 24, Math.PI / 3.4, 0.72, 1.4);
    sageRimLight.position.set(4.8, 3.6, -4.4);
    sageRimLight.target.position.set(0, 0.2, 0);
    scene.add(sageRimLight);
    scene.add(sageRimLight.target);

    // Secondary crisp ivory hair-light on crown edge
    const crownRimLight = new THREE.PointLight('#eae6da', 7.5, 16, 1.6);
    crownRimLight.position.set(-2.4, 4.2, -3.8);
    scene.add(crownRimLight);

    // Motion & Parallax State
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    // Slight poised initial angle for instant sculptural appeal
    queen.rotation.y = 0.45;
    rigGroup.rotation.x = 0.05;

    const renderFrame = () => {
      renderer.render(scene, camera);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const animate = (now: number) => {
      if (!isVisible || prefersReducedMotion) {
        rafId = 0;
        return;
      }

      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += delta;

      // Smooth pointer parallax easing
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.045;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.045;

      // Slow, deliberate sculptural rotation
      queen.rotation.y += delta * 0.28;

      // Gentle vertical levitation
      rigGroup.position.y = Math.sin(elapsed * 1.15) * 0.085;

      // Subtle mouse-follow tilt (never dizzying)
      rigGroup.rotation.y = pointerCurrent.x * 0.24;
      rigGroup.rotation.x = 0.05 + pointerCurrent.y * 0.1;

      // Subtle breathing halo on floor ring synchronized with float
      const scale = 1 - Math.sin(elapsed * 1.15) * 0.03;
      floorRing.scale.set(scale, scale, 1);

      renderFrame();
      rafId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderFrame();
        return;
      }
      if (!rafId && isVisible) {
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

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        stopLoop();
        rigGroup.position.y = 0;
        rigGroup.rotation.set(0.05, 0, 0);
        renderFrame();
      } else {
        startLoop();
      }
    };

    const handleVisibilityChange = () => {
      isVisible = document.visibilityState === 'visible';
      if (isVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    let resizeRafId = 0;
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width === 0 || height === 0) return;
      if (resizeRafId) window.cancelAnimationFrame(resizeRafId);
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
        renderFrame();
      });
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting) && document.visibilityState === 'visible';
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    // Render initial studio frame immediately & start animation if allowed
    renderFrame();
    startLoop();

    return () => {
      stopLoop();
      if (resizeRafId) window.cancelAnimationFrame(resizeRafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
      marbleMaterial.dispose();
      metalAccentMaterial.dispose();
      shadowPlaneMat.dispose();
      floorRingMat.dispose();
      colorMap.dispose();
      roughnessMap.dispose();
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLError]);

  return (
    <div
      ref={containerRef}
      className="hero-queen-stage__canvas-wrap"
      aria-label="Interactive 3D black marble chess Queen sculpture"
      role="img"
    />
  );
}
