import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  Building2,
  CheckCircle2,
  MessageSquare,
  Sparkles,
  AlertCircle
} from 'lucide-react';

const STATUS_STEPS = [
  'Applied',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Accepted'
];

export default function StudentApplications({ onBrowseJobs }) {
  const { applications, studentProfile } = useApp();
  const [statusFilter, setStatusFilter] = useState('All');

  // Filter only applications belonging to the current student
  const studentApps = applications.filter(a => a.studentId === studentProfile.id);

  const filteredApps = studentApps.filter(app => {
    if (statusFilter === 'All') return true;
    return app.status === statusFilter;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Accepted':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Interview Scheduled':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Shortlisted':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Under Review':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Rejected':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStepProgressIndex = (status) => {
    if (status === 'Rejected') return -1;
    return STATUS_STEPS.indexOf(status);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Application Status Tracker
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time status updates, recruiter evaluation feedback, and interview schedules.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs bg-slate-100 p-1 rounded-xl">
          {['All', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Accepted'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                statusFilter === st
                  ? 'bg-white text-slate-900 shadow-subtle'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Applications List */}
      {filteredApps.length > 0 ? (
        <div className="space-y-4">
          {filteredApps.map((app) => {
            const currentStepIdx = getStepProgressIndex(app.status);

            return (
              <div
                key={app.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-4 hover:shadow-elevated transition-all"
              >
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-sm shrink-0 border border-brand-100">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">
                        {app.jobTitle}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">
                        {app.companyName} • Applied on {new Date(app.appliedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Match Score Badge */}
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200">
                      <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                      <span>{app.matchPercentage}% Compatibility</span>
                    </span>

                    {/* Status Pill */}
                    <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${getStatusBadge(app.status)}`}>
                      {app.status}
                    </span>
                  </div>
                </div>

                {/* Progress Stepper Timeline */}
                {app.status !== 'Rejected' ? (
                  <div className="pt-2 pb-1">
                    <div className="flex items-center justify-between relative">
                      {/* Connecting line */}
                      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-slate-100 -z-0" />
                      <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-brand-600 transition-all duration-500 -z-0"
                        style={{
                          width: `${Math.max((currentStepIdx / (STATUS_STEPS.length - 1)) * 100, 0)}%`
                        }}
                      />

                      {STATUS_STEPS.map((step, idx) => {
                        const isCompleted = idx <= currentStepIdx;
                        const isCurrent = idx === currentStepIdx;

                        return (
                          <div key={step} className="flex flex-col items-center relative z-10">
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                                isCompleted
                                  ? 'bg-brand-600 text-white shadow-xs ring-4 ring-white'
                                  : 'bg-white border-2 border-slate-200 text-slate-400'
                              }`}
                            >
                              {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                            </div>
                            <span
                              className={`text-[10px] font-semibold mt-1.5 hidden sm:block ${
                                isCurrent
                                  ? 'text-brand-700 font-bold'
                                  : isCompleted
                                  ? 'text-slate-700'
                                  : 'text-slate-400'
                              }`}
                            >
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>Application closed by employer. Don't worry—new opportunities are posted weekly!</span>
                  </div>
                )}

                {/* Employer Feedback Note */}
                {app.employerFeedback && (
                  <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 text-xs">
                    <div className="flex items-center gap-2 text-slate-800 font-bold mb-1">
                      <MessageSquare className="w-3.5 h-3.5 text-brand-600" />
                      <span>Hiring Team Note & Interview Updates</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed font-medium">
                      "{app.employerFeedback}"
                    </p>
                  </div>
                )}

                {/* Submissions Details */}
                <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span>Resume attached: <strong className="text-slate-700">{app.resumeFileName}</strong></span>
                  </div>
                  <span>Last status change: {new Date(app.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto shadow-subtle space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No applications found</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            {statusFilter === 'All'
              ? "You haven't submitted any job or internship applications yet. Browse recommended positions matching your skills!"
              : `No applications currently have the status "${statusFilter}".`}
          </p>
          {onBrowseJobs && (
            <button
              onClick={onBrowseJobs}
              className="btn-primary text-xs"
            >
              Browse Recommended Jobs
            </button>
          )}
        </div>
      )}
    </div>
  );
}
