import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  Briefcase,
  GraduationCap,
  Building2,
  ShieldAlert,
  User,
  LogOut,
  RotateCcw,
  BookOpen,
  Menu,
  X,
  ChevronDown,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  onOpenVivaGuide
}) {
  const { currentUser, role, isStudent, isEmployer, isAdmin, switchDemoRole, logout } = useAuth();
  const { applications, resetAllData } = useApp();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Define nav links based on role (compact, modern labels to prevent any header collision)
  let navLinks = [];
  if (isStudent) {
    navLinks = [
      { id: 'home', label: 'Home' },
      { id: 'student-dashboard', label: 'Dashboard' },
      { id: 'job-browse', label: 'Find Jobs' },
      { id: 'student-applications', label: 'Applications', count: applications.length },
      { id: 'skill-assessments', label: 'Assessments' },
      { id: 'student-profile', label: 'Profile' },
      { id: 'ai-studio', label: 'Milo AI' },
      { id: 'pricing', label: 'Plans' }
    ];
  } else if (isEmployer) {
    navLinks = [
      { id: 'home', label: 'Home' },
      { id: 'employer-dashboard', label: 'Dashboard' },
      { id: 'employer-jobs', label: 'Job Listings' },
      { id: 'employer-applicants', label: 'Applicants' },
      { id: 'employer-profile', label: 'Company' },
      { id: 'ai-studio', label: 'Milo AI' },
      { id: 'pricing', label: 'Plans' }
    ];
  } else if (isAdmin) {
    navLinks = [
      { id: 'admin-dashboard', label: 'Analytics' },
      { id: 'admin-users', label: 'Users' },
      { id: 'admin-moderation', label: 'Moderation' },
      { id: 'admin-skills', label: 'Skills' },
      { id: 'admin-logs', label: 'Audit Logs' },
      { id: 'ai-studio', label: 'Milo AI' },
      { id: 'pricing', label: 'Plans' }
    ];
  }

  const handleRoleChange = (roleKey) => {
    switchDemoRole(roleKey);
    setIsRoleDropdownOpen(false);
    // Switch to first tab of new role
    if (roleKey === 'student') setActiveTab('student-dashboard');
    else if (roleKey === 'employer') setActiveTab('employer-dashboard');
    else if (roleKey === 'admin') setActiveTab('admin-dashboard');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fbfaf7]/90 backdrop-blur-xl border-b border-purple-900/10 shadow-[0_6px_24px_rgba(40,25,85,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo and Brand */}
          <div className="flex items-center gap-3 xl:gap-5 shrink-0">
            <button
              onClick={() => {
                if (isStudent) setActiveTab('student-dashboard');
                else if (isEmployer) setActiveTab('employer-dashboard');
                else setActiveTab('admin-dashboard');
              }}
              className="flex items-center gap-2 text-left focus:outline-none shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#2e1065] via-[#5b21b6] to-[#7c3aed] text-white flex items-center justify-center shadow-md shrink-0">
                <Briefcase className="w-4.5 h-4.5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#141414] leading-tight">
                    Skill<span className="text-purple-700">Match</span>
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200 leading-none">
                    System
                  </span>
                </div>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0">
              {navLinks.map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => setActiveTab(link.id)}
                    className={`relative px-2.5 xl:px-3 py-1.5 text-xs font-semibold rounded-full transition-all whitespace-nowrap ${
                      isActive
                        ? 'text-purple-800 bg-purple-100/80 font-bold shadow-sm'
                        : 'text-[#52505c] hover:text-[#141414] hover:bg-white/90'
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      {link.label}
                      {link.count !== undefined && link.count > 0 && (
                        <span className="inline-flex items-center justify-center px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-brand-100 text-brand-700">
                          {link.count}
                        </span>
                      )}
                    </span>
                    {isActive && (
                      <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-brand-600 rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Controls: Top-Level Milo AI, Role Switcher & User Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Top-Level Gemini-Style Milo AI Button */}
            <button
              type="button"
              onClick={() => setActiveTab('ai-studio')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer shrink-0 border ${
                activeTab === 'ai-studio'
                  ? 'bg-gradient-to-r from-[#4285F4] via-[#8b5cf6] to-[#ec4899] text-white border-transparent shadow-md'
                  : 'bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 text-slate-900 border-purple-200 hover:border-purple-400 hover:shadow-sm'
              }`}
              title="Open Milo AI (Gemini Workspace)"
            >
              <Sparkles className={`w-3.5 h-3.5 ${activeTab === 'ai-studio' ? 'text-white' : 'text-[#4285F4]'}`} />
              <span>Milo AI</span>
            </button>

            {/* Quick Role Switcher Pill (Crucial for live examination/demonstration!) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
                  isStudent
                    ? 'bg-blue-50/80 text-blue-800 border-blue-200 hover:bg-blue-100'
                    : isEmployer
                    ? 'bg-purple-50/80 text-purple-800 border-purple-200 hover:bg-purple-100'
                    : 'bg-emerald-50/80 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                }`}
                title="Switch active user role for evaluation"
              >
                {isStudent && <GraduationCap className="w-4 h-4 text-blue-600" />}
                {isEmployer && <Building2 className="w-4 h-4 text-purple-600" />}
                {isAdmin && <ShieldAlert className="w-4 h-4 text-emerald-600" />}
                <span className="hidden sm:inline">Role:</span>
                <span className="font-bold capitalize">{role}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70 ml-0.5" />
              </button>

              {/* Role Dropdown */}
              {isRoleDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsRoleDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-elevated border border-slate-200 py-2 z-20 animate-slide-up">
                    <div className="px-3 py-1.5 border-b border-slate-100">
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        Switch Demo Role
                      </p>
                      <p className="text-xs text-slate-500">Instant login for viva examiners</p>
                    </div>

                    <button
                      onClick={() => handleRoleChange('student')}
                      className={`w-full flex items-start gap-3 px-3 py-2 text-left hover:bg-slate-50 transition-colors ${
                        isStudent ? 'bg-blue-50/50' : ''
                      }`}
                    >
                      <div className="p-1.5 rounded-lg bg-blue-100 text-blue-700 mt-0.5">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900">Student Account</span>
                          {isStudent && <CheckCircle2 className="w-3 h-3 text-brand-600" />}
                        </div>
                        <p className="text-[11px] text-slate-500">Aarav Sharma (Student)</p>
                      </div>
                    </button>

                    <button
                      onClick={() => handleRoleChange('employer')}
                      className={`w-full flex items-start gap-3 px-3 py-2 text-left hover:bg-slate-50 transition-colors ${
                        isEmployer ? 'bg-purple-50/50' : ''
                      }`}
                    >
                      <div className="p-1.5 rounded-lg bg-purple-100 text-purple-700 mt-0.5">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900">Employer Account</span>
                          {isEmployer && <CheckCircle2 className="w-3 h-3 text-purple-600" />}
                        </div>
                        <p className="text-[11px] text-slate-500">Priya Patel (TCS HR)</p>
                      </div>
                    </button>

                    <button
                      onClick={() => handleRoleChange('admin')}
                      className={`w-full flex items-start gap-3 px-3 py-2 text-left hover:bg-slate-50 transition-colors ${
                        isAdmin ? 'bg-emerald-50/50' : ''
                      }`}
                    >
                      <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 mt-0.5">
                        <ShieldAlert className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900">Admin Account</span>
                          {isAdmin && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                        </div>
                        <p className="text-[11px] text-slate-500">Prof. Rajesh Verma (TPO)</p>
                      </div>
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Viva & Evaluation Guide Button */}
            <button
              type="button"
              onClick={onOpenVivaGuide}
              className="hidden sm:inline-flex items-center gap-1 px-2 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors shrink-0"
              title="View Project Architecture, Formula & Viva Q&A"
            >
              <BookOpen className="w-3.5 h-3.5 text-brand-600" />
              <span className="hidden xl:inline">Viva Guide</span>
            </button>

            {/* User Profile Avatar / Dropdown */}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-1 pl-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-all focus:outline-none shrink-0"
              >
                <div className="w-7 h-7 rounded-lg overflow-hidden bg-brand-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                  {currentUser?.avatar ? (
                    <img src={currentUser.avatar} alt={currentUser.name || 'User'} className="w-full h-full object-cover" />
                  ) : (
                    (currentUser?.name || 'U').charAt(0)
                  )}
                </div>
                <span className="hidden md:inline text-xs font-semibold text-slate-800 max-w-[85px] truncate">
                  {(currentUser?.name || 'User').split(' ')[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 mr-1" />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsUserMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-elevated border border-slate-200 py-2 z-20 animate-slide-up">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900 truncate">{currentUser?.name || 'User'}</p>
                      <p className="text-[11px] text-slate-500 truncate">{currentUser?.email || ''}</p>
                      <div className="mt-1">
                        <span className="inline-block text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-brand-50 text-brand-700">
                          {currentUser?.role || role || 'student'}
                        </span>
                      </div>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          if (isStudent) setActiveTab('student-profile');
                          else if (isEmployer) setActiveTab('employer-profile');
                          else setActiveTab('admin-dashboard');
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>View Profile</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          onOpenVivaGuide();
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                        <span>Project Documentation & Viva</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          resetAllData();
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-xs text-amber-700 hover:bg-amber-50 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
                        <span>Reset Sample Data</span>
                      </button>
                    </div>

                    <div className="pt-1 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-2 pb-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-lg text-left ${
                activeTab === link.id
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{link.label}</span>
              {link.count !== undefined && link.count > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-brand-100 text-brand-700 font-bold">
                  {link.count}
                </span>
              )}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                onOpenVivaGuide();
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-brand-700 bg-brand-50 rounded-lg"
            >
              <BookOpen className="w-4 h-4" />
              <span>Viva & Project Evaluation Guide</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
