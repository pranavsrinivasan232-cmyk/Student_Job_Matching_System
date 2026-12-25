import React, { useState } from 'react';
import { Awards } from '@/components/ui/award';
import { Award, FileCheck2, ShieldCheck, Stamp, IdCard, Printer } from 'lucide-react';

const AWARD_VARIANTS = [
  { id: 'award', label: 'Award', icon: Award },
  { id: 'certificate', label: 'Certificate', icon: FileCheck2 },
  { id: 'badge', label: 'Badge', icon: ShieldCheck },
  { id: 'stamp', label: 'Stamp', icon: Stamp },
  { id: 'id-card', label: 'ID Card', icon: IdCard },
];

function getAwardLevel(scorePercentage = 90) {
  if (scorePercentage >= 95) return 'platinum';
  if (scorePercentage >= 85) return 'gold';
  if (scorePercentage >= 75) return 'silver';
  return 'bronze';
}

export default function CourseCompletionAward({
  courseTitle,
  badgeTitle,
  recipientName = 'SkillMatch Student',
  scorePercentage = 90,
  completionDate,
  defaultVariant = 'award',
}) {
  const [activeVariant, setActiveVariant] = useState(defaultVariant);
  const [fallbackDate] = useState(() =>
    new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    })
  );

  const formattedDate = completionDate || fallbackDate;

  const level = getAwardLevel(scorePercentage);

  const getPropsForVariant = () => {
    switch (activeVariant) {
      case 'certificate':
        return {
          title: 'COMPLETION',
          subtitle: `Successfully completed ${courseTitle} (${scorePercentage}% Score)`,
          recipient: recipientName,
          date: formattedDate,
          level,
        };
      case 'stamp':
        return {
          title: 'CERTIFIED',
          subtitle: badgeTitle || courseTitle,
          recipient: recipientName,
          date: formattedDate,
          level,
        };
      case 'badge':
        return {
          title: badgeTitle || courseTitle,
          subtitle: `${courseTitle} • ${scorePercentage}% Verified Score`,
          recipient: recipientName,
          date: formattedDate,
          level,
        };
      case 'id-card':
        return {
          title: `${scorePercentage}%`,
          subtitle: badgeTitle || courseTitle,
          description: recipientName,
          date: formattedDate,
          level,
        };
      case 'award':
      default:
        return {
          title: 'CERTIFIED',
          subtitle: badgeTitle || courseTitle,
          recipient: recipientName,
          date: formattedDate,
          level,
        };
    }
  };

  const awardProps = getPropsForVariant();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-4 sm:p-5 space-y-4">
      {/* Top Variant Selector + Print Action */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-1.5">
          {AWARD_VARIANTS.map((v) => {
            const Icon = v.icon;
            const isActive = activeVariant === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setActiveVariant(v.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{v.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
          title="Print or Save Credential as PDF"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print</span>
        </button>
      </div>

      {/* Rendered shadcn Awards Component */}
      <div className="flex items-center justify-center py-4 px-2 bg-gradient-to-b from-slate-50/80 to-white rounded-xl border border-slate-100 overflow-x-auto">
        <Awards
          variant={activeVariant}
          title={awardProps.title}
          subtitle={awardProps.subtitle}
          description={awardProps.description}
          recipient={awardProps.recipient}
          date={awardProps.date}
          level={awardProps.level}
          className={activeVariant === 'award' ? 'min-h-[300px] w-full max-w-md' : ''}
        />
      </div>
    </div>
  );
}
