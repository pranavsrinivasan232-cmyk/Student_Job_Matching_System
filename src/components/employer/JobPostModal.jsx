import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Plus, X, Save } from 'lucide-react';

export default function JobPostModal({ isOpen, onClose, jobToEdit = null }) {
  const { saveJobListing, skillsCatalogue, employerProfile } = useApp();
  const { currentUser } = useAuth();

  const [formData, setFormData] = useState({
    title: '',
    department: 'Web Engineering',
    jobType: 'Internship',
    workplaceType: 'Hybrid',
    location: employerProfile.headquarters || 'Bengaluru, India',
    experienceLevel: 'Fresher / Entry Level',
    minCgpa: '7.5',
    stipendSalary: '₹20,000 / month',
    duration: '6 Months',
    openings: 2,
    deadline: '',
    requiredSkills: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    preferredSkills: ['Node.js', 'RESTful APIs'],
    description: '',
    responsibilities: '',
    qualifications: ''
  });

  const [newSkillInput, setNewSkillInput] = useState('');

  useEffect(() => {
    queueMicrotask(() => {
      if (jobToEdit) {
        setFormData({
          ...jobToEdit,
          responsibilities: Array.isArray(jobToEdit.responsibilities) ? jobToEdit.responsibilities.join('\n') : jobToEdit.responsibilities || '',
          qualifications: Array.isArray(jobToEdit.qualifications) ? jobToEdit.qualifications.join('\n') : jobToEdit.qualifications || ''
        });
      } else {
        setFormData({
          title: '',
          department: 'Web Engineering',
          jobType: 'Internship',
          workplaceType: 'Hybrid',
          location: employerProfile.headquarters || 'Bengaluru, India',
          experienceLevel: 'Fresher / Entry Level',
          minCgpa: '7.0',
          stipendSalary: '₹22,000 / month',
          duration: '6 Months Internship',
          openings: 2,
          deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          requiredSkills: ['React.js', 'JavaScript', 'Tailwind CSS', 'Git & GitHub'],
          preferredSkills: ['RESTful APIs', 'Node.js'],
          description: 'Join our product team to build customer-facing web applications. You will work on real features using modern technologies.',
          responsibilities: 'Build responsive components in React\nIntegrate RESTful APIs\nCollaborate in daily standup meetings',
          qualifications: 'CSE or IT Degree / Student (2025/2026 Batch)\nFamiliarity with modern JavaScript and React\nPassion for writing clean code'
        });
      }
    });
  }, [jobToEdit, employerProfile]);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillInput.trim()) return;
    if (!formData.requiredSkills.includes(newSkillInput.trim())) {
      setFormData({
        ...formData,
        requiredSkills: [...formData.requiredSkills, newSkillInput.trim()]
      });
    }
    setNewSkillInput('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      requiredSkills: formData.requiredSkills.filter(s => s !== skillToRemove)
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      employerId: currentUser?.id || 'emp-demo',
      companyName: employerProfile?.companyName || 'Tech Innovations',
      companyLogo: employerProfile?.logo,
      responsibilities: typeof formData.responsibilities === 'string'
        ? formData.responsibilities.split('\n').map(r => r.trim()).filter(Boolean)
        : formData.responsibilities,
      qualifications: typeof formData.qualifications === 'string'
        ? formData.qualifications.split('\n').map(q => q.trim()).filter(Boolean)
        : formData.qualifications
    };

    if (jobToEdit?.id) {
      payload.id = jobToEdit.id;
    }

    saveJobListing(payload);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={jobToEdit ? "Edit Job / Internship Listing" : "Post New Job or Internship"}
      subtitle="Define required skills, eligibility criteria, and compensation for Student Skill and Job Matching System applicants"
      maxWidth="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Position / Role Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Frontend React Developer Intern"
              className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Department / Team</label>
            <input
              type="text"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              placeholder="e.g. Web Engineering, Backend Platform"
              className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Opportunity Type</label>
            <select
              value={formData.jobType}
              onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
              className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
            >
              <option value="Internship">Internship</option>
              <option value="Full-time">Full-time Job</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Workplace Arrangement</label>
            <select
              value={formData.workplaceType}
              onChange={(e) => setFormData({ ...formData, workplaceType: e.target.value })}
              className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
            >
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Job Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="e.g. Bengaluru, India or Remote"
              className="w-full p-2.5 border border-slate-200 rounded-xl"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Salary / Stipend Offer *</label>
            <input
              type="text"
              required
              value={formData.stipendSalary}
              onChange={(e) => setFormData({ ...formData, stipendSalary: e.target.value })}
              placeholder="e.g. ₹22,000 / month or ₹5.0 - 7.0 LPA"
              className="w-full p-2.5 border border-slate-200 rounded-xl font-semibold text-slate-900"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Minimum CGPA Requirement</label>
            <input
              type="text"
              value={formData.minCgpa}
              onChange={(e) => setFormData({ ...formData, minCgpa: e.target.value })}
              placeholder="e.g. 7.0 or 7.5"
              className="w-full p-2.5 border border-slate-200 rounded-xl"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Application Deadline</label>
            <input
              type="date"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
            />
          </div>
        </div>

        {/* Required Skills Management */}
        <div>
          <label className="block font-bold text-slate-700 mb-1.5">
            Required Technical Skills (Used by the Matching Algorithm) *
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              list="catalogue-skills"
              value={newSkillInput}
              onChange={(e) => setNewSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSkill(e);
                }
              }}
              placeholder="Add required skill (e.g. React.js, Python, PostgreSQL, Docker)..."
              className="flex-1 p-2 border border-slate-200 rounded-xl text-xs outline-none"
            />
            <datalist id="catalogue-skills">
              {skillsCatalogue.map(s => (
                <option key={s.id} value={s.name} />
              ))}
            </datalist>
            <button
              type="button"
              onClick={handleAddSkill}
              className="btn-secondary text-xs px-3"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 p-2 bg-slate-50 rounded-xl border border-slate-200 min-h-[44px]">
            {formData.requiredSkills.map((sk, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white text-slate-800 border border-slate-200 shadow-subtle"
              >
                <span>{sk}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(sk)}
                  className="text-slate-400 hover:text-rose-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block font-bold text-slate-700 mb-1">Role Description *</label>
          <textarea
            rows={3}
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Detailed description of what the intern/engineer will build..."
            className="w-full p-2.5 border border-slate-200 rounded-xl text-xs"
          />
        </div>

        {/* Responsibilities */}
        <div>
          <label className="block font-bold text-slate-700 mb-1">Key Responsibilities (One per line)</label>
          <textarea
            rows={2}
            value={formData.responsibilities}
            onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
            placeholder="Build responsive user interfaces&#10;Write unit tests&#10;Collaborate in code reviews"
            className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-mono"
          />
        </div>

        {/* Qualifications */}
        <div>
          <label className="block font-bold text-slate-700 mb-1">Eligibility Criteria & Qualifications (One per line)</label>
          <textarea
            rows={2}
            value={formData.qualifications}
            onChange={(e) => setFormData({ ...formData, qualifications: e.target.value })}
            placeholder="CSE/IT Student or B.Tech/Degree (2025/2026 Batch)&#10;Hands-on React projects on GitHub"
            className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-mono"
          />
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary text-xs"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary text-xs"
          >
            <Save className="w-4 h-4" />
            <span>{jobToEdit ? 'Save Changes' : 'Publish Job Listing'}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
