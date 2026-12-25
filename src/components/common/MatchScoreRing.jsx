import React from 'react';
import { Sparkles } from 'lucide-react';
import { useCountUp } from '../../lib/useCountUp';

export default function MatchScoreRing({ score = 0, fitLevel = '', size = 'md', onClick }) {
  // Smooth numerical count-up animation
  const animatedScore = useCountUp(score, 850);

  // Determine Indian tech color scheme:
  // 80%+ Exceptional: India Green (#138808 / #10B981)
  // 65-79% Strong: Sky Blue (#0284C7 / #38BDF8)
  // 45-64% Moderate: Saffron (#FF9933 / #F59E0B)
  // <45% Developing: Slate
  let strokeColor = '#10B981';
  let bgColor = 'bg-emerald-50 text-emerald-800 border-emerald-200';

  if (score >= 80) {
    strokeColor = '#138808';
    bgColor = 'bg-emerald-50/80 text-emerald-900 border-emerald-300 shadow-emerald-500/10';
  } else if (score >= 65) {
    strokeColor = '#0284C7';
    bgColor = 'bg-sky-50/80 text-sky-900 border-sky-300 shadow-sky-500/10';
  } else if (score >= 45) {
    strokeColor = '#FF9933';
    bgColor = 'bg-orange-50/80 text-orange-900 border-orange-300 shadow-orange-500/10';
  } else {
    strokeColor = '#64748B';
    bgColor = 'bg-slate-100 text-slate-700 border-slate-200';
  }

  // SVG dimensions for circular ring
  const dimension = size === 'lg' ? 68 : size === 'sm' ? 44 : 54;
  const strokeWidth = size === 'lg' ? 6 : size === 'sm' ? 4 : 5;
  const radius = (dimension - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={`inline-flex items-center gap-2.5 p-1.5 rounded-xl border transition-all duration-300 shadow-sm ${bgColor} ${
        onClick ? 'cursor-pointer hover:shadow-md hover:scale-[1.03] active:scale-[0.98]' : ''
      }`}
      title={onClick ? "Click to view detailed skill match breakdown and gap analysis" : `Match score: ${score}%`}
    >
      <div className="relative flex items-center justify-center shrink-0" style={{ width: dimension, height: dimension }}>
        <svg className="transform -rotate-90" width={dimension} height={dimension}>
          {/* Background circle track */}
          <circle
            cx={dimension / 2}
            cy={dimension / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-200/70"
            fill="transparent"
          />
          {/* Animated progress circle */}
          <circle
            cx={dimension / 2}
            cy={dimension / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-300 ease-out"
          />
        </svg>

        {/* Animated numeric score counter */}
        <span className={`absolute font-extrabold text-slate-900 ${size === 'lg' ? 'text-base' : size === 'sm' ? 'text-xs' : 'text-sm'}`}>
          {animatedScore}%
        </span>
      </div>

      <div className="pr-1 text-left">
        <div className="flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span className="text-xs font-bold text-slate-900 leading-tight">
            {fitLevel || (score >= 80 ? 'Exceptional Fit' : score >= 65 ? 'Strong Match' : score >= 45 ? 'Moderate Match' : 'Developing')}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 font-medium">
          {onClick ? 'View Breakdown ↗' : 'Compatibility Score'}
        </p>
      </div>
    </div>
  );
}
