import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

type QualityTier = 'high' | 'medium' | 'low';

interface NavigatorPerf extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

function detectQualityTier(): QualityTier {
  if (typeof window === 'undefined') return 'medium';
  const nav = navigator as NavigatorPerf;
  const mem = nav.deviceMemory ?? 8;
  const cores = nav.hardwareConcurrency ?? 8;
  const saveData = Boolean(nav.connection?.saveData);
  const isSmallScreen = window.innerWidth <= 768;

  if (saveData || mem <= 4 || cores <= 4) return 'low';
  if (isSmallScreen || mem <= 6 || cores <= 6) return 'medium';
  return 'high';
}

/**
 * Dark Spatial Studio 3D Centerpiece:
 * A smooth, art-directed liquid-obsidian torus-knot sculpture with soft studio rim lights
 * and whisper-subtle floating dust motes. Automatically tiers quality for low-end devices
 * and adapts camera framing for mobile portrait screens.
 */
export const SpatialSculpture3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const tier = detectQualityTier();
    const profile = {
      high: { maxDpr: 2.0, tubular: 160, radial: 32, dust: 280, antialias: true, targetFps: 60, useEnv: true },
      medium: { maxDpr: 1.5, tubular: 96, radial: 20, dust: 160, antialias: false, targetFps: 60, useEnv: false },
      low: { maxDpr: 1.0, tubular: 64, radial: 14, dust: 80, antialias: false, targetFps: 30, useEnv: false },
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
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();

    let pmrem: THREE.PMREMGenerator | null = null;
    let envTex: THREE.Texture | null = null;
    if (profile.useEnv) {
      pmrem = new THREE.PMREMGenerator(renderer);
      envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
    }

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0, 6.2);

    // Refined 3-point studio lighting (silver key, ice-indigo rim, warm champagne edge)
    const ambient = new THREE.AmbientLight(0xdbe4ff, profile.useEnv ? 0.35 : 0.65);
    const keyLight = new THREE.DirectionalLight(0xf8fafc, profile.useEnv ? 1.8 : 2.1);
    keyLight.position.set(4, 5, 5);
    const coolRim = new THREE.DirectionalLight(0x93a8ff, 1.55);
    coolRim.position.set(-5, 2, -3);
    const warmEdge = new THREE.DirectionalLight(0xf5d0a9, 0.85);
    warmEdge.position.set(3, -4, -2);
    scene.add(ambient, keyLight, coolRim, warmEdge);

    // Sculptural Liquid-Obsidian Torus-Knot Monolith
    const rig = new THREE.Group();
    const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.32, profile.tubular, profile.radial, 2, 3);
    const knotMat: THREE.Material =
      tier === 'high'
        ? new THREE.MeshPhysicalMaterial({
            color: 0x161822,
            metalness: 0.92,
            roughness: 0.14,
            clearcoat: 1.0,
            clearcoatRoughness: 0.08,
            iridescence: 0.65,
            iridescenceIOR: 1.35,
          })
        : tier === 'medium'
          ? new THREE.MeshStandardMaterial({
              color: 0x1e2230,
              metalness: 0.84,
              roughness: 0.22,
            })
          : new THREE.MeshLambertMaterial({
              color: 0x262b3d,
            });

    const knot = new THREE.Mesh(knotGeo, knotMat);
    rig.add(knot);

    // Subtle hairline orbital halo ring
    const haloGeo = new THREE.TorusGeometry(2.15, 0.008, 8, tier === 'low' ? 48 : 96);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xa5b4fc,
      transparent: true,
      opacity: 0.26,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI / 2.6;
    halo.rotation.y = 0.35;
    rig.add(halo);

    scene.add(rig);

    // Subtle ambient studio dust motes
    const pts = new Float32Array(profile.dust * 3);
    for (let i = 0; i < profile.dust; i++) {
      pts[i * 3] = (Math.random() - 0.5) * 14;
      pts[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pts[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xe2e8f0,
      size: 0.028,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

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

      camera.fov = isPortrait ? 50 : 42;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      rig.scale.setScalar(isPortrait ? 0.68 : w < 1024 ? 0.85 : 1.0);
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

    let lastRenderTime = 0;
    let watchdogFrames = 0;
    let watchdogAccumMs = 0;
    let downgraded = false;

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (hidden || contextLost) return;

      const minFrameMs = 1000 / targetFps;
      const elapsed = now - lastRenderTime;
      if (lastRenderTime !== 0 && elapsed < minFrameMs * 0.92) return;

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
      smoothScroll += (targetScroll - smoothScroll) * 0.065;
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      const idleT = reduced ? 0 : t;

      // Graceful, studio-paced sculpture choreography across scroll chapters
      rig.rotation.y = idleT * 0.16 + smoothScroll * Math.PI * 2.4 + mouseX * 0.35;
      rig.rotation.x = Math.sin(idleT * 0.22) * 0.18 + smoothScroll * Math.PI * 0.9 + mouseY * 0.22;
      halo.rotation.z = idleT * 0.12 - smoothScroll * 2.0;

      // Desktop offsets sculpture softly to right in hero, then glides center-left on scroll
      const desktopX = 1.65 * Math.cos(smoothScroll * Math.PI * 1.4);
      const portraitX = 0.22 * Math.sin(smoothScroll * Math.PI * 2.0);
      rig.position.x = isPortrait ? portraitX : desktopX;
      rig.position.y = (isPortrait ? 0.65 : 0.12) - smoothScroll * 0.45 + Math.sin(idleT * 0.5) * 0.08;

      camera.position.x = mouseX * (isPortrait ? 0.18 : 0.35);
      camera.position.y = mouseY * 0.18;
      camera.position.z = (isPortrait ? 7.4 : 6.1) + Math.sin(smoothScroll * Math.PI) * 0.9;
      camera.lookAt(0, 0, 0);

      dust.rotation.y = idleT * 0.02 + smoothScroll * 0.5;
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

  return <canvas ref={canvasRef} className="spatial-canvas" aria-hidden="true" />;
};

export default SpatialSculpture3D;
