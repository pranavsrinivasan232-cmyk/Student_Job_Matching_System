import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, GraduationCap, Compass, Zap } from 'lucide-react';

function checkWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export default function IndianStudentHero3D({ height = '360px', onExploreJobs }) {
  const containerRef = useRef(null);
  const [hasWebGL] = useState(() => checkWebGLSupport());
  const [isTurbo, setIsTurbo] = useState(false);
  const isTurboRef = useRef(false);

  useEffect(() => {
    isTurboRef.current = isTurbo;
  }, [isTurbo]);

  useEffect(() => {
    if (!hasWebGL || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 480;
    const heightPx = container.clientHeight || 360;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070d17, 0.045);

    const camera = new THREE.PerspectiveCamera(45, width / heightPx, 0.1, 100);
    camera.position.set(0, 1.4, 7.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, heightPx);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const saffronLight = new THREE.PointLight(0xff9933, 2.5, 20);
    saffronLight.position.set(-4, 3.5, 4);
    scene.add(saffronLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 2.5, 20);
    cyanLight.position.set(4, 2.5, 4);
    scene.add(cyanLight);

    const greenLight = new THREE.PointLight(0x10b981, 2.0, 18);
    greenLight.position.set(0, -3, 3);
    scene.add(greenLight);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const icoGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0x0a3a82,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
      metalness: 0.65,
      roughness: 0.25,
      wireframe: true,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    coreGroup.add(icoMesh);

    const innerGeo = new THREE.SphereGeometry(0.82, 32, 32);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.75,
      metalness: 0.3,
      roughness: 0.2,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    const createRing = (radius, color, tiltX, tiltY) => {
      const geo = new THREE.TorusGeometry(radius, 0.035, 16, 100);
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.8,
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.x = tiltX;
      ring.rotation.y = tiltY;
      coreGroup.add(ring);
      return ring;
    };

    const ringSaffron = createRing(2.2, 0xff9933, Math.PI / 3, 0.2);
    const ringWhite = createRing(2.55, 0xe2e8f0, -Math.PI / 4, -0.35);
    const ringGreen = createRing(2.9, 0x138808, Math.PI / 6, 0.55);

    const nodeColors = [0xff9933, 0x38bdf8, 0x10b981, 0xa855f7, 0xfacc15, 0xf43f5e];
    const nodes = nodeColors.map((col, idx) => {
      const geo = new THREE.OctahedronGeometry(0.22, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.55,
        metalness: 0.5,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const angle = (idx / nodeColors.length) * Math.PI * 2;
      mesh.userData = { angle, radius: 2.4 + (idx % 2) * 0.45, speed: 0.6 + idx * 0.08 };
      coreGroup.add(mesh);
      return mesh;
    });

    const starCount = 180;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.06, transparent: true, opacity: 0.75 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener('pointermove', handlePointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animId = 0;
    let elapsed = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const speedMult = isTurboRef.current ? 2.4 : 1;
      elapsed += delta * speedMult;

      icoMesh.rotation.y += 0.006 * speedMult;
      icoMesh.rotation.x += 0.003 * speedMult;
      innerMesh.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.05);

      ringSaffron.rotation.z += 0.008 * speedMult;
      ringWhite.rotation.z -= 0.006 * speedMult;
      ringGreen.rotation.z += 0.005 * speedMult;

      nodes.forEach((node, idx) => {
        const a = node.userData.angle + elapsed * node.userData.speed;
        const r = node.userData.radius;
        node.position.set(
          Math.cos(a) * r,
          Math.sin(elapsed * 1.4 + idx) * 0.7,
          Math.sin(a) * r
        );
        node.rotation.y += 0.02 * speedMult;
        node.rotation.x += 0.015 * speedMult;
      });

      stars.rotation.y += 0.0008 * speedMult;

      coreGroup.rotation.y += (pointer.x * 0.45 - coreGroup.rotation.y) * 0.05;
      coreGroup.rotation.x += (-pointer.y * 0.25 - coreGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      starGeo.dispose();
      starMat.dispose();
    };
  }, [hasWebGL]);

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-br from-slate-950 via-[#0d1829] to-slate-900 border border-white/15 shadow-2xl select-none"
      style={{ height }}
    >
      {hasWebGL ? (
        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 text-white">
          <GraduationCap className="w-12 h-12 text-amber-400 mb-3" />
          <p className="text-sm font-bold">3D Bharat Skill &amp; Placement Studio</p>
          <p className="text-xs text-slate-400 mt-1">Interactive vector core active</p>
        </div>
      )}

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[11px] font-bold text-white">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>🇮🇳 Indian Student 3D Orbit Studio</span>
        </div>

        <button
          type="button"
          onClick={() => setIsTurbo((prev) => !prev)}
          className={`pointer-events-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
            isTurbo
              ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
              : 'bg-black/50 text-slate-200 border-white/15 hover:bg-white/15'
          }`}
        >
          <Zap className="w-3 h-3" />
          <span>{isTurbo ? 'Turbo Orbit' : 'Normal Speed'}</span>
        </button>
      </div>

      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
        <div className="px-3 py-1.5 rounded-xl bg-black/55 backdrop-blur-md border border-white/10 text-[11px] text-slate-200 flex items-center gap-2">
          <Compass className="w-3.5 h-3.5 text-cyan-400" />
          <span>Move cursor to tilt 3D skill vectors</span>
        </div>

        {onExploreJobs && (
          <button
            type="button"
            onClick={onExploreJobs}
            className="pointer-events-auto px-3 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-emerald-600 text-white text-[11px] font-bold shadow-md hover:opacity-95 transition-opacity cursor-pointer"
          >
            Explore Jobs →
          </button>
        )}
      </div>
    </div>
  );
}
