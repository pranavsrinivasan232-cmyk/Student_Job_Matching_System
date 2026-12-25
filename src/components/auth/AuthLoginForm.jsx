import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { useAuth } from '../../context/AuthContext';
import {
  signInWithGoogleOAuth,
  signInWithMicrosoftOAuth,
} from '../../lib/oauthAuth';
import {
  GraduationCap,
  Building2,
  ShieldCheck,
  Lock,
  Mail,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  User,
  CheckCircle2,
  KeyRound,
  Loader2,
} from 'lucide-react';

const ROLE_META = {
  student: {
    label: 'Student',
    icon: GraduationCap,
    demoEmail: 'aarav.sharma@polytechnic.edu',
    subtitle: 'Sign in to continue your journey',
  },
  employer: {
    label: 'Employer',
    icon: Building2,
    demoEmail: 'priya.patel@tcs.com',
    subtitle: 'Post roles & shortlist top campus talent',
  },
  admin: {
    label: 'Admin',
    icon: ShieldCheck,
    demoEmail: 'placement.officer@polytechnic.edu',
    subtitle: 'Manage campus placements & skill catalogues',
  },
};

function readRememberedLogin() {
  try {
    const saved = localStorage.getItem('skillmatch_remembered_login');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

function CardGraduationCap3D() {
  return (
    <div className="relative w-11 h-11 flex items-center justify-center mb-1">
      <div className="absolute inset-0 rounded-full bg-cyan-400/30 blur-md" />
      <svg viewBox="0 0 64 64" className="relative w-11 h-11 drop-shadow-[0_6px_14px_rgba(56,189,248,0.5)]">
        <defs>
          <linearGradient id="cardCapTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="cardCapRing" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <ellipse
          cx="32"
          cy="34"
          rx="25"
          ry="9"
          transform="rotate(-12 32 34)"
          fill="none"
          stroke="url(#cardCapRing)"
          strokeWidth="2.2"
          opacity="0.95"
        />
        <path
          d="M19 30 L19 40 C19 44 25 47 32 47 C39 47 45 44 45 40 L45 30 Z"
          fill="#1D4ED8"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1"
        />
        <path
          d="M32 14 L54 25 L32 36 L10 25 Z"
          fill="url(#cardCapTop)"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M50 27 L50 38" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="50" cy="39.5" r="2.4" fill="#FDE047" />
      </svg>
    </div>
  );
}

export default function AuthLoginForm({
  onLoginSuccess,
  onFieldFocus,
  onRoleChange,
  onSwitchToRegister,
  currentRole,
  themeMode = 'dark',
  initialAuthMode = 'login',
}) {
  const { login, register, loginAsDemo, loginWithOAuth, loading } = useAuth();
  const [remembered] = useState(() => readRememberedLogin());
  const [localRole, setLocalRole] = useState(() =>
    remembered?.role && ROLE_META[remembered.role] ? remembered.role : currentRole || 'student'
  );
  const selectedRole = currentRole || localRole;

  const [authMode, setAuthMode] = useState(initialAuthMode); // 'login' | 'register' | 'forgot'
  const [loginEmail, setLoginEmail] = useState(() => remembered?.email || '');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regCompany, setRegCompany] = useState('');

  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');
  const [oauthLoading, setOauthLoading] = useState(null); // 'google' | 'microsoft' | null

  const isDark = themeMode === 'dark';
  const activeMeta = ROLE_META[selectedRole] || ROLE_META.student;

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { label: '', width: '0%', color: 'bg-slate-400' };
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 10) score += 1;
    if (/[A-Z]/.test(pwd) && /[0-9!@#$%^&*]/.test(pwd)) score += 1;
    if (score <= 1) return { label: 'Weak', width: '33%', color: 'bg-rose-500' };
    if (score === 2) return { label: 'Good', width: '66%', color: 'bg-amber-400' };
    return { label: 'Strong', width: '100%', color: 'bg-emerald-400' };
  };

  const pwdStrength = getPasswordStrength(regPassword);

  const handleFillDemo = () => {
    setLoginEmail(activeMeta.demoEmail);
    setLoginPassword('password123');
    setErrorMsg('');
  };

  const handleRoleSelect = (role) => {
    setLocalRole(role);
    setErrorMsg('');
    if (onRoleChange) onRoleChange(role);
  };

  const handleQuickDemo = (role) => {
    handleRoleSelect(role);
    try {
      confetti({ particleCount: 55, spread: 65, origin: { y: 0.65 } });
    } catch {
      // Ignore confetti errors
    }
    const user = loginAsDemo(role);
    if (onLoginSuccess) onLoginSuccess(user);
  };

  const handleOAuthLogin = async (provider) => {
    setErrorMsg('');
    setOauthLoading(provider);
    try {
      const profile =
        provider === 'google'
          ? await signInWithGoogleOAuth()
          : await signInWithMicrosoftOAuth();
      const user = loginWithOAuth(profile, selectedRole);
      try {
        confetti({ particleCount: 55, spread: 65, origin: { y: 0.65 } });
      } catch {
        // Ignore confetti errors
      }
      if (onLoginSuccess) onLoginSuccess(user);
    } catch (err) {
      if (
        err?.message === 'MISSING_GOOGLE_CLIENT_ID' ||
        err?.message === 'MISSING_MICROSOFT_CLIENT_ID'
      ) {
        handleQuickDemo(selectedRole);
      } else {
        setErrorMsg(err?.message || `Failed to sign in with ${provider}.`);
      }
    } finally {
      setOauthLoading(null);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    const trimmedEmail = loginEmail.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (loginPassword && loginPassword.length < 4) {
      setErrorMsg('Password must be at least 4 characters.');
      return;
    }
    const emailToUse = trimmedEmail || activeMeta.demoEmail;
    const pwdToUse = loginPassword || 'password123';
    const res = await login(emailToUse, pwdToUse, selectedRole);
    if (res.success) {
      try {
        if (rememberMe) {
          localStorage.setItem(
            'skillmatch_remembered_login',
            JSON.stringify({ email: emailToUse, role: selectedRole })
          );
        } else {
          localStorage.removeItem('skillmatch_remembered_login');
        }
        confetti({ particleCount: 55, spread: 65, origin: { y: 0.65 } });
      } catch {
        // Ignore storage/confetti errors
      }
      if (onLoginSuccess) onLoginSuccess(res.user);
    } else {
      setErrorMsg(res.error || 'Invalid credentials. Please try again.');
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    const res = await register(
      regEmail,
      regPassword,
      regFullName,
      selectedRole,
      regCompany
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

  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (!resetEmail.trim()) {
      setErrorMsg('Please enter your registered email address.');
      return;
    }
    setErrorMsg('');
    setResetSent(true);
  };

  const inputShellClass = isDark
    ? 'border-white/20 bg-slate-900/55 hover:bg-slate-900/75 focus:bg-slate-900/85 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 text-white placeholder-slate-400'
    : 'border-slate-200 bg-white/85 hover:bg-white focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 text-slate-900 placeholder-slate-400';

  const labelClass = isDark ? 'text-slate-200' : 'text-slate-700';
  const linkClass = isDark
    ? 'text-cyan-300 hover:text-amber-300'
    : 'text-blue-600 hover:text-purple-600';

  return (
    <div
      style={
        isDark
          ? {
              background:
                'linear-gradient(160deg, rgba(13, 20, 52, 0.84) 0%, rgba(19, 17, 56, 0.86) 55%, rgba(28, 15, 56, 0.88) 100%)',
            }
          : undefined
      }
      className={`w-full max-h-[calc(100vh-7.5rem)] overflow-y-auto rounded-[24px] p-4 sm:p-5 backdrop-blur-2xl transition-all flex flex-col gap-2.5 ${
        isDark
          ? 'text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
          : 'bg-white/90 text-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]'
      }`}
    >
      {/* 1. Role Selector Tabs: Student | Employer | Admin */}
      {authMode !== 'forgot' && (
        <div
          className={`p-1 rounded-2xl flex items-center relative border ${
            isDark
              ? 'bg-slate-950/50 border-white/15'
              : 'bg-slate-100/90 border-slate-200'
          }`}
        >
          {Object.entries(ROLE_META).map(([roleId, meta]) => {
            const Icon = meta.icon;
            const isActive = selectedRole === roleId;
            return (
              <button
                key={roleId}
                type="button"
                onClick={() => handleRoleSelect(roleId)}
                className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] sm:text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer relative z-10 ${
                  isActive
                    ? 'text-white'
                    : isDark
                      ? 'text-slate-300 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeRoleIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-xl shadow-[0_4px_14px_rgba(56,189,248,0.4)] -z-10"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. Welcome Back / Mode Heading */}
      <div className="flex flex-col items-center text-center">
        {authMode === 'forgot' ? (
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/35 flex items-center justify-center mb-1.5">
            <KeyRound className="w-5 h-5 text-cyan-300" />
          </div>
        ) : (
          <CardGraduationCap3D />
        )}

        <h2
          className={`font-black text-xl sm:text-2xl tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          {authMode === 'login' && (
            <>
              Welcome{' '}
              <span
                className={`bg-clip-text text-transparent ${
                  isDark
                    ? 'bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400'
                    : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600'
                }`}
              >
                Back!
              </span>
            </>
          )}
          {authMode === 'register' && (
            <>
              Create{' '}
              <span className="bg-gradient-to-r from-cyan-300 to-amber-300 bg-clip-text text-transparent">
                Account
              </span>
            </>
          )}
          {authMode === 'forgot' && (
            <>
              Reset{' '}
              <span className="bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                Password
              </span>
            </>
          )}
        </h2>

        <p
          className={`text-[11px] sm:text-xs font-medium mt-0.5 ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {authMode === 'forgot'
            ? 'Enter your campus or work email to receive a reset link'
            : authMode === 'register'
              ? 'Create your profile to connect with hiring companies'
              : activeMeta.subtitle}
        </p>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: [0, -5, 5, -3, 3, 0] }}
          transition={{ duration: 0.35 }}
          className="p-2 rounded-xl bg-rose-500/15 border border-rose-400/40 text-xs text-rose-200 font-semibold text-center"
        >
          {errorMsg}
        </motion.div>
      )}

      {/* 3. Dynamic Auth Forms */}
      <AnimatePresence mode="wait">
        {authMode === 'login' && (
          <motion.form
            key="login-form"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleLoginSubmit}
            className="space-y-2.5 text-left"
          >
            {/* Email Address */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className={`block text-[11px] sm:text-xs font-bold ${labelClass}`}>
                  Email Address
                </label>
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className={`text-[10px] font-bold hover:underline cursor-pointer transition-colors ${linkClass}`}
                >
                  Fill {activeMeta.label} Demo
                </button>
              </div>
              <div className="relative group">
                <Mail className="w-4 h-4 text-slate-400 group-focus-within:text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2 transition-colors" />
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  onFocus={() => onFieldFocus && onFieldFocus('email')}
                  onBlur={() => onFieldFocus && onFieldFocus('none')}
                  placeholder={activeMeta.demoEmail}
                  className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl outline-none font-medium border transition-all ${inputShellClass}`}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className={`block text-[11px] sm:text-xs font-bold mb-1 ${labelClass}`}>
                Password
              </label>
              <div className="relative group">
                <Lock className="w-4 h-4 text-slate-400 group-focus-within:text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2 transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  onFocus={() => onFieldFocus && onFieldFocus('password')}
                  onBlur={() => onFieldFocus && onFieldFocus('none')}
                  placeholder="Enter your password"
                  className={`w-full pl-9 pr-9 py-2 text-xs sm:text-sm rounded-xl outline-none font-medium border transition-all ${inputShellClass}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-300 cursor-pointer transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-[11px] pt-0.5">
              <label
                className={`flex items-center gap-1.5 cursor-pointer font-medium ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-white/30 text-cyan-500 focus:ring-cyan-400 w-3.5 h-3.5 cursor-pointer accent-cyan-400"
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('forgot');
                  setResetSent(false);
                  setErrorMsg('');
                }}
                className={`font-semibold hover:underline cursor-pointer transition-colors ${linkClass}`}
              >
                Forgot password?
              </button>
            </div>

            {/* Glowing Blue-to-Purple/Cyan Sign In Button */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.015, y: -1 }}
              whileTap={{ scale: 0.985 }}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-600 to-purple-600 hover:brightness-110 text-white font-bold text-xs sm:text-sm shadow-[0_10px_28px_-6px_rgba(56,189,248,0.65)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <ArrowRight className="w-4 h-4" />
                  <span>Sign In as {activeMeta.label}</span>
                </>
              )}
            </motion.button>
          </motion.form>
        )}

        {authMode === 'register' && (
          <motion.form
            key="register-form"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleRegisterSubmit}
            className="space-y-2.5 text-left"
          >
            <div>
              <label className={`block text-[11px] font-bold mb-1 ${labelClass}`}>
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={regFullName}
                  onChange={(e) => setRegFullName(e.target.value)}
                  placeholder="e.g. Ananya Verma"
                  className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl outline-none font-medium border transition-all ${inputShellClass}`}
                />
              </div>
            </div>

            {selectedRole === 'employer' && (
              <div>
                <label className={`block text-[11px] font-bold mb-1 ${labelClass}`}>
                  Company Name
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={regCompany}
                    onChange={(e) => setRegCompany(e.target.value)}
                    placeholder="e.g. TechNova India"
                    className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl outline-none font-medium border transition-all ${inputShellClass}`}
                  />
                </div>
              </div>
            )}

            <div>
              <label className={`block text-[11px] font-bold mb-1 ${labelClass}`}>
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="name@college.edu"
                  className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl outline-none font-medium border transition-all ${inputShellClass}`}
                />
              </div>
            </div>

            <div>
              <label className={`block text-[11px] font-bold mb-1 ${labelClass}`}>
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className={`w-full pl-9 pr-9 py-2 text-xs sm:text-sm rounded-xl outline-none font-medium border transition-all ${inputShellClass}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-300 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {regPassword && (
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className={`h-full ${pwdStrength.color} transition-all duration-300`}
                      style={{ width: pwdStrength.width }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-300">
                    {pwdStrength.label}
                  </span>
                </div>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-600 to-purple-600 hover:brightness-110 text-white font-bold text-xs sm:text-sm shadow-[0_10px_28px_-6px_rgba(56,189,248,0.65)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Create {activeMeta.label} Account</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.form>
        )}

        {authMode === 'forgot' && (
          <motion.div
            key="forgot-form"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-3 text-left"
          >
            {resetSent ? (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-center space-y-1.5">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
                <p className="text-xs font-bold text-emerald-200">
                  Reset link sent to {resetEmail}
                </p>
              </div>
            ) : (
              <form onSubmit={handleResetSubmit} className="space-y-2.5">
                <div>
                  <label className={`block text-[11px] font-bold mb-1 ${labelClass}`}>
                    Registered Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="name@college.edu"
                      className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl outline-none font-medium border transition-all ${inputShellClass}`}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-600 to-purple-600 text-white font-bold text-xs shadow-lg cursor-pointer"
                >
                  Send Reset Link
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setErrorMsg('');
              }}
              className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Google & Microsoft Login + Create Account */}
      {authMode !== 'forgot' && (
        <div className="space-y-2.5 pt-0.5">
          {/* Divider */}
          <div className="relative flex items-center">
            <div className={`flex-1 border-t ${isDark ? 'border-white/15' : 'border-slate-200'}`} />
            <span
              className={`px-2.5 text-[10px] sm:text-xs font-medium ${
                isDark ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              or continue with
            </span>
            <div className={`flex-1 border-t ${isDark ? 'border-white/15' : 'border-slate-200'}`} />
          </div>

          {/* Google & Microsoft Side-by-Side */}
          <div className="grid grid-cols-2 gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              disabled={Boolean(oauthLoading)}
              onClick={() => handleOAuthLogin('google')}
              className={`py-2 px-3 rounded-xl border font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 ${
                isDark
                  ? 'border-white/20 bg-white/10 hover:bg-white/20 text-white'
                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm'
              }`}
            >
              {oauthLoading === 'google' ? (
                <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
              ) : (
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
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
              )}
              <span>Google</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              disabled={Boolean(oauthLoading)}
              onClick={() => handleOAuthLogin('microsoft')}
              className={`py-2 px-3 rounded-xl border font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 ${
                isDark
                  ? 'border-white/20 bg-white/10 hover:bg-white/20 text-white'
                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm'
              }`}
            >
              {oauthLoading === 'microsoft' ? (
                <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
              ) : (
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 21 21">
                  <rect x="1" y="1" width="9" height="9" fill="#F25022" />
                  <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
                  <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
                  <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
                </svg>
              )}
              <span>Microsoft</span>
            </motion.button>
          </div>

          {/* Create Account / Sign In Footer */}
          <div
            className={`text-center text-[11px] sm:text-xs font-medium ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {authMode === 'login' ? (
              <span>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    if (onSwitchToRegister) {
                      onSwitchToRegister();
                    } else {
                      setAuthMode('register');
                    }
                  }}
                  className={`font-bold hover:underline cursor-pointer ml-1 transition-colors ${linkClass}`}
                >
                  Create account
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setErrorMsg('');
                  }}
                  className={`font-bold hover:underline cursor-pointer ml-1 transition-colors ${linkClass}`}
                >
                  Sign in
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
