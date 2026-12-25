import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { calculateJobMatch } from '../../lib/matchingAlgorithm';
import MatchScoreRing from '../common/MatchScoreRing';
import SkillGapModal from '../common/SkillGapModal';
import {
  Building2,
  MapPin,
  CheckCircle2,
  Bookmark,
  Send,
  FileText,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function JobDetailModal({ isOpen, onClose, job, previewOnly = false }) {
  const { studentProfile, applications, bookmarks, applyForJob, toggleBookmark } = useApp();

  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'apply'
  const [coverNote, setCoverNote] = useState('');
  const [isSkillGapOpen, setIsSkillGapOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!job) return null;

  const matchData = calculateJobMatch(studentProfile, job);
  const isApplied = applications.some(a => a.jobId === job.id && a.studentId === studentProfile.id);
  const isBookmarked = bookmarks.includes(job.id);

  const handleApplySubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = applyForJob(job, coverNote, studentProfile.resumeFileName);
      if (result) {
        // Trigger celebratory confetti
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch {}
        setActiveTab('details');
        onClose();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={job.title}
        subtitle={`${job.companyName} • ${job.location} (${job.workplaceType})`}
        maxWidth="max-w-3xl"
      >
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center shrink-0 shadow-subtle">
                {job.companyLogo ? (
                  <img src={job.companyLogo} alt={job.companyName} className="w-full h-full object-cover" />
                ) : (
                  <Building2 className="w-7 h-7 text-slate-400" />
                )}
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">{job.title}</h4>
                <p className="text-xs text-slate-600 font-medium">{job.companyName}</p>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {job.location}
                  </span>
                  <span>•</span>
                  <span className="font-semibold text-brand-700 bg-brand-50 px-1.5 py-0.5 rounded">
                    {job.jobType}
                  </span>
                </div>
              </div>
            </div>

              {/* Match score gauge */}
              {!previewOnly && (
                <div className="shrink-0 flex items-center gap-2">
                  <MatchScoreRing
                    score={matchData.matchPercentage}
                    fitLevel={matchData.fitLevel}
                    size="md"
                    onClick={() => setIsSkillGapOpen(true)}
                  />
                </div>
              )}
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <p className="text-[11px] text-slate-400 uppercase font-semibold">Compensation</p>
              <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5 truncate">{job.stipendSalary}</p>
            </div>
            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <p className="text-[11px] text-slate-400 uppercase font-semibold">Eligibility</p>
              <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5 truncate">{job.minCgpa ? `${job.minCgpa}+ CGPA` : 'CSE / IT Student'}</p>
            </div>
            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <p className="text-[11px] text-slate-400 uppercase font-semibold">Work Mode</p>
              <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">{job.workplaceType}</p>
            </div>
            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <p className="text-[11px] text-slate-400 uppercase font-semibold">Application Deadline</p>
              <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">{job.deadline || 'Open Rolling'}</p>
            </div>
          </div>

          {/* View Selection: Details vs Apply Form */}
          {activeTab === 'details' ? (
            <div className="space-y-5">
              {/* Job Description */}
              <div>
                <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Role Overview
                </h5>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {job.description}
                </p>
              </div>

              {/* Required & Preferred Skills */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Required Technical Skills
                  </h5>
                  {!previewOnly && (
                    <button
                      type="button"
                      onClick={() => setIsSkillGapOpen(true)}
                      className="text-xs font-semibold text-brand-600 hover:underline flex items-center gap-1"
                    >
                      <span>Check Your Skill Fit</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(job.requiredSkills || []).map((skill, idx) => {
                    const studentHasIt = !previewOnly && (matchData?.matchedSkills || []).some(
                      s => (typeof s === 'string' ? s : s.name).toLowerCase() === skill.toLowerCase()
                    );
                    return (
                      <span
                        key={idx}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border ${
                          studentHasIt
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-slate-50 text-slate-600 border-slate-200'
                        }`}
                      >
                        {studentHasIt ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                        )}
                        <span>{skill}</span>
                        {studentHasIt && <span className="text-[10px] text-emerald-600">✓ You have this</span>}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Responsibilities */}
              {job.responsibilities && job.responsibilities.length > 0 && (
                <div>
                  <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                    Key Responsibilities
                  </h5>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {job.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Qualifications */}
              {job.qualifications && job.qualifications.length > 0 && (
                <div>
                  <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                    Candidate Eligibility & Qualifications
                  </h5>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {job.qualifications.map((qual, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Modal Bottom Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                {!previewOnly ? (
                  <button
                    type="button"
                    onClick={() => toggleBookmark(job.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                      isBookmarked
                        ? 'bg-amber-50 text-amber-800 border-amber-300'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
                    <span>{isBookmarked ? 'Saved to Bookmarks' : 'Save for Later'}</span>
                  </button>
                ) : (
                  <span className="text-xs text-slate-400 font-medium">Moderator Read-Only Preview</span>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-secondary"
                  >
                    Close
                  </button>

                  {!previewOnly && (
                    isApplied ? (
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Application Submitted</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveTab('apply')}
                        className="btn-primary"
                      >
                        <Send className="w-4 h-4" />
                        <span>Apply for this Job</span>
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Tab 2: Apply Form */
            <form onSubmit={handleApplySubmit} className="space-y-5">
              <div className="bg-brand-50/70 border border-brand-100 p-4 rounded-xl">
                <h5 className="text-xs font-bold text-brand-900 mb-1">
                  Ready to submit your application to {job.companyName}?
                </h5>
                <p className="text-xs text-brand-700">
                  Your profile highlights, project links, and verified skills will be shared with the hiring team.
                </p>
              </div>

              {/* Resume Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Attached Resume
                </label>
                <div className="flex items-center justify-between p-3.5 bg-white border border-slate-200 rounded-xl">
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-5 h-5 text-brand-600" />
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {studentProfile.resumeFileName || 'Aarav_Sharma_CSE_Resume.pdf'}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {studentProfile.resumeUploadedAt ? 'Last updated recently' : 'Default Student Resume'}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Ready to Attach
                  </span>
                </div>
              </div>

              {/* Cover Note / Pitch */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Brief Pitch / Cover Statement (Optional)
                </label>
                <textarea
                  rows={4}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Explain why your technical skills and coursework make you a stellar fit for this role..."
                  className="w-full text-xs p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setActiveTab('details')}
                  className="btn-secondary"
                >
                  Back to Details
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting Application...' : 'Confirm & Submit Application'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </Modal>

      {/* Skill Gap Deep Dive Modal */}
      <SkillGapModal
        isOpen={isSkillGapOpen}
        onClose={() => setIsSkillGapOpen(false)}
        job={job}
        matchData={matchData}
        onApply={() => {
          setIsSkillGapOpen(false);
          setActiveTab('apply');
        }}
      />
    </>
  );
}
