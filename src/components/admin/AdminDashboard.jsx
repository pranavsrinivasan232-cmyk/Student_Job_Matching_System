import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  Building2,
  Briefcase,
  TrendingUp,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export default function AdminDashboard({ onNavigateTab }) {
  const { jobs, auditLogs } = useApp();

  // Metrics
  const totalStudents = 148; // Polytechnic cohort size
  const totalEmployers = 18;
  const totalJobs = jobs.length;
  const placementRate = 78; // 78% placement rate

  // Chart 1: Placement Trends over months
  const monthlyTrendsData = [
    { month: 'Jun', Applications: 42, Shortlisted: 18, Offers: 8 },
    { month: 'Jul', Applications: 68, Shortlisted: 28, Offers: 14 },
    { month: 'Aug', Applications: 95, Shortlisted: 45, Offers: 24 },
    { month: 'Sep', Applications: 130, Shortlisted: 65, Offers: 38 },
    { month: 'Oct', Applications: 182, Shortlisted: 89, Offers: 52 }
  ];

  // Chart 2: In-Demand Tech Skills in Job Listings
  const skillDemandData = [
    { skill: 'React.js', Demand: 14 },
    { skill: 'Python', Demand: 12 },
    { skill: 'JavaScript', Demand: 15 },
    { skill: 'SQL / MySQL', Demand: 11 },
    { skill: 'Git / GitHub', Demand: 13 },
    { skill: 'Docker / Cloud', Demand: 8 }
  ];

  // Chart 3: Qualification Distribution
  const qualificationData = [
    { name: 'Computer Science Engg (CSE)', value: 85, color: '#2563eb' },
    { name: 'Information Technology (IT)', value: 38, color: '#3b82f6' },
    { name: 'Software & Data Engineering', value: 25, color: '#10b981' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-brand-950 text-white rounded-3xl p-6 sm:p-8 shadow-elevated relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/15 text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Training & Placement Cell Administration</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Placement Cell Analytics & Control Center
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Institutional dashboard monitoring student skill acquisition, verified assessment badges, employer campus drives, and real-time recruitment pipeline efficiency.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onNavigateTab('admin-moderation')}
              className="btn-primary py-2 px-4 text-xs font-bold shadow-md"
            >
              <span>Moderate Job Postings</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => onNavigateTab('admin-users')}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card hover:shadow-elevated transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Enrolled Students</span>
            <GraduationCap className="w-4 h-4 text-brand-600" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{totalStudents}</span>
            <span className="text-xs font-semibold text-emerald-600">Active Cohort</span>
          </div>
          <p className="text-[11px] text-brand-600 mt-2 font-semibold group-hover:underline">
            View Student Directory ↗
          </p>
        </div>

        <div
          onClick={() => onNavigateTab('admin-users')}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card hover:shadow-elevated transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Recruiting Partners</span>
            <Building2 className="w-4 h-4 text-purple-600" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{totalEmployers}</span>
            <span className="text-xs text-slate-500">Companies</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            100% Verified Profiles
          </p>
        </div>

        <div
          onClick={() => onNavigateTab('admin-moderation')}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card hover:shadow-elevated transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Listings</span>
            <Briefcase className="w-4 h-4 text-brand-600" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{totalJobs}</span>
            <span className="text-xs font-semibold text-emerald-600">All Active</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Jobs & Internships
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Placement Rate</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600">{placementRate}%</span>
            <span className="text-xs text-slate-500">2026 Batch</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            +14% vs previous academic year
          </p>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Placement Pipeline Trends */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              Recruitment Pipeline Velocity (2026 Season)
            </h3>
            <p className="text-xs text-slate-500">
              Monthly applications, shortlists, and finalized offers.
            </p>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrendsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorOffers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area type="monotone" dataKey="Applications" stroke="#3b82f6" fillOpacity={1} fill="url(#colorApps)" strokeWidth={2} />
                <Area type="monotone" dataKey="Offers" stroke="#10b981" fillOpacity={1} fill="url(#colorOffers)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: In-Demand Skills */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              Highest In-Demand Skills by Recruiters
            </h3>
            <p className="text-xs text-slate-500">
              Required technologies across posted job listings (Curriculum alignment insights).
            </p>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillDemandData} layout="vertical" margin={{ top: 10, right: 20, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis dataKey="skill" type="category" tick={{ fontSize: 11, fill: '#334155' }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="Demand" fill="#2563eb" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Bottom Grid: Qualification Distribution & Audit Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Qualification Distribution Pie */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-3">
          <h3 className="text-sm font-bold text-slate-900">
            Student Department Distribution
          </h3>
          <p className="text-xs text-slate-500">
            Enrolled candidates registered on platform.
          </p>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={qualificationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {qualificationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '12px', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {qualificationData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 truncate max-w-[170px]">{item.name}</span>
                </div>
                <span className="font-bold text-slate-800">{item.value} Students</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Audit Activities */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Administrative Audit Activity Log
              </h3>
              <p className="text-xs text-slate-500">
                Security compliance and administrative action tracking.
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('admin-logs')}
              className="text-xs font-semibold text-brand-600 hover:underline"
            >
              View Full Logs ↗
            </button>
          </div>

          <div className="space-y-2.5 pt-1">
            {auditLogs.slice(0, 4).map((log) => (
              <div
                key={log.id}
                className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-brand-700 bg-brand-50 px-1.5 py-0.5 rounded text-[10px]">
                      {log.action}
                    </span>
                    <span className="font-semibold text-slate-800">{log.performedBy}</span>
                  </div>
                  <p className="text-slate-600 text-[11px] mt-1">{log.details}</p>
                </div>
                <span className="text-[10px] text-slate-400 shrink-0">
                  {new Date(log.timestamp).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
