import React from 'react';
import { motion } from 'motion/react';
import Modal from './Modal';
import { CheckCircle2, AlertTriangle, ArrowRight, Lightbulb, BookOpen, Award, Sparkles } from 'lucide-react';
import { useCountUp } from '../../lib/useCountUp';

export default function SkillGapModal({ isOpen, onClose, job, matchData, onApply }) {
  const matchPercentage = matchData?.matchPercentage ?? 0;
  const animatedPct = useCountUp(matchPercentage, 750, Boolean(isOpen && job && matchData));

  if (!job || !matchData) return null;

  const { fitLevel, matchedSkills, missingSkills, breakdown, recommendations } = matchData;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Intelligent Match & Skill Gap Analysis"
      subtitle={`${job.title} at ${job.companyName}`}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-6">
        {/* Top Summary Card with Animated Progress */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-br from-slate-900 to-navy-950 text-white p-5 rounded-2xl shadow-elevated relative overflow-hidden"
        >
          {/* Subtle Saffron & Green ambient backdrops */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
            <div>
              <span className="text-xs font-semibold text-orange-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Overall Compatibility Score</span>
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-extrabold text-white">{animatedPct}%</span>
                <span className="text-sm font-medium text-slate-300">Match Score</span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Evaluation status: <span className="text-emerald-400 font-bold">{fitLevel}</span> based on your skills, academic discipline, and projects.
              </p>

              {/* Animated Progress Bar */}
              <div className="w-full sm:w-80 h-2 bg-white/10 rounded-full overflow-hidden mt-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${matchPercentage}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-emerald-500 rounded-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-sm border border-white/10">
                <p className="text-slate-400 text-[10px] uppercase font-semibold">Skills (50 max)</p>
                <p className="text-base font-bold text-white mt-0.5">{breakdown?.skillsScore || 0}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-sm border border-white/10">
                <p className="text-slate-400 text-[10px] uppercase font-semibold">Projects (20 max)</p>
                <p className="text-base font-bold text-white mt-0.5">{breakdown?.projectsScore || 0}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-sm border border-white/10">
                <p className="text-slate-400 text-[10px] uppercase font-semibold">Academic (15 max)</p>
                <p className="text-base font-bold text-white mt-0.5">{breakdown?.educationScore || 0}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-sm border border-white/10">
                <p className="text-slate-400 text-[10px] uppercase font-semibold">Location/Fit (15)</p>
                <p className="text-base font-bold text-white mt-0.5">{breakdown?.preferencesScore || 0}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skill Comparison Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Matched Skills - Subtle Green Highlight */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-emerald-50/70 border border-emerald-300 rounded-2xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <h4 className="text-sm font-bold text-emerald-950">
                Skills You Have ({matchedSkills?.length || 0})
              </h4>
            </div>

            {matchedSkills && matchedSkills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {matchedSkills.map((s, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-white text-emerald-800 border border-emerald-300 shadow-subtle hover:bg-emerald-100/50 transition-colors"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>{typeof s === 'string' ? s : s.name}</span>
                    {s.studentLevel && (
                      <span className="text-[10px] text-emerald-700 font-bold">• {s.studentLevel}</span>
                    )}
                    {s.isVerified && (
                      <Award className="w-3 h-3 text-amber-500 ml-0.5" title="Verified by Assessment" />
                    )}
                  </motion.span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">No direct matching skills recorded yet.</p>
            )}
          </motion.div>

          {/* Missing Skills (Skill Gap) - Gentle Orange Highlight */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="bg-orange-50/70 border border-orange-300 rounded-2xl p-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-orange-600 shrink-0" />
              <h4 className="text-sm font-bold text-orange-950">
                Skill Gaps to Address ({missingSkills?.length || 0})
              </h4>
            </div>

            {missingSkills && missingSkills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {missingSkills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-white text-orange-900 border border-orange-300 shadow-subtle hover:bg-orange-100/50 transition-colors"
                  >
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                    <span>{skill}</span>
                  </motion.span>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-100/60 p-2.5 rounded-xl font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>Zero skill gaps! You meet 100% of the technical requirements for this role!</span>
              </div>
            )}
          </motion.div>
        </div>

        {/* Targeted Recommendations to bridge the gap - Staggered Reveal */}
        {recommendations && recommendations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-brand-50/50 border border-brand-200 rounded-2xl p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <h4 className="text-sm font-bold text-slate-900">Recommended Learning Roadmap</h4>
            </div>
            <div className="space-y-2.5">
              {recommendations.slice(0, 3).map((rec, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.25 + i * 0.08 }}
                  className="flex items-start gap-2.5 text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200/80 shadow-subtle hover:shadow-card transition-shadow"
                >
                  <BookOpen className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900">{rec.skill}: </span>
                    <span>{rec.action}</span>
                    <p className="text-[11px] text-brand-600 font-semibold mt-0.5">{rec.resource}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Action buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
          >
            Close Analysis
          </button>

          {onApply && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onApply(job);
              }}
              className="btn-primary py-2 px-4 shadow-md active:scale-95 transition-all"
            >
              <span>Proceed to Apply</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
