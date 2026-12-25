import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function checkWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (c.getContext('webgl') || c.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export default function Bot3DIcon({ size = 56, showWave = false, className = '' }) {
  const mountRef = useRef(null);
  const [hasWebGL] = useState(() => checkWebGL());

  useEffect(() => {
    if (!hasWebGL || !mountRef.current) return;

    const container = mountRef.current;
    const width = size;
    const height = size;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0.08, showWave ? 4.3 : 3.55);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio 3D lighting matching the cyan/teal bot + purple rim
    const ambient = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe0f7fa, 2.2);
    keyLight.position.set(2.5, 3.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xd946ef, showWave ? 2.4 : 1.1, 12);
    rimLight.position.set(-2.2, -1.6, 2.2);
    scene.add(rimLight);

    const botGroup = new THREE.Group();
    scene.add(botGroup);

    // Materials
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x3ba8bf,
      roughness: 0.28,
      metalness: 0.18,
    });

    const headphoneMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      roughness: 0.25,
      metalness: 0.25,
    });

    const cushionMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.65,
      metalness: 0.1,
    });

    const visorMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0xe2e8f0,
      emissiveIntensity: 0.35,
      roughness: 0.15,
    });

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9 });

    // 1. Rounded-cube Head (built cleanly with Box + beveled feel using Capsule/Sphere corners or Extrude)
    const shape = new THREE.Shape();
    const w = 1.26;
    const h = 1.05;
    const r = 0.26;
    shape.moveTo(-w / 2 + r, -h / 2);
    shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r);
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

    const headGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.12,
      bevelSegments: 5,
    });
    headGeo.center();
    const headMesh = new THREE.Mesh(headGeo, bodyMat);
    botGroup.add(headMesh);

    // 2. White Face Screen Visor
    const visorShape = new THREE.Shape();
    const vw = 0.94;
    const vh = 0.62;
    const vr = 0.14;
    visorShape.moveTo(-vw / 2 + vr, -vh / 2);
    visorShape.lineTo(vw / 2 - vr, -vh / 2);
    visorShape.quadraticCurveTo(vw / 2, -vh / 2, vw / 2, -vh / 2 + vr);
    visorShape.lineTo(vw / 2, vh / 2 - vr);
    visorShape.quadraticCurveTo(vw / 2, vh / 2, vw / 2 - vr, vh / 2);
    visorShape.lineTo(-vw / 2 + vr, vh / 2);
    visorShape.quadraticCurveTo(-vw / 2, vh / 2, -vw / 2, vh / 2 - vr);
    visorShape.lineTo(-vw / 2, -vh / 2 + vr);
    visorShape.quadraticCurveTo(-vw / 2, -vh / 2, -vw / 2 + vr, -vh / 2);

    const visorGeo = new THREE.ExtrudeGeometry(visorShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    visorGeo.center();
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0.09, 0.49);
    botGroup.add(visorMesh);

    // 3. Cute Pill Eyes
    const eyeGeo = new THREE.CapsuleGeometry(0.065, 0.11, 6, 12);
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.21, 0.11, 0.56);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.21, 0.11, 0.56);
    botGroup.add(leftEye, rightEye);

    // 4. Over-Ear Headphones (Arch + Cushions + Cups)
    const archGeo = new THREE.TorusGeometry(0.84, 0.055, 14, 48, Math.PI * 1.02);
    const archMesh = new THREE.Mesh(archGeo, headphoneMat);
    archMesh.position.set(0, 0.05, 0.02);
    botGroup.add(archMesh);

    const cupGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.14, 24);
    const cushionGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.1, 24);

    [-1, 1].forEach((side) => {
      const cushion = new THREE.Mesh(cushionGeo, cushionMat);
      cushion.rotation.z = Math.PI / 2;
      cushion.position.set(side * 0.78, 0.08, 0.02);
      botGroup.add(cushion);

      const cup = new THREE.Mesh(cupGeo, headphoneMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(side * 0.87, 0.08, 0.02);
      botGroup.add(cup);
    });

    // 5. Floating Side Sphere Hands
    const handGeo = new THREE.SphereGeometry(0.17, 20, 20);
    const leftHand = new THREE.Mesh(handGeo, bodyMat);
    leftHand.position.set(-0.92, -0.45, 0.2);
    const rightHand = new THREE.Mesh(handGeo, bodyMat);
    rightHand.position.set(0.92, -0.45, 0.2);
    botGroup.add(leftHand, rightHand);

    // 6. Optional Wireframe Wave underneath (like reference)
    let waveMesh = null;
    let waveGeo = null;
    let waveMat = null;
    if (showWave) {
      waveGeo = new THREE.PlaneGeometry(4.2, 1.4, 28, 12);
      waveMat = new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      });
      waveMesh = new THREE.Mesh(waveGeo, waveMat);
      waveMesh.rotation.x = -Math.PI / 2.6;
      waveMesh.position.set(0, -0.95, 0);
      scene.add(waveMesh);
    }

    // Track global pointer subtly so the bot looks toward the user's cursor
    const pointer = { x: 0, y: 0 };
    const handlePointer = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointer);

    let animId = 0;
    let elapsed = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      elapsed += delta;

      // Gentle 3D floating bob + idle head sway so animation is always visible
      botGroup.position.y = Math.sin(elapsed * 2.6) * 0.09;

      // Smoothly look toward cursor + subtle autonomous idle motion
      const targetRotY = pointer.x * 0.35 + Math.sin(elapsed * 1.2) * 0.16;
      const targetRotX = pointer.y * 0.18 + Math.cos(elapsed * 0.9) * 0.06;
      botGroup.rotation.y += (targetRotY - botGroup.rotation.y) * 0.08;
      botGroup.rotation.x += (targetRotX - botGroup.rotation.x) * 0.08;

      // Cute periodic eye blink every ~3.4s
      const blinkCycle = elapsed % 3.4;
      const eyeScaleY = blinkCycle > 3.25 ? 0.15 : 1;
      leftEye.scale.y = eyeScaleY;
      rightEye.scale.y = eyeScaleY;

      // Wave animation if enabled
      if (waveMesh && waveGeo) {
        const pos = waveGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          pos.setZ(i, Math.sin(x * 1.9 + elapsed * 2.6) * 0.26 + Math.cos(y * 2.2 + elapsed * 1.8) * 0.14);
        }
        pos.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointer);
      renderer.dispose();
      headGeo.dispose();
      visorGeo.dispose();
      eyeGeo.dispose();
      archGeo.dispose();
      cupGeo.dispose();
      cushionGeo.dispose();
      handGeo.dispose();
      bodyMat.dispose();
      headphoneMat.dispose();
      cushionMat.dispose();
      visorMat.dispose();
      eyeMat.dispose();
      if (waveGeo) waveGeo.dispose();
      if (waveMat) waveMat.dispose();
    };
  }, [hasWebGL, size, showWave]);

  if (!hasWebGL) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M14 30a18 18 0 0 1 36 0"
          fill="none"
          stroke="#06b6d4"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect x="8" y="26" width="8" height="14" rx="4" fill="#06b6d4" />
        <rect x="48" y="26" width="8" height="14" rx="4" fill="#06b6d4" />
        <rect x="15" y="18" width="34" height="28" rx="9" fill="#3ba8bf" />
        <rect x="20" y="23" width="24" height="15" rx="5" fill="#f8fafc" />
        <rect x="25" y="28" width="4" height="6" rx="2" fill="#0ea5e9" />
        <rect x="35" y="28" width="4" height="6" rx="2" fill="#0ea5e9" />
      </svg>
    );
  }

  return (
    <div
      ref={mountRef}
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center shrink-0 pointer-events-none ${className}`}
    />
  );
}
