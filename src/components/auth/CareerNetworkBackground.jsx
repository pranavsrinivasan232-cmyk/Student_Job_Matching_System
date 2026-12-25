import React, { useEffect, useRef } from 'react';

/**
 * CareerNetworkBackground
 * Professional 3D Talent & Career Matching Constellation Network.
 * Features:
 * - Dynamic Talent Nodes & Career Pathway Links (interconnected glowing nodes)
 * - Flowing Data Pulses (representing candidate matching, resumes & job telemetry)
 * - Parallax Cursor Field Influence (reactive 3D perspective following mouse)
 * - Deep Obsidian Tech Theme with Saffron/Amber & Emerald matching accents
 */
export default function CareerNetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const mouse = {
      x: width * 0.65,
      y: height * 0.5,
      targetX: width * 0.65,
      targetY: height * 0.5,
      radius: 180,
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Node Categories representing the platform: Students, Jobs, Skills, Certifications
    const NODE_TYPES = [
      { color: 'rgba(255, 153, 51, ', label: 'Skill Match' },     // Saffron / Tech
      { color: 'rgba(56, 189, 248, ', label: 'Student Talent' },  // Sky Blue
      { color: 'rgba(16, 185, 129, ', label: 'Career Job' },      // Emerald
      { color: 'rgba(168, 85, 247, ', label: 'Certification' },   // Purple / AI
    ];

    const count = Math.min(Math.floor((width * height) / 14000), 110);
    const nodes = [];

    for (let i = 0; i < count; i++) {
      const type = NODE_TYPES[Math.floor(Math.random() * NODE_TYPES.length)];
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        radius: Math.random() * 2.2 + 1.8,
        type,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    // Floating data packets traversing network paths
    const packets = [];
    for (let p = 0; p < 18; p++) {
      packets.push({
        from: Math.floor(Math.random() * count),
        to: Math.floor(Math.random() * count),
        progress: Math.random(),
        speed: 0.006 + Math.random() * 0.008,
      });
    }

    let time = 0;

    const render = () => {
      time += 0.015;

      // Mouse smoothing
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Deep dark gradient backdrop with ambient tech glow
      const bgGrad = ctx.createRadialGradient(
        width * 0.7,
        height * 0.45,
        50,
        width * 0.5,
        height * 0.5,
        width * 0.8
      );
      bgGrad.addColorStop(0, '#0c1527');
      bgGrad.addColorStop(0.5, '#070b15');
      bgGrad.addColorStop(1, '#030509');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Digital Grid Matrix (Subtle)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.035)';
      ctx.lineWidth = 1;
      const gridSize = 64;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & Draw Nodes
      for (let i = 0; i < count; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Mouse repulsion / magnetic attraction
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius) * 1.5;
          n.x -= (dx / dist) * force;
          n.y -= (dy / dist) * force;
        }

        // Draw connections
        for (let j = i + 1; j < count; j++) {
          const n2 = nodes[j];
          const cdx = n.x - n2.x;
          const cdy = n.y - n2.y;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);

          if (cdist < 140) {
            const alpha = (1 - cdist / 140) * 0.35;
            ctx.strokeStyle = `rgba(148, 163, 184, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }

        // Draw Node Core
        const pulse = Math.sin(time * 2 + n.pulseOffset) * 0.4 + 1;
        const glowRad = n.radius * 3.5 * pulse;
        const nodeGrad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowRad);
        nodeGrad.addColorStop(0, n.type.color + '1)');
        nodeGrad.addColorStop(0.4, n.type.color + '0.45)');
        nodeGrad.addColorStop(1, n.type.color + '0)');

        ctx.fillStyle = nodeGrad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, glowRad, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Flowing Data Packets
      for (let p = 0; p < packets.length; p++) {
        const pkt = packets[p];
        const n1 = nodes[pkt.from];
        const n2 = nodes[pkt.to];

        if (n1 && n2) {
          const cdx = n1.x - n2.x;
          const cdy = n1.y - n2.y;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);

          if (cdist < 170) {
            pkt.progress += pkt.speed;
            if (pkt.progress >= 1) {
              pkt.progress = 0;
              pkt.from = Math.floor(Math.random() * count);
              pkt.to = Math.floor(Math.random() * count);
            }

            const px = n1.x + (n2.x - n1.x) * pkt.progress;
            const py = n1.y + (n2.y - n1.y) * pkt.progress;

            ctx.fillStyle = '#38bdf8';
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(px, py, 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          } else {
            pkt.to = Math.floor(Math.random() * count);
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      style={{ zIndex: 0 }}
    />
  );
}

