import React, { useState } from 'react';
import Modal from './Modal';
import { Cpu, Database, ShieldCheck } from 'lucide-react';

export default function VivaGuideModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="STUDENT SKILL AND JOB MATCHING SYSTEM - Evaluation & Viva Guide"
      subtitle="Complete project documentation, matching algorithm formula, database design, and examiner Q&A"
      maxWidth="max-w-4xl"
    >
      <div className="space-y-5">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-2.5 px-3 text-xs sm:text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-brand-600 text-brand-600 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Project Overview & Architecture
          </button>
          <button
            onClick={() => setActiveTab('algorithm')}
            className={`pb-2.5 px-3 text-xs sm:text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'algorithm'
                ? 'border-brand-600 text-brand-600 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Matching Algorithm Formula
          </button>
          <button
            onClick={() => setActiveTab('database')}
            className={`pb-2.5 px-3 text-xs sm:text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'database'
                ? 'border-brand-600 text-brand-600 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Database & Schema (ERD)
          </button>
          <button
            onClick={() => setActiveTab('viva')}
            className={`pb-2.5 px-3 text-xs sm:text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'viva'
                ? 'border-brand-600 text-brand-600 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Viva Examiner Q&A
          </button>
        </div>

        {/* TAB 1: OVERVIEW & ARCHITECTURE */}
        {activeTab === 'overview' && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-700">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-1">Project Title</h4>
              <p className="text-slate-600">STUDENT SKILL AND JOB MATCHING SYSTEM</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center gap-2 font-semibold text-slate-900 mb-2">
                  <Cpu className="w-4 h-4 text-brand-600" />
                  <span>Frontend Architecture</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-600 text-xs">
                  <li>React.js with Vite 6 build tool for fast HMR</li>
                  <li>Tailwind CSS v3.4 design system with bespoke navy & brand palette</li>
                  <li>Lucide React iconography & Recharts for interactive analytics</li>
                  <li>React Hook Form & Zod schema validation</li>
                </ul>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center gap-2 font-semibold text-slate-900 mb-2">
                  <Database className="w-4 h-4 text-emerald-600" />
                  <span>Backend & Storage Architecture</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-600 text-xs">
                  <li>Supabase PostgreSQL cloud database</li>
                  <li>Supabase Auth with Row Level Security (RLS) policies</li>
                  <li>Client-side Tokenizer & NLP Skill Parser with alias resolution</li>
                  <li>Dual-Mode Architecture: Live Cloud DB + Offline Demo Persistence</li>
                </ul>
              </div>
            </div>

            <div className="bg-brand-50/60 p-4 rounded-xl border border-brand-200">
              <h4 className="font-semibold text-brand-900 mb-1 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-600" />
                Three-Tier Role-Based Access Control (RBAC)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2 text-xs">
                <div className="bg-white p-2.5 rounded-lg border border-brand-100">
                  <span className="font-bold text-slate-900">1. Student</span>
                  <p className="text-slate-500 mt-1">Profile builder, resume parser, job matching, assessments, applications tracker.</p>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-brand-100">
                  <span className="font-bold text-slate-900">2. Employer</span>
                  <p className="text-slate-500 mt-1">Post job/internship listings, candidate ranking by match %, status updates with notes.</p>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-brand-100">
                  <span className="font-bold text-slate-900">3. Admin</span>
                  <p className="text-slate-500 mt-1">Placement analytics charts, user moderation, job moderation, skill catalogue taxonomy.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MATCHING ALGORITHM FORMULA */}
        {activeTab === 'algorithm' && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-700">
            <div className="bg-slate-900 text-white p-4 rounded-xl font-mono text-xs">
              <p className="text-brand-300 font-bold mb-2">// Multi-Factor Compatibility Formula</p>
              <p>Match Score = (W_skills × S_skills) + (W_projects × S_projects) + (W_academic × S_academic) + (W_preference × S_preference)</p>
              <div className="mt-3 text-slate-400 space-y-1">
                <p>• W_skills = 0.50 (50 Points Max)</p>
                <p>• W_projects = 0.20 (20 Points Max)</p>
                <p>• W_academic = 0.15 (15 Points Max)</p>
                <p>• W_preference = 0.15 (15 Points Max)</p>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <h5 className="font-bold text-slate-900">1. Technical Skill Overlap (50%)</h5>
                <p className="text-xs text-slate-600 mt-1">
                  Computes intersection of required skills against candidate skills. Incorporates proficiency levels: Beginner (0.85x), Intermediate (1.0x), and Advanced (1.15x). Candidates who pass the in-platform verified assessment receive an additional 10% bonus for that skill.
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <h5 className="font-bold text-slate-900">2. Practical Project Portfolio (20%)</h5>
                <p className="text-xs text-slate-600 mt-1">
                  Evaluates hands-on project count and scans project technology tags for direct alignment with the job's stack.
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <h5 className="font-bold text-slate-900">3. Academic & Eligibility Fit (15%)</h5>
                <p className="text-xs text-slate-600 mt-1">
                  Evaluates minimum CGPA threshold, department eligibility (Degree / Diploma in CSE / IT / BCA / B.Tech), and graduation year cohort.
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <h5 className="font-bold text-slate-900">4. Location & Work Mode Fit (15%)</h5>
                <p className="text-xs text-slate-600 mt-1">
                  Evaluates workplace preference (Remote, Hybrid, On-site) and preferred city alignment.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DATABASE & SCHEMA */}
        {activeTab === 'database' && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-700">
            <p className="text-slate-600">
              The database is built on PostgreSQL with Row Level Security (RLS) enabled on all 12 tables. The full DDL script is located in <code className="px-1.5 py-0.5 bg-slate-100 rounded text-brand-600 font-mono">supabase_schema.sql</code>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900">profiles & auth</span>
                <p className="text-slate-500 mt-1">UUID primary key referencing auth.users, role ('student', 'employer', 'admin'), email, name, avatar, account status.</p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900">students</span>
                <p className="text-slate-500 mt-1">College, department, qualification, graduation_year, cgpa, bio, links, resume_url, preferences.</p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900">employers</span>
                <p className="text-slate-500 mt-1">Company name, website, industry, headquarters, company size, verification status.</p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900">jobs & job_skills</span>
                <p className="text-slate-500 mt-1">Title, department, required_skills[], preferred_skills[], stipend/salary, location, workplace type, deadline, applicant count.</p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900">applications</span>
                <p className="text-slate-500 mt-1">Foreign keys to student & job, match_percentage, status (Applied, Shortlisted, Interviewing, Accepted, Rejected), employer feedback note.</p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900">audit_logs & skills</span>
                <p className="text-slate-500 mt-1">Master taxonomy catalogue with normalized aliases, and administrative action logs for security compliance.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: VIVA EXAMINER Q&A */}
        {activeTab === 'viva' && (
          <div className="space-y-3 text-xs sm:text-sm text-slate-700">
            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <h5 className="font-bold text-slate-900">Q1: What is the main objective of this project?</h5>
              <p className="text-xs text-slate-600 mt-1">
                <strong>Answer:</strong> To bridge the gap between academic institutions and tech companies by providing automated, intelligent matching based on verified skills, projects, and resume extraction—eliminating manual screening bottlenecks.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <h5 className="font-bold text-slate-900">Q2: How does your resume parser detect skills?</h5>
              <p className="text-xs text-slate-600 mt-1">
                <strong>Answer:</strong> It uses boundary-safe tokenization and regex matching against an alias-aware skill taxonomy (e.g. mapping "ReactJS", "React.js", "JS" to their canonical names), then presents detected skills in a confirmation UI before persisting to the database.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <h5 className="font-bold text-slate-900">Q3: How do you prevent unauthorized role escalation?</h5>
              <p className="text-xs text-slate-600 mt-1">
                <strong>Answer:</strong> Roles are enforced via Supabase PostgreSQL Row Level Security (RLS) policies and security-definer helper functions (<code className="font-mono bg-slate-100 px-1 text-slate-800">is_admin()</code>) on the database server, not purely client-side hidden components.
              </p>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <h5 className="font-bold text-slate-900">Q4: What makes this superior to standard job boards?</h5>
              <p className="text-xs text-slate-600 mt-1">
                <strong>Answer:</strong> It provides transparent match scores, pinpoints the candidate's exact skill gaps, recommends targeted learning resources, and verifies skills through timed interactive assessments.
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <span className="text-xs text-slate-500 font-medium">
            Student Skill and Job Matching System
          </span>
          <button
            type="button"
            onClick={onClose}
            className="btn-primary"
          >
            Got it, Back to App
          </button>
        </div>
      </div>
    </Modal>
  );
}
