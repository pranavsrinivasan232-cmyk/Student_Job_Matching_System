import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { useCountUp } from '../../lib/useCountUp';
import JobPostModal from './JobPostModal';
import CandidateProfileDrawer from './CandidateProfileDrawer';
import {
  Briefcase,
  Users,
  CheckCircle2,
  Sparkles,
  Plus,
  Building2
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export default function EmployerDashboard({ onNavigateTab, _onSelectJobForApplicants }) {
  const { jobs, applications, employerProfile } = useApp();

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);

  const activeJobs = jobs.filter(j => j.status === 'Active');
  const totalApplicants = applications.length;
  const shortlistedApplicants = applications.filter(a => a.status === 'Shortlisted' || a.status === 'Interview Scheduled');
  const avgMatch = Math.round(
    applications.reduce((acc, a) => acc + (a.matchPercentage || 0), 0) / Math.max(applications.length, 1)
  );

  // Animated KPI numbers
  const animJobs = useCountUp(activeJobs.length, 600);
  const animApplicants = useCountUp(totalApplicants, 700);
  const animShortlisted = useCountUp(shortlistedApplicants.length, 750);
  const animAvgMatch = useCountUp(avgMatch, 800);

  // Prepare chart data: applicants count per job
  const chartData = useMemo(() => {
    return jobs.map(j => {
      const jobApps = applications.filter(a => a.jobId === j.id);
      const shortlisted = jobApps.filter(a => a.status === 'Shortlisted' || a.status === 'Interview Scheduled').length;
      return {
        name: j.title.length > 18 ? j.title.substring(0, 18) + '...' : j.title,
        Applicants: jobApps.length,
        Shortlisted: shortlisted
      };
    });
  }, [jobs, applications]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-slate-900 via-navy-900 to-brand-950 text-white rounded-3xl p-6 sm:p-8 shadow-elevated relative overflow-hidden"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/15 text-orange-300">
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Employer Recruitment Portal • AI Screening</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Recruitment Overview: {employerProfile.companyName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Automated student screening is active. Candidates are automatically scored and ranked by skill relevance, practical projects, and academic eligibility.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPostModalOpen(true)}
            className="btn-primary py-2.5 px-4 text-xs font-bold shrink-0 self-start md:self-center shadow-lg active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Post New Job / Internship</span>
          </button>
        </div>
      </motion.div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -3, transition: { duration: 0.15 } }}
          onClick={() => onNavigateTab('employer-jobs')}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card hover:shadow-elevated transition-all cursor-pointer group text-left"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Listings</span>
            <Briefcase className="w-4 h-4 text-brand-600" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{animJobs}</span>
            <span className="text-xs text-slate-500">Positions</span>
          </div>
          <p className="text-[11px] text-brand-600 mt-2 font-semibold group-hover:underline">
            Manage Listings ↗
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3, transition: { duration: 0.15 } }}
          onClick={() => onNavigateTab('employer-applicants')}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card hover:shadow-elevated transition-all cursor-pointer group text-left"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Applicants</span>
            <Users className="w-4 h-4 text-brand-600" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{animApplicants}</span>
            <span className="text-xs font-semibold text-emerald-600">Screened</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            AI Scored Candidates
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3, transition: { duration: 0.15 } }}
          onClick={() => onNavigateTab('employer-applicants')}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card hover:shadow-elevated transition-all cursor-pointer group text-left"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Shortlisted / Interviewing</span>
            <CheckCircle2 className="w-4 h-4 text-purple-600" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-purple-600">{animShortlisted}</span>
            <span className="text-xs font-semibold text-purple-700">Candidates</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Ready for technical rounds
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3, transition: { duration: 0.15 } }}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card text-left"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Avg Candidate Fit</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600">{animAvgMatch}%</span>
            <span className="text-xs text-slate-500">Compatibility</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Across active applications
          </p>
        </motion.div>
      </div>

      {/* Main Grid: Chart + Top Ranked Applicants */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recharts Bar Chart: Applicants by Job */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-4 text-left"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Application Pipeline Distribution
              </h3>
              <p className="text-xs text-slate-500">
                Number of total applications vs shortlisted candidates per position.
              </p>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} angle={-15} textAnchor="end" />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '12px', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="Applicants" fill="#38BDF8" radius={[6, 6, 0, 0]} isAnimationActive={true} animationDuration={900} />
                <Bar dataKey="Shortlisted" fill="#138808" radius={[6, 6, 0, 0]} isAnimationActive={true} animationDuration={1100} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Top Compatible Applicants List */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-4 text-left"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">
              High-Match Applicants
            </h3>
            <button
              onClick={() => onNavigateTab('employer-applicants')}
              className="text-xs font-semibold text-brand-600 hover:underline"
            >
              View All ↗
            </button>
          </div>

          <div className="space-y-3">
            {applications.slice(0, 4).map((app, idx) => {
              const job = jobs.find(j => j.id === app.jobId) || {
                id: app.jobId,
                title: app.jobTitle,
                requiredSkills: ['React.js', 'JavaScript']
              };

              return (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.2 + idx * 0.08 }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.15 } }}
                  onClick={() => setSelectedApplication({ app, job })}
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-100/70 transition-all cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900 truncate max-w-[150px]">
                      {app.studentName}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {app.matchPercentage}% Match
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate">{app.jobTitle}</p>
                  <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                    <span>Status: <strong className="text-slate-700">{app.status}</strong></span>
                    <span className="text-brand-600 font-semibold">Review Profile →</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>

      {/* Post Job Modal */}
      <JobPostModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
      />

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
