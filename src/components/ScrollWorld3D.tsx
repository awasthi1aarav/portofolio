import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface ScrollWorld3DProps {
  accentHex: number;
}

type QualityTier = 'high' | 'medium' | 'low';

interface NavigatorPerf extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

function detectQualityTier(): QualityTier {
  if (typeof window === 'undefined') return 'medium';
  const nav = navigator as NavigatorPerf;
  const mem = nav.deviceMemory ?? 8;
  const cores = nav.hardwareConcurrency ?? 8;
  const saveData = Boolean(nav.connection?.saveData);
  const isSmallScreen = window.innerWidth <= 768;

  if (saveData || mem <= 4 || cores <= 4) {
    return 'low';
  }
  if (isSmallScreen || mem <= 6 || cores <= 6) {
    return 'medium';
  }
  return 'high';
}

const TERRAIN_VERT = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  varying float vElev;
  varying float vDist;
  void main() {
    vec3 pos = position;
    float zShift = pos.z + uScroll * 20.0;
    float d = length(pos.xz);
    float wave = sin(pos.x * 0.42 + uTime * 0.52) * cos(zShift * 0.36 + uTime * 0.38) * 0.52;
    float ripple = sin(d * 0.58 - uTime * 1.05 + uScroll * 7.5) * 0.16;
    float mousePull = exp(-length(pos.xz - uMouse * 4.5) * 0.28) * 0.48;
    pos.y += wave + ripple + mousePull;
    vElev = pos.y;
    vDist = d;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const TERRAIN_FRAG = `
  uniform vec3 uColor;
  varying float vElev;
  varying float vDist;
  void main() {
    float fade = smoothstep(25.0, 2.0, vDist);
    float glow = 0.35 + clamp((vElev + 0.52) * 0.65, 0.0, 0.85);
    gl_FragColor = vec4(uColor * glow, fade * 0.52);
  }
`;

/**
 * Low-end-friendly, portrait-aware scroll-driven 3D WebGL backdrop.
 * - Automatic 3-tier hardware profiling (high / medium / low)
 * - Live FPS watchdog with adaptive DPR auto-degrade
 * - Chapter-based camera waypoints synced smoothly to scroll progress
 * - Zero PMREM / RoomEnvironment cost on low & medium tiers
 */
export const ScrollWorld3D: React.FC<ScrollWorld3DProps> = ({ accentHex }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const colorSetterRef = useRef<((hex: number) => void) | null>(null);

  useEffect(() => {
    colorSetterRef.current?.(accentHex);
  }, [accentHex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const tier = detectQualityTier();
    const profile = {
      high: { maxDpr: 2.0, segs: 52, stars: 900, antialias: true, targetFps: 60, useEnv: true },
      medium: { maxDpr: 1.5, segs: 34, stars: 400, antialias: false, targetFps: 60, useEnv: false },
      low: { maxDpr: 1.0, segs: 22, stars: 180, antialias: false, targetFps: 30, useEnv: false },
    }[tier];

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: profile.antialias,
        alpha: true,
        powerPreference: tier === 'low' ? 'low-power' : 'high-performance',
        stencil: false,
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();

    // Only allocate PMREM RoomEnvironment on high-tier GPUs (saves ~15MB VRAM & startup jank on budget phones)
    let pmrem: THREE.PMREMGenerator | null = null;
    let envTex: THREE.Texture | null = null;
    if (profile.useEnv) {
      pmrem = new THREE.PMREMGenerator(renderer);
      envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
    }

    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 110);
    camera.position.set(0, 1.8, 7.6);

    const ambient = new THREE.AmbientLight(0xffffff, profile.useEnv ? 0.45 : 0.72);
    const keyLight = new THREE.DirectionalLight(0xffffff, profile.useEnv ? 1.55 : 1.85);
    keyLight.position.set(4, 6, 5);
    const rimLight = new THREE.DirectionalLight(accentHex, profile.useEnv ? 0.8 : 1.3);
    rimLight.position.set(-4, 2, -3);
    scene.add(ambient, keyLight, rimLight);

    // 1. Glowing GLSL Wireframe Horizon Terrain (vertex-shader displaced for minimal fragment cost)
    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color(accentHex) },
    };

    const terrainGeo = new THREE.PlaneGeometry(44, 44, profile.segs, profile.segs);
    terrainGeo.rotateX(-Math.PI / 2);
    const terrainMat = new THREE.ShaderMaterial({
      vertexShader: TERRAIN_VERT,
      fragmentShader: TERRAIN_FRAG,
      uniforms,
      wireframe: true,
      transparent: true,
      depthWrite: false,
    });
    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.position.y = -2.25;
    scene.add(terrain);

    // 2. Scroll-Driven Chrome & Accent Gyro Sculpture (material tiered by hardware capability)
    const sculpture = new THREE.Group();
    const coreMat: THREE.Material =
      tier === 'high'
        ? new THREE.MeshPhysicalMaterial({
            color: 0xe4e8f0,
            metalness: 0.92,
            roughness: 0.1,
            clearcoat: 0.9,
            iridescence: 0.45,
          })
        : tier === 'medium'
          ? new THREE.MeshStandardMaterial({
              color: 0xd4dce8,
              metalness: 0.78,
              roughness: 0.24,
            })
          : new THREE.MeshLambertMaterial({
              color: 0xcbd5e1,
            });

    const wireMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const ringMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 1.5,
      roughness: 0.25,
    });

    const icoDetail = tier === 'low' ? 1 : 2;
    const torusSegs = tier === 'low' ? 40 : tier === 'medium' ? 60 : 88;

    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, icoDetail), coreMat);
    const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.46, 1), wireMat);
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.018, 8, torusSegs), coreMat);
    ringA.rotation.x = Math.PI / 2.5;
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.58, 0.013, 8, torusSegs), ringMat);
    ringB.rotation.x = -Math.PI / 3;
    ringB.rotation.y = 0.5;

    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const sat1 = new THREE.Mesh(satGeo, ringMat);
    const sat2 = new THREE.Mesh(satGeo, ringMat);
    const sat3 = new THREE.Mesh(satGeo, coreMat);
    sculpture.add(core, cage, ringA, ringB, sat1, sat2, sat3);
    sculpture.position.set(0, 0.35, -1.2);
    scene.add(sculpture);

    colorSetterRef.current = (hex: number) => {
      uniforms.uColor.value.setHex(hex);
      rimLight.color.setHex(hex);
      wireMat.color.setHex(hex);
      ringMat.color.setHex(hex);
      ringMat.emissive.setHex(hex);
    };

    // 3. GPU Starfield
    const pts = new Float32Array(profile.stars * 3);
    for (let i = 0; i < profile.stars; i++) {
      pts[i * 3] = (Math.random() - 0.5) * 34;
      pts[i * 3 + 1] = (Math.random() - 0.3) * 16;
      pts[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xfafafa,
      size: tier === 'low' ? 0.065 : 0.05,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    let currentDpr = Math.min(window.devicePixelRatio || 1, profile.maxDpr);
    let targetFps = profile.targetFps;
    let targetScroll = 0;
    let smoothScroll = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let isPortrait = window.innerWidth < window.innerHeight;
    let contextLost = false;

    const applySize = () => {
      const w = Math.max(300, window.innerWidth);
      const h = Math.max(300, window.innerHeight);
      isPortrait = w / h < 0.95;

      renderer.setPixelRatio(currentDpr);
      renderer.setSize(w, h, false);

      camera.fov = isPortrait ? 54 : 46;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const s = isPortrait ? 0.65 : w < 1024 ? 0.84 : 1.0;
      sculpture.scale.setScalar(s);
    };

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / max));
    };
    const onPointer = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
      applySize();
    };

    applySize();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', applySize);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let hidden = document.hidden;
    const onVis = () => {
      hidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVis);

    // Live FPS watchdog (auto-degrades DPR & frame cap if a device drops below 42fps)
    let lastRenderTime = 0;
    let watchdogFrames = 0;
    let watchdogAccumMs = 0;
    let downgraded = false;

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (hidden || contextLost) return;

      const minFrameMs = 1000 / targetFps;
      const elapsed = now - lastRenderTime;
      if (lastRenderTime !== 0 && elapsed < minFrameMs * 0.92) {
        return;
      }

      // Track real FPS during the first few seconds to protect low-end GPUs
      if (lastRenderTime !== 0 && !downgraded && elapsed < 500) {
        watchdogFrames += 1;
        watchdogAccumMs += elapsed;
        if (watchdogFrames >= 30) {
          const avgFps = (watchdogFrames * 1000) / Math.max(1, watchdogAccumMs);
          if (avgFps < 42) {
            downgraded = true;
            currentDpr = Math.min(currentDpr, 1.0);
            targetFps = 30;
            applySize();
          }
          watchdogFrames = 0;
          watchdogAccumMs = 0;
        }
      }
      lastRenderTime = now;

      const t = now * 0.001;
      smoothScroll += (targetScroll - smoothScroll) * 0.08;
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      uniforms.uTime.value = reduced ? 0 : t;
      uniforms.uScroll.value = smoothScroll;
      uniforms.uMouse.value.set(mouseX, -mouseY);

      const orbitT = reduced ? 0 : t;
      sat1.position.set(
        Math.cos(orbitT * 0.7) * 2.12,
        Math.sin(orbitT * 0.7) * 0.72,
        Math.sin(orbitT * 0.7) * 2.12
      );
      sat2.position.set(
        Math.cos(-orbitT * 0.52 + 2.1) * 2.58,
        Math.cos(orbitT * 0.52) * 1.1,
        Math.sin(-orbitT * 0.52 + 2.1) * 2.58
      );
      sat3.position.set(
        Math.sin(orbitT * 0.4) * 1.7,
        Math.cos(orbitT * 0.4) * 1.7,
        Math.cos(orbitT * 0.4) * 0.85
      );

      // Chapter-based scroll choreography (Hero -> About -> Highlights -> Projects -> Contact)
      const swayAmp = isPortrait ? 0.5 : 2.05;
      sculpture.rotation.y = smoothScroll * Math.PI * 4.2 + (reduced ? 0 : t * 0.22) + mouseX * 0.38;
      sculpture.rotation.x = smoothScroll * Math.PI * 1.4 + mouseY * 0.24;
      sculpture.position.x = Math.sin(smoothScroll * Math.PI * 2.5) * swayAmp;
      sculpture.position.y = (isPortrait ? 0.52 : 0.42) - smoothScroll * 0.65;

      const baseZ = isPortrait ? 9.2 : 7.4;
      camera.position.x = mouseX * (isPortrait ? 0.28 : 0.62) + Math.sin(smoothScroll * Math.PI * 2) * (isPortrait ? 0.15 : 0.45);
      camera.position.y = 2.0 - smoothScroll * 0.9 + mouseY * 0.25;
      camera.position.z = baseZ - Math.sin(smoothScroll * Math.PI) * 1.45;
      camera.lookAt(0, -0.2, -1.0);

      stars.rotation.y = smoothScroll * 1.5 + (reduced ? 0 : t * 0.014);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', applySize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      document.removeEventListener('visibilitychange', onVis);
      envTex?.dispose();
      pmrem?.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="scroll3d-backdrop" aria-hidden="true" />;
};

export default ScrollWorld3D;
