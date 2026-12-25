import React, { useLayoutEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Target, Briefcase, Award } from 'lucide-react';

const ORBIT_CARDS = [
  { angle: -24, arc: 22, y: -120, h: 74, title: 'Plan', sub: 'Turn ideas into action', tone: 'purple' },
  { angle: 18, arc: 22, y: 110, h: 74, title: 'Grow', sub: 'Build verified skills', tone: 'blue' },
  { angle: 68, arc: 22, y: -40, h: 74, title: 'Focus', sub: 'Target employer demand', tone: 'emerald' },
  { angle: 122, arc: 22, y: 95, h: 74, title: 'Jobs', sub: '14+ verified companies', tone: 'pink' },
  { angle: -78, arc: 22, y: 40, h: 74, title: 'Match', sub: '98% AI score accuracy', tone: 'cyan' },
  { angle: -136, arc: 22, y: -85, h: 74, title: 'Achieve', sub: 'Get hired faster', tone: 'amber' },
  { angle: 174, arc: 22, y: -55, h: 74, title: 'Skills', sub: 'Live resume parsing', tone: 'purple' },
];

function buildCardHtml(card, width, height, isDark) {
  const toneColors = {
    purple: 'linear-gradient(135deg,#c4b5fd,#7c3aed)',
    blue: 'linear-gradient(135deg,#93c5fd,#2563eb)',
    emerald: 'linear-gradient(135deg,#6ee7b7,#059669)',
    pink: 'linear-gradient(135deg,#f9a8d4,#db2777)',
    cyan: 'linear-gradient(135deg,#67e8f9,#0891b2)',
    amber: 'linear-gradient(135deg,#fde68a,#d97706)',
  };
  const cardBg = isDark
    ? 'background:rgba(15,23,48,0.68);border:1px solid rgba(125,211,252,0.22);box-shadow:0 12px 32px rgba(0,0,0,0.35);'
    : 'background:rgba(255,255,255,0.72);border:1px solid rgba(109,40,217,0.12);box-shadow:0 12px 28px rgba(76,29,149,0.08);';
  const titleColor = isDark ? '#f8fafc' : '#18181b';
  const subColor = isDark ? '#94a3b8' : '#64748b';

  return `<div class="fs-pn" style="width:${width}px;height:${height}px;border-radius:16px;backdrop-filter:blur(10px);overflow:hidden;${cardBg}">
    <div class="fs-ct" style="position:relative;width:100%;height:100%;">
      <span style="position:absolute;left:16px;top:50%;margin-top:-13px;width:26px;height:26px;border-radius:8px;background:${toneColors[card.tone] || toneColors.purple};display:block;box-shadow:0 4px 10px rgba(0,0,0,0.18);"></span>
      <strong style="position:absolute;left:52px;top:${height / 2 - 17}px;font-size:15px;font-weight:700;color:${titleColor};letter-spacing:-0.02em;white-space:nowrap;">${card.title}</strong>
      <small style="position:absolute;left:52px;top:${height / 2 + 4}px;font-size:10px;color:${subColor};white-space:nowrap;">${card.sub}</small>
    </div>
  </div>`;
}

