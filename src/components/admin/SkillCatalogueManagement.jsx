import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SKILL_CATEGORIES } from '../../data/skillCatalogue';
import { Plus, Trash2, Search } from 'lucide-react';

export default function SkillCatalogueManagement() {
  const { skillsCatalogue, addSkillToCatalogue, removeSkillFromCatalogue, addToast } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const [form, setForm] = useState({
    name: '',
    category: SKILL_CATEGORIES[0],
    aliases: ''
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    if (!trimmedName) return;

    const alreadyExists = skillsCatalogue.some(
      (s) => (s.name || '').toLowerCase() === trimmedName.toLowerCase()
    );
    if (alreadyExists) {
      addToast(`Skill "${trimmedName}" already exists in the taxonomy`, 'info');
      return;
    }

    addSkillToCatalogue({
      name: trimmedName,
      category: form.category,
      aliases: form.aliases.split(',').map(a => a.trim()).filter(Boolean)
    });

    setIsAdding(false);
    setForm({ name: '', category: SKILL_CATEGORIES[0], aliases: '' });
  };

  const filteredSkills = skillsCatalogue.filter(skill => {
    if (selectedCategory !== 'All' && skill.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = (skill.name || '').toLowerCase().includes(q);
      const matchAlias = skill.aliases?.some(a => a.toLowerCase().includes(q));
      if (!matchName && !matchAlias) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Master Skill Taxonomy & Catalogue
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Administer recognized technical skills, synonyms, and alias keywords used by the resume parser and matching engine.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAdding(!isAdding)}
          className="btn-primary text-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add Skill to Taxonomy</span>
        </button>
      </div>

      {/* Add Skill Drawer */}
      {isAdding && (
        <form onSubmit={handleAddSubmit} className="bg-white rounded-2xl border border-brand-200 p-5 shadow-card space-y-4 animate-slide-up">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Define New Standardized Skill
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Canonical Skill Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Next.js, Rust, Snowflake"
                className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Discipline Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full p-2.5 border border-slate-200 rounded-xl bg-white outline-none"
              >
                {SKILL_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Resume Aliases (comma-separated)</label>
              <input
                type="text"
                value={form.aliases}
                onChange={(e) => setForm({ ...form, aliases: e.target.value })}
                placeholder="e.g. nextjs, next, react next"
                className="w-full p-2.5 border border-slate-200 rounded-xl outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Save to Catalogue
            </button>
          </div>
        </form>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skills by canonical name or alias..."
            className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div className="flex items-center gap-1.5 text-xs w-full sm:w-auto">
          <span className="text-slate-400 font-medium">Category:</span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-2 bg-slate-100 rounded-xl border border-slate-200 text-slate-700 outline-none text-xs"
          >
            <option value="All">All Categories ({skillsCatalogue.length})</option>
            {SKILL_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Skills Grid */}
      {filteredSkills.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-xs text-slate-400 shadow-subtle">
          No skills match the selected category or search query.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">{skill.name}</h4>
                  <span className="text-[10px] font-semibold text-brand-700 bg-brand-50 px-1.5 py-0.5 rounded">
                    {skill.category}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => removeSkillFromCatalogue(skill.id)}
                  className="text-slate-300 hover:text-rose-600 p-1 rounded transition-colors"
                  title="Remove skill"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Aliases */}
              {skill.aliases && skill.aliases.length > 0 && (
                <div className="pt-1 text-[11px] text-slate-500">
                  <span className="text-[10px] font-semibold text-slate-400 block mb-0.5">Aliases:</span>
                  <div className="flex flex-wrap gap-1">
                    {skill.aliases.map((al, idx) => (
                      <span key={idx} className="bg-slate-100 px-1.5 py-0.2 rounded text-[10px] text-slate-600">
                        {al}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
