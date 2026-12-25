import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * AuthBackground3D
 * Next-Gen 3D Interactive WebGL Background Canvas.
 * Supports:
 * 1. 'original': Original Talent Network Constellation & Connected Glowing Nodes (Default)
 * 2. 'thunder' : 8K Photorealistic Thunderstorm with Mouse-Move Lightning Arcs
 * 3. 'waves'   : 3D Undulating Aurora Wave Matrix
 * 4. 'bokeh'   : Floating 3D Luminous Glass Spheres
 * 5. 'aurora'  : Layered Fluid Northern Lights Ribbons
 * 6. 'galaxy'  : Hyperspace Cosmic Starfield
 */
export default function AuthBackground3D({ isDark = false, bgStyle = 'original' }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const mouseRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    worldX: 0,
    worldY: 0,
    prevWorldX: 0,
    prevWorldY: 0,
    speed: 0,
    isMoving: false,
    moveCooldown: 0
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 1000);

    // 2. High-Performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.4 : 1.05;

    // Memory Management Registry
    const disposables = [];
    const registerDisposable = (item) => {
      if (item && typeof item.dispose === 'function') disposables.push(item);
      return item;
    };

    // Helper: Generate photorealistic smooth circular glow texture
    const createPlasmaGlowTexture = () => {
      const texCanvas = document.createElement('canvas');
      texCanvas.width = 128;
      texCanvas.height = 128;
      const ctx = texCanvas.getContext('2d');
      const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.22, 'rgba(224, 242, 254, 0.95)');
      grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.45)');
      grad.addColorStop(0.8, 'rgba(168, 85, 247, 0.12)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
      const texture = new THREE.CanvasTexture(texCanvas);
      registerDisposable(texture);
      return texture;
    };

    const plasmaTexture = createPlasmaGlowTexture();

    // Base Atmospheric Lighting
    const ambientLight = new THREE.AmbientLight(
      isDark ? 0x030712 : 0xf1f5f9,
      isDark ? 0.8 : 1.8
    );
    scene.add(ambientLight);

    const saffronLight = new THREE.PointLight(0xff7700, isDark ? 1.6 : 1.3, 160);
    saffronLight.position.set(-50, 30, 35);
    scene.add(saffronLight);

    const skyLight = new THREE.PointLight(0x38bdf8, isDark ? 1.8 : 1.4, 160);
    skyLight.position.set(50, -25, 35);
    scene.add(skyLight);

    // =========================================================================
    // STYLE IMPLEMENTATIONS
    // =========================================================================
    let updateAnimation = () => {};

    if (bgStyle === 'original') {
      // -----------------------------------------------------------------------
      // 1. ORIGINAL TALENT NETWORK CONSTELLATION & FLOATING GLOW NODES
      // -----------------------------------------------------------------------
      camera.position.set(0, 0, 80);

      const particleCount = 130;
      const positions = new Float32Array(particleCount * 3);
      const velocities = [];
      const colors = new Float32Array(particleCount * 3);

      const colorPalette = isDark
        ? [
            new THREE.Color(0xff9933), // Saffron
            new THREE.Color(0x38bdf8), // Sky Blue
            new THREE.Color(0x10b981), // Emerald
            new THREE.Color(0xa855f7), // Purple
            new THREE.Color(0xffffff)  // White
          ]
        : [
            new THREE.Color(0x0d47a1), // Deep Navy
            new THREE.Color(0xff9933), // Saffron
            new THREE.Color(0x059669), // Emerald Green
            new THREE.Color(0x0284c7)  // Cyan Sky
          ];

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 135;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 92;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 60;

        velocities.push({
          x: (Math.random() - 0.5) * 0.045,
          y: (Math.random() - 0.5) * 0.045,
          z: (Math.random() - 0.5) * 0.02
        });

        const col = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
      }

      const particleGeometry = registerDisposable(new THREE.BufferGeometry());
      particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMaterial = registerDisposable(
        new THREE.PointsMaterial({
          size: isDark ? 2.6 : 2.5,
          map: plasmaTexture,
          transparent: true,
          vertexColors: true,
          blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
          opacity: isDark ? 0.92 : 0.85,
          depthWrite: false
        })
      );

      const pointCloud = new THREE.Points(particleGeometry, particleMaterial);
      scene.add(pointCloud);

      // Connecting Network Lines
      const maxConnections = 180;
      const linePositions = new Float32Array(maxConnections * 6);
      const lineColors = new Float32Array(maxConnections * 6);

      const lineGeometry = registerDisposable(new THREE.BufferGeometry());
      lineGeometry.setAttribute(
        'position',
        new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage)
      );
      lineGeometry.setAttribute(
        'color',
        new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage)
      );

      const lineMaterial = registerDisposable(
        new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: isDark ? 0.35 : 0.32,
          blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
          depthWrite: false
        })
      );

      const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lines);

      updateAnimation = (clock) => {
        pointCloud.rotation.y = clock * 0.12;
        pointCloud.rotation.x = Math.sin(clock * 0.15) * 0.06;

        const pos = particleGeometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
          pos[i * 3] += velocities[i].x;
          pos[i * 3 + 1] += velocities[i].y;
          pos[i * 3 + 2] += velocities[i].z;

          if (pos[i * 3] < -67 || pos[i * 3] > 67) velocities[i].x *= -1;
          if (pos[i * 3 + 1] < -46 || pos[i * 3 + 1] > 46) velocities[i].y *= -1;
          if (pos[i * 3 + 2] < -30 || pos[i * 3 + 2] > 30) velocities[i].z *= -1;
        }
        particleGeometry.attributes.position.needsUpdate = true;

        let lineVertexIndex = 0;
        let lineSegmentCount = 0;
        const connectThreshold = 23;

        for (let i = 0; i < particleCount && lineSegmentCount < maxConnections; i++) {
          for (let j = i + 1; j < particleCount && lineSegmentCount < maxConnections; j++) {
            const dx = pos[i * 3] - pos[j * 3];
            const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
            const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (dist < connectThreshold) {
              linePositions[lineVertexIndex * 3] = pos[i * 3];
              linePositions[lineVertexIndex * 3 + 1] = pos[i * 3 + 1];
              linePositions[lineVertexIndex * 3 + 2] = pos[i * 3 + 2];

              linePositions[(lineVertexIndex + 1) * 3] = pos[j * 3];
              linePositions[(lineVertexIndex + 1) * 3 + 1] = pos[j * 3 + 1];
              linePositions[(lineVertexIndex + 1) * 3 + 2] = pos[j * 3 + 2];

              const alpha = 1.0 - dist / connectThreshold;
              if (isDark) {
                lineColors[lineVertexIndex * 3] = 0.95 * alpha;
                lineColors[lineVertexIndex * 3 + 1] = 0.6 * alpha;
                lineColors[lineVertexIndex * 3 + 2] = 0.2 * alpha;

                lineColors[(lineVertexIndex + 1) * 3] = 0.2 * alpha;
                lineColors[(lineVertexIndex + 1) * 3 + 1] = 0.8 * alpha;
                lineColors[(lineVertexIndex + 1) * 3 + 2] = 0.6 * alpha;
              } else {
                lineColors[lineVertexIndex * 3] = 0.08 * alpha;
                lineColors[lineVertexIndex * 3 + 1] = 0.45 * alpha;
                lineColors[lineVertexIndex * 3 + 2] = 0.8 * alpha;

                lineColors[(lineVertexIndex + 1) * 3] = 0.9 * alpha;
                lineColors[(lineVertexIndex + 1) * 3 + 1] = 0.45 * alpha;
                lineColors[(lineVertexIndex + 1) * 3 + 2] = 0.1 * alpha;
              }

              lineVertexIndex += 2;
              lineSegmentCount++;
            }
          }
        }

        lineGeometry.setDrawRange(0, lineSegmentCount * 2);
        lineGeometry.attributes.position.needsUpdate = true;
        lineGeometry.attributes.color.needsUpdate = true;
        lines.rotation.y = pointCloud.rotation.y;
        lines.rotation.x = pointCloud.rotation.x;
      };

    } else if (bgStyle === 'thunder') {
      // -----------------------------------------------------------------------
      // 2. 8K PHOTOREALISTIC THUNDER & LIGHTNING
      // -----------------------------------------------------------------------
      camera.position.set(0, 0, 75);

      const skyFlashLight = new THREE.PointLight(0xe0f2fe, 0, 350);
      skyFlashLight.position.set(0, 38, 25);
      scene.add(skyFlashLight);

      const cloudInternalLight = new THREE.PointLight(0x38bdf8, 0, 220);
      cloudInternalLight.position.set(0, 28, 10);
      scene.add(cloudInternalLight);

      const mouseArcLight = new THREE.PointLight(0x67e8f9, 0, 160);
      mouseArcLight.position.set(0, 0, 20);
      scene.add(mouseArcLight);

      const cloudGroup = new THREE.Group();
      scene.add(cloudGroup);
      const cloudCount = 30;
      const clouds = [];

      const cloudTexCanvas = document.createElement('canvas');
      cloudTexCanvas.width = 256;
      cloudTexCanvas.height = 256;
      const cctx = cloudTexCanvas.getContext('2d');
      const cloudGrad = cctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      cloudGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      cloudGrad.addColorStop(0.32, 'rgba(215, 235, 255, 0.52)');
      cloudGrad.addColorStop(0.68, 'rgba(130, 165, 220, 0.16)');
      cloudGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      cctx.fillStyle = cloudGrad;
      cctx.fillRect(0, 0, 256, 256);
      const cloudTexture = registerDisposable(new THREE.CanvasTexture(cloudTexCanvas));

      for (let i = 0; i < cloudCount; i++) {
        const cloudGeom = registerDisposable(
          new THREE.PlaneGeometry(90 + Math.random() * 60, 45 + Math.random() * 35)
        );
        const cloudMat = registerDisposable(
          new THREE.MeshLambertMaterial({
            map: cloudTexture,
            transparent: true,
            opacity: isDark ? 0.38 + Math.random() * 0.28 : 0.18 + Math.random() * 0.15,
            color: isDark
              ? i % 3 === 0
                ? 0x0f152b
                : i % 3 === 1
                ? 0x080c1d
                : 0x04060f
              : i % 2 === 0
              ? 0x93c5fd
              : 0xc7d2fe,
            emissive: 0x000000,
            depthWrite: false,
            blending: THREE.NormalBlending
          })
        );

        const cloudMesh = new THREE.Mesh(cloudGeom, cloudMat);
        cloudMesh.position.set(
          (Math.random() - 0.5) * 170,
          10 + Math.random() * 40,
          -15 + (Math.random() - 0.5) * 40
        );
        cloudMesh.rotation.z = (Math.random() - 0.5) * 0.4;
        cloudMesh.userData = {
          baseX: cloudMesh.position.x,
          speed: 0.03 + Math.random() * 0.05,
          origOpacity: cloudMat.opacity
        };
        cloudGroup.add(cloudMesh);
        clouds.push(cloudMesh);
      }

      const MAX_LIGHTNING_SEGMENTS = 180;
      const boltCorePos = new Float32Array(MAX_LIGHTNING_SEGMENTS * 6);
      const boltGlowPos = new Float32Array(MAX_LIGHTNING_SEGMENTS * 6);
      const boltCoronaPos = new Float32Array(MAX_LIGHTNING_SEGMENTS * 6);

      const boltCoreGeom = registerDisposable(new THREE.BufferGeometry());
      const boltGlowGeom = registerDisposable(new THREE.BufferGeometry());
      const boltCoronaGeom = registerDisposable(new THREE.BufferGeometry());

      boltCoreGeom.setAttribute('position', new THREE.BufferAttribute(boltCorePos, 3));
      boltGlowGeom.setAttribute('position', new THREE.BufferAttribute(boltGlowPos, 3));
      boltCoronaGeom.setAttribute('position', new THREE.BufferAttribute(boltCoronaPos, 3));

      const boltCoreMat = registerDisposable(
        new THREE.LineBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      const boltGlowMat = registerDisposable(
        new THREE.LineBasicMaterial({
          color: isDark ? 0x38bdf8 : 0x0284c7,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      const boltCoronaMat = registerDisposable(
        new THREE.LineBasicMaterial({
          color: 0xa855f7,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );

      const boltCoreLines = new THREE.LineSegments(boltCoreGeom, boltCoreMat);
      const boltGlowLines = new THREE.LineSegments(boltGlowGeom, boltGlowMat);
      const boltCoronaLines = new THREE.LineSegments(boltCoronaGeom, boltCoronaMat);

      scene.add(boltCoronaLines);
      scene.add(boltGlowLines);
      scene.add(boltCoreLines);

      const MAX_JOINTS = 120;
      const jointPositions = new Float32Array(MAX_JOINTS * 3);
      const jointGeom = registerDisposable(new THREE.BufferGeometry());
      jointGeom.setAttribute('position', new THREE.BufferAttribute(jointPositions, 3));
      const jointMat = registerDisposable(
        new THREE.PointsMaterial({
          size: 4.8,
          map: plasmaTexture,
          color: 0xe0f2fe,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      const jointPoints = new THREE.Points(jointGeom, jointMat);
      scene.add(jointPoints);

      const shockwaveGeom = registerDisposable(new THREE.RingGeometry(0.5, 2.5, 36));
      const shockwaveMat = registerDisposable(
        new THREE.MeshBasicMaterial({
          color: 0x67e8f9,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      const shockwave = new THREE.Mesh(shockwaveGeom, shockwaveMat);
      shockwave.position.set(0, -999, 0);
      scene.add(shockwave);
      let shockwaveScale = 1;
      let shockwaveActive = false;

      let activeSegmentCount = 0;
      let activeJointCount = 0;

      const generateFractalLightning = (startX, startY, startZ, endX, endY, endZ) => {
        let segIdx = 0;
        let jointIdx = 0;

        const addSegment = (x1, y1, z1, x2, y2, z2) => {
          if (segIdx >= MAX_LIGHTNING_SEGMENTS) return;
          const i = segIdx * 6;

          boltCorePos[i] = x1;
          boltCorePos[i + 1] = y1;
          boltCorePos[i + 2] = z1;
          boltCorePos[i + 3] = x2;
          boltCorePos[i + 4] = y2;
          boltCorePos[i + 5] = z2;

          boltGlowPos[i] = x1;
          boltGlowPos[i + 1] = y1;
          boltGlowPos[i + 2] = z1;
          boltGlowPos[i + 3] = x2;
          boltGlowPos[i + 4] = y2;
          boltGlowPos[i + 5] = z2;

          boltCoronaPos[i] = x1;
          boltCoronaPos[i + 1] = y1;
          boltCoronaPos[i + 2] = z1;
          boltCoronaPos[i + 3] = x2;
          boltCoronaPos[i + 4] = y2;
          boltCoronaPos[i + 5] = z2;

          segIdx++;

          if (jointIdx < MAX_JOINTS && Math.random() < 0.6) {
            jointPositions[jointIdx * 3] = x2;
            jointPositions[jointIdx * 3 + 1] = y2;
            jointPositions[jointIdx * 3 + 2] = z2;
            jointIdx++;
          }
        };

        const subdivide = (x1, y1, z1, x2, y2, z2, depth, maxDepth, branchProb) => {
          if (depth >= maxDepth || segIdx >= MAX_LIGHTNING_SEGMENTS - 2) {
            addSegment(x1, y1, z1, x2, y2, z2);
            return;
          }

          const dx = x2 - x1;
          const dy = y2 - y1;
          const dz = z2 - z1;
          const len = Math.sqrt(dx * dx + dy * dy + dz * dz);

          const roughness = 0.38 / (depth * 0.4 + 1.0);
          const midX = (x1 + x2) * 0.5 + (Math.random() - 0.5) * len * roughness;
          const midY = (y1 + y2) * 0.5 + (Math.random() - 0.5) * len * roughness * 0.4;
          const midZ = (z1 + z2) * 0.5 + (Math.random() - 0.5) * len * roughness * 0.5;

          if (Math.random() < branchProb && depth < maxDepth - 1 && segIdx < MAX_LIGHTNING_SEGMENTS - 8) {
            const forkAngleX = (Math.random() - 0.5) * 14;
            const forkAngleY = (Math.random() * -0.7 - 0.3) * len * 0.65;
            const forkAngleZ = (Math.random() - 0.5) * 8;
            subdivide(
              midX,
              midY,
              midZ,
              midX + forkAngleX,
              midY + forkAngleY,
              midZ + forkAngleZ,
              depth + 1,
              maxDepth,
              branchProb * 0.4
            );
          }

          subdivide(x1, y1, z1, midX, midY, midZ, depth + 1, maxDepth, branchProb);
          subdivide(midX, midY, midZ, x2, y2, z2, depth + 1, maxDepth, branchProb);
        };

        subdivide(startX, startY, startZ, endX, endY, endZ, 0, 5, 0.45);

        activeSegmentCount = segIdx;
        activeJointCount = jointIdx;

        boltCoreGeom.attributes.position.needsUpdate = true;
        boltGlowGeom.attributes.position.needsUpdate = true;
        boltCoronaGeom.attributes.position.needsUpdate = true;
        jointGeom.attributes.position.needsUpdate = true;

        boltCoreGeom.setDrawRange(0, activeSegmentCount * 2);
        boltGlowGeom.setDrawRange(0, activeSegmentCount * 2);
        boltCoronaGeom.setDrawRange(0, activeSegmentCount * 2);
        jointGeom.setDrawRange(0, activeJointCount);
      };

      const MOUSE_ARC_POINTS = 28;
      const mouseArcPos = new Float32Array(MOUSE_ARC_POINTS * 6);
      const mouseArcGeom = registerDisposable(new THREE.BufferGeometry());
      mouseArcGeom.setAttribute('position', new THREE.BufferAttribute(mouseArcPos, 3));

      const mouseArcCoreMat = registerDisposable(
        new THREE.LineBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      const mouseArcGlowMat = registerDisposable(
        new THREE.LineBasicMaterial({
          color: isDark ? 0x00f0ff : 0x0284c7,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      const mouseArcCore = new THREE.LineSegments(mouseArcGeom, mouseArcCoreMat);
      const mouseArcGlow = new THREE.LineSegments(mouseArcGeom, mouseArcGlowMat);
      scene.add(mouseArcGlow);
      scene.add(mouseArcCore);

      let strikeState = 0;
      let strikeDuration = 24;
      let nextStrikeCooldown = 55 + Math.random() * 65;
      let mouseArcOpacity = 0;

      const triggerLightningStrike = (targetX = null, targetY = null) => {
        strikeState = 1.0;
        strikeDuration = 24;
        nextStrikeCooldown = 70 + Math.random() * 110;

        const startX = targetX !== null ? targetX + (Math.random() - 0.5) * 25 : (Math.random() - 0.5) * 85;
        const startY = 46 + Math.random() * 8;
        const startZ = (Math.random() - 0.5) * 15;

        const endX = targetX !== null ? targetX : startX + (Math.random() - 0.5) * 45;
        const endY = targetY !== null ? targetY : -34 + (Math.random() - 0.5) * 12;
        const endZ = (Math.random() - 0.5) * 20;

        skyFlashLight.position.set(startX, startY - 8, startZ + 20);
        cloudInternalLight.position.set(startX * 0.6, 32, startZ);

        generateFractalLightning(startX, startY, startZ, endX, endY, endZ);

        shockwave.position.set(endX, endY, endZ);
        shockwave.scale.set(1, 1, 1);
        shockwaveScale = 1;
        shockwaveActive = true;
      };

      const handlePointerDown = (e) => {
        const normX = (e.clientX / window.innerWidth) * 2 - 1;
        const normY = -(e.clientY / window.innerHeight) * 2 + 1;
        triggerLightningStrike(normX * 55, normY * 35);
      };
      window.addEventListener('pointerdown', handlePointerDown);
      disposables.push({ dispose: () => window.removeEventListener('pointerdown', handlePointerDown) });

      setTimeout(() => triggerLightningStrike(), 200);

      updateAnimation = () => {
        clouds.forEach((cm) => {
          cm.position.x += cm.userData.speed;
          if (cm.position.x > 95) cm.position.x = -95;
        });

        const m = mouseRef.current;
        if (m.isMoving || m.moveCooldown > 0) {
          if (m.isMoving) {
            mouseArcOpacity = Math.min(mouseArcOpacity + 0.35, 1.0);
            m.moveCooldown = 14;
          } else {
            m.moveCooldown--;
            mouseArcOpacity = Math.max(mouseArcOpacity - 0.08, 0);
          }

          const cloudAnchorX = m.worldX * 0.35 + Math.sin(Date.now() * 0.006) * 10;
          const cloudAnchorY = 42;
          const cloudAnchorZ = 5;

          let ax = cloudAnchorX;
          let ay = cloudAnchorY;
          let az = cloudAnchorZ;

          const numSegments = MOUSE_ARC_POINTS;
          const stepX = (m.worldX - cloudAnchorX) / numSegments;
          const stepY = (m.worldY - cloudAnchorY) / numSegments;
          const stepZ = (10 - cloudAnchorZ) / numSegments;

          for (let s = 0; s < numSegments; s++) {
            const i = s * 6;
            const jitterX = (s > 0 && s < numSegments - 1) ? (Math.random() - 0.5) * 4.2 : 0;
            const jitterY = (s > 0 && s < numSegments - 1) ? (Math.random() - 0.5) * 2.2 : 0;
            const jitterZ = (s > 0 && s < numSegments - 1) ? (Math.random() - 0.5) * 3.5 : 0;

            const nextX = ax + stepX + jitterX;
            const nextY = ay + stepY + jitterY;
            const nextZ = az + stepZ + jitterZ;

            mouseArcPos[i] = ax;
            mouseArcPos[i + 1] = ay;
            mouseArcPos[i + 2] = az;
            mouseArcPos[i + 3] = nextX;
            mouseArcPos[i + 4] = nextY;
            mouseArcPos[i + 5] = nextZ;

            ax = nextX;
            ay = nextY;
            az = nextZ;
          }

          mouseArcGeom.attributes.position.needsUpdate = true;
          mouseArcGeom.setDrawRange(0, numSegments * 2);

          mouseArcLight.position.set(m.worldX, m.worldY, 15);
          mouseArcLight.intensity = mouseArcOpacity * (isDark ? 6.5 : 3.5);

          mouseArcCoreMat.opacity = mouseArcOpacity;
          mouseArcGlowMat.opacity = mouseArcOpacity * 0.9;

          if (m.speed > 35 && Math.random() < 0.08 && strikeState <= 0) {
            triggerLightningStrike(m.worldX, m.worldY);
          }
        } else {
          mouseArcCoreMat.opacity = 0;
          mouseArcGlowMat.opacity = 0;
          mouseArcLight.intensity = 0;
        }

        m.isMoving = false;

        if (strikeState > 0) {
          strikeState -= 1 / strikeDuration;

          let strobe = 0;
          if (strikeState > 0.8) {
            strobe = 1.0;
          } else if (strikeState > 0.65) {
            strobe = 0.25;
          } else if (strikeState > 0.45) {
            strobe = 0.9;
          } else if (strikeState > 0.25) {
            strobe = Math.random() > 0.35 ? 0.65 : 0.2;
          } else {
            strobe = strikeState * 2.0;
          }

          boltCoreMat.opacity = strobe * 1.0;
          boltGlowMat.opacity = strobe * 0.92;
          boltCoronaMat.opacity = strobe * 0.85;
          jointMat.opacity = strobe * 0.95;

          skyFlashLight.intensity = strobe * (isDark ? 14.0 : 7.0);
          cloudInternalLight.intensity = strobe * (isDark ? 9.0 : 4.5);

          clouds.forEach((cm) => {
            cm.material.opacity = cm.userData.origOpacity + strobe * 0.55;
            if (isDark) {
              cm.material.emissive.setHex(strobe > 0.5 ? 0x0c2540 : 0x050d18);
            }
          });
        } else {
          boltCoreMat.opacity = 0;
          boltGlowMat.opacity = 0;
          boltCoronaMat.opacity = 0;
          jointMat.opacity = 0;
          skyFlashLight.intensity = 0;
          cloudInternalLight.intensity = 0;

          clouds.forEach((cm) => {
            cm.material.opacity = cm.userData.origOpacity;
            cm.material.emissive.setHex(0x000000);
          });

          nextStrikeCooldown--;
          if (nextStrikeCooldown <= 0) {
            triggerLightningStrike();
          }
        }

        if (shockwaveActive) {
          shockwaveScale += 1.8;
          shockwave.scale.set(shockwaveScale, shockwaveScale, 1);
          shockwaveMat.opacity = Math.max(1.0 - shockwaveScale / 25, 0);
          if (shockwaveScale > 25) {
            shockwaveActive = false;
            shockwaveMat.opacity = 0;
          }
        }
      };

    } else if (bgStyle === 'waves') {
      // -----------------------------------------------------------------------
      // 3. 3D UNDULATING AURORA WAVE MATRIX
      // -----------------------------------------------------------------------
      camera.position.set(0, -22, 60);
      camera.rotation.x = 0.42;

      const gridX = 72;
      const gridY = 48;
      const sep = 2.4;
      const particleCount = gridX * gridY;

      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const basePositions = [];

      const colSaffron = new THREE.Color(isDark ? 0xff9933 : 0xe07a14);
      const colCyan = new THREE.Color(isDark ? 0x38bdf8 : 0x0284c7);
      const colEmerald = new THREE.Color(isDark ? 0x10b981 : 0x059669);
      const colPurple = new THREE.Color(isDark ? 0xa855f7 : 0x7c3aed);
      const tempCol = new THREE.Color();

      let idx = 0;
      for (let iy = 0; iy < gridY; iy++) {
        for (let ix = 0; ix < gridX; ix++) {
          const posX = (ix - gridX / 2) * sep;
          const posY = (iy - gridY / 2) * sep;

          positions[idx * 3] = posX;
          positions[idx * 3 + 1] = posY;
          positions[idx * 3 + 2] = 0;

          basePositions.push({ x: posX, y: posY });

          const ratioX = ix / gridX;
          if (ratioX < 0.45) {
            tempCol.copy(colSaffron).lerp(colCyan, ratioX / 0.45);
          } else if (ratioX < 0.75) {
            tempCol.copy(colCyan).lerp(colEmerald, (ratioX - 0.45) / 0.3);
          } else {
            tempCol.copy(colEmerald).lerp(colPurple, (ratioX - 0.75) / 0.25);
          }

          colors[idx * 3] = tempCol.r;
          colors[idx * 3 + 1] = tempCol.g;
          colors[idx * 3 + 2] = tempCol.b;

          idx++;
        }
      }

      const waveGeometry = registerDisposable(new THREE.BufferGeometry());
      waveGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      waveGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const waveMaterial = registerDisposable(
        new THREE.PointsMaterial({
          size: isDark ? 2.6 : 2.2,
          map: plasmaTexture,
          vertexColors: true,
          transparent: true,
          opacity: isDark ? 0.92 : 0.75,
          blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
          depthWrite: false
        })
      );

      const waveMesh = new THREE.Points(waveGeometry, waveMaterial);
      scene.add(waveMesh);

      updateAnimation = (clock) => {
        const posArray = waveGeometry.attributes.position.array;
        const mouseX = mouseRef.current.worldX;
        const mouseY = mouseRef.current.worldY;

        for (let i = 0; i < particleCount; i++) {
          const bp = basePositions[i];
          const dx = bp.x - mouseX;
          const dy = bp.y - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          let mouseInfluence = 0;
          if (dist < 32) {
            mouseInfluence = Math.sin(dist * 0.35 - clock * 4) * (1 - dist / 32) * 6.5;
          }

          posArray[i * 3 + 2] =
            Math.sin(bp.x * 0.08 + clock * 2.2) * 4.2 +
            Math.cos(bp.y * 0.12 + clock * 1.8) * 3.8 +
            Math.sin((bp.x + bp.y) * 0.05 + clock * 1.4) * 2.5 +
            mouseInfluence;
        }

        waveGeometry.attributes.position.needsUpdate = true;
        waveMesh.rotation.z = Math.sin(clock * 0.2) * 0.04;
      };

    } else if (bgStyle === 'bokeh') {
      // -----------------------------------------------------------------------
      // 4. FLOATING 3D LUMINOUS GLASS SPHERES
      // -----------------------------------------------------------------------
      camera.position.set(0, 0, 75);

      const sphereGroup = new THREE.Group();
      scene.add(sphereGroup);

      const sphereCount = 28;
      const spheres = [];
      const spherePalette = isDark
        ? [0xff9933, 0x38bdf8, 0x10b981, 0xa855f7, 0xf59e0b]
        : [0x0284c7, 0x059669, 0xf59e0b, 0x6366f1, 0xec4899];

      for (let i = 0; i < sphereCount; i++) {
        const radius = 1.2 + Math.random() * 3.2;
        const geom = registerDisposable(new THREE.SphereGeometry(radius, 24, 24));
        const colHex = spherePalette[i % spherePalette.length];

        const mat = registerDisposable(
          new THREE.MeshPhysicalMaterial({
            color: colHex,
            roughness: 0.15,
            metalness: 0.1,
            transmission: isDark ? 0.75 : 0.6,
            thickness: 1.8,
            transparent: true,
            opacity: isDark ? 0.7 : 0.55,
            reflectivity: 0.9,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1
          })
        );

        const sphere = new THREE.Mesh(geom, mat);
        sphere.position.set(
          (Math.random() - 0.5) * 120,
          (Math.random() - 0.5) * 75,
          (Math.random() - 0.5) * 50
        );

        sphere.userData = {
          baseX: sphere.position.x,
          baseY: sphere.position.y,
          speed: 0.3 + Math.random() * 0.7,
          floatOffset: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.02
        };

        sphereGroup.add(sphere);
        spheres.push(sphere);
      }

      updateAnimation = (clock) => {
        spheres.forEach((s) => {
          const ud = s.userData;
          s.position.y = ud.baseY + Math.sin(clock * ud.speed + ud.floatOffset) * 6;
          s.position.x = ud.baseX + Math.cos(clock * ud.speed * 0.7 + ud.floatOffset) * 4;
          s.rotation.y += ud.rotSpeed;
          s.rotation.x += ud.rotSpeed * 0.5;
        });
        sphereGroup.rotation.y = clock * 0.05;
      };

    } else if (bgStyle === 'aurora') {
      // -----------------------------------------------------------------------
      // 5. LAYERED FLUID 3D NORTHERN LIGHTS SILK RIBBONS
      // -----------------------------------------------------------------------
      camera.position.set(0, 0, 70);

      const ribbonGroup = new THREE.Group();
      scene.add(ribbonGroup);

      const ribbonLayers = 4;
      const ribbons = [];
      const ribbonPalette = [
        [0xff9933, 0xfbbf24],
        [0x38bdf8, 0x818cf8],
        [0x10b981, 0x34d399],
        [0xa855f7, 0xec4899]
      ];

      for (let i = 0; i < ribbonLayers; i++) {
        const geom = registerDisposable(new THREE.PlaneGeometry(140, 35, 64, 16));
        const mat = registerDisposable(
          new THREE.MeshStandardMaterial({
            color: ribbonPalette[i % ribbonPalette.length][0],
            emissive: ribbonPalette[i % ribbonPalette.length][1],
            emissiveIntensity: isDark ? 0.6 : 0.3,
            transparent: true,
            opacity: isDark ? 0.38 : 0.25,
            side: THREE.DoubleSide,
            blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending
          })
        );

        const mesh = new THREE.Mesh(geom, mat);
        mesh.position.set(0, (i - 1.5) * 12, (i - 1.5) * 10 - 10);
        mesh.rotation.x = 0.25 + i * 0.05;
        mesh.userData = {
          speed: 1.0 + i * 0.35,
          offset: i * 1.5
        };

        ribbonGroup.add(mesh);
        ribbons.push(mesh);
      }

      updateAnimation = (clock) => {
        ribbons.forEach((r) => {
          const pos = r.geometry.attributes.position.array;
          const ud = r.userData;

          for (let i = 0; i < pos.length; i += 3) {
            const x = pos[i];
            const y = pos[i + 1];
            pos[i + 2] =
              Math.sin(x * 0.06 + clock * ud.speed + ud.offset) * 7.5 +
              Math.cos(y * 0.1 + clock * ud.speed * 0.8) * 4.5;
          }
          r.geometry.attributes.position.needsUpdate = true;
        });
        ribbonGroup.rotation.y = Math.sin(clock * 0.2) * 0.08;
      };

    } else if (bgStyle === 'galaxy') {
      // -----------------------------------------------------------------------
      // 6. HYPERSPACE COSMIC STARFIELD & PARTICLE VORTEX
      // -----------------------------------------------------------------------
      camera.position.set(0, 0, 80);

      const starCount = 1200;
      const positions = new Float32Array(starCount * 3);
      const colors = new Float32Array(starCount * 3);

      const colorPicks = isDark
        ? [new THREE.Color(0xff9933), new THREE.Color(0x38bdf8), new THREE.Color(0x10b981), new THREE.Color(0xffffff)]
        : [new THREE.Color(0x0284c7), new THREE.Color(0x059669), new THREE.Color(0xd97706), new THREE.Color(0x6366f1)];

      for (let i = 0; i < starCount; i++) {
        const armIndex = i % 3;
        const angle = (i / starCount) * Math.PI * 8 + (armIndex * Math.PI * 2) / 3;
        const radius = (i / starCount) * 65 + Math.random() * 8;

        positions[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 6;
        positions[i * 3 + 1] = Math.sin(angle) * radius + (Math.random() - 0.5) * 6;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 30;

        const col = colorPicks[Math.floor(Math.random() * colorPicks.length)];
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
      }

      const galaxyGeometry = registerDisposable(new THREE.BufferGeometry());
      galaxyGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      galaxyGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const galaxyMaterial = registerDisposable(
        new THREE.PointsMaterial({
          size: 2.2,
          map: plasmaTexture,
          vertexColors: true,
          transparent: true,
          opacity: isDark ? 0.9 : 0.7,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );

      const galaxy = new THREE.Points(galaxyGeometry, galaxyMaterial);
      scene.add(galaxy);

      updateAnimation = (clock) => {
        galaxy.rotation.z = clock * 0.12;
        galaxy.rotation.x = Math.sin(clock * 0.25) * 0.15;
      };
    }

    // =========================================================================
    // INTERACTION & RENDER LOOP
    // =========================================================================
    const handleMouseMove = (e) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.targetX = normX * 10;
      mouseRef.current.targetY = normY * 6;

      const newWorldX = normX * 55;
      const newWorldY = normY * 35;

      const dx = newWorldX - mouseRef.current.worldX;
      const dy = newWorldY - mouseRef.current.worldY;
      mouseRef.current.speed = Math.sqrt(dx * dx + dy * dy);

      mouseRef.current.prevWorldX = mouseRef.current.worldX;
      mouseRef.current.prevWorldY = mouseRef.current.worldY;
      mouseRef.current.worldX = newWorldX;
      mouseRef.current.worldY = newWorldY;
      mouseRef.current.isMoving = true;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    let clock = 0;
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      clock += 0.01;

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      if (bgStyle === 'waves') {
        camera.position.x = mouseRef.current.x * 0.6;
      } else {
        camera.position.x = mouseRef.current.x;
        camera.position.y = mouseRef.current.y;
        camera.lookAt(0, 0, 0);
      }

      updateAnimation(clock);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => d && typeof d.dispose === 'function' && d.dispose());
      renderer.dispose();
    };
  }, [isDark, bgStyle]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
