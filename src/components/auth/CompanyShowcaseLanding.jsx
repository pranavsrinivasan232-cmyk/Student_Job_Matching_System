import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Building2,
  Briefcase,
  Users,
  Sparkles,
  MapPin,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
  UserPlus,
  Award,
  TrendingUp,
  Target,
  Cpu,
  GraduationCap,
  Globe,
} from 'lucide-react';
import { INITIAL_JOBS } from '../../data/initialSeedData';
import { OrbitHero } from '../ui/orbit-cards-hero';

export default function CompanyShowcaseLanding({
  onGoToSignUp,
  onOpenVivaGuide,
}) {
  const companies = useMemo(() => INITIAL_JOBS, []);

  const totalOpenings = useMemo(
    () => companies.reduce((sum, job) => sum + (Number(job.openings) || 1), 0),
    [companies]
  );

  const uniqueSkills = useMemo(() => {
    const set = new Set();
    companies.forEach((job) => {
      (job.requiredSkills || []).forEach((s) => set.add(s));
    });
    return Array.from(set);
  }, [companies]);

  return (
    <div className="min-h-screen w-full bg-[#fbfaf7] text-[#141414] font-sans selection:bg-purple-600 selection:text-white overflow-x-hidden relative">
      {/* 0. First Sheet: 3D Orbit Cards Hero */}
      <div className="relative z-20 w-full">
        <OrbitHero
          brand="SkillMatch"
          titleLine1="Match your skills"
          titleLine2="to your dream career."
          subtitle={`Discover your potential, explore job opportunities, identify skill gaps\nand connect with companies that match your career goals.`}
          primaryCta="Create Account"
          onPrimaryClick={() => {
            document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth', block: 'end' });
          }}
          onCompaniesClick={() => {
            document.getElementById('all-companies')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onAboutClick={() => {
            document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      </div>

      {/* Smooth Lightweight GPU-Friendly Radial Backdrop (no heavy animated blur repaints) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 12% 24%, rgba(167, 139, 250, 0.14), transparent 42%), radial-gradient(circle at 88% 42%, rgba(192, 132, 252, 0.14), transparent 45%), radial-gradient(circle at 48% 85%, rgba(232, 121, 249, 0.1), transparent 42%), #fbfaf7',
        }}
      />

      <main id="company-reel" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16 space-y-14 overflow-hidden">
        {/* Full-Side Orbital Glows & Curved SVG Pulse Beams (matches OrbitHero purple editorial aesthetic) */}
        <div className="pointer-events-none absolute -top-24 -left-32 w-[520px] h-[520px] rounded-full bg-purple-400/15 blur-[130px]" aria-hidden="true" />
        <div className="pointer-events-none absolute top-40 -right-32 w-[540px] h-[540px] rounded-full bg-violet-400/15 blur-[140px]" aria-hidden="true" />
        <svg
          className="pointer-events-none hidden lg:block absolute -top-6 inset-x-0 w-full h-[540px] opacity-85"
          viewBox="0 0 1280 540"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="showcase-beam-left" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0" />
              <stop offset="50%" stopColor="#6d28d9" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="showcase-beam-right" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0" />
              <stop offset="50%" stopColor="#5b21b6" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -40 420 C 180 260, 420 110, 680 180 C 920 245, 1120 130, 1320 40"
            stroke="rgba(109, 40, 217, 0.16)"
            strokeWidth="1.25"
          />
          <motion.path
            d="M -40 420 C 180 260, 420 110, 680 180 C 920 245, 1120 130, 1320 40"
            stroke="url(#showcase-beam-left)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="160 1200"
            animate={{ strokeDashoffset: [1360, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
          />
          <path
            d="M -40 90 C 210 190, 460 440, 740 370 C 990 310, 1140 390, 1320 480"
            stroke="rgba(109, 40, 217, 0.14)"
            strokeWidth="1.25"
          />
          <motion.path
            d="M -40 90 C 210 190, 460 440, 740 370 C 990 310, 1140 390, 1320 480"
            stroke="url(#showcase-beam-right)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="140 1240"
            animate={{ strokeDashoffset: [-1380, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
          />
        </svg>

        {/* 2. Centered Editorial Placement Overview */}
        <section className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>Live Campus Placements • 2026 Batch</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.1] text-[#141414]">
              Discover{' '}
              <span className="bg-gradient-to-r from-[#3b0764] via-[#6d28d9] to-[#7c3aed] bg-clip-text text-transparent">
                1000+ Top Companies
              </span>{' '}
              Hiring{' '}
              <span className="bg-gradient-to-r from-[#5b21b6] via-[#7c3aed] to-[#a855f7] bg-clip-text text-transparent italic font-serif">
                Right Now
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#52505c] leading-relaxed max-w-2xl mx-auto">
              Preview every hiring company, their workspace, salary packages, and exact skill
              requirements—then create your account to match and get hired.
            </p>

            {/* 3 Frosted White Editorial Stat Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-2xl mx-auto pt-1 text-left">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.45 }}
                whileHover={{ y: -3, scale: 1.03 }}
                className="p-4 rounded-2xl bg-white/95 border border-purple-900/10 backdrop-blur-xl shadow-[0_18px_36px_-18px_rgba(40,25,85,0.16)] transition-shadow"
              >
                <span className="inline-flex w-8 h-8 rounded-lg bg-purple-100 text-purple-700 items-center justify-center mb-2">
                  <Building2 className="w-4 h-4" />
                </span>
                <div className="text-2xl font-black text-[#141414]">1000+</div>
                <div className="text-[11px] text-[#62606b] font-semibold">Companies</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.45 }}
                whileHover={{ y: -3, scale: 1.03 }}
                className="p-4 rounded-2xl bg-white/95 border border-purple-900/10 backdrop-blur-xl shadow-[0_18px_36px_-18px_rgba(40,25,85,0.16)] transition-shadow"
              >
                <span className="inline-flex w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 items-center justify-center mb-2">
                  <Briefcase className="w-4 h-4" />
                </span>
                <div className="text-2xl font-black text-[#141414]">{totalOpenings}+</div>
                <div className="text-[11px] text-[#62606b] font-semibold">Open Roles</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.45 }}
                whileHover={{ y: -3, scale: 1.03 }}
                className="p-4 rounded-2xl bg-white/95 border border-purple-900/10 backdrop-blur-xl shadow-[0_18px_36px_-18px_rgba(40,25,85,0.16)] transition-shadow"
              >
                <span className="inline-flex w-8 h-8 rounded-lg bg-pink-100 text-pink-700 items-center justify-center mb-2">
                  <Users className="w-4 h-4" />
                </span>
                <div className="text-2xl font-black text-[#141414]">{uniqueSkills.length}+</div>
                <div className="text-[11px] text-[#62606b] font-semibold">Skills Needed</div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Full-Width Continuous Company & Skill Marquee Animation */}
        <section
          aria-label="Hiring partners and skills ticker"
          className="relative -mx-4 sm:-mx-8 py-3 border-y border-purple-900/10 bg-white/75 backdrop-blur-md overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#fbfaf7] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#fbfaf7] to-transparent z-10" />
          <motion.div
            className="flex items-center gap-4 w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          >
            {[...INITIAL_JOBS, ...INITIAL_JOBS].map((job, idx) => (
              <div
                key={`${job.id}-marquee-${idx}`}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-purple-900/10 shadow-sm shrink-0 hover:border-purple-400 transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-purple-600 shadow-[0_0_8px_rgba(124,58,237,0.65)]" />
                <span className="text-xs font-bold text-[#141414] tracking-tight">{job.companyName}</span>
                <span className="text-[11px] text-slate-400">•</span>
                <span className="text-xs font-medium text-purple-700">{job.title}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-50 text-purple-800 border border-purple-200">
                  {job.location.split(',')[0]}
                </span>
              </div>
            ))}
          </motion.div>
        </section>

        {/* 3. How It Works 3-Step Strip */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: '01',
              title: 'Watch Hiring Companies',
              desc: 'Explore all partner companies, office previews, and open roles in our live reel.',
              icon: Building2,
              accent: 'from-violet-500 to-purple-700',
            },
            {
              step: '02',
              title: 'Check Skills Needed',
              desc: 'See exact technical & soft skills required for each internship and full-time job.',
              icon: TrendingUp,
              accent: 'from-emerald-400 to-teal-600',
            },
            {
              step: '03',
              title: 'Sign Up & Get Hired',
              desc: 'Create your free account, match your resume skills, and apply in one click.',
              icon: Award,
              accent: 'from-pink-400 to-rose-600',
            },
          ].map(({ step, title, desc, icon: Icon, accent }, idx) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.1, duration: 0.45 }}
              whileHover={{ y: -4, scale: 1.015 }}
              className="p-5 rounded-3xl bg-white/95 hover:bg-white border border-purple-900/10 hover:border-purple-400/50 backdrop-blur-xl shadow-[0_18px_40px_-20px_rgba(40,25,85,0.14)] flex items-start gap-4 transition-all"
            >
              <div
                className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center text-white shadow-md shrink-0`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-extrabold tracking-widest text-purple-700 uppercase">
                  Step {step}
                </div>
                <h4 className="font-bold text-base text-[#141414] mt-0.5">{title}</h4>
                <p className="text-xs text-[#62606b] mt-1 leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </section>

        {/* 4. All Hiring Companies & Skill Requirements */}
        <section id="all-companies" className="space-y-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#141414]">
              Explore{' '}
              <span className="bg-gradient-to-r from-[#3b0764] via-[#6d28d9] to-[#7c3aed] bg-clip-text text-transparent italic font-serif">
                1000+ Hiring Companies
              </span>{' '}
              &amp; Open Roles
            </h3>
            <p className="text-sm text-[#62606b] mt-1">
              Browse top hiring companies, open roles, and office locations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {companies.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: (idx % 3) * 0.08, duration: 0.4 }}
                whileHover={{ y: -6, scale: 1.015 }}
                className="group rounded-3xl p-[1px] bg-gradient-to-b from-purple-900/10 to-purple-900/5 hover:from-purple-500/50 hover:via-violet-500/40 hover:to-fuchsia-400/50 transition-all shadow-[0_16px_38px_-18px_rgba(40,25,85,0.14)] hover:shadow-[0_24px_48px_-14px_rgba(91,33,182,0.22)]"
              >
                <div className="h-full rounded-[23px] bg-white overflow-hidden flex flex-col justify-between">
                  <div className="p-5 sm:p-6 space-y-3.5">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#3b0764] via-[#6d28d9] to-[#7c3aed] flex items-center justify-center text-white shadow-sm shrink-0">
                          <Building2 className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-purple-600 truncate">
                            {job.department}
                          </div>
                          <h4 className="text-xl sm:text-2xl font-black tracking-tight text-[#141414] leading-tight truncate">
                            {job.companyName}
                          </h4>
                        </div>
                      </div>
                      <div className="font-bold text-sm text-[#4c1d95] leading-snug pt-0.5">
                        {job.title}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#62606b]">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-purple-600" />
                          {job.location}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-[#52505c] line-clamp-2">{job.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. About Us Section (with Full-Side Orbital Beams & Floating Micro-Cards) */}
        <section id="about-us" className="relative space-y-8 pt-6">
          <div className="pointer-events-none absolute -top-12 -left-28 w-[420px] h-[420px] rounded-full bg-purple-400/15 blur-[120px]" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-16 -right-28 w-[440px] h-[440px] rounded-full bg-violet-400/15 blur-[130px]" aria-hidden="true" />
          <svg
            className="pointer-events-none hidden lg:block absolute -top-10 inset-x-0 w-full h-[460px] opacity-80"
            viewBox="0 0 1280 460"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M -30 390 C 180 280, 420 90, 690 155 C 940 215, 1120 110, 1310 35"
              stroke="rgba(109, 40, 217, 0.14)"
              strokeWidth="1.25"
            />
            <motion.path
              d="M -30 390 C 180 280, 420 90, 690 155 C 940 215, 1120 110, 1310 35"
              stroke="url(#showcase-beam-left)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="150 1200"
              animate={{ strokeDashoffset: [1350, 0] }}
              transition={{ duration: 7.2, repeat: Infinity, ease: 'linear' }}
            />
            <path
              d="M -30 60 C 220 180, 470 390, 750 325 C 1000 265, 1150 345, 1310 420"
              stroke="rgba(109, 40, 217, 0.12)"
              strokeWidth="1.25"
            />
            <motion.path
              d="M -30 60 C 220 180, 470 390, 750 325 C 1000 265, 1150 345, 1310 420"
              stroke="url(#showcase-beam-right)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="135 1240"
              animate={{ strokeDashoffset: [-1375, 0] }}
              transition={{ duration: 8.2, repeat: Infinity, ease: 'linear' }}
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Visual Campus Card + Spinning Orbital Frame + Live Platform Pillars */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 space-y-5 relative"
            >
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none hidden sm:block absolute -inset-4 rounded-[34px] border border-dashed border-purple-500/20"
              />
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-2 absolute -left-3 -top-3 z-20 px-3 py-1.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-purple-200 shadow-[0_12px_28px_rgba(76,29,149,0.16)] pointer-events-none"
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                <span className="text-[11px] font-bold text-[#141414]">AI Career Radar</span>
              </motion.div>
              <div className="relative rounded-[26px] p-[2px] bg-gradient-to-br from-[#4c1d95] via-[#7c3aed] to-[#c084fc] shadow-[0_24px_60px_-15px_rgba(76,29,149,0.28)]">
                <div className="relative rounded-[24px] overflow-hidden bg-[#1e1038]">
                  <img
                    src="/assets/campus_login_hero.jpg"
                    alt="Indian college campus students collaborating on skills and placements"
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e1038] via-[#1e1038]/40 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-purple-200">
                        Built for Campus Excellence
                      </div>
                      <div className="text-base sm:text-lg font-black text-white">
                        Students • Employers • Placement Cells
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/90 text-purple-900 text-xs font-bold shrink-0 shadow">
                      3 Portals
                    </span>
                  </div>
                </div>
              </div>

              {/* Impact Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
                {[
                  { label: 'Partner Companies', value: '1000+', color: 'text-purple-700' },
                  { label: 'Match Engine', value: 'Weighted AI', color: 'text-violet-700' },
                  { label: 'Role Workspaces', value: '3 Portals', color: 'text-emerald-700' },
                  { label: 'Hiring Reach', value: 'Pan-India', color: 'text-pink-700' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 rounded-2xl bg-white/95 border border-purple-900/10 shadow-[0_14px_30px_-18px_rgba(40,25,85,0.14)] backdrop-blur-md"
                  >
                    <div className={`text-lg sm:text-xl font-black ${stat.color}`}>
                      {stat.value}
                    </div>
                    <div className="text-[11px] text-[#62606b] font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Mission Narrative + 4 Feature Pillars */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold">
                  <Globe className="w-3.5 h-3.5 text-purple-600" />
                  <span>About Us • Our Mission</span>
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#141414] leading-tight">
                  Bridging Campus Talent With{' '}
                  <span className="bg-gradient-to-r from-[#3b0764] via-[#6d28d9] to-[#7c3aed] bg-clip-text text-transparent italic font-serif">
                    Real Industry Demand
                  </span>
                </h3>
                <p className="text-sm sm:text-base text-[#52505c] leading-relaxed">
                  <strong>SkillMatch (Student Skill &amp; Job Matching System)</strong> is a modern
                  career-readiness and campus placement platform engineered to eliminate guesswork
                  from hiring. Instead of blindly applying to hundreds of listings, students get
                  instant skill-compatibility scoring, resume gap analysis, and direct visibility
                  into what every hiring company truly needs.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Weighted Skill Matching',
                    desc: 'Scores technical, core, and preferred skills against real employer job descriptions.',
                    icon: Target,
                    gradient: 'from-violet-500 to-purple-700',
                  },
                  {
                    title: 'AI Resume & Gap Analysis',
                    desc: 'Automatically parses your resume skills and pinpoints what to learn before applying.',
                    icon: Cpu,
                    gradient: 'from-emerald-400 to-teal-600',
                  },
                  {
                    title: '3D Skill Visualizations & Assessments',
                    desc: 'Interactive skill assessments, verified awards, and real-time career guidance.',
                    icon: GraduationCap,
                    gradient: 'from-pink-400 to-rose-600',
                  },
                  {
                    title: 'Unified Campus Workflow',
                    desc: 'Dedicated portals for Students, Hiring Employers, and Placement Admins.',
                    icon: ShieldCheck,
                    gradient: 'from-indigo-500 to-blue-600',
                  },
                ].map(({ title, desc, icon: Icon, gradient }, idx) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.08, duration: 0.4 }}
                    whileHover={{ y: -3 }}
                    className="p-4 rounded-2xl bg-white/95 hover:bg-white border border-purple-900/10 hover:border-purple-400/50 shadow-[0_14px_30px_-18px_rgba(40,25,85,0.12)] backdrop-blur-md transition-all space-y-2"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-md`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-sm text-[#141414]">{title}</h4>
                    <p className="text-xs text-[#62606b] leading-relaxed">{desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 6. Final CTA: Create Account to Get Job */}
        <section id="final-cta" className="relative">
          <div className="absolute -inset-1 rounded-[30px] bg-gradient-to-r from-purple-400 via-violet-500 to-fuchsia-400 opacity-25 blur-lg pointer-events-none" />
          <div className="relative rounded-[28px] p-[1.5px] bg-gradient-to-r from-purple-300 via-violet-400 to-fuchsia-300 shadow-[0_24px_60px_-18px_rgba(76,29,149,0.22)]">
            <div className="rounded-[27px] bg-gradient-to-br from-white via-purple-50/75 to-violet-100/60 px-6 sm:px-10 py-8 sm:py-10 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="space-y-2.5 text-center lg:text-left max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Ready to Match Your Skills &amp; Get Hired?</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#141414]">
                  Create Account to{' '}
                  <span className="bg-gradient-to-r from-[#3b0764] via-[#6d28d9] to-[#7c3aed] bg-clip-text text-transparent italic font-serif">
                    Get Your Job
                  </span>
                </h3>
                <p className="text-sm text-[#52505c]">
                  Join Student Skill &amp; Job Matching System to calculate your live skill
                  compatibility score, upload your resume, and apply directly to 1000+ hiring
                  companies.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onGoToSignUp}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#6d28d9] hover:brightness-110 text-white font-bold text-sm shadow-[0_12px_28px_-6px_rgba(91,33,182,0.5)] flex items-center gap-2 transition-all cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-6 border-t border-purple-900/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#62606b]">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-purple-700" />
            <span>Secure | Trusted | Future-Ready</span>
          </span>
          {onOpenVivaGuide && (
            <button
              type="button"
              onClick={onOpenVivaGuide}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-purple-50 border border-purple-900/10 text-purple-700 font-semibold transition-colors cursor-pointer"
            >
              <BookOpen className="w-3 h-3" />
              <span>Viva Guide</span>
            </button>
          )}
        </div>
        <span>© 2026 Student Skill &amp; Job Matching System. All rights reserved.</span>
      </footer>
    </div>
  );
}
