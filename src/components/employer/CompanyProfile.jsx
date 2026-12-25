import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Building2, Save, ShieldCheck } from 'lucide-react';

export default function CompanyProfile() {
  const { employerProfile, updateEmployer } = useApp();
  const [formData, setFormData] = useState({ ...employerProfile });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateEmployer(formData);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Company Profile & Branding
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage your organization profile visible to student applicants in the Student Skill and Job Matching System.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-5">
        {/* Top Profile Header */}
        <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
          <div className="w-16 h-16 rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center shrink-0">
            {formData.logo ? (
              <img src={formData.logo} alt={formData.companyName} className="w-full h-full object-cover" />
            ) : (
              <Building2 className="w-8 h-8 text-slate-400" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">{formData.companyName}</h2>
              {formData.verified && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Recruiter</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">{formData.tagline}</p>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Company Name</label>
            <input
              type="text"
              required
              value={formData.companyName || ''}
              onChange={(e) => handleChange('companyName', e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Tagline / Mission</label>
            <input
              type="text"
              value={formData.tagline || ''}
              onChange={(e) => handleChange('tagline', e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Official Website</label>
            <input
              type="url"
              value={formData.website || ''}
              onChange={(e) => handleChange('website', e.target.value)}
              placeholder="https://..."
              className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Industry</label>
            <input
              type="text"
              value={formData.industry || ''}
              onChange={(e) => handleChange('industry', e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Company Size</label>
            <select
              value={formData.companySize || '50-200 Employees'}
              onChange={(e) => handleChange('companySize', e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl bg-white outline-none"
            >
              <option value="1-10 Employees">1-10 Employees (Early Stage)</option>
              <option value="10-50 Employees">10-50 Employees (Startup)</option>
              <option value="50-200 Employees">50-200 Employees (Growth)</option>
              <option value="200-1000 Employees">200-1000 Employees (Mid-Market)</option>
              <option value="1000+ Employees">1000+ Employees (Enterprise)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Headquarters Location</label>
            <input
              type="text"
              value={formData.headquarters || ''}
              onChange={(e) => handleChange('headquarters', e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Company Logo URL</label>
            <input
              type="url"
              value={formData.logo || ''}
              onChange={(e) => handleChange('logo', e.target.value)}
              placeholder="https://..."
              className="w-full p-2.5 border border-slate-200 rounded-xl outline-none text-xs"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">About the Company</label>
            <textarea
              rows={4}
              value={formData.about || ''}
              onChange={(e) => handleChange('about', e.target.value)}
              placeholder="Describe your engineering culture, tech stack, and what you offer to freshers and interns..."
              className="w-full p-3 border border-slate-200 rounded-xl outline-none text-xs sm:text-sm"
            />
          </div>
        </div>

        <div className="flex items-center justify-end pt-3 border-t border-slate-100">
          <button type="submit" className="btn-primary text-xs py-2 px-5">
            <Save className="w-4 h-4" />
            <span>Save Company Profile</span>
          </button>
        </div>
      </form>
    </div>
  );
}
