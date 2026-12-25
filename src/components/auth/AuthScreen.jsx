import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  TrendingUp,
  Briefcase,
  Trophy,
  BookOpen,
  ShieldCheck,
  Code2,
  Cpu,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import AuthLoginForm from './AuthLoginForm';
import AuroraSignUp from './AuroraSignUp';

function GraduationCap3DLogo({ size = 'md' }) {
  const dim = size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  return (
    <div className={`relative ${dim} flex items-center justify-center shrink-0`}>
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400/35 via-blue-500/30 to-amber-400/40 blur-md" />
      <svg viewBox="0 0 64 64" className="relative w-full h-full drop-shadow-[0_6px_14px_rgba(6,182,212,0.45)]">
        <defs>
          <linearGradient id="capTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="capBaseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="ringGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        {/* Orbital Golden Ring */}
        <ellipse
          cx="32"
          cy="34"
          rx="27"
          ry="10"
          transform="rotate(-14 32 34)"
          fill="none"
          stroke="url(#ringGoldGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.95"
        />
        {/* Cap Base */}
        <path
          d="M18 30 L18 41 C18 45 24.5 48 32 48 C39.5 48 46 45 46 41 L46 30 Z"
          fill="url(#capBaseGrad)"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1"
        />
        {/* Cap Mortarboard Top */}
        <path
          d="M32 13 L56 24.5 L32 36 L8 24.5 Z"
          fill="url(#capTopGrad)"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Tassel */}
        <path d="M51 27 L51 39" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="51" cy="40.5" r="2.6" fill="#FDE047" />
        {/* Center Highlight */}
        <circle cx="32" cy="24.5" r="2.2" fill="#E0F2FE" opacity="0.9" />
      </svg>
    </div>
  );
}

const FEATURE_CARDS = [
  {
    title: 'Track Your Skills',
    subtitle: 'AI-verified skill matrix & live progress',
    icon: TrendingUp,
    accent: 'from-cyan-400 to-blue-600',
    glow: 'group-hover:shadow-[0_0_24px_rgba(34,211,238,0.45)]',
  },
  {
    title: 'Find Job Opportunities',
    subtitle: 'Matched internships & campus jobs',
    icon: Briefcase,
    accent: 'from-blue-500 to-purple-600',
    glow: 'group-hover:shadow-[0_0_24px_rgba(124,58,237,0.45)]',
  },
  {
    title: 'Grow Your Career',
    subtitle: 'Connect with top recruiters across India',
    icon: Trophy,
    accent: 'from-amber-400 to-pink-500',
    glow: 'group-hover:shadow-[0_0_24px_rgba(251,191,36,0.45)]',
  },
];

