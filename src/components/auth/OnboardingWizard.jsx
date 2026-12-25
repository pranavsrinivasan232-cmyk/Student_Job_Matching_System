import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  Building2,
  CheckCircle2,
  ArrowRight,
  Plus,
  X,
  User,
  Phone,
  MapPin
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LivePreviewForm, PreviewValue } from '../ui/live-preview-form';
import { EtheralShadow } from '../ui/etheral-shadow';

export default function OnboardingWizard() {
  const { currentUser, isStudent, isEmployer, completeOnboarding } = useAuth();
  const { updateProfile, updateEmployer, addToast } = useApp();

  // Student Profile State (starts empty with clear e.g. hints until filled)
  const [academicData, setAcademicData] = useState({
    fullName: currentUser?.name || '',
    collegeName: '',
    department: 'Computer Science & Engineering',
    qualification: 'B.Tech / B.E. in Computer Science',
    graduationYear: '2026',
    semester: '6th Semester',
    cgpa: '',
    phone: '',
    bio: 'Motivated Computer Science student seeking frontend and full-stack software development opportunities in Student Skill and Job Matching System.'
  });

  const [skillsList, setSkillsList] = useState([]);
  const [customSkillInput, setCustomSkillInput] = useState('');
  const [customSkillLevel, setCustomSkillLevel] = useState('Intermediate');

  const [projectData, setProjectData] = useState({
    title: '',
    technologies: '',
    description: '',
    githubUrl: ''
  });

  const [preferencesData, setPreferencesData] = useState({
    preferredJobType: 'Both',
    workplacePreference: 'Hybrid',
    preferredLocations: ''
  });

  // Employer Data State
  const [employerData, setEmployerData] = useState({
    companyName: currentUser?.companyName || '',
    tagline: '',
    industry: '',
    companySize: '50-200 Employees',
    headquarters: '',
    website: '',
    about: ''
  });

  const parseTypedSkills = (rawText, existing, level) => {
    const tokens = rawText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const next = [...existing];
    tokens.forEach((name) => {
      if (!next.some((s) => s.name.toLowerCase() === name.toLowerCase())) {
        next.push({ name, level });
      }
    });
    return next;
  };

  const handleAddCustomSkill = (e) => {
    e.preventDefault();
    if (!customSkillInput.trim()) return;
    setSkillsList((prev) => parseTypedSkills(customSkillInput, prev, customSkillLevel));
    setCustomSkillInput('');
  };

  const handleRemoveSkill = (skillNameToRemove) => {
    setSkillsList(skillsList.filter(s => s.name !== skillNameToRemove));
  };

  // Final Completion Handler
  const handleFinishOnboarding = () => {
    if (isStudent) {
      const mergedSkills = customSkillInput.trim()
        ? parseTypedSkills(customSkillInput, skillsList, customSkillLevel)
        : skillsList;
      const trimmedProjectTitle = projectData.title.trim();
      const finalProfile = {
        fullName: academicData.fullName.trim() || currentUser?.name || 'Student',
        collegeName: academicData.collegeName.trim(),
        department: academicData.department,
        qualification: academicData.qualification,
        graduationYear: academicData.graduationYear,
        semester: academicData.semester,
        cgpa: academicData.cgpa.trim(),
        phone: academicData.phone.trim(),
        bio: academicData.bio,
        skills: mergedSkills,
        ...(trimmedProjectTitle
          ? {
              projects: [
                {
                  id: `proj-${Date.now()}`,
                  title: trimmedProjectTitle,
                  description: projectData.description.trim(),
                  technologies: projectData.technologies
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean),
                  githubUrl: projectData.githubUrl.trim(),
                },
              ],
            }
          : {}),
        preferredJobType: preferencesData.preferredJobType,
        workplacePreference: preferencesData.workplacePreference,
        preferredLocations: preferencesData.preferredLocations
          .split(',')
          .map((l) => l.trim())
          .filter(Boolean),
      };

      updateProfile(finalProfile);
    } else {
      updateEmployer({
        ...employerData,
        companyName: employerData.companyName.trim() || currentUser?.companyName || 'Company',
      });
    }

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });
    } catch {}

    completeOnboarding();
    addToast('Profile setup complete! Welcome to your dashboard.', 'success');
  };

  const completionPct = isStudent
    ? Math.round(
        ([
          Boolean(academicData.fullName?.trim() && academicData.collegeName?.trim() && academicData.cgpa?.trim()),
          skillsList.length > 0 || Boolean(customSkillInput.trim()),
          Boolean(projectData.title?.trim() && projectData.description?.trim()),
          Boolean(preferencesData.preferredLocations?.trim()),
        ].filter(Boolean).length /
          4) *
          100
      )
    : employerData.companyName?.trim()
      ? 100
      : 50;

  return (
    <div className="relative min-h-screen bg-[#f5f3ff] overflow-x-hidden py-6 sm:py-10 px-4 sm:px-6">
      {/* Animated Ethereal Shadow Background */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0">
        <EtheralShadow
          color="rgba(109, 40, 217, 0.34)"
          animation={{ scale: 80, speed: 65 }}
          noise={{ opacity: 0.4, scale: 1.15 }}
          sizing="fill"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full bg-white/95 backdrop-blur-xl rounded-3xl border border-purple-200/70 shadow-[0_28px_80px_-18px_rgba(76,29,149,0.24)] p-6 sm:p-8 space-y-8">
        
        {/* Header and Live Progress Indicator */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md pb-4 border-b border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold shadow-sm">
                {isStudent ? <GraduationCap className="w-5 h-5" /> : <Building2 className="w-5 h-5" />}
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  {isStudent ? 'Student Profile Setup' : 'Employer Profile Setup'}
                </h2>
                <p className="text-xs text-slate-500">
                  All-in-One Setup • Complete everything below on one page
                </p>
              </div>
            </div>

            <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1.5 rounded-full border border-brand-200">
              {completionPct}% Ready
            </span>
          </div>

          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-3">
            <div
              className="h-full bg-brand-600 transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        {/* ============================================================== */}
        {/* STUDENT FLOW — ALL SECTIONS ON ONE PAGE */}
        {/* ============================================================== */}
        {isStudent && (
          <div className="space-y-8">
            {/* SECTION 1: Academic & Contact Profile with Live Typing Card Preview */}
            <section className="space-y-5 text-xs sm:text-sm pb-6 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Academic Credentials &amp; Live Candidate Card
                  </h3>
                  <p className="text-xs text-slate-500">
                    Type your details below to watch your live student profile card animate in real time.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                <LivePreviewForm
                  fields={[
                    { name: 'fullName', label: 'Full Name *', placeholder: 'e.g. Pranav Srinivasan', autoComplete: 'name' },
                    { name: 'collegeName', label: 'College / Polytechnic Name *', placeholder: 'e.g. Sri Ramakrishna Polytechnic' },
                    { name: 'cgpa', label: 'Current Cumulative CGPA (out of 10) *', placeholder: 'e.g. 8.5' },
                    { name: 'phone', label: 'Contact Phone Number *', type: 'tel', placeholder: 'e.g. +91 98765 43210', autoComplete: 'tel' },
                  ]}
                  values={{
                    fullName: academicData.fullName,
                    collegeName: academicData.collegeName,
                    cgpa: academicData.cgpa,
                    phone: academicData.phone,
                  }}
                  onChange={(name, value) => setAcademicData((prev) => ({ ...prev, [name]: value }))}
                  onSubmit={async () => {
                    await new Promise((resolve) => window.setTimeout(resolve, 350));
                    addToast('Candidate identity card preview verified!', 'success');
                  }}
                  submitLabel="Confirm Identity Card"
                  submittingLabel="Confirming..."
                  submittedLabel="Identity Card Ready"
                  previewLabel="Live Candidate Card"
                  renderPreview={(current) => (
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex size-11 shrink-0 items-center justify-center rounded-2xl font-bold text-base transition-colors ${
                            current.fullName?.trim()
                              ? 'bg-gradient-to-br from-brand-600 to-purple-600 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {current.fullName?.trim() ? (
                            current.fullName.trim().charAt(0).toUpperCase()
                          ) : (
                            <User className="size-5" aria-hidden="true" />
                          )}
                        </span>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p className="text-sm font-bold text-slate-900 leading-5 truncate">
                            <PreviewValue name="fullName" placeholder="Your full name" />
                          </p>
                          <p className="text-xs text-slate-600 leading-4 flex items-center gap-1 truncate">
                            <GraduationCap className="size-3.5 text-brand-600 shrink-0" />
                            <PreviewValue name="collegeName" placeholder="Your college" />
                          </p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-600">
                        <div className="font-semibold text-slate-800 truncate">
                          {academicData.department}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 font-semibold border border-brand-200">
                            Batch {academicData.graduationYear}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                            CGPA: <PreviewValue name="cgpa" placeholder="Your CGPA" />
                          </span>
                        </div>
                        <p className="flex items-center gap-1.5 text-slate-500 pt-0.5">
                          <Phone className="size-3 text-brand-600 shrink-0" />
                          <PreviewValue name="phone" placeholder="Your phone" />
                        </p>
                        {skillsList.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {skillsList.slice(0, 3).map((s) => (
                              <span
                                key={s.name}
                                className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium"
                              >
                                {s.name}
                              </span>
                            ))}
                            {skillsList.length > 3 && (
                              <span className="px-1.5 py-0.5 text-[10px] font-semibold text-brand-600">
                                +{skillsList.length - 3} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Department / Branch *</label>
                    <select
                      value={academicData.department}
                      onChange={(e) => setAcademicData({ ...academicData, department: e.target.value })}
                      className="w-full p-2.5 border border-slate-200 rounded-xl bg-white outline-none"
                    >
                      <option value="Computer Science & Engineering">Computer Science & Engineering (CSE)</option>
                      <option value="Information Technology">Information Technology (IT)</option>
                      <option value="Artificial Intelligence & Data Science">AI & Data Science</option>
                      <option value="Computer Technology">Computer Technology</option>
                      <option value="Electronics & Communication">Electronics & Communication (ECE)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Degree / Qualification *</label>
                    <select
                      value={academicData.qualification}
                      onChange={(e) => setAcademicData({ ...academicData, qualification: e.target.value })}
                      className="w-full p-2.5 border border-slate-200 rounded-xl bg-white outline-none"
                    >
                      <option value="B.Tech / B.E. in Computer Science">B.Tech / B.E. in Computer Science</option>
                      <option value="BCA - Computer Applications">BCA - Computer Applications</option>
                      <option value="B.Sc / M.Sc Computer Science / IT">B.Sc / M.Sc Computer Science / IT</option>
                      <option value="Diploma in Computer Engineering">Diploma in Computer Engineering</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Graduation Batch Year *</label>
                    <select
                      value={academicData.graduationYear}
                      onChange={(e) => setAcademicData({ ...academicData, graduationYear: e.target.value })}
                      className="w-full p-2.5 border border-slate-200 rounded-xl bg-white outline-none"
                    >
                      <option value="2026">2026 (Final Year)</option>
                      <option value="2025">2025 (Recent Graduate)</option>
                      <option value="2027">2027 (Pre-final Year)</option>
                    </select>
                  </div>
              </div>
            </section>

            {/* SECTION 2: Skills Collection */}
            <section className="space-y-4 text-xs sm:text-sm pb-6 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Your Technical Skills Portfolio
                  </h3>
                  <p className="text-xs text-slate-500">
                    Type the technologies you know (single skill or comma-separated). Our matching engine uses these to calculate job compatibility.
                  </p>
                </div>
              </div>

                {/* Typed Skill Input */}
                <div className="flex flex-col sm:flex-row gap-2 sm:items-end pt-1">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Type Your Technical Skills *
                    </label>
                    <input
                      type="text"
                      value={customSkillInput}
                      onChange={(e) => setCustomSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddCustomSkill(e);
                        }
                      }}
                      placeholder="e.g. React.js, JavaScript, Python, SQL (press Enter or Add)"
                      className="w-full p-2.5 text-xs border border-slate-200 rounded-xl outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                  <div className="flex gap-2 items-end">
                    <div className="w-36">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Proficiency</label>
                      <select
                        value={customSkillLevel}
                        onChange={(e) => setCustomSkillLevel(e.target.value)}
                        className="w-full p-2.5 text-xs border border-slate-200 rounded-xl bg-white outline-none"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddCustomSkill}
                      className="btn-primary text-xs px-3.5 py-2.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>

                {/* Typed Skills Chips */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-600 block">
                    Your Skills ({skillsList.length}):
                  </span>
                  {skillsList.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {skillsList.map((s, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-brand-200 text-brand-800 shadow-xs"
                        >
                          <span>{s.name}</span>
                          <span className="text-[10px] text-slate-400 font-normal">• {s.level}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(s.name)}
                            className="text-slate-400 hover:text-rose-600"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 italic">
                      No skills added yet. Type your skills above (e.g. Python, React.js, SQL) and press Enter or click Add.
                    </p>
                  )}
                </div>
            </section>

            {/* SECTION 3: Projects & Hands-On Work */}
            <section className="space-y-4 text-xs sm:text-sm pb-6 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Featured Project Portfolio
                  </h3>
                  <p className="text-xs text-slate-500">
                    Add your capstone project or a key personal coding project.
                  </p>
                </div>
              </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Project Title *</label>
                    <input
                      type="text"
                      required
                      value={projectData.title}
                      onChange={(e) => setProjectData({ ...projectData, title: e.target.value })}
                      placeholder="e.g. Student Job Matching Web App"
                      className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Technologies Used *</label>
                    <input
                      type="text"
                      required
                      value={projectData.technologies}
                      onChange={(e) => setProjectData({ ...projectData, technologies: e.target.value })}
                      placeholder="e.g. React.js, Tailwind CSS, Node.js, MySQL"
                      className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Project Description *</label>
                    <textarea
                      rows={3}
                      required
                      value={projectData.description}
                      onChange={(e) => setProjectData({ ...projectData, description: e.target.value })}
                      placeholder="e.g. Built a web app that matches students to verified employers..."
                      className="w-full p-2.5 border border-slate-200 rounded-xl outline-none text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">GitHub Repository Link</label>
                    <input
                      type="url"
                      value={projectData.githubUrl}
                      onChange={(e) => setProjectData({ ...projectData, githubUrl: e.target.value })}
                      placeholder="e.g. https://github.com/username/project"
                      className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
                    />
                  </div>
                </div>
            </section>

            {/* SECTION 4: Career & Job Preferences */}
            <section className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  4
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Career & Location Preferences
                  </h3>
                  <p className="text-xs text-slate-500">
                    Specify what opportunities you are targeting.
                  </p>
                </div>
              </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Opportunity Type</label>
                    <select
                      value={preferencesData.preferredJobType}
                      onChange={(e) => setPreferencesData({ ...preferencesData, preferredJobType: e.target.value })}
                      className="w-full p-2.5 border border-slate-200 rounded-xl bg-white outline-none"
                    >
                      <option value="Both">Both Internships & Full-Time Jobs</option>
                      <option value="Internship">Internship Only</option>
                      <option value="Full-time">Full-Time Job Only</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Workplace Preference</label>
                    <select
                      value={preferencesData.workplacePreference}
                      onChange={(e) => setPreferencesData({ ...preferencesData, workplacePreference: e.target.value })}
                      className="w-full p-2.5 border border-slate-200 rounded-xl bg-white outline-none"
                    >
                      <option value="Hybrid">Hybrid (Flexible)</option>
                      <option value="Remote">Remote Only</option>
                      <option value="On-site">On-site Only</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Preferred Work Locations</label>
                    <input
                      type="text"
                      value={preferencesData.preferredLocations}
                      onChange={(e) => setPreferencesData({ ...preferencesData, preferredLocations: e.target.value })}
                      placeholder="e.g. Bengaluru, Pune, Remote, Hyderabad"
                      className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
                    />
                  </div>
                </div>
              </section>
          </div>
        )}

        {/* ============================================================== */}
        {/* EMPLOYER FLOW — ALL ON ONE PAGE */}
        {/* ============================================================== */}
        {isEmployer && (
          <div className="space-y-8">
            <section className="space-y-4 text-xs sm:text-sm">
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">
                  Organization & Recruitment Profile
                </h3>
                <p className="text-xs text-slate-500">
                  Setup your company profile to post job openings and review candidate applicants in the Student Skill and Job Matching System.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                <LivePreviewForm
                  fields={[
                    { name: 'companyName', label: 'Company Name *', placeholder: 'e.g. Google India' },
                    { name: 'industry', label: 'Industry *', placeholder: 'e.g. Software & Technology Services' },
                    { name: 'headquarters', label: 'Headquarters Location *', placeholder: 'e.g. Bengaluru, Karnataka, India' },
                    { name: 'tagline', label: 'Company Tagline / Mission *', placeholder: 'e.g. Building software for the future' },
                  ]}
                  values={{
                    companyName: employerData.companyName,
                    industry: employerData.industry,
                    headquarters: employerData.headquarters,
                    tagline: employerData.tagline,
                  }}
                  onChange={(name, value) => setEmployerData((prev) => ({ ...prev, [name]: value }))}
                  onSubmit={async () => {
                    await new Promise((resolve) => window.setTimeout(resolve, 350));
                    addToast('Company profile preview verified!', 'success');
                  }}
                  submitLabel="Confirm Company Card"
                  submittingLabel="Confirming..."
                  submittedLabel="Company Card Ready"
                  previewLabel="Live Company Card"
                  renderPreview={() => (
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-3">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-sm">
                          <Building2 className="size-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p className="text-sm font-bold text-slate-900 leading-5 truncate">
                            <PreviewValue name="companyName" placeholder="Company name" />
                          </p>
                          <p className="text-xs text-brand-700 font-medium truncate">
                            <PreviewValue name="industry" placeholder="Industry" />
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2">
                        <PreviewValue name="tagline" placeholder="Company mission tagline" />
                      </p>
                      <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <MapPin className="size-3 text-brand-600 shrink-0" />
                        <PreviewValue name="headquarters" placeholder="City, India" />
                      </p>
                    </div>
                  )}
                />
              </div>

              <div className="pt-2">
                <label className="block font-bold text-slate-700 mb-1">About Company</label>
                <textarea
                  rows={3}
                  value={employerData.about}
                  onChange={(e) => setEmployerData({ ...employerData, about: e.target.value })}
                  placeholder="e.g. We hire dynamic students and tech talent with strong hands-on coding skills."
                  className="w-full p-2.5 border border-slate-200 rounded-xl outline-none text-xs"
                />
              </div>
            </section>
          </div>
        )}

        {/* Single-Page Footer Action */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            All sections saved together when you complete setup.
          </p>
          <button
            type="button"
            onClick={handleFinishOnboarding}
            className="btn-primary text-xs sm:text-sm px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isStudent ? 'Complete Profile & Open Dashboard' : 'Complete Setup & Open Portal'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
