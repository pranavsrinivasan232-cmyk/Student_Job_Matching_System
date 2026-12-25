import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { calculateJobMatch } from '../../lib/matchingAlgorithm';
import { useCountUp } from '../../lib/useCountUp';
import MatchScoreRing from '../common/MatchScoreRing';
import SkillGapModal from '../common/SkillGapModal';
import JobDetailModal from './JobDetailModal';
import ResumeUploadModal from './ResumeUploadModal';
import IndianStudentHero3D from '../common/IndianStudentHero3D';
import Modal from '../common/Modal';
import { PhotoReviewForm } from '../ui/photo-review-form';
import {
  Sparkles,
  Award,
  FileText,
  UploadCloud,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Layers,
  Star
} from 'lucide-react';

export default function StudentDashboard({ onNavigateTab }) {
  const {
    studentProfile,
    jobs,
    applications,
    profileStrength,
    addToast
  } = useApp();

  const [selectedJobForDetail, setSelectedJobForDetail] = useState(null);
  const [selectedJobForGap, setSelectedJobForGap] = useState(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [heroViewMode, setHeroViewMode] = useState('campus-3d'); // 'campus-3d' | 'orbit-studio'

  // Compute matches and rank
  const rankedJobs = useMemo(() => {
    return jobs
      .filter(j => j.status === 'Active')
      .map(job => {
        const match = calculateJobMatch(studentProfile, job);
        return { ...job, match };
      })
      .sort((a, b) => b.match.matchPercentage - a.match.matchPercentage);
  }, [jobs, studentProfile]);

  const topJob = rankedJobs[0];
  const activeApplications = applications.filter(a => a.studentId === studentProfile.id);
  const shortlistedCount = activeApplications.filter(a => a.status === 'Shortlisted' || a.status === 'Interview Scheduled').length;
  const badgesCount = studentProfile.earnedBadges?.length || 0;

  // Animated KPI numbers
  const animProfileStrength = useCountUp(profileStrength, 800);
  const animTopScore = useCountUp(topJob ? topJob.match.matchPercentage : 0, 900);
  const animAppsCount = useCountUp(activeApplications.length, 600);
  const animBadgesCount = useCountUp(badgesCount, 600);

  return (
    <div className="space-y-6">
      {/* 1. Main 3D Hero Scene & Campus Career Studio */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="rounded-3xl border border-white/20 bg-gradient-to-br from-[#0A1224] via-[#101C35] to-[#0D1829] p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden"
      >
        {/* Subtle Indian Tricolour Ambient Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Text & CTA Section */}
          <div className="space-y-4 max-w-xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/20 text-orange-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Indian Student Skill & Job Matching Engine</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Welcome back,{' '}
              <span className="bg-gradient-to-r from-orange-400 via-white to-emerald-400 bg-clip-text text-transparent">
                {(studentProfile.fullName || 'Student').split(' ')[0]}
              </span>
              !
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We've matched your <strong className="text-white">{studentProfile.skills?.length || 0} skills</strong>, verified assessments, and engineering projects with live industry requirements. You have{' '}
              <strong className="text-emerald-400 font-bold">
                {rankedJobs.filter(j => j.match.matchPercentage >= 70).length} high-compatibility job matches
              </strong>{' '}
              open for applications today.
            </p>

            {/* Quick CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsResumeModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs font-bold border border-white/25 transition-all shadow-md active:scale-95"
              >
                <UploadCloud className="w-4 h-4 text-cyan-300" />
                <span>Scan Resume</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('job-browse')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 via-amber-500 to-emerald-600 hover:from-orange-500 hover:to-emerald-500 text-white text-xs font-bold shadow-lg shadow-orange-500/25 transition-all active:scale-95"
              >
                <span>Explore Matched Jobs</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setHeroViewMode(heroViewMode === 'campus-3d' ? 'orbit-studio' : 'campus-3d')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/40 hover:bg-black/60 border border-white/15 text-xs text-slate-300 transition-all cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                <span>{heroViewMode === 'campus-3d' ? 'Switch to 3D Orbit Studio' : 'Switch to Campus Artwork'}</span>
              </button>
            </div>
          </div>

          {/* Right 3D Hero Stage (Campus 3D Artwork or Three.js Orbit Studio) */}
          <div className="w-full lg:w-[480px] shrink-0">
            {heroViewMode === 'orbit-studio' ? (
              <IndianStudentHero3D
                height="320px"
                onExploreJobs={() => onNavigateTab('job-browse')}
              />
            ) : (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative w-full h-[320px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-slate-900 group"
              >
                <img
                  src="/assets/3d_showcase/hero_campus.jpg"
                  alt="Indian College Campus 3D Students"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />

                {/* Floating Your Match Score Card */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/95 backdrop-blur-md shadow-xl border border-white/40 flex items-center gap-2.5"
                >
                  <div className="relative w-9 h-9 flex items-center justify-center">
                    <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="14" fill="none" stroke="#E2E8F0" strokeWidth="3" />
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#0F9D58"
                        strokeWidth="3"
                        strokeDasharray="92, 100"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute font-black text-[11px] text-[#0D47A1]">92%</span>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-800">Job Match</div>
                    <div className="text-[9px] font-bold text-[#0F9D58]">✓ High Match</div>
                  </div>
                </motion.div>

                {/* Slogan */}
                <div className="absolute bottom-3 left-4 text-xs font-bold text-white drop-shadow">
                  <span>🇮🇳 Bharat Tech Placement Campus</span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      {/* 2. KPI Stats Cards with Animated Counters & Progress */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Profile Strength */}
        <motion.div
          whileHover={{ y: -3, transition: { duration: 0.15 } }}
          onClick={() => onNavigateTab('student-profile')}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card hover:shadow-elevated transition-all cursor-pointer group text-left"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Profile Readiness</span>
            <span className="text-xs font-bold text-brand-600 group-hover:underline">Edit ↗</span>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{animProfileStrength}%</span>
            <span className="text-xs font-semibold text-emerald-600">Active</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mt-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${profileStrength}%` }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-orange-500 to-emerald-500 rounded-full"
            />
          </div>
        </motion.div>

        {/* Top Match Score */}
        <motion.div
          whileHover={{ y: -3, transition: { duration: 0.15 } }}
          onClick={() => {
            if (topJob) setSelectedJobForDetail(topJob);
          }}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card hover:shadow-elevated transition-all cursor-pointer group text-left"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Peak Match Score</span>
            <Sparkles className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
              {topJob ? `${animTopScore}%` : 'N/A'}
            </span>
            <span className="text-xs text-slate-500 font-medium truncate max-w-[120px]">
              {topJob?.companyName}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 truncate">
            {topJob ? topJob.title : 'No active jobs'}
          </p>
        </motion.div>

        {/* Applications Sent */}
        <motion.div
          whileHover={{ y: -3, transition: { duration: 0.15 } }}
          onClick={() => onNavigateTab('student-applications')}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card hover:shadow-elevated transition-all cursor-pointer group text-left"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Applications</span>
            <FileText className="w-4 h-4 text-brand-600" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {animAppsCount}
            </span>
            <span className="text-xs font-semibold text-purple-600">
              {shortlistedCount} Shortlisted
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Click to view status updates
          </p>
        </motion.div>

        {/* Verified Badges */}
        <motion.div
          whileHover={{ y: -3, transition: { duration: 0.15 } }}
          onClick={() => onNavigateTab('skill-assessments')}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card hover:shadow-elevated transition-all cursor-pointer group text-left"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Verified Badges</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{animBadgesCount}</span>
            <span className="text-xs font-semibold text-brand-600">Take Quizzes</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 truncate">
            Boosts match scores by 10%
          </p>
        </motion.div>
      </div>

      {/* 3. Main Grid: Top Recommended Matches + 3D Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Staggered Animated Recommended Jobs */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-left">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Top Job & Internship Recommendations
              </h2>
              <p className="text-xs text-slate-500">
                Ranked in real time by our AI Skill Match algorithm.
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('job-browse')}
              className="text-xs font-semibold text-brand-600 hover:underline flex items-center gap-1"
            >
              <span>View All ({rankedJobs.length})</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3.5">
            {rankedJobs.slice(0, 3).map((job, idx) => {
              const { matchPercentage, fitLevel, matchedSkills } = job.match;

              return (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -3, transition: { duration: 0.15 } }}
                  className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-card hover:shadow-elevated transition-all space-y-3 text-left"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl border border-slate-100 bg-slate-50 overflow-hidden flex items-center justify-center shrink-0">
                        {job.companyLogo ? (
                          <img src={job.companyLogo} alt={job.companyName} className="w-full h-full object-cover" />
                        ) : (
                          <Building2 className="w-6 h-6 text-slate-400" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 line-clamp-1">
                          {job.title}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">
                          {job.companyName} • {job.location} ({job.workplaceType})
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <MatchScoreRing
                        score={matchPercentage}
                        fitLevel={fitLevel}
                        size="sm"
                        onClick={() => setSelectedJobForGap(job)}
                      />
                    </div>
                  </div>

                  {/* Skills match highlight */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="text-[11px] text-slate-400 font-semibold mr-1">Skills:</span>
                    {(job.requiredSkills || []).slice(0, 4).map((skill, i) => {
                      const hasSkill = matchedSkills.some(
                        ms => (typeof ms === 'string' ? ms : ms.name).toLowerCase() === skill.toLowerCase()
                      );
                      return (
                        <span
                          key={i}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                            hasSkill
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-slate-50 text-slate-500 border-slate-200'
                          }`}
                        >
                          {hasSkill && <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />}
                          <span>{skill}</span>
                        </span>
                      );
                    })}
                  </div>

                  {/* Action row */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">{job.stipendSalary}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedJobForGap(job)}
                        className="text-xs text-slate-600 hover:text-slate-900 font-semibold underline"
                      >
                        Gap Analysis
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedJobForDetail(job)}
                        className="btn-primary py-1 px-3 text-xs"
                      >
                        <span>Details & Apply</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Recent Applications & Career Tracking */}
        <div className="space-y-5">

          {/* Recent Applications Widget */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-4 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Recent Applications
              </h3>
              <button
                onClick={() => onNavigateTab('student-applications')}
                className="text-xs font-semibold text-brand-600 hover:underline"
              >
                View Tracker
              </button>
            </div>

            {activeApplications.length > 0 ? (
              <div className="space-y-3">
                {activeApplications.slice(0, 3).map((app) => (
                  <div
                    key={app.id}
                    className="p-3 rounded-xl border border-slate-100 bg-slate-50/60 space-y-1.5 text-left"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 truncate max-w-[160px]">
                        {app.jobTitle}
                      </h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        {app.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">
                      {app.companyName} • Applied {app.appliedAt}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic py-2">
                No job applications submitted yet.
              </p>
            )}
          </div>

          {/* Interactive Photo Review Card */}
          <div className="bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 text-white rounded-2xl border border-purple-500/30 p-5 shadow-card space-y-3 text-left">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Star className="w-4 h-4 fill-amber-300" />
              <span>Share Experience</span>
            </div>
            <h3 className="text-sm font-bold leading-snug">
              Rate Your Placement &amp; SkillMatch Journey
            </h3>
            <p className="text-xs text-purple-100/75 leading-relaxed">
              Rate matching accuracy and upload project or campus showcase photos.
            </p>
            <button
              type="button"
              onClick={() => setIsReviewModalOpen(true)}
              className="w-full py-2 px-3 rounded-xl bg-white text-slate-900 hover:bg-purple-50 font-bold text-xs flex items-center justify-center gap-1.5 shadow transition-all cursor-pointer"
            >
              <Star className="w-3.5 h-3.5 text-purple-600" />
              <span>Write a Photo Review</span>
            </button>
          </div>
        </div>

      </div>

      {/* Modals */}
      <JobDetailModal
        job={selectedJobForDetail}
        isOpen={!!selectedJobForDetail}
        onClose={() => setSelectedJobForDetail(null)}
        onOpenGap={(job) => {
          setSelectedJobForDetail(null);
          setSelectedJobForGap(job);
        }}
      />

      <SkillGapModal
        job={selectedJobForGap}
        matchData={selectedJobForGap?.match}
        isOpen={!!selectedJobForGap}
        onClose={() => setSelectedJobForGap(null)}
      />

      <ResumeUploadModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      <Modal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        title="Share Your SkillMatch Experience"
        subtitle="Leave a star rating and optional project or campus photos"
        maxWidth="max-w-lg"
      >
        <div className="flex justify-center py-2">
          <PhotoReviewForm
            title="How is your SkillMatch experience?"
            subtitle="Your feedback helps improve job recommendations and student tools."
            highlights={[
              'Accurate matches',
              'Helpful gap insights',
              'Fast resume parser',
              'Clean UI',
              'Top companies',
              'Easy apply flow',
            ]}
            onSubmit={async (review) => {
              try {
                const existing = JSON.parse(localStorage.getItem('skillmatch_reviews_v1') || '[]');
                const next = [
                  {
                    id: `rev-${Date.now()}`,
                    rating: review.rating,
                    highlights: review.highlights,
                    text: review.text,
                    photoCount: review.photos.length,
                    author: studentProfile?.fullName || 'Student',
                    role: 'student',
                    createdAt: new Date().toISOString(),
                  },
                  ...(Array.isArray(existing) ? existing : []),
                ];
                localStorage.setItem('skillmatch_reviews_v1', JSON.stringify(next));
              } catch {
                // Ignore storage errors
              }
              await new Promise((resolve) => setTimeout(resolve, 450));
              addToast('Thank you! Your review has been saved.', 'success');
              window.setTimeout(() => setIsReviewModalOpen(false), 700);
            }}
          />
        </div>
      </Modal>
    </div>
  );
}