export default function AuthScreen({
  onOpenVivaGuide,
  onLoginSuccess,
  onBackToCompanies,
  initialAuthMode = 'login',
}) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedRole, setSelectedRole] = useState('student');
  const [showLoginCard, setShowLoginCard] = useState(() => Boolean(shouldReduceMotion));
  const [showAuroraSignUp, setShowAuroraSignUp] = useState(
    () => initialAuthMode === 'register'
  );
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setTimeout(() => {
      setShowLoginCard(true);
    }, 350);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 2;
    const y = (e.clientY / innerHeight - 0.5) * 2;
    setMouseOffset({ x, y });
  };

  if (showAuroraSignUp) {
    return (
      <AuroraSignUp
        onSwitchToLogin={() => setShowAuroraSignUp(false)}
        onBackToCompanies={onBackToCompanies}
        onOpenVivaGuide={onOpenVivaGuide}
        onLoginSuccess={onLoginSuccess}
      />
    );
  }

  const isDark = true;

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative w-full min-h-screen lg:h-screen lg:overflow-hidden font-sans select-none flex flex-col justify-between ${
        isDark ? 'bg-[#090B1A] text-white' : 'bg-slate-100 text-slate-900'
      }`}
    >
      {/* 1. Full-Bleed 3D Indian Campus Scene */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          style={
            shouldReduceMotion
              ? {}
              : {
                  transform: `translate3d(${mouseOffset.x * -5}px, ${mouseOffset.y * -3}px, 0) scale(1.03)`,
                  transition: 'transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)',
                }
          }
          className="w-full h-full"
        >
          <img
            src="/assets/campus_login_hero.jpg"
            alt="Two confident Indian college students sitting side by side on campus steps with a laptop"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Left & Right Contrast Scrims (Keep center-left students 100% crisp & visible) */}
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-r from-[#070B1E]/85 via-[#070B1E]/15 to-[#0D0A24]/80'
              : 'bg-gradient-to-r from-slate-950/75 via-transparent to-slate-950/60'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B1E]/55 via-transparent to-[#070B1E]/75" />
      </div>

      {/* 2. Floating 3D Education & Technology Icons (Upper sky only, never over faces) */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden hidden lg:block">
        {[
          { Icon: Code2, left: '34%', top: '14%', color: 'from-cyan-400/30 to-blue-500/30 border-cyan-300/40 text-cyan-200', dur: 5.5, delay: 0 },
          { Icon: Cpu, left: '53%', top: '11%', color: 'from-purple-500/30 to-pink-500/30 border-pink-300/40 text-pink-200', dur: 6.4, delay: 0.7 },
          { Icon: Sparkles, left: '44%', top: '22%', color: 'from-amber-400/30 to-orange-500/30 border-amber-300/40 text-amber-200', dur: 5.8, delay: 1.2 },
        ].map(({ Icon, left, top, color, dur, delay }, idx) => (
          <motion.div
            key={idx}
            style={{ left, top }}
            animate={
              shouldReduceMotion
                ? {}
                : { y: [0, -10, 0], rotate: [-4, 4, -4] }
            }
            transition={{ repeat: Infinity, duration: dur, delay, ease: 'easeInOut' }}
            className={`absolute w-10 h-10 rounded-2xl bg-gradient-to-br ${color} border backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.35)] flex items-center justify-center`}
          >
            <Icon className="w-5 h-5" />
          </motion.div>
        ))}
      </div>

      {/* 3. Top Header: 3D Cap Logo + Title + Tagline on Left, Controls on Right */}
      <header className="relative z-30 w-full px-4 sm:px-8 lg:px-10 pt-3 sm:pt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <GraduationCap3DLogo size="lg" />
          <div>
            <h1 className="font-extrabold text-sm sm:text-lg lg:text-xl tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] leading-tight">
              Student Skill &amp;{' '}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Job Matching System
              </span>
            </h1>
            <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-cyan-200/95 flex items-center gap-1.5 drop-shadow">
              <span>Learn</span>
              <span className="text-amber-300">•</span>
              <span>Skill</span>
              <span className="text-pink-400">•</span>
              <span className="text-white font-bold border-b border-cyan-400/70 pb-[1px]">
                Get Hired
              </span>
            </p>
          </div>
        </button>

        {/* Right Controls: Companies + Viva Guide */}
        <div className="flex items-center gap-2 shrink-0">
          {onBackToCompanies && (
            <button
              type="button"
              onClick={onBackToCompanies}
              className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg transition-all cursor-pointer"
              title="Back to Hiring Companies Showcase"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-amber-300" />
              <span>Companies</span>
            </button>
          )}
          {onOpenVivaGuide && (
            <button
              type="button"
              onClick={onOpenVivaGuide}
              className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg transition-all cursor-pointer"
              title="Open Interactive Viva Guide"
            >
              <BookOpen className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden sm:inline">Viva Guide</span>
            </button>
          )}
        </div>
      </header>

      {/* 4. Main 16:9 Stage: Left Hero + Open Center for Boy & Girl + Right Glass Login */}
      <main className="relative z-20 flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 py-4 lg:py-2 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
        {/* Left Side: Hero Headline, Supporting Text & 3 Feature Cards */}
        <motion.section
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex flex-col justify-center space-y-4 max-w-md"
        >
          <div className="space-y-2.5">
            <h2 className="text-2xl sm:text-3xl xl:text-[38px] font-black tracking-tight text-white leading-[1.12] drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]">
              Build Your Skills,{' '}
              <span className="block">
                Shape Your{' '}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent italic pr-1">
                  Career
                </span>
              </span>
            </h2>

            <div className="pl-3.5 border-l-[3px] border-amber-400">
              <p className="text-xs sm:text-sm text-slate-100/95 font-medium leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                Connect with top employers, discover opportunities and achieve your dreams.
              </p>
            </div>
          </div>

          {/* Three Premium Glass Feature Cards */}
          <div className="flex flex-col gap-2.5 pt-1 max-w-[310px]">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  whileHover={shouldReduceMotion ? {} : { x: 4, scale: 1.02 }}
                  className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-2xl backdrop-blur-xl border shadow-[0_10px_25px_-8px_rgba(0,0,0,0.45)] transition-all ${card.glow} ${
                    isDark
                      ? 'bg-slate-950/65 hover:bg-slate-950/80 border-white/20 hover:border-cyan-300/50'
                      : 'bg-white/85 hover:bg-white/95 border-white/80 hover:border-blue-400/60'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.accent} flex items-center justify-center text-white shadow-md shrink-0`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-xs sm:text-sm font-bold leading-tight ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {card.title}
                    </div>
                    <div
                      className={`text-[10px] sm:text-[11px] truncate ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {card.subtitle}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Center Spacer on Desktop: Keeps Boy & Girl Completely Unobstructed */}
        <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

        {/* Right Side: Floating Neon-Bordered Glass Login Panel */}
        <section className="lg:col-span-4 flex justify-center lg:justify-end">
          <AnimatePresence>
            {showLoginCard && (
              <motion.div
                key="login-card-container"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 40, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-[400px]"
              >
                {/* Soft Neon Aura Glow behind the Login Card */}
                <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-cyan-400 via-blue-500 to-fuchsia-500 opacity-75 blur-md pointer-events-none" />
                <div className="relative rounded-[26px] p-[1.5px] bg-gradient-to-br from-cyan-300 via-blue-400 to-fuchsia-500 shadow-[0_24px_60px_-12px_rgba(124,58,237,0.6)]">
                  <AuthLoginForm
                    onLoginSuccess={onLoginSuccess}
                    onRoleChange={setSelectedRole}
                    onSwitchToRegister={() => setShowAuroraSignUp(true)}
                    currentRole={selectedRole}
                    initialAuthMode="login"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* 5. Bottom Status & Copyright Footer */}
      <footer className="relative z-20 w-full px-4 sm:px-8 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-white/90 font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
          <span>Secure</span>
          <span className="text-white/40">|</span>
          <span>Trusted</span>
          <span className="text-white/40">|</span>
          <span>Future-Ready</span>
        </div>
        <span>© 2026 Student Skill &amp; Job Matching System. All rights reserved.</span>
      </footer>
    </div>
  );
}
