import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface ScrollWorld3DProps {
  accentHex: number;
}

const TERRAIN_VERT = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  varying float vElev;
  varying float vDist;
  void main() {
    vec3 pos = position;
    float zShift = pos.z + uScroll * 22.0;
    float d = length(pos.xz);
    float wave = sin(pos.x * 0.42 + uTime * 0.55) * cos(zShift * 0.36 + uTime * 0.4) * 0.55;
    float ripple = sin(d * 0.6 - uTime * 1.1 + uScroll * 8.0) * 0.18;
    float mousePull = exp(-length(pos.xz - uMouse * 5.0) * 0.28) * 0.55;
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
    float fade = smoothstep(26.0, 2.0, vDist);
    float glow = 0.35 + clamp((vElev + 0.55) * 0.65, 0.0, 0.85);
    gl_FragColor = vec4(uColor * glow, fade * 0.55);
  }
`;

/**
 * Scroll-driven, portrait-aware 3D WebGL backdrop (lazy-loaded in 3D Scroll mode).
 * Features glowing GLSL wireframe horizon, studio-lit chrome orbital centerpiece,
 * orbiting telemetry satellites, and GPU starfield synced to scroll + pointer.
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

    const isMobileInit = window.innerWidth <= 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isMobileInit,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 120);
    camera.position.set(0, 1.8, 7.6);

    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(4, 6, 5);
    const accentLight = new THREE.PointLight(accentHex, 11, 26);
    accentLight.position.set(-3, 2, 3);
    scene.add(ambient, keyLight, accentLight);

    // 1. Glowing GLSL Wireframe Horizon Terrain (adaptive segments for mobile GPU budget)
    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color(accentHex) },
    };

    const segs = isMobileInit ? 32 : 58;
    const terrainGeo = new THREE.PlaneGeometry(46, 46, segs, segs);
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

    // 2. Scroll-Driven Studio-Lit Chrome & Accent Gyro Sculpture + Orbital Satellites
    const sculpture = new THREE.Group();
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe4e8f0,
      metalness: 0.94,
      roughness: 0.09,
      clearcoat: 1.0,
      iridescence: 0.52,
    });
    const wireMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      wireframe: true,
      transparent: true,
      opacity: 0.36,
    });
    const ringMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 1.65,
      roughness: 0.2,
    });

    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.12, 2), chromeMat);
    const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.48, 1), wireMat);
    const ringA = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.018, 12, isMobileInit ? 64 : 96),
      chromeMat
    );
    ringA.rotation.x = Math.PI / 2.5;

    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(2.62, 0.013, 10, isMobileInit ? 64 : 96),
      ringMat
    );
    ringB.rotation.x = -Math.PI / 3;
    ringB.rotation.y = 0.5;

    // 3 glowing orbital satellite nodes
    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const sat1 = new THREE.Mesh(satGeo, ringMat);
    const sat2 = new THREE.Mesh(satGeo, ringMat);
    const sat3 = new THREE.Mesh(satGeo, chromeMat);
    sculpture.add(core, cage, ringA, ringB, sat1, sat2, sat3);
    sculpture.position.set(0, 0.35, -1.2);
    scene.add(sculpture);

    colorSetterRef.current = (hex: number) => {
      uniforms.uColor.value.setHex(hex);
      accentLight.color.setHex(hex);
      wireMat.color.setHex(hex);
      ringMat.color.setHex(hex);
      ringMat.emissive.setHex(hex);
    };

    // 3. GPU Starfield
    const count = isMobileInit ? 420 : 1200;
    const pts = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pts[i * 3] = (Math.random() - 0.5) * 36;
      pts[i * 3 + 1] = (Math.random() - 0.3) * 18;
      pts[i * 3 + 2] = (Math.random() - 0.5) * 32;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xfafafa,
      size: isMobileInit ? 0.055 : 0.048,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    let targetScroll = 0;
    let smoothScroll = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let isPortrait = window.innerWidth < window.innerHeight;

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / max));
    };
    const onPointer = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const resize = () => {
      const w = Math.max(300, window.innerWidth);
      const h = Math.max(300, window.innerHeight);
      isPortrait = w / h < 0.95;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w <= 768 ? 1.5 : 2));
      renderer.setSize(w, h, false);

      camera.fov = isPortrait ? 54 : 46;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      // Keep the 3D gyro sculpture gracefully framed on narrow mobile viewports
      const s = isPortrait ? 0.66 : w < 1024 ? 0.84 : 1.0;
      sculpture.scale.setScalar(s);
    };

    resize();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', resize);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let hidden = document.hidden;
    const onVis = () => {
      hidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVis);

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (hidden) return;
      const t = now * 0.001;
      smoothScroll += (targetScroll - smoothScroll) * 0.075;
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      uniforms.uTime.value = reduced ? 0 : t;
      uniforms.uScroll.value = smoothScroll;
      uniforms.uMouse.value.set(mouseX, -mouseY);

      // Orbit satellites around the gyro core
      const orbitT = reduced ? 0 : t;
      sat1.position.set(Math.cos(orbitT * 0.7) * 2.15, Math.sin(orbitT * 0.7) * 0.75, Math.sin(orbitT * 0.7) * 2.15);
      sat2.position.set(Math.cos(-orbitT * 0.52 + 2.1) * 2.62, Math.cos(orbitT * 0.52) * 1.15, Math.sin(-orbitT * 0.52 + 2.1) * 2.62);
      sat3.position.set(Math.sin(orbitT * 0.4) * 1.75, Math.cos(orbitT * 0.4) * 1.75, Math.cos(orbitT * 0.4) * 0.9);

      // Scroll visibly transforms the 3D sculpture & camera angle (portrait-clamped X sway)
      const swayAmp = isPortrait ? 0.55 : 2.1;
      sculpture.rotation.y = smoothScroll * Math.PI * 4 + (reduced ? 0 : t * 0.25) + mouseX * 0.4;
      sculpture.rotation.x = smoothScroll * Math.PI * 1.5 + mouseY * 0.25;
      sculpture.position.x = Math.sin(smoothScroll * Math.PI * 2.5) * swayAmp;
      sculpture.position.y = (isPortrait ? 0.55 : 0.45) - smoothScroll * 0.65;

      const baseZ = isPortrait ? 9.2 : 7.4;
      camera.position.x = mouseX * (isPortrait ? 0.32 : 0.65);
      camera.position.y = 2.0 - smoothScroll * 0.85 + mouseY * 0.28;
      camera.position.z = baseZ - Math.sin(smoothScroll * Math.PI) * 1.4;
      camera.lookAt(0, -0.2, -1.0);

      stars.rotation.y = smoothScroll * 1.6 + (reduced ? 0 : t * 0.015);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      envTex.dispose();
      pmrem.dispose();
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
