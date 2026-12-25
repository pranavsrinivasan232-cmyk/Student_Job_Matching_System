import React, { useState, useEffect, useCallback } from 'react';
import Modal from '../common/Modal';
import CourseCompletionAward from './CourseCompletionAward';
import { useApp } from '../../context/AppContext';
import { Award, CheckCircle2, XCircle, Clock, ArrowRight, ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function QuizModal({ isOpen, onClose, assessment }) {
  const { completeAssessment, addToast, studentProfile } = useApp();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState(
    (assessment?.durationMinutes || 10) * 60
  );

  const questions = React.useMemo(() => assessment?.questions || [], [assessment]);

  const handleSubmitQuiz = useCallback(() => {
    if (!assessment || isSubmitted) return;
    setIsSubmitted(true);

    // Calculate score
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        correctCount += 1;
      }
    });

    const scorePct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
    const passed = scorePct >= (assessment.passingScorePercentage || 70);

    completeAssessment(assessment.id, scorePct, passed, assessment.badgeAwarded);

    if (passed) {
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 }
        });
      } catch {
        // Ignore confetti errors
      }
      addToast(`Congratulations! You passed with ${scorePct}% and earned the "${assessment.badgeAwarded}" badge!`, 'success');
    } else {
      addToast(`Assessment completed. Score: ${scorePct}%. You need ${assessment.passingScorePercentage}% to earn the verified badge.`, 'info');
    }
  }, [assessment, isSubmitted, questions, selectedAnswers, completeAssessment, addToast]);

  // Timer countdown
  useEffect(() => {
    if (!isOpen || isSubmitted) return;

    const timer = setInterval(() => {
      setTimeRemainingSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, isSubmitted]);

  // Auto-submit cleanly when timer reaches 0
  useEffect(() => {
    if (isOpen && !isSubmitted && timeRemainingSeconds === 0) {
      queueMicrotask(() => handleSubmitQuiz());
    }
  }, [isOpen, isSubmitted, timeRemainingSeconds, handleSubmitQuiz]);

  if (!assessment) return null;

  const currentQ = questions[currentQuestionIndex];

  const handleSelectOption = (optIndex) => {
    if (isSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: optIndex
    });
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTimeRemainingSeconds((assessment.durationMinutes || 10) * 60);
  };

  // Score details
  let correctCount = 0;
  if (isSubmitted) {
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) correctCount++;
    });
  }
  const finalScore = isSubmitted ? Math.round((correctCount / questions.length) * 100) : 0;
  const isPassed = finalScore >= (assessment.passingScorePercentage || 70);

  // Format timer
  const minutes = Math.floor(timeRemainingSeconds / 60);
  const seconds = timeRemainingSeconds % 60;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={assessment.title}
      subtitle={`Student Skill Certification • Passing: ${assessment.passingScorePercentage}%`}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-5">
        {!isSubmitted ? (
          <div>
            {/* Top Bar: Progress and Timer */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-700">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </span>
                <div className="w-32 h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-brand-600 transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 rounded-lg text-xs font-bold border border-amber-200">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Question Text */}
            <div className="py-4">
              <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                {currentQ.question}
              </h4>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === optIdx;

                return (
                  <div
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-brand-50 border-brand-500 shadow-subtle ring-1 ring-brand-500'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                          isSelected ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-slate-800">
                        {opt}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-5 border-t border-slate-100 mt-6">
              <button
                type="button"
                onClick={() => setCurrentQuestionIndex(prev => Math.max(prev - 1, 0))}
                disabled={currentQuestionIndex === 0}
                className="btn-secondary text-xs disabled:opacity-40"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-2">
                {currentQuestionIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentQuestionIndex(prev => Math.min(prev + 1, questions.length - 1))}
                    className="btn-primary text-xs"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    disabled={Object.keys(selectedAnswers).length === 0}
                    className="btn-primary text-xs bg-emerald-600 hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Submit & Grade Assessment</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Result View */
          <div className="space-y-6">
            {/* Score Banner */}
            <div
              className={`p-6 rounded-2xl border text-center space-y-2 ${
                isPassed
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50/80 border-amber-200 text-amber-900'
              }`}
            >
              <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center bg-white shadow-card">
                <Award className={`w-8 h-8 ${isPassed ? 'text-emerald-600' : 'text-amber-600'}`} />
              </div>

              <h4 className="text-xl font-extrabold">
                {isPassed ? 'Assessment Passed!' : 'Assessment Completed'}
              </h4>

              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl font-extrabold">{finalScore}%</span>
                <span className="text-xs font-semibold opacity-75">
                  ({correctCount} / {questions.length} Correct)
                </span>
              </div>

              {isPassed ? (
                <div className="bg-white/90 p-3 rounded-xl border border-emerald-200 max-w-sm mx-auto shadow-subtle mt-2">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-800">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>Badge Earned: {assessment.badgeAwarded}</span>
                  </div>
                  <p className="text-[11px] text-emerald-600 mt-0.5">
                    Verified and displayed on your student profile.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-amber-700 font-medium">
                  You need 70% to earn the verified badge. Review the explanations below and try again anytime!
                </p>
              )}
            </div>

            {/* Course Completion Award Showcase (shown after passing) */}
            {isPassed && (
              <CourseCompletionAward
                courseTitle={assessment.title}
                badgeTitle={assessment.badgeAwarded}
                recipientName={studentProfile?.fullName || 'SkillMatch Student'}
                scorePercentage={finalScore}
                defaultVariant="award"
              />
            )}

            {/* Answer Explanations Review */}
            <div>
              <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                Questions & Solution Breakdown
              </h5>
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {questions.map((q, idx) => {
                  const userAns = selectedAnswers[idx];
                  const isCorrect = userAns === q.correctAnswer;

                  return (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                        isCorrect
                          ? 'bg-emerald-50/40 border-emerald-200'
                          : 'bg-rose-50/40 border-rose-200'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-bold text-slate-900">
                            Q{idx + 1}: {q.question}
                          </p>
                          <p className="text-[11px] text-slate-600 mt-1">
                            Your answer: <strong className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                              {userAns !== undefined ? q.options[userAns] : 'Not answered'}
                            </strong>
                          </p>
                          {!isCorrect && (
                            <p className="text-[11px] text-emerald-700 font-semibold">
                              Correct answer: {q.options[q.correctAnswer]}
                            </p>
                          )}
                          <p className="text-[11px] text-slate-500 italic mt-1 bg-white/70 p-2 rounded border border-slate-100">
                            💡 {q.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={handleRestart}
                className="btn-secondary text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Quiz</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="btn-primary text-xs"
              >
                Close & Return
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
