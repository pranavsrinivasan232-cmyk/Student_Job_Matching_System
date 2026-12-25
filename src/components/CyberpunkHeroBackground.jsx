import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_125121_afb71ce9-9c64-4c54-90b5-c89c0764c052.png&w=1920&q=85';

const BG_IMAGE_2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_135737_0da59642-725b-451a-997b-b0283d95a42a.png&w=1280&q=85';

const NAV_LINKS = ['Module', 'Case Records', 'Biotech', 'Tiers', 'Live Demo'];

const ARC_CENTER = { cx: -110, cy: 300 };
const ARCS = [
  { r: 330, startDeg: -92, endDeg: 16, dotDeg: -46, num: '10', suffix: '+', label: 'YEARS REAL' },
  { r: 395, startDeg: -56, endDeg: 60, dotDeg: 2, num: '40', suffix: '+', label: 'USE FORMS' },
  { r: 460, startDeg: -14, endDeg: 72, dotDeg: 44, num: '95', suffix: '%', label: 'REPEAT MEMBERS' },
];

const degToRad = (deg) => (deg * Math.PI) / 180;

function LogoSvg() {
  return (
    <svg width="22" height="22" viewBox="0 0 256 256" fill="white" aria-hidden="true">
      <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
    </svg>
  );
}

const polarToCartesian = (cx, cy, r, deg) => {
  const rad = degToRad(deg);
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
};

