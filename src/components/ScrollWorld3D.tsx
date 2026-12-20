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
    gl_FragColor = vec4(uColor * glow, fade * 0.58);
  }
`;

/**
 * Unmistakable scroll-driven 3D WebGL backdrop (lazy-loaded only in 3D Scroll mode).
 * Features glowing GLSL wireframe horizon, studio-lit chrome orbital centerpiece, and depth stars
 * that all glide, tilt, and scale smoothly with window.scrollY.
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

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: window.innerWidth > 768,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 120);
    camera.position.set(0, 1.8, 7.6);

    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(4, 6, 5);
    const accentLight = new THREE.PointLight(accentHex, 10, 24);
    accentLight.position.set(-3, 2, 3);
    scene.add(ambient, keyLight, accentLight);

    // 1. Glowing GLSL Wireframe Horizon Terrain
    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color(accentHex) },
    };

    const terrainGeo = new THREE.PlaneGeometry(46, 46, 58, 58);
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
    terrain.position.y = -2.1;
    scene.add(terrain);

    // 2. Scroll-Driven Studio-Lit Chrome & Accent Gyro Sculpture
    const sculpture = new THREE.Group();
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe4e8f0,
      metalness: 0.94,
      roughness: 0.09,
      clearcoat: 1.0,
      iridescence: 0.5,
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
      emissiveIntensity: 1.6,
      roughness: 0.2,
    });

    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 2), chromeMat);
    const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.52, 1), wireMat);
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.018, 14, 96), chromeMat);
    ringA.rotation.x = Math.PI / 2.5;
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.012, 12, 96), ringMat);
    ringB.rotation.x = -Math.PI / 3;
    ringB.rotation.y = 0.5;
    sculpture.add(core, cage, ringA, ringB);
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
    const count = window.innerWidth <= 768 ? 550 : 1200;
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
      size: 0.048,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    let targetScroll = 0;
    let smoothScroll = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / max));
    };
    const onPointer = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      uniforms.uMouse.value.set(mouseX, -mouseY);
    };
    const resize = () => {
      const w = Math.max(320, window.innerWidth);
      const h = Math.max(320, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w <= 768 ? 1.5 : 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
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

      uniforms.uTime.value = reduced ? 0 : t;
      uniforms.uScroll.value = smoothScroll;

      // Scroll visibly transforms the 3D sculpture & camera angle
      sculpture.rotation.y = smoothScroll * Math.PI * 4 + (reduced ? 0 : t * 0.25) + mouseX * 0.4;
      sculpture.rotation.x = smoothScroll * Math.PI * 1.5 + mouseY * 0.25;
      sculpture.position.x = Math.sin(smoothScroll * Math.PI * 2.5) * 2.2;
      sculpture.position.y = 0.45 - smoothScroll * 0.7;

      camera.position.x = mouseX * 0.65;
      camera.position.y = 2.0 - smoothScroll * 0.9 + mouseY * 0.3;
      camera.position.z = 7.4 - Math.sin(smoothScroll * Math.PI) * 1.6;
      camera.lookAt(0, -0.25, -1.0);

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
