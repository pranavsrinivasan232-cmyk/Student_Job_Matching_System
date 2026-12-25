import React from 'react';
import { Check, X } from 'lucide-react';

export default function SkillBadge({ skill, onRemove, size = 'md', isVerified = false, showLevel = true }) {
  const name = typeof skill === 'string' ? skill : skill.name;
  const level = typeof skill === 'object' && skill.level ? skill.level : null;
  const verified = isVerified || (typeof skill === 'object' && skill.verified);

  let levelBg = 'bg-slate-100 text-slate-700 border-slate-200';

  if (level === 'Advanced') {
    levelBg = 'bg-brand-50 text-brand-700 border-brand-200';
  } else if (level === 'Intermediate') {
    levelBg = 'bg-blue-50 text-blue-700 border-blue-200';
  } else if (level === 'Beginner') {
    levelBg = 'bg-slate-50 text-slate-600 border-slate-200';
  }

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-xs sm:text-sm';

  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-lg border ${levelBg} ${sizeClasses} transition-all`}>
      {verified && (
        <span className="p-0.5 bg-brand-600 text-white rounded-full" title="Verified by Skill Assessment">
          <Check className="w-2.5 h-2.5" />
        </span>
      )}
      <span>{name}</span>
      {showLevel && level && (
        <span className="text-[10px] uppercase tracking-wider font-semibold opacity-75 ml-0.5">
          • {level}
        </span>
      )}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove(name);
          }}
          className="ml-1 p-0.5 text-slate-400 hover:text-rose-600 rounded-md transition-colors"
          title={`Remove ${name}`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </span>
  );
}
