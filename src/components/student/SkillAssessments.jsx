import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import QuizModal from './QuizModal';
import Modal from '../common/Modal';
import CourseCompletionAward from './CourseCompletionAward';
import {
  Award,
  CheckCircle2,
  Clock,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Atom,
  Terminal,
  Database,
  Coffee
} from 'lucide-react';

export default function SkillAssessments() {
  const { assessments, studentProfile } = useApp();
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [viewingAward, setViewingAward] = useState(null);

  const earnedBadges = studentProfile.earnedBadges || [];
  const completedCourses = studentProfile.completedCourses || {};

  const getAssessmentIcon = (id) => {
    switch (id) {
      case 'asmt-react':
        return <Atom className="w-6 h-6 text-cyan-600" />;
      case 'asmt-python':
        return <Terminal className="w-6 h-6 text-amber-600" />;
      case 'asmt-sql':
        return <Database className="w-6 h-6 text-blue-600" />;
      case 'asmt-java':
        return <Coffee className="w-6 h-6 text-rose-600" />;
      default:
        return <BookOpen className="w-6 h-6 text-brand-600" />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Skill Assessments & Verifications
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Demonstrate your technical competence to recruiters through standardized Student Skill and Job Matching System quizzes and earn verified badges.
          </p>
        </div>

        {/* Badges count pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-50 border border-brand-200 text-brand-800 text-xs font-bold">
          <Award className="w-4 h-4 text-brand-600" />
          <span>{earnedBadges.length} Verified Badges Earned</span>
        </div>
      </div>

      {/* Earned Badges Showcase */}
      {earnedBadges.length > 0 && (
        <div className="bg-gradient-to-r from-brand-900 via-navy-900 to-slate-900 rounded-2xl p-5 text-white shadow-elevated">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-5 h-5 text-brand-400" />
            <h3 className="text-sm font-bold tracking-tight">
              Your Verified Skill Badges
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {earnedBadges.map((badge, idx) => {
              const matchedCourse = assessments.find((a) => a.badgeAwarded === badge);
              const record = completedCourses[badge];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setViewingAward({
                      courseTitle: matchedCourse?.title || badge,
                      badgeTitle: badge,
                      scorePercentage: record?.scorePercentage ?? 90,
                      completionDate: record?.completedAt,
                    })
                  }
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs font-bold text-white shadow-sm transition-all cursor-pointer"
                  title="Click to view your completion award & certificate"
                >
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>{badge}</span>
                  <span className="text-[10px] text-emerald-300 font-normal">✓ View Award</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Assessment Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {assessments.map((assessment) => {
          const isPassed = earnedBadges.includes(assessment.badgeAwarded);

          return (
            <div
              key={assessment.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-card hover:shadow-elevated transition-all p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Header row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                      {getAssessmentIcon(assessment.id)}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">
                        {assessment.title}
                      </h3>
                      <span className="text-xs text-slate-500 font-medium">
                        {assessment.category}
                      </span>
                    </div>
                  </div>

                  {isPassed && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Certified</span>
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {assessment.description}
                </p>

                {/* Specs */}
                <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{assessment.durationMinutes} Minutes</span>
                  </div>
                  <div>•</div>
                  <div>{assessment.questions.length} Multiple Choice Questions</div>
                  <div>•</div>
                  <div>Passing: {assessment.passingScorePercentage}%</div>
                </div>

                {/* Awarded Badge Preview */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2 text-xs">
                  <Award className="w-4 h-4 text-brand-600 shrink-0" />
                  <span className="text-slate-700 font-medium truncate">
                    Award: <strong className="text-slate-900">{assessment.badgeAwarded}</strong>
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-400 font-medium">
                  Untimed practice & instant grading
                </span>
                <div className="flex items-center gap-2">
                  {isPassed && (
                    <button
                      type="button"
                      onClick={() => {
                        const record = completedCourses[assessment.badgeAwarded];
                        setViewingAward({
                          courseTitle: assessment.title,
                          badgeTitle: assessment.badgeAwarded,
                          scorePercentage: record?.scorePercentage ?? 90,
                          completionDate: record?.completedAt,
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition-colors cursor-pointer"
                    >
                      <Award className="w-3.5 h-3.5 text-amber-600" />
                      <span>View Award</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedAssessment(assessment)}
                    className={isPassed ? "btn-secondary text-xs py-1.5" : "btn-primary text-xs py-1.5"}
                  >
                    <span>{isPassed ? 'Retake Assessment' : 'Start Assessment'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quiz Modal */}
      {selectedAssessment && (
        <QuizModal
          isOpen={Boolean(selectedAssessment)}
          onClose={() => setSelectedAssessment(null)}
          assessment={selectedAssessment}
        />
      )}

      {/* Earned Course Completion Award Modal */}
      {viewingAward && (
        <Modal
          isOpen={Boolean(viewingAward)}
          onClose={() => setViewingAward(null)}
          title="Course Completion Award"
          subtitle={`Verified Credential • ${viewingAward.courseTitle}`}
          maxWidth="max-w-2xl"
        >
          <CourseCompletionAward
            courseTitle={viewingAward.courseTitle}
            badgeTitle={viewingAward.badgeTitle}
            recipientName={studentProfile?.fullName || 'SkillMatch Student'}
            scorePercentage={viewingAward.scorePercentage}
            completionDate={viewingAward.completionDate}
            defaultVariant="award"
          />
        </Modal>
      )}
    </div>
  );
}
