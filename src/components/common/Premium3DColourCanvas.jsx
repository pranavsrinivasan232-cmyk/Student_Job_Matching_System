import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { Sparkles, Compass, Zap, Maximize2, Minimize2, Waves, Disc, Mountain } from 'lucide-react';

/**
 * Premium 3D Colour Animation Canvas
 * Features:
 * - 3D Himalayan Ice Mountain in Indian Flag Colours (Saffron ice peaks, White glaciers, Green valleys)
 * - 3D Ashoka Chakra (Dharma Wheel of Progress) with concentric Tricolour auras
 * - 3D Waving Indian Flag (Tiranga) with 24-spoke Ashoka Chakra & Golden Flagpole
 * - Chroma Torus Knot (Liquid Chrome Ribbon)
 * - Geodesic Neural Core (Faceted Crystal Diamond)
 * - Harmonic Wave Sea (Undulating Tricolour Particle Field)
 * - Talent DNA Double Helix Matrix
 * - 6 Dynamic Colour Palettes (Authentic Tiranga, Prismatic, Cyber, Aurora, Sunset, Matrix)
 * - Ambient backdrop mode for full-site background coverage with falling crystal ice snowflakes
 */
export default function Premium3DColourCanvas({
  height = '420px',
  ambient = false,
  showControls = true,
  initialShape = 'mountain', // 'mountain' | 'chakra' | 'flag' | 'torus' | 'core' | 'wave' | 'helix'
  initialPalette = 'tiranga', // 'tiranga' | 'prismatic' | 'cyber' | 'aurora' | 'sunset' | 'emerald'
  title = "3D Tiranga Himalayan Ice Mountain"
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const shockwaveRef = useRef(0);

  // User Interactive State
  const [shape, setShape] = useState(initialShape);
  const [palette, setPalette] = useState(initialPalette);
  const [isTurbo, setIsTurbo] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isWireframe, setIsWireframe] = useState(false);
  const [bloomPulse, setBloomPulse] = useState(false);

  // Palettes definition with authentic Indian Flag (Tiranga) colors
  const palettes = useMemo(() => ({
    tiranga: {
      name: 'Indian Flag (Tiranga)',
      tag: '🇮🇳',
      primary: 0xff671f, // Kesari / Saffron
      secondary: 0xffffff, // Shwet / White
      tertiary: 0x046a38, // India Green
      accent: 0x06038d, // Ashoka Chakra Navy Blue
      lights: [0xff9933, 0xffffff, 0x138808, 0x06038d],
      particleHueBase: 0.08,
      bgGrad: 'from-orange-500 via-white to-emerald-600',
      isTricolour: true
    },
    prismatic: {
      name: 'Prismatic Rainbow',
      tag: '🌈',
      primary: 0x3b82f6,
      secondary: 0xec4899,
      tertiary: 0x06b6d4,
      accent: 0xfacc15,
      lights: [0x38bdf8, 0xec4899, 0xa855f7, 0x10b981],
      particleHueBase: 0.6,
      bgGrad: 'from-blue-600 via-purple-600 to-pink-500'
    },
    cyber: {
      name: 'Cyberpunk Neon',
      tag: '⚡',
      primary: 0xff007f,
      secondary: 0x00f0ff,
      tertiary: 0x9d00ff,
      accent: 0xffe600,
      lights: [0xff007f, 0x00f0ff, 0x9d00ff, 0x00ff88],
      particleHueBase: 0.85,
      bgGrad: 'from-fuchsia-600 via-indigo-600 to-cyan-500'
    },
    aurora: {
      name: 'Aurora Borealis',
      tag: '🌌',
      primary: 0x10b981,
      secondary: 0x06b6d4,
      tertiary: 0x6366f1,
      accent: 0x34d399,
      lights: [0x10b981, 0x06b6d4, 0x818cf8, 0x34d399],
      particleHueBase: 0.4,
      bgGrad: 'from-emerald-600 via-teal-600 to-indigo-600'
    },
    sunset: {
      name: 'Sunset Mirage',
      tag: '🌅',
      primary: 0xf43f5e,
      secondary: 0xf59e0b,
      tertiary: 0x8b5cf6,
      accent: 0xfbbf24,
      lights: [0xf43f5e, 0xf59e0b, 0xd946ef, 0xfb923c],
      particleHueBase: 0.05,
      bgGrad: 'from-rose-600 via-amber-600 to-purple-600'
    },
    emerald: {
      name: 'Electric Matrix',
      tag: '🟢',
      primary: 0x00ff88,
      secondary: 0x14b8a6,
      tertiary: 0x3b82f6,
      accent: 0xa3e635,
      lights: [0x00ff88, 0x14b8a6, 0x3b82f6, 0x22c55e],
      particleHueBase: 0.35,
      bgGrad: 'from-emerald-500 via-teal-600 to-cyan-600'
    }
  }), []);

  // Trigger interactive shockwave animation
  const triggerPulse = () => {
    shockwaveRef.current = 1.0;
    setBloomPulse(true);
    setTimeout(() => setBloomPulse(false), 600);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 400;
    let heightPx = isFullscreen ? window.innerHeight : (parseInt(height, 10) || 420);

    // 1. SCENE SETUP
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / heightPx, 0.1, 1000);
    camera.position.set(0, ambient ? 0.8 : 0.4, ambient ? 7.2 : 5.8);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      precision: 'highp'
    });
    renderer.setSize(width, heightPx);
    // Ultra-HD / 4K fidelity pixel ratio and ACES Filmic Tone Mapping
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const curPalette = palettes[palette] || palettes.tiranga;

    // 2. DYNAMIC LIGHTING ENGINE (4 Orbiting Colored Lights)
    const ambientLight = new THREE.AmbientLight(0xffffff, ambient ? 0.95 : 0.9);
    scene.add(ambientLight);

    const pointLights = curPalette.lights.map((col) => {
      const pl = new THREE.PointLight(col, ambient ? 3.2 : 3.5, 60);
      scene.add(pl);
      return pl;
    });

    // 3. ROOT ANIMATION GROUP
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 4. GEOMETRIES BUILDER ACCORDING TO CHOSEN SHAPE
    let mainMeshGroup = new THREE.Group();
    rootGroup.add(mainMeshGroup);

    let activeGeometries = [];
    let activeMaterials = [];

    // --- Helper 1: Build 3D Himalayan Ice Mountain in Indian Flag Colours ---
    const buildIceMountain = () => {
      const mountainGroup = new THREE.Group();
      mainMeshGroup.add(mountainGroup);

      // Width: 28, Depth: 20, 80x60 grid for rich crystalline mountain peaks
      const planeGeo = new THREE.PlaneGeometry(28, 20, 80, 60);
      activeGeometries.push(planeGeo);

      const posAttr = planeGeo.attributes.position;
      const vertexCount = posAttr.count;
      const origPositions = new Float32Array(posAttr.array);

      // Multi-octave trigonometric noise for craggy Himalayan ice summits
      const heightValues = new Float32Array(vertexCount);
      let minHeight = 999;
      let maxHeight = -999;

      for (let i = 0; i < vertexCount; i++) {
        const x = origPositions[i * 3];
        const y = origPositions[i * 3 + 1];

        const nx = x * 0.28;
        const ny = (y + 10) * 0.26;

        let elevation = 
          Math.sin(nx * 1.25) * Math.cos(ny * 0.95) * 2.8 +
          Math.sin(nx * 2.5 + 1.2) * Math.cos(ny * 2.2) * 1.5 +
          Math.abs(Math.sin(nx * 4.4) * Math.cos(ny * 3.8)) * 1.25 + // Sharp knife-edge ice crests
          Math.cos(nx * 0.65 + ny * 0.45) * 1.7 +
          Math.sin(nx * 7.5) * Math.cos(ny * 6.5) * 0.35; // Crystalline ice facets

        const sideTaper = Math.max(0, 1 - Math.pow(x / 13.5, 2));
        const depthTaper = 0.45 + 0.55 * ((y + 10) / 20.0);
        elevation = (elevation + 3.2) * sideTaper * depthTaper;

        heightValues[i] = elevation;
        if (elevation < minHeight) minHeight = elevation;
        if (elevation > maxHeight) maxHeight = elevation;

        posAttr.setZ(i, elevation);
      }

      posAttr.needsUpdate = true;
      planeGeo.computeVertexNormals();

      // Apply Indian Flag Colours across the 3D Ice Mountain:
      // - Upper Peaks & Summits: Saffron / Kesari (#FF671F) glowing like sunrise on Himalayan snow
      // - Mid-Mountain Glaciers & Slopes: Glistening Pure White / Frost Ice (#FFFFFF)
      // - Lower Valleys & Foothills: Deep India Green (#046A38)
      const colors = new Float32Array(vertexCount * 3);
      const heightRange = maxHeight - minHeight || 1;

      for (let i = 0; i < vertexCount; i++) {
        const h = (heightValues[i] - minHeight) / heightRange; // 0.0 to 1.0
        const c = new THREE.Color();

        if (palette === 'tiranga') {
          if (h > 0.60) {
            // Saffron Ice Summits
            const t = (h - 0.60) / 0.40;
            c.lerpColors(new THREE.Color(0xffffff), new THREE.Color(0xff671f), Math.min(1, t * 1.28));
          } else if (h > 0.32) {
            // Pure White Glistening Ice Glaciers
            const t = (h - 0.32) / 0.28;
            c.lerpColors(new THREE.Color(0xe2f2fd), new THREE.Color(0xffffff), t);
          } else {
            // India Green Valleys & Foothills
            const t = Math.max(0, (0.32 - h) / 0.32);
            c.lerpColors(new THREE.Color(0xffffff), new THREE.Color(0x046a38), Math.min(1, t * 1.3));
          }
        } else {
          c.setHSL((h * 0.7 + curPalette.particleHueBase) % 1.0, 0.85, 0.35 + h * 0.5);
        }

        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      planeGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      // Physical Ice Material with flatShading for crystalline diamond facets
      const mountainMat = new THREE.MeshPhysicalMaterial({
        vertexColors: true,
        flatShading: true,
        roughness: 0.18,
        metalness: 0.22,
        clearcoat: 0.95,
        clearcoatRoughness: 0.1,
        reflectivity: 0.85,
        wireframe: isWireframe
      });
      activeMaterials.push(mountainMat);

      const mountainMesh = new THREE.Mesh(planeGeo, mountainMat);
      mountainMesh.rotation.x = -Math.PI / 2.32;
      mountainMesh.position.set(0, ambient ? -1.9 : -1.7, ambient ? -2.8 : -2.3);
      mountainGroup.add(mountainMesh);

      // Celestial Navy Blue Ashoka Chakra in the mountain sky
      const skyChakraGroup = new THREE.Group();
      skyChakraGroup.position.set(0, ambient ? 3.6 : 3.4, -8.0);
      mountainGroup.add(skyChakraGroup);

      const chakraRingGeo = new THREE.TorusGeometry(1.4, 0.04, 16, 48);
      activeGeometries.push(chakraRingGeo);
      const chakraMat = new THREE.MeshBasicMaterial({
        color: 0x06038d,
        transparent: true,
        opacity: 0.65
      });
      activeMaterials.push(chakraMat);
      const skyChakra = new THREE.Mesh(chakraRingGeo, chakraMat);
      skyChakraGroup.add(skyChakra);

      // 24 Radial Spokes in the celestial sky chakra
      for (let s = 0; s < 24; s++) {
        const angle = (s / 24) * Math.PI * 2;
        const spokeGeo = new THREE.CylinderGeometry(0.012, 0.012, 1.4, 6);
        spokeGeo.translate(0, 0.7, 0);
        spokeGeo.rotateZ(angle);
        activeGeometries.push(spokeGeo);
        const spoke = new THREE.Mesh(spokeGeo, chakraMat);
        skyChakraGroup.add(spoke);
      }

      // Saffron & Green outer celestial halos
      const saffronSkyGeo = new THREE.TorusGeometry(1.68, 0.02, 16, 48);
      activeGeometries.push(saffronSkyGeo);
      const saffronSkyMat = new THREE.MeshBasicMaterial({ color: 0xff671f, transparent: true, opacity: 0.5 });
      activeMaterials.push(saffronSkyMat);
      const saffronSky = new THREE.Mesh(saffronSkyGeo, saffronSkyMat);
      saffronSky.rotation.x = Math.PI / 6;
      skyChakraGroup.add(saffronSky);

      const greenSkyGeo = new THREE.TorusGeometry(1.88, 0.02, 16, 48);
      activeGeometries.push(greenSkyGeo);
      const greenSkyMat = new THREE.MeshBasicMaterial({ color: 0x046a38, transparent: true, opacity: 0.5 });
      activeMaterials.push(greenSkyMat);
      const greenSky = new THREE.Mesh(greenSkyGeo, greenSkyMat);
      greenSky.rotation.x = -Math.PI / 6;
      skyChakraGroup.add(greenSky);

      return { mountainGroup, mountainMesh, skyChakraGroup, origPositions, heightValues, vertexCount };
    };

    // --- Helper 2: Build Large 3D Ashoka Chakra (Dharma Wheel) ---
    const buildAshokaChakra = () => {
      const wheelGroup = new THREE.Group();
      mainMeshGroup.add(wheelGroup);

      const navyMat = new THREE.MeshStandardMaterial({
        color: 0x06038d,
        emissive: 0x06038d,
        emissiveIntensity: 0.55,
        roughness: 0.2,
        metalness: 0.85
      });
      activeMaterials.push(navyMat);

      // Center Hub with Gold Star Medallion
      const hubGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.12, 32);
      hubGeo.rotateX(Math.PI / 2);
      activeGeometries.push(hubGeo);
      const hubMesh = new THREE.Mesh(hubGeo, navyMat);
      wheelGroup.add(hubMesh);

      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xd97706,
        emissiveIntensity: 0.45,
        metalness: 0.9,
        roughness: 0.15
      });
      activeMaterials.push(goldMat);
      const goldCenterGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.14, 24);
      goldCenterGeo.rotateX(Math.PI / 2);
      activeGeometries.push(goldCenterGeo);
      const goldCenter = new THREE.Mesh(goldCenterGeo, goldMat);
      wheelGroup.add(goldCenter);

      // Double Outer Rim in Navy Blue
      const rim1Geo = new THREE.TorusGeometry(1.6, 0.07, 24, 72);
      const rim2Geo = new THREE.TorusGeometry(1.78, 0.05, 24, 72);
      activeGeometries.push(rim1Geo, rim2Geo);
      const rim1 = new THREE.Mesh(rim1Geo, navyMat);
      const rim2 = new THREE.Mesh(rim2Geo, navyMat);
      wheelGroup.add(rim1);
      wheelGroup.add(rim2);

      // 24 Radial Spokes with Beveled nodes
      const spokesGroup = new THREE.Group();
      wheelGroup.add(spokesGroup);
      for (let s = 0; s < 24; s++) {
        const angle = (s / 24) * Math.PI * 2;
        const spokeGeo = new THREE.CylinderGeometry(0.022, 0.028, 1.25, 12);
        spokeGeo.translate(0, 0.625 + 0.35, 0);
        spokeGeo.rotateZ(angle);
        activeGeometries.push(spokeGeo);
        const spokeMesh = new THREE.Mesh(spokeGeo, navyMat);
        spokesGroup.add(spokeMesh);

        const beadGeo = new THREE.SphereGeometry(0.045, 12, 12);
        beadGeo.translate(0, 1.69, 0);
        beadGeo.rotateZ(angle);
        activeGeometries.push(beadGeo);
        const bead = new THREE.Mesh(beadGeo, goldMat);
        wheelGroup.add(bead);
      }

      // Concentric Tricolour Aura Rings
      const saffronAuraGeo = new THREE.TorusGeometry(2.1, 0.022, 16, 80);
      activeGeometries.push(saffronAuraGeo);
      const saffronMat = new THREE.MeshBasicMaterial({ color: 0xff671f, transparent: true, opacity: 0.7 });
      activeMaterials.push(saffronMat);
      const saffronAura = new THREE.Mesh(saffronAuraGeo, saffronMat);
      saffronAura.rotation.x = Math.PI / 4;
      wheelGroup.add(saffronAura);

      const greenAuraGeo = new THREE.TorusGeometry(2.35, 0.02, 16, 80);
      activeGeometries.push(greenAuraGeo);
      const greenMat = new THREE.MeshBasicMaterial({ color: 0x046a38, transparent: true, opacity: 0.7 });
      activeMaterials.push(greenMat);
      const greenAura = new THREE.Mesh(greenAuraGeo, greenMat);
      greenAura.rotation.x = -Math.PI / 4;
      wheelGroup.add(greenAura);

      return { wheelGroup, spokesGroup, saffronAura, greenAura };
    };

    // --- Helper 3: Build 3D Waving Indian Flag ---
    const buildTirangaFlag = () => {
      const flagGroup = new THREE.Group();
      mainMeshGroup.add(flagGroup);

      const flagGeo = new THREE.PlaneGeometry(3.6, 2.3, 48, 32);
      activeGeometries.push(flagGeo);

      const posAttr = flagGeo.attributes.position;
      const origPositions = new Float32Array(posAttr.array);
      const vertexCount = posAttr.count;

      const colors = new Float32Array(vertexCount * 3);
      for (let i = 0; i < vertexCount; i++) {
        const y = origPositions[i * 3 + 1];
        let c;
        if (y > 0.36) {
          c = new THREE.Color(0xff671f);
        } else if (y > -0.36) {
          c = new THREE.Color(0xffffff);
        } else {
          c = new THREE.Color(0x046a38);
        }
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }
      flagGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const flagMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        side: THREE.DoubleSide,
        roughness: 0.35,
        metalness: 0.08,
        wireframe: isWireframe
      });
      activeMaterials.push(flagMat);
      const flagMesh = new THREE.Mesh(flagGeo, flagMat);
      flagMesh.position.set(0.1, 0, 0);
      flagGroup.add(flagMesh);

      const chakraGroup = new THREE.Group();
      chakraGroup.position.set(0.1, 0, 0.025);
      flagGroup.add(chakraGroup);

      const chakraRingGeo = new THREE.TorusGeometry(0.31, 0.022, 16, 48);
      const chakraNavyMat = new THREE.MeshStandardMaterial({
        color: 0x06038d,
        emissive: 0x06038d,
        emissiveIntensity: 0.5,
        roughness: 0.2,
        metalness: 0.8
      });
      activeGeometries.push(chakraRingGeo);
      activeMaterials.push(chakraNavyMat);
      const chakraRing = new THREE.Mesh(chakraRingGeo, chakraNavyMat);
      chakraGroup.add(chakraRing);

      const hubGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.03, 24);
      hubGeo.rotateX(Math.PI / 2);
      activeGeometries.push(hubGeo);
      const hubMesh = new THREE.Mesh(hubGeo, chakraNavyMat);
      chakraGroup.add(hubMesh);

      const spokesGroup = new THREE.Group();
      chakraGroup.add(spokesGroup);
      for (let s = 0; s < 24; s++) {
        const angle = (s / 24) * Math.PI * 2;
        const spokeGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.31, 8);
        spokeGeo.translate(0, 0.155, 0);
        spokeGeo.rotateZ(angle);
        activeGeometries.push(spokeGeo);
        const spokeMesh = new THREE.Mesh(spokeGeo, chakraNavyMat);
        spokesGroup.add(spokeMesh);
      }

      const poleGeo = new THREE.CylinderGeometry(0.04, 0.045, 4.2, 24);
      activeGeometries.push(poleGeo);
      const poleMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.15 });
      activeMaterials.push(poleMat);
      const poleMesh = new THREE.Mesh(poleGeo, poleMat);
      poleMesh.position.set(-1.75, -0.6, 0);
      flagGroup.add(poleMesh);

      const finialGeo = new THREE.SphereGeometry(0.1, 24, 24);
      activeGeometries.push(finialGeo);
      const finialMesh = new THREE.Mesh(finialGeo, poleMat);
      finialMesh.position.set(-1.75, 1.5, 0);
      flagGroup.add(finialMesh);

      return { flagGroup, flagMesh, chakraGroup, spokesGroup, origPositions, vertexCount };
    };

    // --- Helper 4: Build Torus Knot ---
    const buildTorusKnot = () => {
      const knotGeo = new THREE.TorusKnotGeometry(1.35, 0.38, 128, 32, 2, 3);
      activeGeometries.push(knotGeo);

      const pos = knotGeo.attributes.position;
      const count = pos.count;
      const colors = new Float32Array(count * 3);

      for (let i = 0; i < count; i++) {
        const u = i / count;
        const color = new THREE.Color();
        if (palette === 'tiranga') {
          if (u < 0.33) {
            color.lerpColors(new THREE.Color(0xff671f), new THREE.Color(0xffffff), u / 0.33);
          } else if (u < 0.66) {
            color.lerpColors(new THREE.Color(0xffffff), new THREE.Color(0x046a38), (u - 0.33) / 0.33);
          } else {
            color.lerpColors(new THREE.Color(0x046a38), new THREE.Color(0x06038d), (u - 0.66) / 0.34);
          }
        } else {
          color.setHSL((u + curPalette.particleHueBase) % 1.0, 0.95, 0.6);
        }
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }
      knotGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const knotMat = new THREE.MeshPhysicalMaterial({
        vertexColors: true,
        roughness: 0.12,
        metalness: 0.75,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        transmission: 0.35,
        thickness: 0.8,
        wireframe: isWireframe
      });
      activeMaterials.push(knotMat);

      const knotMesh = new THREE.Mesh(knotGeo, knotMat);
      mainMeshGroup.add(knotMesh);

      const wireMat = new THREE.MeshBasicMaterial({
        color: curPalette.secondary,
        wireframe: true,
        transparent: true,
        opacity: 0.28
      });
      activeMaterials.push(wireMat);
      const wireMesh = new THREE.Mesh(knotGeo, wireMat);
      wireMesh.scale.setScalar(1.03);
      mainMeshGroup.add(wireMesh);

      return { knotMesh, wireMesh };
    };

    // --- Helper 5: Build Geodesic Neural Core ---
    const buildNeuralCore = () => {
      const coreGeo = new THREE.IcosahedronGeometry(1.2, 1);
      activeGeometries.push(coreGeo);

      const coreMat = new THREE.MeshPhysicalMaterial({
        color: curPalette.primary,
        metalness: 0.3,
        roughness: 0.15,
        transmission: 0.55,
        thickness: 1.2,
        clearcoat: 1.0,
        flatShading: true,
        transparent: true,
        opacity: 0.9,
        wireframe: isWireframe
      });
      activeMaterials.push(coreMat);
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      mainMeshGroup.add(coreMesh);

      const wireGeo = new THREE.IcosahedronGeometry(1.3, 1);
      activeGeometries.push(wireGeo);
      const wireMat = new THREE.MeshBasicMaterial({
        color: curPalette.secondary,
        wireframe: true,
        transparent: true,
        opacity: 0.75
      });
      activeMaterials.push(wireMat);
      const wireMesh = new THREE.Mesh(wireGeo, wireMat);
      mainMeshGroup.add(wireMesh);

      const rings = [1.8, 2.2, 2.6].map((rad, i) => {
        const ringGeo = new THREE.TorusGeometry(rad, 0.018, 16, 90);
        activeGeometries.push(ringGeo);
        const ringMat = new THREE.MeshBasicMaterial({
          color: curPalette.lights[i % curPalette.lights.length],
          transparent: true,
          opacity: 0.5
        });
        activeMaterials.push(ringMat);
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = (Math.PI / 3) * i;
        ring.rotation.y = (Math.PI / 4) * i;
        mainMeshGroup.add(ring);
        return ring;
      });

      return { coreMesh, wireMesh, rings };
    };

    // --- Helper 6: Build Harmonic Particle Wavefield ---
    const buildParticleWave = () => {
      const cols = 36;
      const rows = 36;
      const count = cols * rows;
      const waveGeo = new THREE.BufferGeometry();
      activeGeometries.push(waveGeo);

      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const idx = (i * rows + j) * 3;
          const x = (i - cols / 2) * 0.18;
          const z = (j - rows / 2) * 0.18;
          const y = 0;

          positions[idx] = x;
          positions[idx + 1] = y;
          positions[idx + 2] = z;

          const color = new THREE.Color();
          if (palette === 'tiranga') {
            if (j < 12) {
              color.setHex(0xff671f);
            } else if (j < 24) {
              const centerDist = Math.abs(i - cols / 2);
              if (centerDist < 4 && Math.abs(j - rows / 2) < 4) {
                color.setHex(0x06038d);
              } else {
                color.setHex(0xffffff);
              }
            } else {
              color.setHex(0x046a38);
            }
          } else {
            color.setHSL((i / cols + j / rows + curPalette.particleHueBase) % 1.0, 0.9, 0.65);
          }
          colors[idx] = color.r;
          colors[idx + 1] = color.g;
          colors[idx + 2] = color.b;
        }
      }

      waveGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      waveGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const waveMat = new THREE.PointsMaterial({
        size: 0.13,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending
      });
      activeMaterials.push(waveMat);
      const points = new THREE.Points(waveGeo, waveMat);
      points.rotation.x = Math.PI / 5;
      mainMeshGroup.add(points);

      return { points, cols, rows };
    };

    // --- Helper 7: Build Talent Double Helix ---
    const buildHelix = () => {
      const strandPoints1 = [];
      const strandPoints2 = [];
      const numTurns = 3;
      const pointsPerTurn = 40;
      const totalPoints = numTurns * pointsPerTurn;
      const heightSpan = 4.2;

      for (let i = 0; i <= totalPoints; i++) {
        const t = (i / totalPoints);
        const y = (t - 0.5) * heightSpan;
        const angle = t * Math.PI * 2 * numTurns;
        const radius = 1.05;

        strandPoints1.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
        strandPoints2.push(new THREE.Vector3(Math.cos(angle + Math.PI) * radius, y, Math.sin(angle + Math.PI) * radius));
      }

      const curve1 = new THREE.CatmullRomCurve3(strandPoints1);
      const curve2 = new THREE.CatmullRomCurve3(strandPoints2);

      const tubeGeo1 = new THREE.TubeGeometry(curve1, 100, 0.05, 8, false);
      const tubeGeo2 = new THREE.TubeGeometry(curve2, 100, 0.05, 8, false);
      activeGeometries.push(tubeGeo1, tubeGeo2);

      const mat1 = new THREE.MeshStandardMaterial({
        color: curPalette.primary,
        emissive: curPalette.primary,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.8
      });
      const mat2 = new THREE.MeshStandardMaterial({
        color: curPalette.secondary,
        emissive: curPalette.secondary,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.8
      });
      activeMaterials.push(mat1, mat2);

      const strand1 = new THREE.Mesh(tubeGeo1, mat1);
      const strand2 = new THREE.Mesh(tubeGeo2, mat2);
      mainMeshGroup.add(strand1);
      mainMeshGroup.add(strand2);

      const rungLinesGroup = new THREE.Group();
      mainMeshGroup.add(rungLinesGroup);

      for (let i = 0; i < totalPoints; i += 3) {
        const p1 = strandPoints1[i];
        const p2 = strandPoints2[i];
        const rungGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
        activeGeometries.push(rungGeo);
        const rungMat = new THREE.LineBasicMaterial({
          color: curPalette.tertiary,
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending
        });
        activeMaterials.push(rungMat);
        const line = new THREE.Line(rungGeo, rungMat);
        rungLinesGroup.add(line);
      }

      return { strand1, strand2, rungLinesGroup };
    };

    let shapeData;
    if (shape === 'mountain') {
      shapeData = buildIceMountain();
    } else if (shape === 'chakra') {
      shapeData = buildAshokaChakra();
    } else if (shape === 'flag') {
      shapeData = buildTirangaFlag();
    } else if (shape === 'torus') {
      shapeData = buildTorusKnot();
    } else if (shape === 'core') {
      shapeData = buildNeuralCore();
    } else if (shape === 'wave') {
      shapeData = buildParticleWave();
    } else {
      shapeData = buildHelix();
    }

    // 5. AMBIENT GLOWING PARTICLE DUST (320 shimmering ice snowflakes)
    const starCount = ambient ? 220 : 320;
    const starGeo = new THREE.BufferGeometry();
    activeGeometries.push(starGeo);

    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 18;
      starPositions[i + 1] = (Math.random() - 0.5) * 14;
      starPositions[i + 2] = (Math.random() - 0.5) * 14;

      let c;
      if (palette === 'tiranga') {
        const tricolourPick = [0xff671f, 0xffffff, 0x046a38, 0x06038d][Math.floor(Math.random() * 4)];
        c = new THREE.Color(tricolourPick);
      } else {
        c = new THREE.Color(curPalette.lights[Math.floor(Math.random() * curPalette.lights.length)]);
      }
      starColors[i] = c.r;
      starColors[i + 1] = c.g;
      starColors[i + 2] = c.b;
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });
    activeMaterials.push(starMat);
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // 6. MOUSE INTERACTION & DRAG ORBIT ENGINE
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let currentZoom = camera.position.z;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        targetRotY += deltaX * 0.009;
        targetRotX += deltaY * 0.009;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
      } else {
        mouseX = normX * 0.35;
        mouseY = normY * 0.25;
      }
    };

    const onMouseDown = (e) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onWheel = (e) => {
      if (ambient) return;
      e.preventDefault();
      currentZoom += e.deltaY * 0.003;
      currentZoom = Math.max(3.0, Math.min(9.5, currentZoom));
      camera.position.z = currentZoom;
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('wheel', onWheel, { passive: false });

    // 7. ANIMATION LOOP
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const speed = (isTurbo ? 2.2 : 1.0) * (ambient ? 0.65 : 1.0);

      // Rotate orbiting point lights on distinct 3D axes
      pointLights.forEach((light, idx) => {
        const phase = idx * (Math.PI / 2);
        const radius = 5.2;
        light.position.x = Math.sin(elapsed * 0.7 * speed + phase) * radius;
        light.position.y = Math.cos(elapsed * 0.5 * speed + phase) * 3.6;
        light.position.z = Math.cos(elapsed * 0.6 * speed + phase) * radius;
      });

      // Handle shockwave expansion pulse
      if (shockwaveRef.current > 0) {
        shockwaveRef.current -= 0.035;
        const pulseScale = 1.0 + shockwaveRef.current * 0.25;
        mainMeshGroup.scale.set(pulseScale, pulseScale, pulseScale);
      } else {
        mainMeshGroup.scale.set(1.0, 1.0, 1.0);
      }

      // Animate Geometry specific features
      if (shape === 'mountain') {
        // Celestial Ashoka Chakra rotation in mountain sky
        shapeData.skyChakraGroup.rotation.z = -elapsed * 0.25 * speed;

        // Glacial breathing shimmer across ice mountain summits
        const pos = shapeData.mountainMesh.geometry.attributes.position;
        const orig = shapeData.origPositions;
        const baseH = shapeData.heightValues;
        for (let i = 0; i < shapeData.vertexCount; i += 3) {
          const px = orig[i * 3];
          const shimmer = Math.sin(px * 0.5 + elapsed * 1.5 * speed) * 0.06;
          pos.setZ(i, baseH[i] + shimmer);
        }
        pos.needsUpdate = true;

        // Slow panoramic drift of mountain range
        shapeData.mountainMesh.rotation.z = Math.sin(elapsed * 0.15 * speed) * 0.035;
      } else if (shape === 'chakra') {
        shapeData.wheelGroup.rotation.z = -elapsed * 0.4 * speed;
        shapeData.saffronAura.rotation.z = elapsed * 0.55 * speed;
        shapeData.greenAura.rotation.z = -elapsed * 0.5 * speed;
      } else if (shape === 'flag') {
        const pos = shapeData.flagMesh.geometry.attributes.position;
        const orig = shapeData.origPositions;
        for (let i = 0; i < shapeData.vertexCount; i++) {
          const px = orig[i * 3];
          const py = orig[i * 3 + 1];
          const distFromPole = Math.max(0, (px + 1.8) / 3.6);
          const waveZ = Math.sin((px * 2.2) - (elapsed * 3.6 * speed)) * (0.34 * Math.pow(distFromPole, 1.2))
                      + Math.cos((py * 1.8) - (elapsed * 2.6 * speed)) * (0.1 * distFromPole);
          pos.setZ(i, waveZ);
        }
        pos.needsUpdate = true;
        shapeData.flagMesh.geometry.computeVertexNormals();

        shapeData.chakraGroup.rotation.z = -elapsed * 0.45 * speed;
        shapeData.flagGroup.rotation.y = Math.sin(elapsed * 1.2) * 0.08;
      } else if (shape === 'torus') {
        mainMeshGroup.rotation.x = elapsed * 0.45 * speed;
        mainMeshGroup.rotation.y = elapsed * 0.65 * speed;
      } else if (shape === 'core') {
        shapeData.coreMesh.rotation.x = elapsed * 0.35 * speed;
        shapeData.coreMesh.rotation.y = elapsed * 0.55 * speed;
        shapeData.wireMesh.rotation.x = -elapsed * 0.25 * speed;
        shapeData.wireMesh.rotation.y = -elapsed * 0.45 * speed;
        shapeData.rings.forEach((ring, idx) => {
          ring.rotation.z = (idx % 2 === 0 ? 1 : -1) * elapsed * (0.3 + idx * 0.15) * speed;
        });
      } else if (shape === 'wave') {
        const posAttr = shapeData.points.geometry.attributes.position;
        const posArr = posAttr.array;
        const { cols, rows } = shapeData;

        for (let i = 0; i < cols; i++) {
          for (let j = 0; j < rows; j++) {
            const idx = (i * rows + j) * 3;
            const dist = Math.sqrt(Math.pow((i - cols / 2), 2) + Math.pow((j - rows / 2), 2));
            posArr[idx + 1] = Math.sin(dist * 0.4 - elapsed * 2.5 * speed) * 0.45 +
                              Math.cos(i * 0.3 + elapsed * speed) * 0.2;
          }
        }
        posAttr.needsUpdate = true;
        shapeData.points.rotation.y = elapsed * 0.15 * speed;
      } else if (shape === 'helix') {
        mainMeshGroup.rotation.y = elapsed * 0.7 * speed;
        mainMeshGroup.rotation.z = Math.sin(elapsed * 0.5) * 0.15;
      }

      // Gentle mountain snowfall drift
      if (shape === 'mountain') {
        const starPos = starPoints.geometry.attributes.position;
        const sArr = starPos.array;
        for (let s = 1; s < sArr.length; s += 3) {
          sArr[s] -= 0.025 * speed;
          if (sArr[s] < -7) sArr[s] = 7;
        }
        starPos.needsUpdate = true;
        starPoints.rotation.y = elapsed * 0.03;
      } else {
        rootGroup.position.y = Math.sin(elapsed * 1.6) * 0.12;
        starPoints.rotation.y = elapsed * 0.05;
        starPoints.rotation.x = Math.sin(elapsed * 0.03) * 0.08;
      }

      // Damped mouse rotation
      if (!isDragging) {
        targetRotY += (mouseX - targetRotY) * 0.05;
        targetRotX += (mouseY - targetRotX) * 0.05;
      }
      rootGroup.rotation.y = targetRotY;
      rootGroup.rotation.x = targetRotX;

      renderer.render(scene, camera);
      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    // 8. RESIZE LISTENER
    const onResize = () => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth;
      const newHeight = isFullscreen ? window.innerHeight : (parseInt(height, 10) || 420);
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', onResize);

    // 9. CLEANUP MEMORY
    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);

      renderer.dispose();
      activeGeometries.forEach(geo => geo.dispose());
      activeMaterials.forEach(mat => mat.dispose());
    };
  }, [shape, palette, isTurbo, isWireframe, isFullscreen, height, ambient, palettes]);

  const activeColorObj = palettes[palette] || palettes.tiranga;

  // Render ambient background mode (Smooth, atmospheric 3D Ice Mountain across full screen)
  if (ambient) {
    return (
      <div
        ref={containerRef}
        className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden select-none z-0 bg-gradient-to-b from-[#020510] via-[#081022] to-[#020611]"
      >
        <canvas ref={canvasRef} className="w-full h-full block opacity-95" />
        <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />
      </div>
    );
  }

  // Render full interactive hero mode
  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none transition-all duration-300 rounded-3xl group border border-white/15 bg-gradient-to-br from-slate-950 via-navy-950 to-slate-900 shadow-2xl ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none h-screen' : ''
      }`}
      style={{ height: isFullscreen ? '100vh' : height }}
    >
      {/* 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        onClick={triggerPulse}
        className="w-full h-full cursor-grab active:cursor-grabbing block"
      />

      {/* Dynamic Ambient Color Halos */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl pointer-events-none transition-all duration-500" />
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none transition-all duration-500" />

      {/* Top Left: Title Badge & Shape Selector */}
      <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-black/70 backdrop-blur-md border border-white/15 shadow-xl text-white">
          <span className="relative flex h-2.5 w-2.5">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${bloomPulse ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${bloomPulse ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
          </span>
          <span className={`text-[11px] font-extrabold tracking-wide uppercase bg-gradient-to-r ${activeColorObj.bgGrad} bg-clip-text text-transparent`}>
            {title}
          </span>
        </div>

        {/* 3D Geometry Selector Pills */}
        {showControls && (
          <div className="hidden sm:flex items-center bg-black/60 backdrop-blur-md rounded-2xl p-1 border border-white/15 shadow-lg gap-1">
            <button
              type="button"
              onClick={() => setShape('mountain')}
              title="3D Himalayan Ice Mountain in Indian Flag Colours"
              className={`px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 transition-all ${
                shape === 'mountain' ? 'bg-gradient-to-r from-orange-600 via-amber-500 to-emerald-600 text-white shadow-md ring-1 ring-white/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Mountain className="w-3.5 h-3.5 text-cyan-300" />
              <span>Ice Mountain</span>
            </button>
            <button
              type="button"
              onClick={() => setShape('chakra')}
              title="3D Ashoka Chakra (Dharma Wheel)"
              className={`px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 transition-all ${
                shape === 'chakra' ? 'bg-gradient-to-r from-blue-700 to-indigo-800 text-white shadow-md ring-1 ring-white/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Disc className="w-3 h-3 text-cyan-300" />
              <span>Ashoka Chakra</span>
            </button>
            <button
              type="button"
              onClick={() => setShape('flag')}
              title="3D Waving Indian Flag (Tiranga)"
              className={`px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 transition-all ${
                shape === 'flag' ? 'bg-gradient-to-r from-orange-600 via-amber-500 to-emerald-600 text-white shadow-md ring-1 ring-white/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>🇮🇳</span>
              <span>Tiranga Flag</span>
            </button>
            <button
              type="button"
              onClick={() => setShape('torus')}
              title="Chroma Torus Knot (Liquid Ribbon)"
              className={`px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 transition-all ${
                shape === 'torus' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Torus Knot</span>
            </button>
            <button
              type="button"
              onClick={() => setShape('wave')}
              title="Harmonic Particle Wavefield"
              className={`px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 transition-all ${
                shape === 'wave' ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Waves className="w-3 h-3 text-emerald-300" />
              <span>Wave Sea</span>
            </button>
          </div>
        )}
      </div>

      {/* Top Right: Color Presets & View Controls */}
      {showControls && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          {/* Color Palette Switcher */}
          <div className="flex items-center bg-black/60 backdrop-blur-md rounded-2xl p-1 border border-white/15 shadow-lg">
            {Object.entries(palettes).map(([key, pal]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPalette(key)}
                title={pal.name}
                className={`w-7 h-7 rounded-xl text-xs font-bold flex items-center justify-center transition-all ${
                  palette === key
                    ? 'bg-white/20 ring-2 ring-white/50 scale-105 shadow-md'
                    : 'opacity-65 hover:opacity-100 hover:scale-105'
                }`}
              >
                <span>{pal.tag}</span>
              </button>
            ))}
          </div>

          {/* Turbo Velocity Toggle */}
          <button
            type="button"
            onClick={() => setIsTurbo(!isTurbo)}
            title={isTurbo ? "Turbo Boost Active (Click to slow down)" : "Engage Turbo Speed"}
            className={`p-2 rounded-2xl border backdrop-blur-md transition-all shadow-lg ${
              isTurbo
                ? 'bg-amber-500/80 border-amber-300 text-white shadow-amber-500/30 ring-2 ring-amber-400/50'
                : 'bg-black/60 border-white/15 text-slate-300 hover:text-white'
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${isTurbo ? 'animate-bounce text-yellow-200' : ''}`} />
          </button>

          {/* Wireframe toggle */}
          <button
            type="button"
            onClick={() => setIsWireframe(!isWireframe)}
            title={isWireframe ? "Solid Mesh Shading" : "Holographic Wireframe"}
            className={`p-2 rounded-2xl border backdrop-blur-md transition-all shadow-lg text-xs font-bold ${
              isWireframe
                ? 'bg-cyan-500/80 border-cyan-300 text-white shadow-cyan-500/30'
                : 'bg-black/60 border-white/15 text-slate-300 hover:text-white'
            }`}
          >
            {isWireframe ? 'MESH' : 'WIRE'}
          </button>

          {/* Fullscreen toggle */}
          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            title={isFullscreen ? "Exit Fullscreen" : "Expand to Fullscreen"}
            className="p-2 rounded-2xl bg-black/60 border border-white/15 backdrop-blur-md text-slate-300 hover:text-white transition-all shadow-lg"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      )}

      {/* Bottom Bar: Interactive Hints and Pulse Trigger */}
      <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={triggerPulse}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/15 text-[11px] text-white hover:bg-white/15 transition-all shadow-md active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Click Canvas for Crystalline Shockwave</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-[10px] text-slate-300">
          <Compass className="w-3 h-3 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
          <span className="hidden sm:inline">Drag to Orbit 360° • Scroll Wheel to Zoom</span>
          <span className="sm:hidden">Drag to Orbit</span>
        </div>
      </div>
    </div>
  );
}