export default function FullSiteOrbitBackdrop({ theme = 'dark', ringSeconds = 44 }) {
  const spinRef = useRef(null);
  const isDark = theme === 'dark';

  useLayoutEffect(() => {
    const spin = spinRef.current;
    if (!spin) return;

    const R = 520;
    const MAXSTEP = 4.5;
    const SPEED = 360 / ringSeconds;
    spin.innerHTML = '';

    const panels = ORBIT_CARDS.map((card) => {
      const phi = card.angle;
      const arc = card.arc;
      const y = card.y;
      const H = card.h;
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const rad = Math.PI / 180;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;

      const el = document.createElement('div');
      el.style.cssText = 'position:absolute;left:0;top:0;transform-style:preserve-3d;';

      let html = '';
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        const z = (R * Math.cos((d * rad) / 2)).toFixed(2);
        html += `<div class="fs-st" style="position:absolute;overflow:hidden;width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${z}px);transition:opacity .45s;"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${buildCardHtml(card, W.toFixed(1), H, isDark)}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null };
    });

    const place = (a) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
      panels.forEach((p) => {
        const frontFactor = Math.cos(((p.phi + a) * Math.PI) / 180);
        const isBack = frontFactor < 0.05;
        if (isBack !== p.back) {
          p.back = isBack;
          p.el.style.opacity = isBack ? '0.18' : '0.62';
        }
      });
    };

    place(0);
    let raf = 0;
    const t0 = performance.now();
    const tick = (now) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (spin) spin.innerHTML = '';
    };
  }, [isDark, ringSeconds]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {/* Ambient Breathing Side Auras */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: isDark ? [0.22, 0.36, 0.22] : [0.18, 0.32, 0.18] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -left-24 top-1/4 w-[420px] h-[420px] rounded-full blur-[120px] ${
          isDark
            ? 'bg-gradient-to-br from-cyan-500/35 to-blue-600/20'
            : 'bg-gradient-to-br from-purple-400/25 to-cyan-300/20'
        }`}
      />
      <motion.div
        animate={{ scale: [1.08, 0.96, 1.08], opacity: isDark ? [0.2, 0.34, 0.2] : [0.16, 0.28, 0.16] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className={`absolute -right-24 bottom-1/4 w-[440px] h-[440px] rounded-full blur-[130px] ${
          isDark
            ? 'bg-gradient-to-tl from-fuchsia-500/30 to-purple-600/20'
            : 'bg-gradient-to-tl from-violet-400/25 to-fuchsia-300/20'
        }`}
      />

      {/* Counter-Rotating Dashed Orbital Perimeter Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
        className={`hidden md:block absolute -left-56 top-[18%] w-[460px] h-[460px] rounded-full border border-dashed ${
          isDark ? 'border-cyan-400/20' : 'border-purple-500/15'
        }`}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        className={`hidden md:block absolute -right-56 bottom-[12%] w-[480px] h-[480px] rounded-full border border-dashed ${
          isDark ? 'border-fuchsia-400/20' : 'border-indigo-500/15'
        }`}
      />

      {/* Full-Viewport Glowing Curved SVG Pulse Beams */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full opacity-80"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id={`fs-pulse-a-${theme}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isDark ? '#22d3ee' : '#7c3aed'} stopOpacity="0" />
            <stop offset="50%" stopColor={isDark ? '#38bdf8' : '#6d28d9'} stopOpacity="0.8" />
            <stop offset="100%" stopColor={isDark ? '#c084fc' : '#0ea5e9'} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`fs-pulse-b-${theme}`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDark ? '#f472b6' : '#a855f7'} stopOpacity="0" />
            <stop offset="50%" stopColor={isDark ? '#a855f7' : '#4f46e5'} stopOpacity="0.75" />
            <stop offset="100%" stopColor={isDark ? '#22d3ee' : '#38bdf8'} stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M -60 720 C 220 540, 480 180, 820 260 C 1100 325, 1260 150, 1500 50"
          stroke={isDark ? 'rgba(148,163,184,0.12)' : 'rgba(109,40,217,0.1)'}
          strokeWidth="1.2"
        />
        <motion.path
          d="M -60 720 C 220 540, 480 180, 820 260 C 1100 325, 1260 150, 1500 50"
          stroke={`url(#fs-pulse-a-${theme})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="160 1400"
          animate={{ strokeDashoffset: [1560, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
        />

        <path
          d="M -60 140 C 240 280, 520 690, 880 610 C 1160 545, 1300 670, 1500 790"
          stroke={isDark ? 'rgba(148,163,184,0.1)' : 'rgba(79,70,229,0.09)'}
          strokeWidth="1.2"
        />
        <motion.path
          d="M -60 140 C 240 280, 520 690, 880 610 C 1160 545, 1300 670, 1500 790"
          stroke={`url(#fs-pulse-b-${theme})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="140 1460"
          animate={{ strokeDashoffset: [-1600, 0] }}
          transition={{ duration: 8.6, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* Center 3D Cylindrical Orbiting Glass Cards Ring */}
      <div
        className="hidden md:block absolute inset-0"
        style={{ perspective: '2100px', perspectiveOrigin: '50% 54%' }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '54%',
            width: 0,
            height: 0,
            transformStyle: 'preserve-3d',
            transform: 'rotateX(14deg) rotateZ(-3deg)',
          }}
        >
          <div ref={spinRef} style={{ position: 'absolute', left: 0, top: 0, transformStyle: 'preserve-3d' }} />
        </div>
      </div>

      {/* Edge-Safe Floating 3D Career Badges (Outer Wide Screens) */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-4, -1, -4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className={`hidden 2xl:flex items-center gap-2.5 absolute left-5 top-[34%] px-3 py-2 rounded-2xl backdrop-blur-xl border shadow-lg ${
          isDark
            ? 'bg-[#0D1330]/75 border-cyan-400/25 text-white'
            : 'bg-white/80 border-purple-500/20 text-slate-800'
        }`}
      >
        <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white">
          <TrendingUp className="w-3.5 h-3.5" />
        </span>
        <div className="leading-tight">
          <div className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-cyan-300' : 'text-purple-600'}`}>
            Grow
          </div>
          <div className="text-[11px] font-semibold">Live Skill Match</div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 9, 0], rotate: [4, 1, 4] }}
        transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className={`hidden 2xl:flex items-center gap-2.5 absolute right-5 top-[42%] px-3 py-2 rounded-2xl backdrop-blur-xl border shadow-lg ${
          isDark
            ? 'bg-[#0D1330]/75 border-fuchsia-400/25 text-white'
            : 'bg-white/80 border-indigo-500/20 text-slate-800'
        }`}
      >
        <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white">
          <Target className="w-3.5 h-3.5" />
        </span>
        <div className="leading-tight">
          <div className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-emerald-300' : 'text-emerald-600'}`}>
            Focus
          </div>
          <div className="text-[11px] font-semibold">Verified Employers</div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0], rotate: [2, -2, 2] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
        className={`hidden 2xl:flex items-center gap-2 absolute left-7 bottom-[18%] px-3 py-1.5 rounded-2xl backdrop-blur-xl border shadow-md ${
          isDark
            ? 'bg-[#0D1330]/70 border-purple-400/25 text-white'
            : 'bg-white/80 border-pink-400/20 text-slate-800'
        }`}
      >
        <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white">
          <Award className="w-3.5 h-3.5" />
        </span>
        <span className="text-[11px] font-semibold">Achieve Goals</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 7, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className={`hidden 2xl:flex items-center gap-2 absolute right-7 bottom-[22%] px-3 py-1.5 rounded-2xl backdrop-blur-xl border shadow-md ${
          isDark
            ? 'bg-[#0D1330]/70 border-amber-400/25 text-white'
            : 'bg-white/80 border-purple-400/20 text-slate-800'
        }`}
      >
        <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white">
          <Briefcase className="w-3.5 h-3.5" />
        </span>
        <span className="text-[11px] font-semibold">Campus Hiring</span>
        <Sparkles className={`w-3 h-3 ${isDark ? 'text-amber-300' : 'text-purple-500'}`} />
      </motion.div>
    </div>
  );
}
