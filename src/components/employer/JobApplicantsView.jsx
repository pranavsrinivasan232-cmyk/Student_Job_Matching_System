import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import CandidateProfileDrawer from './CandidateProfileDrawer';
import {
  Users,
  Search,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function JobApplicantsView({ preselectedJobId = null }) {
  const { applications, jobs } = useApp();

  const [selectedJobId, setSelectedJobId] = useState(preselectedJobId || 'All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [minMatchFilter, setMinMatchFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedApplication, setSelectedApplication] = useState(null);

  React.useEffect(() => {
    if (preselectedJobId) {
      queueMicrotask(() => setSelectedJobId(preselectedJobId));
    }
  }, [preselectedJobId]);

  // Filter applications for this employer or all for demo
  const employerApplications = useMemo(() => {
    return applications.filter(app => {
      // Find matching job
      const j = jobs.find(job => job.id === app.jobId);
      if (!j) return true; // keep for demo
      return true;
    });
  }, [applications, jobs]);

  // Apply filters
  const filteredApplications = useMemo(() => {
    return employerApplications
      .filter(app => {
        // Job filter
        if (selectedJobId !== 'All' && app.jobId !== selectedJobId) {
          return false;
        }

        // Status filter
        if (statusFilter !== 'All' && app.status !== statusFilter) {
          return false;
        }

        // Match threshold
        if (minMatchFilter !== 'All') {
          const min = parseInt(minMatchFilter, 10);
          if ((app.matchPercentage || 0) < min) return false;
        }

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = (app.studentName || '').toLowerCase().includes(q);
          const matchTitle = (app.jobTitle || '').toLowerCase().includes(q);
          const matchEmail = (app.studentEmail || '').toLowerCase().includes(q);
          if (!matchName && !matchTitle && !matchEmail) return false;
        }

        return true;
      })
      .sort((a, b) => (b.matchPercentage || 0) - (a.matchPercentage || 0));
  }, [employerApplications, selectedJobId, statusFilter, minMatchFilter, searchQuery]);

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

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Candidate Applications
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Review candidate resumes, skill compatibility scores, and update candidate hiring stages.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-brand-50 text-brand-800 border border-brand-200">
            {filteredApplications.length} Candidates Screened
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search applicants by name, role applied, or email..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
          />
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          {/* By Job */}
          <div className="flex items-center gap-1">
            <span className="text-slate-400 font-medium">Job:</span>
            <select
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="p-1.5 bg-slate-100 rounded-lg border border-slate-200 text-slate-700 outline-none max-w-[200px] truncate"
            >
              <option value="All">All Job Postings</option>
              {jobs.map(j => (
                <option key={j.id} value={j.id}>{j.title}</option>
              ))}
            </select>
          </div>

          <span className="text-slate-200">|</span>

          {/* By Status */}
          <div className="flex items-center gap-1">
            <span className="text-slate-400 font-medium">Stage:</span>
            {['All', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Accepted'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${statusFilter === st
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {st}
              </button>
            ))}
          </div>

          <span className="text-slate-200">|</span>

          {/* Compatibility Threshold */}
          <div className="flex items-center gap-1">
            <span className="text-slate-400 font-medium">Match:</span>
            {[
              { label: 'All', val: 'All' },
              { label: '80%+', val: '80' },
              { label: '60%+', val: '60' }
            ].map((m) => (
              <button
                key={m.val}
                onClick={() => setMinMatchFilter(m.val)}
                className={`px-2 py-1 rounded-lg font-medium transition-all ${minMatchFilter === m.val
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Applications Table / Cards */}
      {filteredApplications.length > 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Candidate</th>
                  <th className="py-3 px-4">Position Applied</th>
                  <th className="py-3 px-4">Match %</th>
                  <th className="py-3 px-4">Applied Date</th>
                  <th className="py-3 px-4">Status Stage</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredApplications.map((app) => {
                  const job = jobs.find(j => j.id === app.jobId) || {
                    id: app.jobId,
                    title: app.jobTitle,
                    companyName: app.companyName,
                    requiredSkills: ['React.js', 'JavaScript', 'HTML5', 'Tailwind CSS']
                  };

                  return (
                    <tr
                      key={app.id}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                      onClick={() => setSelectedApplication({ app, job })}
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-700 font-bold flex items-center justify-center shrink-0 border border-brand-200">
                            {(app.studentName || 'C').charAt(0)}
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">{app.studentName}</span>
                            <span className="text-[11px] text-slate-400">{app.studentEmail}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-semibold text-slate-800">
                        {app.jobTitle}
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${app.matchPercentage >= 80
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : app.matchPercentage >= 60
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                          }`}>
                          <Sparkles className="w-3 h-3 text-brand-600" />
                          <span>{app.matchPercentage}% Fit</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-slate-500 font-medium">
                        {new Date(app.appliedAt).toLocaleDateString()}
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getStatusBadge(app.status)}`}>
                          {app.status}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedApplication({ app, job });
                          }}
                          className="btn-secondary py-1 px-3 text-xs"
                        >
                          <span>Review</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto shadow-subtle space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No applicants match criteria</h3>
          <p className="text-xs text-slate-500">
            Try adjusting your search terms or filters to view more candidates.
          </p>
        </div>
      )}

      {/* Candidate Profile Drawer */}
      {selectedApplication && (
        <CandidateProfileDrawer
          isOpen={Boolean(selectedApplication)}
          onClose={() => setSelectedApplication(null)}
          application={selectedApplication.app}
          job={selectedApplication.job}
        />
      )}
    </div>
  );
}
