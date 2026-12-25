import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Compass, Zap } from 'lucide-react';

/**
 * Premium 3D SkillMatch Core Model
 * Features an interactive 3D geodesic crystalline core, multiple orbital rings,
 * glowing colored skill satellites, dynamic connecting laser lines, and a particle constellation.
 * Reacts to mouse move, drag rotation, and theme mode toggle.
 */
export default function Interactive3DModel({
  height = '340px',
  showControls = true,
  title = "SkillMatch Neural Core"
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);

  // Interaction & theme state
  const [themeMode, setThemeMode] = useState('tiranga'); // 'tiranga' | 'cosmic' | 'cyber' | 'emerald' | 'prismatic'
  const [isRotatingFast, setIsRotatingFast] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const heightPx = parseInt(height, 10) || 340;

    // 1. SCENE & CAMERA
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(48, width / heightPx, 0.1, 1000);
    camera.position.set(0, 1.2, 5.5);

    // 2. RENDERER (4K Ultra-HD Configuration)
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      precision: 'highp'
    });
    renderer.setSize(width, heightPx);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    rendererRef.current = renderer;

    // 3. COLOR PALETTES
    const themeColors = {
      cosmic: {
        core: 0x3b82f6,
        wire: 0x60a5fa,
        light1: 0x3b82f6,
        light2: 0xec4899,
        light3: 0x06b6d4,
        nodes: [0x38bdf8, 0xa855f7, 0xec4899, 0x10b981, 0xf59e0b, 0x6366f1]
      },
      cyber: {
        core: 0x8b5cf6,
        wire: 0xc084fc,
        light1: 0xec4899,
        light2: 0x06b6d4,
        light3: 0xfacc15,
        nodes: [0xec4899, 0x06b6d4, 0xa855f7, 0x38bdf8, 0xf43f5e, 0x22c55e]
      },
      emerald: {
        core: 0x10b981,
        wire: 0x34d399,
        light1: 0x10b981,
        light2: 0x06b6d4,
        light3: 0x3b82f6,
        nodes: [0x10b981, 0x06b6d4, 0x3b82f6, 0x14b8a6, 0x84cc16, 0xeab308]
      },
      prismatic: {
        core: 0xa855f7,
        wire: 0x38bdf8,
        light1: 0xff007f,
        light2: 0x00f0ff,
        light3: 0xffaa00,
        nodes: [0xff007f, 0x00f0ff, 0xffaa00, 0x10b981, 0xa855f7, 0xec4899]
      },
      tiranga: {
        core: 0xff671f, // Saffron
        wire: 0xffffff, // White
        light1: 0xff9933, // Saffron light
        light2: 0xffffff, // White light
        light3: 0x138808, // India Green light
        nodes: [0xff671f, 0xffffff, 0x046a38, 0x06038d, 0xff9933, 0x138808]
      }
    }[themeMode] || themeColors.tiranga;

    // 4. LIGHTING
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(themeColors.light1, 3.2, 50);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(themeColors.light2, 3.0, 50);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(themeColors.light3, 2.6, 50);
    scene.add(pointLight3);

    // ROOT 3D GROUP (for global rotation and mouse damping)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 5. INNER CRYSTALLINE CORE (Icosahedron)
    const coreGeo = new THREE.IcosahedronGeometry(1.15, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: themeColors.core,
      metalness: 0.2,
      roughness: 0.15,
      transmission: 0.6,
      thickness: 1.2,
      transparent: true,
      opacity: 0.88,
      flatShading: true,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 6. OUTER WIREFRAME CAGE
    const wireGeo = new THREE.IcosahedronGeometry(1.22, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: themeColors.wire,
      wireframe: true,
      transparent: true,
      opacity: 0.65
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // 7. ORBITAL RINGS
    const ringGroup = new THREE.Group();
    rootGroup.add(ringGroup);

    const ringDefs = [
      { radius: 1.95, tube: 0.016, rotX: Math.PI / 3, rotY: 0, color: themeColors.light1 },
      { radius: 2.35, tube: 0.014, rotX: -Math.PI / 4, rotY: Math.PI / 4, color: themeColors.light2 },
      { radius: 2.75, tube: 0.012, rotX: Math.PI / 6, rotY: -Math.PI / 3, color: themeColors.light3 }
    ];

    const rings = ringDefs.map(def => {
      const geo = new THREE.TorusGeometry(def.radius, def.tube, 16, 100);
      const mat = new THREE.MeshBasicMaterial({
        color: def.color,
        transparent: true,
        opacity: 0.45
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.x = def.rotX;
      ring.rotation.y = def.rotY;
      ringGroup.add(ring);
      return ring;
    });

    // 8. ORBITING SKILL SATELLITES (Interactive Skill Nodes)
    const skillLabels = [
      { name: 'React.js', color: 0x38bdf8, distance: 1.95, speed: 1.1, offset: 0 },
      { name: 'Python & AI', color: 0xa855f7, distance: 2.35, speed: 0.85, offset: Math.PI * 0.7 },
      { name: 'PostgreSQL', color: 0x10b981, distance: 2.75, speed: 0.7, offset: Math.PI * 1.4 },
      { name: 'Cloud & DevOps', color: 0xf59e0b, distance: 2.1, speed: 1.3, offset: Math.PI * 0.3 },
      { name: 'Algorithms', color: 0xec4899, distance: 2.5, speed: 0.95, offset: Math.PI * 1.8 }
    ];

    const satellites = skillLabels.map((s) => {
      // Glow sphere
      const sphereGeo = new THREE.SphereGeometry(0.16, 24, 24);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: s.color,
        emissive: s.color,
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.8
      });
      const mesh = new THREE.Mesh(sphereGeo, sphereMat);

      // Halo ring around each satellite
      const haloGeo = new THREE.RingGeometry(0.22, 0.26, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color: s.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      mesh.add(halo);

      rootGroup.add(mesh);
      return { mesh, halo, ...s };
    });

    // 9. DYNAMIC SYNAPSE LASER LINES (Connecting Satellites to Core)
    const lineMat = new THREE.LineBasicMaterial({
      color: themeColors.wire,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });

    const lines = satellites.map(() => {
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, 0)
      ]);
      const line = new THREE.Line(lineGeo, lineMat);
      rootGroup.add(line);
      return line;
    });

    // 10. BACKGROUND STAR PARTICLES
    const particleCount = 220;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 14;
      particlePositions[i + 1] = (Math.random() - 0.5) * 12;
      particlePositions[i + 2] = (Math.random() - 0.5) * 10;

      const c = new THREE.Color(themeColors.nodes[Math.floor(Math.random() * themeColors.nodes.length)]);
      particleColors[i] = c.r;
      particleColors[i + 1] = c.g;
      particleColors[i + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 11. MOUSE PARALLAX & DRAGGING
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        targetRotationY += deltaX * 0.008;
        targetRotationX += deltaY * 0.008;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
      } else {
        mouseX = normX * 0.35;
        mouseY = normY * 0.35;
      }
    };

    const handleMouseDown = (e) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // 12. ANIMATION LOOP
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      const speedMultiplier = isRotatingFast ? 2.5 : 1.0;

      // Rotate core
      coreMesh.rotation.x = elapsedTime * 0.35 * speedMultiplier;
      coreMesh.rotation.y = elapsedTime * 0.5 * speedMultiplier;

      wireMesh.rotation.x = -elapsedTime * 0.25 * speedMultiplier;
      wireMesh.rotation.y = -elapsedTime * 0.4 * speedMultiplier;

      // Orbit dynamic colored point lights around core for specular chromatic gleams
      pointLight1.position.set(
        Math.sin(elapsedTime * 0.8 * speedMultiplier) * 4.2,
        Math.cos(elapsedTime * 0.6 * speedMultiplier) * 3.5,
        Math.cos(elapsedTime * 0.8 * speedMultiplier) * 4.2
      );
      pointLight2.position.set(
        Math.cos(elapsedTime * 0.7 * speedMultiplier) * -4.2,
        Math.sin(elapsedTime * 0.9 * speedMultiplier) * 3.0,
        Math.sin(elapsedTime * 0.7 * speedMultiplier) * 4.0
      );
      pointLight3.position.set(
        Math.sin(elapsedTime * 1.0 * speedMultiplier) * 3.0,
        Math.sin(elapsedTime * 0.5 * speedMultiplier) * -3.8,
        Math.cos(elapsedTime * 1.0 * speedMultiplier) * -4.0
      );

      // Rotate orbital rings
      rings[0].rotation.z = elapsedTime * 0.3 * speedMultiplier;
      rings[1].rotation.z = -elapsedTime * 0.25 * speedMultiplier;
      rings[2].rotation.z = elapsedTime * 0.2 * speedMultiplier;

      // Position orbiting satellites along 3D ellipsoidal paths
      satellites.forEach((sat, i) => {
        const angle = (elapsedTime * sat.speed * speedMultiplier) + sat.offset;
        const x = Math.cos(angle) * sat.distance;
        const y = Math.sin(angle * 1.2) * (sat.distance * 0.45);
        const z = Math.sin(angle) * sat.distance;

        sat.mesh.position.set(x, y, z);
        sat.halo.lookAt(camera.position);

        // Update laser connecting line
        const lineGeo = lines[i].geometry;
        const positions = lineGeo.attributes.position.array;
        positions[3] = x;
        positions[4] = y;
        positions[5] = z;
        lineGeo.attributes.position.needsUpdate = true;
      });

      // Slowly swirl background particles
      particles.rotation.y = elapsedTime * 0.04;
      particles.rotation.x = Math.sin(elapsedTime * 0.02) * 0.1;

      // Floating bobbing effect
      rootGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.12;

      // Damped mouse rotation
      if (!isDragging) {
        targetRotationY += (mouseX - targetRotationY) * 0.05;
        targetRotationX += (mouseY - targetRotationX) * 0.05;
      }
      rootGroup.rotation.y = targetRotationY;
      rootGroup.rotation.x = targetRotationX;

      renderer.render(scene, camera);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    // 13. RESIZE HANDLER
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth;
      camera.aspect = newWidth / heightPx;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, heightPx);
    };

    window.addEventListener('resize', handleResize);

    // CLEANUP
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', handleResize);

      // Dispose Three.js objects
      renderer.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      lineMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [themeMode, isRotatingFast, height]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-2xl select-none group"
      style={{ height }}
    >
      {/* Three.js Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing block"
      />

      {/* Floating 3D Title Badge */}
      <div className="absolute top-3 left-3 z-10 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/70 backdrop-blur-md border border-white/15 text-white shadow-lg">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-bold tracking-wide uppercase bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
            {title}
          </span>
        </div>
      </div>

      {/* Interaction Hint */}
      <div className="absolute bottom-3 left-3 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 text-[10px] text-slate-300">
          <Compass className="w-3 h-3 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Click & Drag to Rotate in 3D Space</span>
        </div>
      </div>

      {/* Interactive 3D Controls */}
      {showControls && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          {/* Theme Palette Switcher */}
          <div className="flex items-center bg-black/60 backdrop-blur-md rounded-xl p-0.5 border border-white/15 shadow-md">
            <button
              type="button"
              onClick={() => setThemeMode('tiranga')}
              title="Indian Tricolour (Tiranga)"
              className={`w-6 h-6 rounded-lg text-[10px] font-bold flex items-center justify-center transition-all ${
                themeMode === 'tiranga' ? 'bg-gradient-to-tr from-orange-500 to-emerald-600 text-white shadow-xs scale-105' : 'text-slate-400 hover:text-white'
              }`}
            >
              🇮🇳
            </button>
            <button
              type="button"
              onClick={() => setThemeMode('cosmic')}
              title="Cosmic Indigo Palette"
              className={`w-6 h-6 rounded-lg text-[10px] font-bold flex items-center justify-center transition-all ${
                themeMode === 'cosmic' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              🔵
            </button>
            <button
              type="button"
              onClick={() => setThemeMode('cyber')}
              title="Cyber Neon Violet Palette"
              className={`w-6 h-6 rounded-lg text-[10px] font-bold flex items-center justify-center transition-all ${
                themeMode === 'cyber' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              🟣
            </button>
            <button
              type="button"
              onClick={() => setThemeMode('emerald')}
              title="Matrix Emerald Palette"
              className={`w-6 h-6 rounded-lg text-[10px] font-bold flex items-center justify-center transition-all ${
                themeMode === 'emerald' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              🟢
            </button>
            <button
              type="button"
              onClick={() => setThemeMode('prismatic')}
              title="Prismatic Rainbow Spectrum"
              className={`w-6 h-6 rounded-lg text-[10px] font-bold flex items-center justify-center transition-all ${
                themeMode === 'prismatic' ? 'bg-gradient-to-tr from-pink-500 to-cyan-400 text-white shadow-xs scale-105' : 'text-slate-400 hover:text-white'
              }`}
            >
              🌈
            </button>
          </div>

          {/* Speed Boost */}
          <button
            type="button"
            onClick={() => setIsRotatingFast(!isRotatingFast)}
            title={isRotatingFast ? "Normal Speed" : "Turbo Rotation"}
            className={`p-1.5 rounded-xl border backdrop-blur-md transition-all shadow-md ${
              isRotatingFast
                ? 'bg-amber-500/80 border-amber-300 text-white shadow-amber-500/30'
                : 'bg-black/60 border-white/15 text-slate-300 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Ambient Gradient Glow Accents */}
      <div className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-inset ring-white/10" />
      <div className="absolute -top-16 -left-16 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
