import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Building2,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../../context/AuthContext';
import {
  signInWithGoogleOAuth,
  signInWithMicrosoftOAuth,
} from '../../lib/oauthAuth';
import { EtheralShadow } from '../ui/etheral-shadow';

export interface AuroraSignUpProps {
  onBackToCompanies?: () => void;
  onOpenVivaGuide?: () => void;
  onLoginSuccess?: (user: unknown) => void;
}

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.15,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

export default function AuroraSignUp({
  onBackToCompanies,
  onOpenVivaGuide,
  onLoginSuccess,
}: AuroraSignUpProps) {
  const { register, loginAsDemo, loginWithOAuth, loading } = useAuth();
  const [role, setRole] = useState<'student' | 'employer'>('student');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<'google' | 'microsoft' | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg('Please enter your first and last name.');
      return;
    }
    if (role === 'employer' && !companyName.trim()) {
      setErrorMsg('Please enter your company name.');
      return;
    }
    if (!email.trim()) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Password requires at least 8 characters.');
      return;
    }

    const res = await register(
      email.trim(),
      password,
      `${firstName.trim()} ${lastName.trim()}`,
      role,
      role === 'employer' ? companyName.trim() : ''
    );

    if (res.success) {
      try {
        confetti({ particleCount: 65, spread: 75, origin: { y: 0.65 } });
      } catch {
        // Ignore confetti errors
      }
      if (onLoginSuccess) onLoginSuccess(res.user);
    } else {
      setErrorMsg(res.error || 'Registration failed. Please try again.');
    }
  };

  const handleOAuthSignUp = async (provider: 'google' | 'microsoft') => {
    setErrorMsg('');
    setOauthLoading(provider);
    try {
      const profile =
        provider === 'google'
          ? await signInWithGoogleOAuth()
          : await signInWithMicrosoftOAuth();
      const user = loginWithOAuth(profile, role);
      try {
        confetti({ particleCount: 55, spread: 65, origin: { y: 0.65 } });
      } catch {
        // Ignore confetti errors
      }
      if (onLoginSuccess) onLoginSuccess(user);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (
        msg === 'MISSING_GOOGLE_CLIENT_ID' ||
        msg === 'MISSING_MICROSOFT_CLIENT_ID'
      ) {
        const user = loginAsDemo(role);
        if (onLoginSuccess) onLoginSuccess(user);
      } else {
        setErrorMsg(msg || `Failed to continue with ${provider}.`);
      }
    } finally {
      setOauthLoading(null);
    }
  };

  return (
    <main className="flex min-h-screen w-full bg-[#09080f] text-white font-sans antialiased selection:bg-purple-500/40 p-2 sm:p-4 lg:h-screen lg:overflow-hidden">
      {/* Left Column: Distinct SkillMatch Editorial Onboarding Hero */}
      <section className="hidden lg:flex w-[48%] relative flex-col justify-between p-10 rounded-3xl overflow-hidden shadow-2xl h-full border border-white/10 bg-[#120b24]">
        {/* Background Image & Layered Royal-Purple Aura */}
        <img
          src="/assets/hero_students_laptop.jpg"
          alt="Students collaborating on career skills"
          className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(124, 58, 237, 0.55), transparent 55%), radial-gradient(circle at 85% 80%, rgba(56, 189, 248, 0.3), transparent 50%), linear-gradient(180deg, rgba(14, 9, 30, 0.72) 0%, rgba(9, 8, 15, 0.94) 100%)',
          }}
        />

        {/* Top Navigation Pill */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg">
              <Sparkles className="w-4 h-4 text-white" />
            </span>
            <span className="text-lg font-bold tracking-tight">SkillMatch</span>
          </div>

          {onBackToCompanies && (
            <button
              type="button"
              onClick={onBackToCompanies}
              className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-amber-300" />
              <span>Companies</span>
            </button>
          )}
        </div>

        {/* Hero Onboarding Content */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 w-full max-w-md space-y-6 my-auto"
        >
          <motion.div variants={heroItemVariants} className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-[11px] font-semibold text-purple-200">
              Student Skill &amp; Job Matching System
            </span>
            <h1 className="text-4xl font-black tracking-tight leading-[1.12]">
              Create Your{' '}
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-amber-300 bg-clip-text text-transparent">
                Career Profile
              </span>
            </h1>
            <p className="text-white/70 text-sm leading-relaxed">
              Sign up in under a minute to check your skill compatibility and get hired by 1000+ top companies.
            </p>
          </motion.div>

          {/* 3 Onboarding Steps */}
          <motion.div variants={heroItemVariants} className="space-y-3">
            <StepItem number={1} text="Register your Student or Employer account" active />
            <StepItem number={2} text="Add your skills, projects & resume" />
            <StepItem number={3} text="Match & apply to hiring companies" />
          </motion.div>
        </motion.div>

        <div className="relative z-10 text-xs text-white/50">
          Trusted by students, employers &amp; campus placement teams
        </div>
      </section>

      {/* Right Column: Clean Create Account Form with Ethereal Shadow Background */}
      <section className="relative flex-1 flex flex-col justify-between py-6 px-4 sm:px-10 lg:px-14 xl:px-20 overflow-y-auto overflow-x-hidden">
        <div aria-hidden="true" className="fixed lg:absolute inset-0 pointer-events-none z-0">
          <EtheralShadow
            color="rgba(124, 58, 237, 0.32)"
            animation={{ scale: 85, speed: 60 }}
            noise={{ opacity: 0.45, scale: 1.2 }}
            sizing="fill"
          />
        </div>

        {/* Top Utility Controls (Mobile Back + Viva Guide) */}
        <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
          <div className="flex lg:hidden items-center gap-2">
            {onBackToCompanies && (
              <button
                type="button"
                onClick={onBackToCompanies}
                className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-300" />
                <span>Companies</span>
              </button>
            )}
          </div>
          <div className="ml-auto flex items-center gap-2">
            {onOpenVivaGuide && (
              <button
                type="button"
                onClick={onOpenVivaGuide}
                className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-cyan-300" />
                <span>Viva Guide</span>
              </button>
            )}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-lg mx-auto my-auto space-y-5"
        >
          {/* Header */}
          <div className="space-y-1.5 text-center lg:text-left">
            <h2 className="text-3xl font-black tracking-tight text-white">
              Create Your Account
            </h2>
            <p className="text-white/55 text-sm">
              Set up your new SkillMatch account to start matching skills with open roles.
            </p>
          </div>

          {/* Role Toggle: Student vs Employer */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#161522] border border-white/10">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                role === 'student'
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Student Sign Up</span>
            </button>
            <button
              type="button"
              onClick={() => setRole('employer')}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                role === 'employer'
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Employer Sign Up</span>
            </button>
          </div>

          {/* Google & Microsoft Quick Sign Up */}
          <div className="grid grid-cols-2 gap-3">
            <SocialButton
              loading={oauthLoading === 'google'}
              disabled={Boolean(oauthLoading)}
              icon={
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              }
              label="Google"
              onClick={() => handleOAuthSignUp('google')}
            />
            <SocialButton
              loading={oauthLoading === 'microsoft'}
              disabled={Boolean(oauthLoading)}
              icon={
                <svg className="w-3.5 h-3.5" viewBox="0 0 21 21" aria-hidden="true">
                  <rect x="1" y="1" width="9" height="9" fill="#F25022" />
                  <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
                  <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
                  <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
                </svg>
              }
              label="Microsoft"
              onClick={() => handleOAuthSignUp('microsoft')}
            />
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="w-full border-t border-white/10" />
            <span className="absolute bg-[#09080f] px-4 text-xs font-medium text-white/40 uppercase tracking-widest">
              Or register with email
            </span>
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-rose-500/15 border border-rose-500/35 px-4 py-2.5 text-xs text-rose-200 font-medium">
              {errorMsg}
            </div>
          )}

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputGroup
                label="First Name"
                placeholder="e.g. Aarav"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <InputGroup
                label="Last Name"
                placeholder="e.g. Sharma"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>

            {role === 'employer' && (
              <InputGroup
                label="Company Name"
                placeholder="e.g. Infosys, Google, Razorpay"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            )}

            <InputGroup
              label="Email Address"
              placeholder={role === 'employer' ? 'hr@company.com' : 'name@college.edu'}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-white/90">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password (min 8 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#161522] border border-white/10 rounded-xl h-11 px-4 pr-11 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/25 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:brightness-110 text-white font-bold rounded-xl shadow-[0_10px_28px_-6px_rgba(124,58,237,0.6)] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
            >
              {loading
                ? 'Creating Account...'
                : role === 'employer'
                  ? 'Create Employer Account'
                  : 'Create Student Account'}
            </button>
          </form>
        </motion.div>

        <div className="relative z-10 text-center text-[11px] text-white/40 pt-4">
          © 2026 Student Skill &amp; Job Matching System
        </div>
      </section>
    </main>
  );
}

interface StepItemProps {
  number: number;
  text: string;
  active?: boolean;
}

function StepItem({ number, text, active = false }: StepItemProps) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        active
          ? 'bg-white text-[#141414] shadow-lg'
          : 'bg-white/10 text-white/90 border border-white/10 backdrop-blur-md'
      }`}
    >
      <span
        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
          active ? 'bg-purple-600 text-white' : 'bg-white/15 text-white/75'
        }`}
      >
        {number}
      </span>
      <span className="text-sm font-semibold">{text}</span>
    </div>
  );
}

interface SocialButtonProps {
  icon: React.ReactNode;
  label: string;
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

function SocialButton({ icon, label, loading, disabled, onClick }: SocialButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="h-11 px-4 bg-[#161522] border border-white/10 rounded-xl hover:bg-white/10 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin text-purple-300" /> : icon}
      <span>{label}</span>
    </button>
  );
}

interface InputGroupProps {
  label: string;
  placeholder: string;
  type: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function InputGroup({ label, placeholder, type, value, onChange }: InputGroupProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-white/90">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-[#161522] border border-white/10 rounded-xl h-11 px-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/25 transition-all"
      />
    </div>
  );
}
