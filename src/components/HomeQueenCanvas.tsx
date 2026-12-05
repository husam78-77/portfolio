import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface HomeQueenCanvasProps {
  onLoadError?: () => void;
}

/**
 * Re-grades the supplied white-and-gold marble baseColor texture into dark
 * obsidian / black marble with subtle smoked-lavender metallic accents while
 * preserving 100% of the model's original UV mapping and marble veining.
 */
function regradeToObsidianMarble(
  sourceTexture: THREE.Texture
): THREE.CanvasTexture | null {
  const image = sourceTexture.image as HTMLImageElement | ImageBitmap | undefined;
  if (!image || !('width' in image) || !image.width || !image.height) {
    return null;
  }

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.drawImage(image, 0, 0, size, size);
  const imgData = ctx.getImageData(0, 0, size, size);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    if (r > b + 35 && g > b + 15 && sat > 0.25) {
      // Original gold trim -> refined brushed violet-champagne metallic accent
      const sheen = 0.55 + lum * 0.45;
      data[i] = Math.min(255, Math.round(142 * sheen));
      data[i + 1] = Math.min(255, Math.round(122 * sheen));
      data[i + 2] = Math.min(255, Math.round(188 * sheen));
    } else if (g > r + 8 && g > b + 12 && lum < 0.35) {
      // Original green felt base -> dark obsidian violet
      data[i] = 20;
      data[i + 1] = 17;
      data[i + 2] = 28;
    } else {
      // Original white marble -> rich obsidian black marble with visible lavender-silver veins
      const veinStrength = Math.pow(Math.max(0, 1 - lum), 1.45);
      data[i] = Math.min(255, Math.round(28 + veinStrength * 145));
      data[i + 1] = Math.min(255, Math.round(24 + veinStrength * 132));
      data[i + 2] = Math.min(255, Math.round(42 + veinStrength * 195));
    }
  }

  ctx.putImageData(imgData, 0, 0);

  const regraded = new THREE.CanvasTexture(canvas);
  regraded.flipY = sourceTexture.flipY;
  regraded.wrapS = sourceTexture.wrapS;
  regraded.wrapT = sourceTexture.wrapT;
  regraded.colorSpace = THREE.SRGBColorSpace;
  regraded.needsUpdate = true;
  return regraded;
}

/**
 * Dark studio environment reflections with ivory overhead softbox and
 * royal purple / soft lavender rim strips.
 */
function createRoyalStudioEnvironment(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#09080d');

  const topKey = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: '#ece6da', side: THREE.DoubleSide })
  );
  topKey.position.set(-2.5, 9, 4);
  topKey.rotation.x = Math.PI / 2;
  envScene.add(topKey);

  const rightPurpleRim = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 18),
    new THREE.MeshBasicMaterial({ color: '#8b5cf6', side: THREE.DoubleSide })
  );
  rightPurpleRim.position.set(8.5, 2.5, -4.5);
  rightPurpleRim.lookAt(0, 1.5, 0);
  envScene.add(rightPurpleRim);

  const leftLavenderRim = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 16),
    new THREE.MeshBasicMaterial({ color: '#c4b5fd', side: THREE.DoubleSide })
  );
  leftLavenderRim.position.set(-8.5, 3, -3.5);
  leftLavenderRim.lookAt(0, 1.5, 0);
  envScene.add(leftLavenderRim);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();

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

