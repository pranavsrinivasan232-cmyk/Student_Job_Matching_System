import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import SkillBadge from '../common/SkillBadge';
import ResumeUploadModal from './ResumeUploadModal';
import {
  User,
  GraduationCap,
  Briefcase,
  Award,
  Layers,
  UploadCloud,
  Plus,
  Trash2,
  ExternalLink,
  Code2,
  Sparkles,
  Save,
  ArrowRight
} from 'lucide-react';
import Skill3DViewerModal from '../common/Skill3DViewerModal';

export default function StudentProfile({ onNavigateTab }) {
  const { studentProfile, updateProfile, addSkill, removeSkill, skillsCatalogue, profileStrength, addToast } = useApp();

  const [activeTab, setActiveTab] = useState('academic'); // 'academic' | 'skills' | 'projects' | 'certifications' | 'preferences'
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [is3DModalOpen, setIs3DModalOpen] = useState(false);

  // Form states for profile
  const [formData, setFormData] = useState({ ...studentProfile });
  const [newSkillInput, setNewSkillInput] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState('Intermediate');

  // Keep form in sync when student profile changes (e.g. after login or user sync)
  React.useEffect(() => {
    if (studentProfile) {
      queueMicrotask(() => {
        setFormData({ ...studentProfile });
      });
    }
  }, [studentProfile]);

  // New Project form state
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    technologies: '',
    githubUrl: '',
    liveUrl: '',
    startDate: '',
    endDate: ''
  });

  // New Certification form state
  const [isAddingCert, setIsAddingCert] = useState(false);
  const [certForm, setCertForm] = useState({
    name: '',
    issuer: '',
    issueDate: '',
    credentialUrl: '',
    credentialId: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveGeneral = (e) => {
    e.preventDefault();
    updateProfile(formData);
  };

  // Skill Add
  const handleAddSkillSubmit = (e) => {
    e.preventDefault();
    if (!newSkillInput.trim()) return;

    addSkill({
      name: newSkillInput.trim(),
      level: newSkillLevel,
      category: 'Technical'
    });
    setNewSkillInput('');
  };

  // Project Add
  const handleAddProject = (e) => {
    e.preventDefault();
    if (!projectForm.title.trim()) return;

    const newProject = {
      id: `proj-${Date.now()}`,
      title: projectForm.title,
      description: projectForm.description,
      technologies: projectForm.technologies.split(',').map(t => t.trim()).filter(Boolean),
      githubUrl: projectForm.githubUrl,
      liveUrl: projectForm.liveUrl,
      startDate: projectForm.startDate,
      endDate: projectForm.endDate
    };

    const updatedProjects = [...(studentProfile.projects || []), newProject];
    updateProfile({ projects: updatedProjects });
    setIsAddingProject(false);
    setProjectForm({
      title: '',
      description: '',
      technologies: '',
      githubUrl: '',
      liveUrl: '',
      startDate: '',
      endDate: ''
    });
    addToast('Project added to portfolio!', 'success');
  };

  const handleDeleteProject = (projId) => {
    const updated = (studentProfile.projects || []).filter(p => p.id !== projId);
    updateProfile({ projects: updated });
    addToast('Project removed', 'info');
  };

  // Certification Add
  const handleAddCert = (e) => {
    e.preventDefault();
    if (!certForm.name.trim()) return;

    const newCert = {
      id: `cert-${Date.now()}`,
      name: certForm.name,
      issuer: certForm.issuer,
      issueDate: certForm.issueDate,
      credentialUrl: certForm.credentialUrl,
      credentialId: certForm.credentialId
    };

    const updatedCerts = [...(studentProfile.certifications || []), newCert];
    updateProfile({ certifications: updatedCerts });
    setIsAddingCert(false);
    setCertForm({ name: '', issuer: '', issueDate: '', credentialUrl: '', credentialId: '' });
    addToast('Certification recorded!', 'success');
  };

  const handleDeleteCert = (certId) => {
    const updated = (studentProfile.certifications || []).filter(c => c.id !== certId);
    updateProfile({ certifications: updated });
    addToast('Certification removed', 'info');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Student Profile Setup Banner */}
      <div className="bg-gradient-to-r from-brand-700 via-brand-800 to-navy-950 rounded-2xl p-5 text-white shadow-elevated flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20 shadow-xs">
            <User className="w-6 h-6 text-brand-200" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider mb-1 text-brand-100">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Student Profile & Details</span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold tracking-tight">
              Add Your Name & Profile Information
            </h2>
            <p className="text-xs text-brand-100/90 leading-relaxed max-w-2xl mt-0.5">
              Enter your student <strong>Full Name</strong>, college, and academic credentials below. These details are used to generate your candidate resume and calculate multi-factor compatibility scores with job openings.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
          <button
            type="button"
            onClick={() => setIs3DModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-orange-600 via-blue-700 to-emerald-600 hover:opacity-95 text-white border border-white/20 transition-all shadow-md hover:scale-105 active:scale-95"
            title="Open 3D Himalayan Ice Mountain in Indian Flag Colours"
          >
            <span>🏔️</span>
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" style={{ animationDuration: '4s' }} />
            <span>3D Ice Mountain</span>
          </button>

          {onNavigateTab && (
            <button
              type="button"
              onClick={() => onNavigateTab('student-dashboard')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-white text-brand-800 hover:bg-slate-50 shrink-0 shadow-md transition-all"
            >
              <span>Explore Jobs</span>
              <ArrowRight className="w-4 h-4 text-brand-600" />
            </button>
          )}
        </div>
      </div>

      {/* Header & Profile Completion Indicator */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-navy-800 text-white flex items-center justify-center font-extrabold text-xl shadow-md overflow-hidden shrink-0">
              {studentProfile.avatar ? (
                <img src={studentProfile.avatar} alt={studentProfile.fullName || 'Student'} className="w-full h-full object-cover" />
              ) : (
                (studentProfile.fullName || 'S').charAt(0)
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {studentProfile.fullName}
                </h1>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                  {studentProfile.qualification}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                {studentProfile.collegeName} • {studentProfile.department} (Batch of {studentProfile.graduationYear})
              </p>
            </div>
          </div>

          {/* Resume Upload CTA Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsResumeModalOpen(true)}
              className="btn-primary text-xs"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Scan / Update Resume</span>
            </button>
          </div>
        </div>

        {/* Profile Strength Bar */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span>Profile Strength Score</span>
            </span>
            <span className="font-extrabold text-brand-700">{profileStrength}% Complete</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-500 to-emerald-500 rounded-full transition-all duration-700"
              style={{ width: `${profileStrength}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500">
            {profileStrength >= 85
              ? 'Excellent! Your profile has high visibility for recruiters and automated matching.'
              : 'Add more skills, projects, and your resume to maximize your job match percentages.'}
          </p>
        </div>
      </div>

      {/* Tabbed Navigation Bar */}
      <div className="flex border-b border-slate-200 overflow-x-auto gap-2 bg-white px-4 rounded-xl border">
        {[
          { id: 'academic', label: 'Academic & Personal', icon: GraduationCap },
          { id: 'skills', label: `Skills (${studentProfile.skills?.length || 0})`, icon: Layers },
          { id: 'projects', label: `Projects (${studentProfile.projects?.length || 0})`, icon: Briefcase },
          { id: 'certifications', label: `Certifications (${studentProfile.certifications?.length || 0})`, icon: Award },
          { id: 'preferences', label: 'Career Preferences', icon: User }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-all ${
                isActive
                  ? 'border-brand-600 text-brand-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: ACADEMIC & PERSONAL */}
      {activeTab === 'academic' && (
        <form onSubmit={handleSaveGeneral} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-card">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Academic & Contact Information
            </h3>
            <button type="submit" className="btn-primary text-xs py-1.5">
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="sm:col-span-2 bg-gradient-to-r from-blue-50/90 to-indigo-50/70 p-4 rounded-2xl border-2 border-brand-300 shadow-xs">
              <label className="block font-bold text-slate-900 mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-2 text-brand-900 font-extrabold text-sm">
                  <User className="w-4 h-4 text-brand-600" />
                  <span>Student Full Name *</span>
                </span>
                <span className="text-[11px] text-brand-700 font-bold bg-white px-2.5 py-0.5 rounded-full border border-brand-200 shadow-2xs">
                  Required Name Field
                </span>
              </label>
              <input
                type="text"
                required
                value={formData.fullName || ''}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                placeholder="Enter student full name (e.g. Aarav Sharma)"
                className="w-full p-3 bg-white border border-brand-300 rounded-xl text-slate-900 font-bold text-sm sm:text-base focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none shadow-xs"
              />
              <p className="text-[11px] text-slate-500 mt-1.5">
                This name will appear on your job applications, verified assessment badges, and interviewer evaluation sheet.
              </p>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Contact Phone</label>
              <input
                type="text"
                value={formData.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">College / Polytechnic Name</label>
              <input
                type="text"
                value={formData.collegeName || ''}
                onChange={(e) => handleInputChange('collegeName', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Department / Branch</label>
              <input
                type="text"
                value={formData.department || ''}
                onChange={(e) => handleInputChange('department', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Degree / Qualification</label>
              <input
                type="text"
                value={formData.qualification || ''}
                onChange={(e) => handleInputChange('qualification', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Graduation Year</label>
              <input
                type="text"
                value={formData.graduationYear || ''}
                onChange={(e) => handleInputChange('graduationYear', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Current CGPA (out of 10)</label>
              <input
                type="text"
                value={formData.cgpa || ''}
                onChange={(e) => handleInputChange('cgpa', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none font-bold text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1 text-xs sm:text-sm">Professional Summary / Bio</label>
            <textarea
              rows={3}
              value={formData.bio || ''}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none text-xs sm:text-sm"
            />
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm pt-2">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">LinkedIn Profile</label>
              <input
                type="text"
                value={formData.linkedin || ''}
                onChange={(e) => handleInputChange('linkedin', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">GitHub Profile</label>
              <input
                type="text"
                value={formData.github || ''}
                onChange={(e) => handleInputChange('github', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Portfolio Website</label>
              <input
                type="text"
                value={formData.portfolio || ''}
                onChange={(e) => handleInputChange('portfolio', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>
          </div>
        </form>
      )}

      {/* TAB 2: SKILLS */}
      {activeTab === 'skills' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Technical & Soft Skills Catalogue
              </h3>
              <p className="text-xs text-slate-500">
                Skills directly drive your job compatibility calculations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsResumeModalOpen(true)}
              className="text-xs font-semibold text-brand-600 hover:underline flex items-center gap-1"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>Extract from Resume Automatically</span>
            </button>
          </div>

          {/* Add Skill Form */}
          <form onSubmit={handleAddSkillSubmit} className="flex flex-col sm:flex-row gap-3 items-end bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="flex-1 w-full">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Add New Skill
              </label>
              <input
                type="text"
                list="skills-datalist"
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                placeholder="e.g. React.js, Python, PostgreSQL, Docker, Git..."
                className="w-full text-xs p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none bg-white"
              />
              <datalist id="skills-datalist">
                {skillsCatalogue.map(s => (
                  <option key={s.id} value={s.name} />
                ))}
              </datalist>
            </div>

            <div className="w-full sm:w-44">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Proficiency Level
              </label>
              <select
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(e.target.value)}
                className="w-full text-xs p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none bg-white"
              >
                <option value="Beginner">Beginner (Foundational)</option>
                <option value="Intermediate">Intermediate (Competent)</option>
                <option value="Advanced">Advanced (Proficient)</option>
              </select>
            </div>

            <button type="submit" className="btn-primary text-xs py-2.5 px-4 w-full sm:w-auto">
              <Plus className="w-4 h-4" />
              <span>Add Skill</span>
            </button>
          </form>

          {/* Current Skills Chips */}
          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              Your Active Skills ({studentProfile.skills?.length || 0})
            </h4>
            {studentProfile.skills && studentProfile.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {studentProfile.skills.map((skill, idx) => (
                  <SkillBadge
                    key={idx}
                    skill={skill}
                    onRemove={removeSkill}
                    showLevel={true}
                  />
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">
                No skills added yet. Add manually or upload your resume!
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: PROJECTS PORTFOLIO */}
      {activeTab === 'projects' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-card">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Technical Project Portfolio
              </h3>
              <p className="text-xs text-slate-500">
                Student capstones and personal coding projects.
              </p>
            </div>
            {!isAddingProject && (
              <button
                type="button"
                onClick={() => setIsAddingProject(true)}
                className="btn-primary text-xs py-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Project</span>
              </button>
            )}
          </div>

          {/* Add Project Form Drawer */}
          {isAddingProject && (
            <form onSubmit={handleAddProject} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 animate-slide-up">
              <h4 className="text-xs font-bold text-slate-900 uppercase">New Project Details</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Project Title</label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    placeholder="e.g. Campus Placement Portal"
                    className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Technologies Used (comma-separated)</label>
                  <input
                    type="text"
                    value={projectForm.technologies}
                    onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                    placeholder="React.js, Node.js, MySQL, Tailwind"
                    className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">GitHub Repo URL</label>
                  <input
                    type="url"
                    value={projectForm.githubUrl}
                    onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Live Demo / Deployed Link</label>
                  <input
                    type="url"
                    value={projectForm.liveUrl}
                    onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Project Description</label>
                <textarea
                  rows={2}
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  placeholder="Explain the problem solved, architecture, and your technical role..."
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsAddingProject(false)}
                  className="btn-secondary text-xs py-1"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary text-xs py-1">
                  Save Project
                </button>
              </div>
            </form>
          )}

          {/* Projects List */}
          <div className="space-y-4">
            {studentProfile.projects && studentProfile.projects.length > 0 ? (
              studentProfile.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-all space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{proj.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(proj.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded-md transition-colors"
                      title="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Tech chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.technologies?.map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-1 text-xs font-semibold">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-brand-600 hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic">No projects recorded yet.</p>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: CERTIFICATIONS */}
      {activeTab === 'certifications' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-card">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Certifications & Achievements
              </h3>
              <p className="text-xs text-slate-500">
                Industry and academic certifications validate your readiness.
              </p>
            </div>
            {!isAddingCert && (
              <button
                type="button"
                onClick={() => setIsAddingCert(true)}
                className="btn-primary text-xs py-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Certification</span>
              </button>
            )}
          </div>

          {/* Add Certification Drawer */}
          {isAddingCert && (
            <form onSubmit={handleAddCert} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 animate-slide-up">
              <h4 className="text-xs font-bold text-slate-900 uppercase">New Certification</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Certification Name</label>
                  <input
                    type="text"
                    required
                    value={certForm.name}
                    onChange={(e) => setCertForm({ ...certForm, name: e.target.value })}
                    placeholder="e.g. Meta Front-End Developer"
                    className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Issuing Organization</label>
                  <input
                    type="text"
                    value={certForm.issuer}
                    onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                    placeholder="e.g. Coursera, NPTEL, Cisco"
                    className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Issue Date</label>
                  <input
                    type="date"
                    value={certForm.issueDate}
                    onChange={(e) => setCertForm({ ...certForm, issueDate: e.target.value })}
                    className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Credential Link</label>
                  <input
                    type="url"
                    value={certForm.credentialUrl}
                    onChange={(e) => setCertForm({ ...certForm, credentialUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full p-2 border border-slate-200 rounded-lg bg-white"
                  />
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsAddingCert(false)}
                  className="btn-secondary text-xs py-1"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary text-xs py-1">
                  Save Certification
                </button>
              </div>
            </form>
          )}

          {/* Certifications List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {studentProfile.certifications && studentProfile.certifications.length > 0 ? (
              studentProfile.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col justify-between space-y-2 hover:border-slate-300 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-brand-50 text-brand-600">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">{cert.name}</h4>
                        <p className="text-[11px] text-slate-500">{cert.issuer} • {cert.issueDate}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteCert(cert.id)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] text-brand-600 font-semibold hover:underline flex items-center gap-1 self-start"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic">No certifications added yet.</p>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: CAREER PREFERENCES */}
      {activeTab === 'preferences' && (
        <form onSubmit={handleSaveGeneral} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-card">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Placement & Job Preferences
            </h3>
            <button type="submit" className="btn-primary text-xs py-1.5">
              <Save className="w-3.5 h-3.5" />
              <span>Save Preferences</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Preferred Opportunity Type</label>
              <select
                value={formData.preferredJobType || 'Both'}
                onChange={(e) => handleInputChange('preferredJobType', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
              >
                <option value="Both">Both Internships & Full-Time Jobs</option>
                <option value="Internship">Internships Only</option>
                <option value="Full-time">Full-Time Jobs Only</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Workplace Preference</label>
              <select
                value={formData.workplacePreference || 'Hybrid'}
                onChange={(e) => handleInputChange('workplacePreference', e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
              >
                <option value="Hybrid">Hybrid (Flexible)</option>
                <option value="Remote">Remote Only</option>
                <option value="On-site">On-site Only</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Expected Salary / Stipend</label>
              <input
                type="text"
                value={formData.expectedSalary || ''}
                onChange={(e) => handleInputChange('expectedSalary', e.target.value)}
                placeholder="e.g. ₹20,000/mo Intern / ₹4.5 - 6.0 LPA"
                className="w-full p-2.5 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
        </form>
      )}

      {/* Resume Upload Modal */}
      <ResumeUploadModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      {/* 3D Skill Space Modal */}
      <Skill3DViewerModal
        isOpen={is3DModalOpen}
        onClose={() => setIs3DModalOpen(false)}
      />
    </div>
  );
}
