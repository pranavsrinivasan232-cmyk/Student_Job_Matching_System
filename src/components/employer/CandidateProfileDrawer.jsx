import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  ExternalLink,
  Code2,
  CheckCircle2,
  MessageSquare,
  Save
} from 'lucide-react';

export default function CandidateProfileDrawer({ isOpen, onClose, application, job }) {
  const { updateApplication } = useApp();

  const [status, setStatus] = useState(application?.status || 'Under Review');
  const [feedback, setFeedback] = useState(application?.employerFeedback || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (application) {
      queueMicrotask(() => {
        setStatus(application.status || 'Under Review');
        setFeedback(application.employerFeedback || '');
      });
    }
  }, [application]);

  if (!application || !job) return null;

  // Use snapshot or student profile info
  const snapshot = application.studentProfileSnapshot || {};
  const skills = snapshot.skills || [
    { name: 'React.js', level: 'Advanced' },
    { name: 'JavaScript', level: 'Advanced' },
    { name: 'HTML5', level: 'Advanced' },
    { name: 'Tailwind CSS', level: 'Advanced' },
    { name: 'MySQL', level: 'Intermediate' },
    { name: 'Git & GitHub', level: 'Advanced' }
  ];
  const projects = snapshot.projects || [];

  const handleStatusSave = (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      updateApplication(application.id, status, feedback);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Candidate Application Review"
      subtitle={`${application.studentName} for "${job.title}"`}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-6">
        {/* Candidate Profile Summary Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 to-navy-800 text-white flex items-center justify-center font-extrabold text-lg shadow-sm shrink-0">
              {(application.studentName || 'C').charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-base font-bold text-slate-900">{application.studentName}</h4>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {application.matchPercentage}% Compatibility
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                {application.studentEmail} • {snapshot.qualification || 'Computer Science Engineering'}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                CGPA: <strong className="text-slate-800">{snapshot.cgpa || '8.8'}</strong> • Applied on {new Date(application.appliedAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Attached Resume */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs flex items-center gap-2 shadow-subtle">
              <FileText className="w-4 h-4 text-brand-600" />
              <div className="text-left">
                <p className="font-bold text-slate-800 truncate max-w-[120px]">{application.resumeFileName || 'Resume.pdf'}</p>
                <span className="text-[10px] text-emerald-600 font-medium">Verified File</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cover Note if provided */}
        {application.coverNote && (
          <div className="bg-brand-50/50 border border-brand-100 p-3.5 rounded-xl text-xs space-y-1">
            <span className="font-bold text-brand-900">Applicant Cover Pitch:</span>
            <p className="text-slate-700 italic">"{application.coverNote}"</p>
          </div>
        )}

        {/* Technical Skills of Candidate */}
        <div>
          <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
            Demonstrated Technical Skills
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill, idx) => {
              const name = typeof skill === 'string' ? skill : skill.name;
              const isRequiredByJob = (job.requiredSkills || []).some(
                rs => rs.toLowerCase() === name.toLowerCase()
              );
              return (
                <span
                  key={idx}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                    isRequiredByJob
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300 ring-1 ring-emerald-300'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {isRequiredByJob && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  <span>{name}</span>
                  {isRequiredByJob && <span className="text-[10px] text-emerald-600">★ Matches Job</span>}
                </span>
              );
            })}
          </div>
        </div>

        {/* Projects Showcase */}
        {projects.length > 0 && (
          <div>
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Portfolio Projects ({projects.length})
            </h5>
            <div className="space-y-2.5">
              {projects.map((proj, idx) => (
                <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{proj.title}</span>
                    <div className="flex items-center gap-2">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-500 hover:text-slate-800 flex items-center gap-1 font-medium"
                        >
                          <Code2 className="w-3 h-3" />
                          <span>Code</span>
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-brand-600 hover:underline flex items-center gap-1 font-medium"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-slate-600 text-[11px]">{proj.description}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {proj.technologies?.map((tech, tIdx) => (
                      <span key={tIdx} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recruiter Evaluation & Status Update Form */}
        <form onSubmit={handleStatusSave} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
          <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-brand-600" />
            <span>Update Candidate Application Status</span>
          </h5>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Application Stage</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl bg-white font-semibold text-slate-800"
              >
                <option value="Applied">Applied (New)</option>
                <option value="Under Review">Under Review</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interview Scheduled">Interview Scheduled</option>
                <option value="Accepted">Accepted / Offer Extended</option>
                <option value="Rejected">Rejected / Not Selected</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Candidate Feedback / Interview Schedule Notes</label>
              <input
                type="text"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="e.g. Technical Round 1 on Oct 28 at 2:00 PM IST via Google Meet..."
                className="w-full p-2.5 border border-slate-200 rounded-xl bg-white"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary text-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Updating...' : 'Save Application Decision'}</span>
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