export default function HomeQueenCanvas({ onLoadError }: HomeQueenCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onLoadError?.();
      return;
    }

    const isMobile = () => window.innerWidth < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2));
    renderer.setSize(
      Math.max(container.clientWidth, 1),
      Math.max(container.clientHeight, 1)
    );
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      32,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      35
    );
    camera.position.set(0, 0.25, 6.2);
    camera.lookAt(0, 0, 0);

    const envRT = createRoyalStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    // Atmospheric Dark Obsidian + Subtle Royal Purple Rim Lighting
    const ambient = new THREE.AmbientLight('#ddd6f3', 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#f7f3ea', 2.5);
    keyLight.position.set(-4.0, 5.6, 5.0);
    scene.add(keyLight);

    const frontFill = new THREE.DirectionalLight('#a78bfa', 0.9);
    frontFill.position.set(3.2, 1.2, 5.2);
    scene.add(frontFill);

    const purpleRim = new THREE.SpotLight(
      '#9333ea',
      58,
      26,
      Math.PI / 2.6,
      0.75,
      1.2
    );
    purpleRim.position.set(4.4, 3.6, -3.4);
    scene.add(purpleRim);

    const lavenderBackRim = new THREE.PointLight('#c4b5fd', 22, 18, 1.35);
    lavenderBackRim.position.set(-3.6, 3.0, -3.4);
    scene.add(lavenderBackRim);

    const lowerVioletGlow = new THREE.PointLight('#7c3aed', 14, 14, 1.5);
    lowerVioletGlow.position.set(0.6, -2.5, 2.8);
    scene.add(lowerVioletGlow);

    // Fixed soft lavender studio accent light to highlight marble curves as it rotates
    const accentLight = new THREE.PointLight('#d8b4fe', 20, 15, 1.35);
    accentLight.position.set(-1.6, 1.2, 3.8);
    scene.add(accentLight);

    // Pivot group for gentle floating and slow self-rotation
    const pivotRig = new THREE.Group();
    const spinGroup = new THREE.Group();
    pivotRig.add(spinGroup);
    scene.add(pivotRig);

    const createdTextures: THREE.Texture[] = [];
    const createdMaterials: THREE.Material[] = [];

    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    const reducedMotionMedia = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    let prefersReducedMotion = reducedMotionMedia.matches;

    const renderFrame = () => {
      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderFrame();
        return;
      }
      if (!rafId && isVisible && !disposed) {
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

    function animate(now: number) {
      if (disposed || !isVisible || prefersReducedMotion) {
        rafId = 0;
        return;
      }

      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += delta;

      const mobile = isMobile();

      // Slow, continuous self-rotation around its vertical axis
      spinGroup.rotation.y += delta * (mobile ? 0.18 : 0.28);

      // Gentle atmospheric vertical float
      const floatAmp = mobile ? 0.03 : 0.055;
      pivotRig.position.y = Math.sin(elapsed * 0.9) * floatAmp;

      renderFrame();
      rafId = window.requestAnimationFrame(animate);
    }

    // Load the supplied glTF 3D Chess Queen model
    const loader = new GLTFLoader();
    loader.load(
      '/models/queen/scene.gltf',
      (gltf) => {
        if (disposed) return;

        const model = gltf.scene;
        model.traverse((node) => {
          if (node instanceof THREE.Mesh) {
            const origMat = Array.isArray(node.material)
              ? node.material[0]
              : node.material;

            if (origMat instanceof THREE.MeshStandardMaterial) {
              const obsidianMap = origMat.map
                ? regradeToObsidianMarble(origMat.map)
                : null;
              if (obsidianMap) createdTextures.push(obsidianMap);

              const obsidianMaterial = new THREE.MeshPhysicalMaterial({
                color: new THREE.Color('#ffffff'),
                map: obsidianMap ?? origMat.map,
                normalMap: origMat.normalMap,
                normalScale: new THREE.Vector2(0.95, 0.95),
                roughnessMap: origMat.roughnessMap,
                metalnessMap: origMat.metalnessMap,
                roughness: 0.24,
                metalness: 0.42,
                clearcoat: 1.0,
                clearcoatRoughness: 0.12,
                reflectivity: 0.96,
                envMapIntensity: 1.9,
              });

              createdMaterials.push(obsidianMaterial);
              node.material = obsidianMaterial;
            }
          }
        });

        // Normalize scale & center cleanly inside the atmospheric stage
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const targetHeight = 2.95;
        const scale = targetHeight / maxDim;

        model.scale.setScalar(scale);
        model.position.set(
          -center.x * scale,
          -center.y * scale,
          -center.z * scale
        );

        spinGroup.add(model);
        spinGroup.rotation.y = 0.55;
        pivotRig.rotation.x = 0.06;

        renderFrame();
        startLoop();
      },
      undefined,
      () => {
        if (!disposed) {
          onLoadError?.();
        }
      }
    );

    const handleVisibilityChange = () => {
      isVisible = document.visibilityState === 'visible';
      if (isVisible) startLoop();
      else stopLoop();
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        stopLoop();
        renderFrame();
      } else {
        startLoop();
      }
    };
    reducedMotionMedia.addEventListener('change', handleReducedMotionChange);

    let resizeRaf = 0;
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width === 0 || height === 0) return;
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2)
        );
        renderer.setSize(width, height, false);
        renderFrame();
      });
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible =
          Boolean(entry?.isIntersecting) && document.visibilityState === 'visible';
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      disposed = true;
      stopLoop();
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionMedia.removeEventListener('change', handleReducedMotionChange);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
      createdTextures.forEach((t) => t.dispose());
      createdMaterials.forEach((m) => m.dispose());
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onLoadError]);

  return <div ref={containerRef} className="hero-queen-bg__canvas" />;
}
