import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import JobPostModal from './JobPostModal';
import {
  Plus,
  Users,
  MapPin,
  Edit2,
  Trash2
} from 'lucide-react';

export default function EmployerJobListings({ onSelectJobForApplicants }) {
  const { jobs, deleteJobListing, changeJobStatus } = useApp();

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [jobToEdit, setJobToEdit] = useState(null);

  const handleEdit = (job) => {
    setJobToEdit(job);
    setIsPostModalOpen(true);
  };

  const handleCreateNew = () => {
    setJobToEdit(null);
    setIsPostModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Manage Job Listings
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Create, update, and monitor student applications across your open engineering positions in the Student Skill and Job Matching System.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreateNew}
          className="btn-primary text-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Post New Job / Internship</span>
        </button>
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {jobs.map((job) => {
          const isActive = job.status === 'Active';

          return (
            <div
              key={job.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-card hover:shadow-elevated transition-all p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Top header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {job.department || 'Engineering'}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 line-clamp-1">
                      {job.title}
                    </h3>
                  </div>

                  {/* Status Toggle Badge */}
                  <button
                    type="button"
                    onClick={() => changeJobStatus(job.id, isActive ? 'Closed' : 'Active')}
                    className={`px-2.5 py-1 rounded-full text-xs font-bold border transition-colors ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                        : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                    }`}
                    title="Click to toggle status"
                  >
                    {isActive ? '● Active' : '○ Closed'}
                  </button>
                </div>

                {/* Specs */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  <span className="px-2 py-0.5 rounded bg-slate-100 font-medium">
                    {job.jobType}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 font-medium">
                    {job.workplaceType}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {job.location}
                  </span>
                </div>

                <div className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Compensation:</span>
                  <span>{job.stipendSalary}</span>
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1">
                  {(job.requiredSkills || []).map((sk, idx) => (
                    <span key={idx} className="text-[10px] bg-brand-50 text-brand-700 font-medium px-2 py-0.5 rounded border border-brand-100">
                      {sk}
                    </span>
                  ))}
                </div>

                {/* Applicant Count */}
                <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                  <Users className="w-4 h-4 text-brand-600" />
                  <span>
                    <strong className="text-slate-900">{job.applicantCount || 0}</strong> candidates applied
                  </span>
                  <span>•</span>
                  <span>Deadline: {job.deadline || 'Open'}</span>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectJobForApplicants(job.id)}
                  className="btn-primary py-1.5 px-3 text-xs"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>View Applicants ({job.applicantCount || 0})</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleEdit(job)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Edit listing"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteJobListing(job.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                    title="Delete listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Post/Edit Job Modal */}
      <JobPostModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        jobToEdit={jobToEdit}
      />
    </div>
  );
}