export default function CyberpunkHeroBackground({ children, showNavbar = true, showHeroCopy = true }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const patternRef = useRef(null);
  const revealRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const mouse = { x: -999, y: -999, normX: 0.5, normY: 0.5 };
    const smoothMouse = { x: -999, y: -999 };
    const gridOffset = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.normX = e.clientX / (width || 1);
      mouse.normY = e.clientY / (height || 1);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    let rafId;
    const render = () => {
      // 1. Parallax grid offset (0.06 lerp toward (norm - 0.5) * 16)
      const targetGridX = (mouse.normX - 0.5) * 16;
      const targetGridY = (mouse.normY - 0.5) * 16;
      gridOffset.x += (targetGridX - gridOffset.x) * 0.06;
      gridOffset.y += (targetGridY - gridOffset.y) * 0.06;

      if (patternRef.current) {
        patternRef.current.setAttribute('x', gridOffset.x.toFixed(2));
        patternRef.current.setAttribute('y', gridOffset.y.toFixed(2));
      }

      // 2. Cursor spotlight reveal (0.1 lerp toward real cursor)
      if (mouse.x !== -999 && mouse.y !== -999) {
        if (smoothMouse.x === -999) {
          smoothMouse.x = mouse.x;
          smoothMouse.y = mouse.y;
        } else {
          smoothMouse.x += (mouse.x - smoothMouse.x) * 0.1;
          smoothMouse.y += (mouse.y - smoothMouse.y) * 0.1;
        }
      }

      if (ctx && revealRef.current) {
        ctx.clearRect(0, 0, width, height);
        if (smoothMouse.x > -500 && smoothMouse.y > -500) {
          const radius = 260;
          const grad = ctx.createRadialGradient(
            smoothMouse.x,
            smoothMouse.y,
            0,
            smoothMouse.x,
            smoothMouse.y,
            radius
          );
          grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
          grad.addColorStop(0.4, 'rgba(255, 255, 255, 1)');
          grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.75)');
          grad.addColorStop(0.75, 'rgba(255, 255, 255, 0.4)');
          grad.addColorStop(0.88, 'rgba(255, 255, 255, 0.12)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(smoothMouse.x, smoothMouse.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        const dataUrl = canvas.toDataURL();
        revealRef.current.style.webkitMaskImage = `url(${dataUrl})`;
        revealRef.current.style.maskImage = `url(${dataUrl})`;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="min-h-screen bg-white tracking-[-0.02em] relative overflow-hidden"
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      {/* Hidden offscreen canvas for cursor spotlight mask */}
      <canvas ref={canvasRef} className="hidden pointer-events-none" />

      {/* Navbar (fixed, z-50) */}
      {showNavbar && (
        <>
          <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between md:justify-end md:pr-12 lg:pr-20 p-4 sm:p-5">
            {/* Desktop centered pill */}
            <div className="hidden md:flex bg-black/60 backdrop-blur-md rounded-full pl-3 pr-2 py-2 items-center gap-1 nav-drop">
              <div className="mr-1 flex items-center">
                <LogoSvg />
              </div>
              {NAV_LINKS.map((link, idx) => (
                <button
                  key={link}
                  type="button"
                  className={`text-sm font-medium px-3 py-1.5 rounded-full transition-colors hover:bg-white/10 hover:text-white ${
                    idx === 0 ? 'text-white' : 'text-gray-300'
                  }`}
                >
                  {link}
                </button>
              ))}
              <button
                type="button"
                className="bg-white text-gray-900 text-sm font-semibold px-5 py-1.5 rounded-full hover:bg-gray-100 ml-1 transition-colors"
              >
                Connect
              </button>
            </div>

            {/* Mobile left logo pill */}
            <div className="md:hidden bg-black/60 backdrop-blur-md rounded-full p-2.5 flex items-center justify-center nav-drop">
              <LogoSvg />
            </div>

            {/* Mobile right hamburger toggle pill */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden bg-black/60 backdrop-blur-md text-white rounded-full p-2.5 flex items-center justify-center nav-drop"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>

          {/* Mobile dropdown */}
          {mobileOpen && (
            <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white pt-16 pb-6 px-5 shadow-lg flex flex-col">
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="text-left text-gray-800 text-sm font-medium py-3 border-b border-gray-100"
                >
                  {link}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="mt-4 bg-gray-900 text-white text-sm font-semibold py-2.5 px-5 rounded-full text-center"
              >
                Connect
              </button>
            </div>
          )}
        </>
      )}

      {/* Hero Section (100dvh) */}
      <section className="relative h-[100dvh] w-full overflow-hidden bg-black">
        {/* Layer 1: Grid background (z-0) */}
        <svg
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
          style={{ opacity: 0.1 }}
        >
          <defs>
            <pattern
              ref={patternRef}
              id="cyber-grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="#64748b"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cyber-grid)" />
        </svg>

        {/* Layer 2: Base image with Ken Burns intro (z-10) */}
        <div
          className="absolute inset-0 z-10 bg-[center_right_18%] sm:bg-[center_right_12%] md:bg-[center_right_6%] lg:bg-center bg-cover animate-ken-burns"
          style={{ backgroundImage: `url("${BG_IMAGE_1}")` }}
        />

        {/* Layer 3: Cursor spotlight reveal layer (z-30) */}
        <div
          ref={revealRef}
          className="absolute inset-0 z-30 bg-[center_right_18%] sm:bg-[center_right_12%] md:bg-[center_right_6%] lg:bg-center bg-cover pointer-events-none"
          style={{
            backgroundImage: `url("${BG_IMAGE_2}")`,
            WebkitMaskSize: '100% 100%',
            maskSize: '100% 100%',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
          }}
        />

        {/* Layer 4: Stats on a fading circular arc (z-50, hidden below sm) */}
        <div className="hidden sm:block absolute inset-y-0 right-0 z-50 pointer-events-none">
          <svg
            viewBox="0 0 380 700"
            preserveAspectRatio="xMaxYMid meet"
            className="h-full w-auto"
          >
            <defs>
              {ARCS.map((arc, i) => {
                const start = polarToCartesian(ARC_CENTER.cx, ARC_CENTER.cy, arc.r, arc.startDeg);
                const end = polarToCartesian(ARC_CENTER.cx, ARC_CENTER.cy, arc.r, arc.endDeg);
                return (
                  <linearGradient
                    key={`grad-${i}`}
                    id={`arc-grad-${i}`}
                    gradientUnits="userSpaceOnUse"
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                  >
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="22%" stopColor="#ffffff" stopOpacity="0.5" />
                    <stop offset="55%" stopColor="#ffffff" stopOpacity="0.5" />
                    <stop offset="85%" stopColor="#ffffff" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>
                );
              })}
            </defs>

            {ARCS.map((arc, i) => {
              const start = polarToCartesian(ARC_CENTER.cx, ARC_CENTER.cy, arc.r, arc.startDeg);
              const end = polarToCartesian(ARC_CENTER.cx, ARC_CENTER.cy, arc.r, arc.endDeg);
              const dot = polarToCartesian(ARC_CENTER.cx, ARC_CENTER.cy, arc.r, arc.dotDeg);
              const arcLen = arc.r * degToRad(arc.endDeg - arc.startDeg);

              const lineDelay = 0.4 + i * 0.22;
              const markDelay = lineDelay + 0.9;

              const d = `M ${start.x} ${start.y} A ${arc.r} ${arc.r} 0 0 1 ${end.x} ${end.y}`;

              return (
                <g key={i}>
                  <path
                    d={d}
                    fill="none"
                    stroke={`url(#arc-grad-${i})`}
                    strokeWidth="1.1"
                    className="arc-line"
                    style={{
                      '--len': `${arcLen}`,
                      animationDelay: `${lineDelay}s`,
                    }}
                  />

                  {/* Outer pulsing ring */}
                  <circle
                    cx={dot.x}
                    cy={dot.y}
                    r="7"
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                    className="arc-ring"
                    style={{ animationDelay: `${markDelay + 0.3}s` }}
                  />

                  {/* Filled center dot */}
                  <circle
                    cx={dot.x}
                    cy={dot.y}
                    r="3.4"
                    fill="#ffffff"
                    className="arc-dot"
                    style={{ animationDelay: `${markDelay}s` }}
                  />

                  {/* Stat number + raised suffix */}
                  <text
                    x={dot.x + 16}
                    y={dot.y + 4}
                    fill="#ffffff"
                    fontSize="32"
                    letterSpacing="-1px"
                    className="arc-text"
                    style={{ animationDelay: `${markDelay + 0.15}s` }}
                  >
                    {arc.num}
                    <tspan fontSize="19" dy="-10">
                      {arc.suffix}
                    </tspan>
                  </text>

                  {/* Uppercase label */}
                  <text
                    x={dot.x + 18}
                    y={dot.y + 22}
                    fill="#ffffff"
                    fillOpacity="0.8"
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="2px"
                    className="arc-text"
                    style={{ animationDelay: `${markDelay + 0.3}s` }}
                  >
                    {arc.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Layer 5: Hero text block (z-40) */}
        {showHeroCopy && (
          <div className="absolute bottom-8 sm:bottom-12 md:bottom-16 left-6 sm:left-10 md:left-16 max-w-[320px] sm:max-w-sm md:max-w-md z-40 pointer-events-auto">
            <p
              className="text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-white/90 mb-3 hero-rise"
              style={{ animationDelay: '0.15s' }}
            >
              Gateway to your <span className="italic">augmented self</span>
            </p>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.08em] text-white font-bold mb-4 hero-rise"
              style={{ animationDelay: '0.3s' }}
            >
              A window
              <br />
              of coming
              <br />
              enhancements
            </h1>
            <p
              className="text-xs sm:text-sm text-white/90 leading-relaxed mb-6 hero-rise"
              style={{ animationDelay: '0.5s' }}
            >
              A future where carbon fiber, titanium, and human instinct align. Not machine. Not
              human. Something wonderfully poised between.
            </p>
            <div className="hero-rise" style={{ animationDelay: '0.7s' }}>
              <button
                type="button"
                className="group relative overflow-hidden bg-white text-gray-900 font-semibold text-xs sm:text-sm px-6 sm:px-7 py-2.5 sm:py-3 rounded-full shadow-lg shadow-black/20 transition-transform duration-200 hover:scale-[1.04] active:scale-95"
              >
                <span className="relative z-10">Reserve Now</span>
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>
            </div>
          </div>
        )}

        {/* Optional Foreground Overlay Slot (e.g., Login Modal / Card) */}
        {children && (
          <div className="absolute inset-0 z-50 flex items-center justify-start px-4 sm:px-8 md:px-12 lg:px-16 pointer-events-none">
            <div className="pointer-events-auto w-full max-w-[420px] my-auto">
              {children}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

