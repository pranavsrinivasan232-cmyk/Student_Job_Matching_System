import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { calculateJobMatch } from '../../lib/matchingAlgorithm';
import MatchScoreRing from '../common/MatchScoreRing';
import SkillGapModal from '../common/SkillGapModal';
import JobDetailModal from './JobDetailModal';
import {
  Search,
  MapPin,
  Building2,
  Bookmark,
  CheckCircle2,
  X,
  ArrowRight
} from 'lucide-react';

export default function JobBrowse() {
  const { jobs, studentProfile, bookmarks, toggleBookmark } = useApp();

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJobType, setSelectedJobType] = useState('All'); // 'All' | 'Internship' | 'Full-time'
  const [selectedWorkplace, setSelectedWorkplace] = useState('All'); // 'All' | 'Remote' | 'Hybrid' | 'On-site'
  const [minMatchThreshold, setMinMatchThreshold] = useState('All'); // 'All' | '80' | '65' | '50'
  const [onlySaved, setOnlySaved] = useState(false);
  const [sortBy, setSortBy] = useState('match'); // 'match' | 'recent'

  // Modals
  const [selectedJobForDetail, setSelectedJobForDetail] = useState(null);
  const [selectedJobForGap, setSelectedJobForGap] = useState(null);

  // Compute matches and apply filters
  const processedJobs = useMemo(() => {
    return jobs.map(job => {
      const match = calculateJobMatch(studentProfile, job);
      return {
        ...job,
        match
      };
    });
  }, [jobs, studentProfile]);

  const filteredJobs = useMemo(() => {
    return processedJobs
      .filter(job => {
        // Only active jobs
        if (job.status !== 'Active') return false;

        // Saved filter
        if (onlySaved && !bookmarks.includes(job.id)) return false;

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = job.title.toLowerCase().includes(q);
          const matchCompany = job.companyName.toLowerCase().includes(q);
          const matchLocation = (job.location || '').toLowerCase().includes(q);
          const matchSkills = job.requiredSkills?.some(s => s.toLowerCase().includes(q));
          if (!matchTitle && !matchCompany && !matchLocation && !matchSkills) return false;
        }

        // Job type
        if (selectedJobType !== 'All' && job.jobType !== selectedJobType) {
          return false;
        }

        // Workplace
        if (selectedWorkplace !== 'All' && job.workplaceType !== selectedWorkplace) {
          return false;
        }

        // Match threshold
        if (minMatchThreshold !== 'All') {
          const min = parseInt(minMatchThreshold, 10);
          if (job.match.matchPercentage < min) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'match') {
          return b.match.matchPercentage - a.match.matchPercentage;
        }
        return new Date(b.postedDate || 0) - new Date(a.postedDate || 0);
      });
  }, [processedJobs, searchQuery, selectedJobType, selectedWorkplace, minMatchThreshold, onlySaved, sortBy, bookmarks]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedJobType('All');
    setSelectedWorkplace('All');
    setMinMatchThreshold('All');
    setOnlySaved(false);
    setSortBy('match');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Explore Jobs & Internships
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Matching opportunities ranked automatically by your verified technical skills, projects, and career preferences.
          </p>
        </div>

        {/* Saved Jobs Toggle Pill */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOnlySaved(!onlySaved)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
              onlySaved
                ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${onlySaved ? 'fill-white' : ''}`} />
            <span>Saved Jobs ({bookmarks.length})</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Controls Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle space-y-3">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by role title, company name, required skill (e.g., 'React', 'Python', 'TCS', 'Infosys')..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter pills row */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          {/* Job Type */}
          <div className="flex items-center gap-1">
            <span className="text-slate-400 font-medium">Type:</span>
            {['All', 'Internship', 'Full-time'].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedJobType(type)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  selectedJobType === type
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <span className="text-slate-200">|</span>

          {/* Workplace */}
          <div className="flex items-center gap-1">
            <span className="text-slate-400 font-medium">Workplace:</span>
            {['All', 'Remote', 'Hybrid', 'On-site'].map((place) => (
              <button
                key={place}
                onClick={() => setSelectedWorkplace(place)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  selectedWorkplace === place
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {place}
              </button>
            ))}
          </div>

          <span className="text-slate-200">|</span>

          {/* Match Score */}
          <div className="flex items-center gap-1">
            <span className="text-slate-400 font-medium">Compatibility:</span>
            {[
              { label: 'All', val: 'All' },
              { label: '80%+ Match', val: '80' },
              { label: '65%+ Match', val: '65' }
            ].map((m) => (
              <button
                key={m.val}
                onClick={() => setMinMatchThreshold(m.val)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  minMatchThreshold === m.val
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Sort By Dropdown */}
          <div className="ml-auto flex items-center gap-1">
            <span className="text-slate-400 font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs bg-slate-100 text-slate-700 py-1 px-2 rounded-lg border border-slate-200 font-medium outline-none cursor-pointer"
            >
              <option value="match">Highest Match % First</option>
              <option value="recent">Most Recently Posted</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count Banner */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <p>
          Showing <span className="font-bold text-slate-900">{filteredJobs.length}</span> positions available for your profile
        </p>
        {(searchQuery || selectedJobType !== 'All' || selectedWorkplace !== 'All' || minMatchThreshold !== 'All' || onlySaved) && (
          <button
            onClick={resetFilters}
            className="text-brand-600 hover:underline font-semibold flex items-center gap-1"
          >
            <X className="w-3 h-3" />
            <span>Clear all filters</span>
          </button>
        )}
      </div>

      {/* Job Cards Grid */}
      {filteredJobs.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence>
            {filteredJobs.map((job, idx) => {
              const isSaved = bookmarks.includes(job.id);
              const { matchPercentage, fitLevel, matchedSkills } = job.match;

              return (
                <motion.div
                  layout
                  key={job.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.35) }}
                  whileHover={{ y: -4, transition: { duration: 0.15 } }}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group text-left"
                >
                <div className="p-5 space-y-4">
                  {/* Top Bar: Company info & Bookmark */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl border border-slate-100 bg-slate-50 overflow-hidden flex items-center justify-center shrink-0">
                        {job.companyLogo ? (
                          <img src={job.companyLogo} alt={job.companyName} className="w-full h-full object-cover" />
                        ) : (
                          <Building2 className="w-6 h-6 text-slate-400" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
                          {job.title}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">{job.companyName}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(job.id)}
                      className="p-1.5 text-slate-400 hover:text-amber-500 transition-colors"
                      title={isSaved ? "Remove from bookmarks" : "Save job"}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`} />
                    </button>
                  </div>

                  {/* Compatibility Score Banner */}
                  <div className="pt-1">
                    <MatchScoreRing
                      score={matchPercentage}
                      fitLevel={fitLevel}
                      size="sm"
                      onClick={() => setSelectedJobForGap(job)}
                    />
                  </div>

                  {/* Job Specs */}
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 font-medium">
                      {job.jobType}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 font-medium">
                      {job.workplaceType}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {job.location}
                    </span>
                  </div>

                  {/* Salary / Stipend */}
                  <div className="text-xs font-bold text-slate-900 bg-slate-50/80 px-3 py-2 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span className="text-slate-500 font-medium text-[11px]">Offering:</span>
                    <span>{job.stipendSalary}</span>
                  </div>

                  {/* Required Skills Chips */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Key Skills Match
                    </p>
                    <div className="flex flex-wrap gap-1.5">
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
                      {(job.requiredSkills || []).length > 4 && (
                        <span className="text-[11px] text-slate-400 self-center">
                          +{(job.requiredSkills || []).length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer: Action Buttons */}
                <div className="p-4 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedJobForGap(job)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline py-1"
                  >
                    Skill Gaps
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedJobForDetail(job)}
                    className="btn-primary py-1.5 px-3 text-xs"
                  >
                    <span>View & Apply</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
          </AnimatePresence>
        </motion.div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto shadow-subtle space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No matching jobs found</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            We couldn't find any positions matching your selected filters. Try broadening your search or clearing specific filters.
          </p>
          <button
            onClick={resetFilters}
            className="btn-secondary text-xs"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Job Detail Modal */}
      {selectedJobForDetail && (
        <JobDetailModal
          isOpen={Boolean(selectedJobForDetail)}
          onClose={() => setSelectedJobForDetail(null)}
          job={selectedJobForDetail}
        />
      )}

      {/* Skill Gap Analysis Modal */}
      {selectedJobForGap && (
        <SkillGapModal
          isOpen={Boolean(selectedJobForGap)}
          onClose={() => setSelectedJobForGap(null)}
          job={selectedJobForGap}
          matchData={selectedJobForGap.match}
          onApply={() => {
            const j = selectedJobForGap;
            setSelectedJobForGap(null);
            setSelectedJobForDetail(j);
          }}
        />
      )}
    </div>
  );
}
