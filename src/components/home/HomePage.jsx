import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  Target,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Check,
  FileText,
  Building2,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  Layers
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCountUp } from '../../lib/useCountUp';
import IndianStudentHero3D from '../common/IndianStudentHero3D';

export default function HomePage({ onOpenVivaGuide, onOpen3DModal }) {
  const { loginAsDemo } = useAuth();

  // 3D Canvas Mode Toggle (Show Photo-Realistic 3D Hero or Procedural Interactive Three.js Studio)
  const [heroMode, setHeroMode] = useState('reference'); // 'reference' | 'threejs'

  const [detectedSkills] = useState(['React', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS']);

  // Animated numbers
  const matchScore = useCountUp(92, { duration: 1500 });
  const totalApps = useCountUp(48, { duration: 1200 });
  const totalUsers = useCountUp(1248, { duration: 1600 });
  const profileProgress = useCountUp(75, { duration: 1300 });


  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-[#FF9933] selection:text-white">
      {/* TOP HEADER / BAR */}
      <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0D47A1] via-[#FF9933] to-[#0F9D58] p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <Target className="w-5 h-5 text-[#0D47A1]" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-lg text-[#0D47A1] tracking-tight">SkillMatch</span>
              <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 text-[#FF9933] border border-orange-200">
                🇮🇳 Indian Tech Edition
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Toggle Hero Mode Button */}
            <button
              type="button"
              onClick={() => setHeroMode(heroMode === 'reference' ? 'threejs' : 'reference')}
              className="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition-all"
            >
              <Layers className="w-3.5 h-3.5 text-blue-600" />
              <span>{heroMode === 'reference' ? 'Switch to 3D Three.js Studio' : 'Switch to Campus Artwork'}</span>
            </button>

            {onOpen3DModal && (
              <button
                type="button"
                onClick={onOpen3DModal}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>3D Skill Space</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => loginAsDemo('student')}
              className="px-4 py-2 rounded-xl bg-[#0D47A1] hover:bg-[#0b3c8a] text-white text-xs font-bold shadow-md shadow-blue-900/20 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* MAIN CONTAINER (Layout matches the user reference image) */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        
        {/* MAIN HERO SECTION & 6 WORKFLOW CARDS */}
        <div className="space-y-8">
            
            {/* HERO BANNER (Matches user's exact campus hero) */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 shadow-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white min-h-[440px] flex flex-col justify-between p-6 sm:p-10">
              
              {/* Background Campus Visual (Dynamic 3D Campus or Procedural Three.js) */}
              {heroMode === 'reference' ? (
                <div className="absolute inset-0 z-0">
                  <img
                    src="/assets/3d_showcase/hero_campus.jpg"
                    alt="Indian College Campus Students 3D"
                    className="w-full h-full object-cover object-center opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/45 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                </div>
              ) : (
                <div className="absolute inset-0 z-0">
                  <IndianStudentHero3D height="100%" interactive={true} />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />
                </div>
              )}

              {/* Floating "Your Match Score" Card on Top Right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute top-6 right-6 z-20 w-64 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-2xl border border-white/40 text-slate-800 hidden sm:block"
              >
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Your Match Score
                </div>
                <div className="flex items-center gap-4">
                  {/* Circular Score Gauge */}
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="3.5"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        stroke="#0F9D58"
                        strokeWidth="3.5"
                        strokeDasharray={`${matchScore * 0.94}, 100`}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <span className="absolute font-black text-base text-[#0D47A1]">
                      {matchScore}%
                    </span>
                  </div>

                  {/* Checklist */}
                  <div className="space-y-1 text-xs font-medium text-slate-700">
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                      <span>Skills Matched</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                      <span>Education Match</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                      <span>Experience Match</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                      <span>Career Preference</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Campus Billboard Badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute top-36 right-10 z-10 hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-900/80 backdrop-blur-md border border-blue-400/30 text-white shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="text-xs font-bold tracking-wide">Your Dream Job Awaits</span>
              </motion.div>

              {/* Hero Content (Left Side) */}
              <div className="relative z-10 max-w-lg space-y-4 pt-4 sm:pt-6">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-md"
                >
                  Student Skill &amp;
                  <br />
                  Job Matching System
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="text-sm sm:text-base text-slate-200 font-medium drop-shadow"
                >
                  Your Skills + Right Opportunities = A Better Future
                </motion.p>

                {/* 3 Value Pillars */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="flex flex-wrap items-center gap-3 pt-2 text-xs font-bold text-slate-200"
                >
                  <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">
                    <Briefcase className="w-4 h-4 text-sky-400" />
                    <span>Find Jobs &amp; Internships</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">
                    <Target className="w-4 h-4 text-[#FF9933]" />
                    <span>Match Your Skills</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">
                    <TrendingUp className="w-4 h-4 text-[#0F9D58]" />
                    <span>Grow Your Career</span>
                  </div>
                </motion.div>

                {/* Hero CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  className="flex flex-wrap items-center gap-3 pt-4"
                >
                  <button
                    type="button"
                    onClick={() => loginAsDemo('student')}
                    className="px-6 py-3 rounded-full bg-[#0D47A1] hover:bg-[#0b3c8a] text-white font-extrabold text-sm shadow-xl shadow-blue-900/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer border border-blue-400/30"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenVivaGuide}
                    className="px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition-all border border-slate-200 cursor-pointer"
                  >
                    Learn More
                  </button>
                </motion.div>
              </div>

              {/* Bottom Indian Tricolour Stripe Accent */}
              <div className="absolute bottom-0 inset-x-0 h-1.5 flex">
                <div className="flex-1 bg-[#FF9933]" />
                <div className="flex-1 bg-white" />
                <div className="flex-1 bg-[#0F9D58]" />
              </div>
            </div>

            {/* 6 WORKFLOW CARDS GRID (Matches the exact 6 cards in user reference) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* CARD 1: 1. Student Profile Creation */}
              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="bg-[#0D47A1] px-4 py-2.5 text-xs font-bold text-white flex items-center justify-between">
                  <span>1. Student Profile Creation</span>
                  <GraduationCap className="w-4 h-4 opacity-80" />
                </div>
                
                <div className="p-4 space-y-3">
                  <div className="relative h-32 rounded-xl overflow-hidden border border-slate-100 bg-slate-100">
                    <img
                      src="/assets/3d_showcase/student_male.jpg"
                      alt="Student Profile 3D"
                      className="w-full h-full object-cover object-top"
                    />
                    {/* Floating Card Overlay */}
                    <div className="absolute bottom-2 inset-x-2 p-2.5 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200 shadow-md">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 mb-1">
                        <span>Complete Your Profile</span>
                        <span className="text-emerald-600 font-extrabold">{profileProgress}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                          style={{ width: `${profileProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Checklist */}
                  <div className="space-y-1 text-[11px] text-slate-600 font-medium">
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Personal Information</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Education Credentials</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <div className="w-3.5 h-3.5 rounded-full border border-slate-300" />
                      <span>Skills &amp; Certifications</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                  <button
                    type="button"
                    onClick={() => loginAsDemo('student')}
                    className="text-xs font-bold text-[#0D47A1] hover:underline"
                  >
                    Setup Profile →
                  </button>
                </div>
              </motion.div>

              {/* CARD 2: 2. Skill Analysis & Extraction */}
              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="bg-[#0D47A1] px-4 py-2.5 text-xs font-bold text-white flex items-center justify-between">
                  <span>2. Skill Analysis &amp; Extraction</span>
                  <Sparkles className="w-4 h-4 opacity-80" />
                </div>

                <div className="p-4 space-y-3">
                  <div className="relative h-32 rounded-xl overflow-hidden border border-slate-100 bg-slate-100">
                    <img
                      src="/assets/3d_showcase/student_female.jpg"
                      alt="Skill Analysis 3D"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-bold shadow">
                      AI Extracted
                    </div>
                  </div>

                  {/* Detected Skills Chips */}
                  <div>
                    <div className="text-[11px] font-bold text-slate-700 mb-1.5">Detected Skills</div>
                    <div className="flex flex-wrap gap-1">
                      {detectedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded-md bg-blue-50 text-[#0D47A1] border border-blue-100 text-[10px] font-bold"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Review &amp; Confirm Verified</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                  <button
                    type="button"
                    onClick={() => loginAsDemo('student')}
                    className="text-xs font-bold text-[#0D47A1] hover:underline"
                  >
                    Run Skill Analyzer →
                  </button>
                </div>
              </motion.div>

              {/* CARD 3: 3. Job Matching & Recommendations */}
              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="bg-[#0D47A1] px-4 py-2.5 text-xs font-bold text-white flex items-center justify-between">
                  <span>3. Job Matching &amp; Recommendations</span>
                  <Target className="w-4 h-4 opacity-80" />
                </div>

                <div className="p-4 space-y-2">
                  <div className="text-[11px] font-bold text-slate-700 mb-1">Recommended Jobs</div>
                  
                  {/* Job Match Row 1: TCS */}
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-xs text-slate-900">Frontend Developer</div>
                      <div className="text-[10px] text-slate-500">TCS • Bengaluru • Full Time</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold border border-emerald-200">
                      92% Match
                    </span>
                  </div>

                  {/* Job Match Row 2: Infosys */}
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-xs text-slate-900">Software Intern</div>
                      <div className="text-[10px] text-slate-500">Infosys • Chennai • Internship</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold border border-emerald-200">
                      87% Match
                    </span>
                  </div>

                  {/* Job Match Row 3: Wipro */}
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-xs text-slate-900">Web Developer</div>
                      <div className="text-[10px] text-slate-500">Wipro • Pune • Full Time</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-extrabold border border-blue-200">
                      78% Match
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                  <button
                    type="button"
                    onClick={() => loginAsDemo('student')}
                    className="text-xs font-bold text-[#0D47A1] hover:underline"
                  >
                    View All 50+ Jobs →
                  </button>
                </div>
              </motion.div>

              {/* CARD 4: 4. Apply for Job */}
              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="bg-[#0D47A1] px-4 py-2.5 text-xs font-bold text-white flex items-center justify-between">
                  <span>4. Apply for Job</span>
                  <FileText className="w-4 h-4 opacity-80" />
                </div>

                <div className="p-4 space-y-3">
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                    <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-sm">
                      <Check className="w-6 h-6 stroke-[3]" />
                    </div>
                    <div className="font-bold text-xs text-emerald-900">Application Submitted!</div>
                    <p className="text-[11px] text-emerald-700 leading-snug">
                      Your application has been successfully submitted to TCS.
                    </p>
                    <button
                      type="button"
                      onClick={() => loginAsDemo('student')}
                      className="mt-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-sm transition-all"
                    >
                      View Application Status
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                  <span className="text-[11px] font-semibold text-slate-500">1-Click Smart Apply</span>
                </div>
              </motion.div>

              {/* CARD 5: 5. Employer Dashboard */}
              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="bg-[#0D47A1] px-4 py-2.5 text-xs font-bold text-white flex items-center justify-between">
                  <span>5. Employer Dashboard</span>
                  <Building2 className="w-4 h-4 opacity-80" />
                </div>

                <div className="p-4 space-y-3">
                  <div className="relative h-24 rounded-xl overflow-hidden border border-slate-100 bg-slate-100">
                    <img
                      src="/assets/3d_showcase/employer.jpg"
                      alt="Employer Recruiter 3D"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] text-slate-500 font-bold">Total Applications</span>
                      <span className="text-base font-black text-[#0D47A1]">{totalApps} <span className="text-xs text-emerald-600">+12%</span></span>
                    </div>

                    <div className="grid grid-cols-3 gap-1 text-center text-[10px]">
                      <div className="p-1 rounded bg-blue-50 border border-blue-100">
                        <div className="font-bold text-blue-900">18</div>
                        <div className="text-slate-500">Shortlisted</div>
                      </div>
                      <div className="p-1 rounded bg-rose-50 border border-rose-100">
                        <div className="font-bold text-rose-900">10</div>
                        <div className="text-slate-500">Rejected</div>
                      </div>
                      <div className="p-1 rounded bg-amber-50 border border-amber-100">
                        <div className="font-bold text-amber-900">20</div>
                        <div className="text-slate-500">In Review</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                  <button
                    type="button"
                    onClick={() => loginAsDemo('employer')}
                    className="text-xs font-bold text-[#0D47A1] hover:underline"
                  >
                    Open Recruiter Console →
                  </button>
                </div>
              </motion.div>

              {/* CARD 6: 6. Admin Dashboard */}
              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="bg-[#0D47A1] px-4 py-2.5 text-xs font-bold text-white flex items-center justify-between">
                  <span>6. Admin Dashboard</span>
                  <ShieldCheck className="w-4 h-4 opacity-80" />
                </div>

                <div className="p-4 space-y-3">
                  <div className="relative h-24 rounded-xl overflow-hidden border border-slate-100 bg-slate-100">
                    <img
                      src="/assets/3d_showcase/admin.jpg"
                      alt="Placement Officer Admin 3D"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Total Users</div>
                      <div className="text-lg font-black text-slate-900">{totalUsers} <span className="text-xs text-emerald-600 font-bold">+8%</span></div>
                      <div className="text-[10px] text-slate-500 space-x-1.5 mt-0.5">
                        <span>Students 62%</span>
                        <span>• Employers 26%</span>
                      </div>
                    </div>

                    {/* Donut Chart Icon */}
                    <div className="relative w-11 h-11">
                      <svg className="w-11 h-11 -rotate-90" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#0D47A1" strokeWidth="4" strokeDasharray="62, 100" />
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#FF9933" strokeWidth="4" strokeDasharray="26, 100" strokeDashoffset="-62" />
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#0F9D58" strokeWidth="4" strokeDasharray="12, 100" strokeDashoffset="-88" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                  <button
                    type="button"
                    onClick={() => loginAsDemo('admin')}
                    className="text-xs font-bold text-[#0D47A1] hover:underline"
                  >
                    Placement Cell Analytics →
                  </button>
                </div>
              </motion.div>

            </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="mt-16 bg-white border-t border-slate-200 py-6 text-xs text-slate-500 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <span className="font-extrabold text-slate-900">SkillMatch</span>
            <span> • Student Skill and Job Matching System (Indian Technical University Edition)</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => loginAsDemo('student')}
              className="text-[#0D47A1] hover:underline font-bold"
            >
              Student Portal (Aarav)
            </button>
            <button
              type="button"
              onClick={() => loginAsDemo('employer')}
              className="text-[#0F9D58] hover:underline font-bold"
            >
              Employer Portal (TCS)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
