import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { QUIZ_RECOMMENDATIONS, QUIZ_STEPS } from '../constants/gymData';
import { MagneticButton } from './MotionPrimitives';

export default function GoalQuiz({ onBookTrial }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    goal: null,
    level: null,
    days: null,
  });

  const selectGoal = (goalId) => {
    setAnswers((prev) => ({ ...prev, goal: goalId }));
    setStep(2);
  };

  const selectLevel = (levelId) => {
    setAnswers((prev) => ({ ...prev, level: levelId }));
    setStep(3);
  };

  const selectDays = (daysId) => {
    setAnswers((prev) => ({ ...prev, days: daysId }));
    setStep(4);
  };

  const resetQuiz = () => {
    setAnswers({ goal: null, level: null, days: null });
    setStep(1);
  };

  const result = QUIZ_RECOMMENDATIONS[answers.goal || 'fat_loss'];
  const selectedGoalObj = QUIZ_STEPS.goals.find((g) => g.id === answers.goal);
  const selectedLevelObj = QUIZ_STEPS.levels.find((l) => l.id === answers.level);
  const selectedDaysObj = QUIZ_STEPS.days.find((d) => d.id === answers.days);

  return (
    <section id="quiz" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#08080A] relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
              Interactive Assessment
            </p>
            <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
              FIND YOUR <span className="text-orange-500">PLAN</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Answer three quick questions to match with the right training split, coach, and trial roadmap.
          </p>
        </div>

        {/* Quiz Card */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 sm:p-10 shadow-2xl">
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
            <div className="flex items-center gap-3 text-sm">
              {[1, 2, 3].map((num) => {
                const active = step === num;
                const done = step > num;
                return (
                  <div key={num} className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-colors ${
                        done
                          ? 'bg-orange-500 text-zinc-950'
                          : active
                          ? 'border-2 border-orange-500 text-orange-400 bg-orange-500/10'
                          : 'border border-white/15 text-zinc-500'
                      }`}
                    >
                      {done ? '✓' : num}
                    </span>
                    <span className={`hidden sm:inline ${active || done ? 'text-zinc-200' : 'text-zinc-500'}`}>
                      {num === 1 ? 'Goal' : num === 2 ? 'Experience' : 'Schedule'}
                    </span>
                    {num < 3 && <span className="text-zinc-700 mx-1">/</span>}
                  </div>
                );
              })}
            </div>

            {step > 1 && (
              <div className="flex items-center gap-3">
                {step < 4 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-orange-400 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Restart
                </button>
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6">
                  1. What is your primary training goal right now?
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {QUIZ_STEPS.goals.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectGoal(opt.id)}
                      className={`text-left p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                        answers.goal === opt.id
                          ? 'border-orange-500 bg-orange-500/15'
                          : 'border-white/10 bg-zinc-900/60 hover:border-orange-500/50 hover:bg-zinc-900'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-lg text-white">{opt.title}</span>
                        <ArrowRight className="w-4 h-4 text-orange-400" aria-hidden="true" />
                      </div>
                      <p className="text-sm text-zinc-400 mt-1.5">{opt.subtitle}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6">
                  2. What is your current lifting experience?
                </h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  {QUIZ_STEPS.levels.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectLevel(opt.id)}
                      className={`text-left p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                        answers.level === opt.id
                          ? 'border-orange-500 bg-orange-500/15'
                          : 'border-white/10 bg-zinc-900/60 hover:border-orange-500/50 hover:bg-zinc-900'
                      }`}
                    >
                      <span className="font-semibold text-lg text-white block">{opt.title}</span>
                      <p className="text-sm text-zinc-400 mt-2">{opt.subtitle}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6">
                  3. How many days per week can you realistically commit?
                </h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  {QUIZ_STEPS.days.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectDays(opt.id)}
                      className={`text-left p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                        answers.days === opt.id
                          ? 'border-orange-500 bg-orange-500/15'
                          : 'border-white/10 bg-zinc-900/60 hover:border-orange-500/50 hover:bg-zinc-900'
                      }`}
                    >
                      <span className="font-semibold text-lg text-white block">{opt.title}</span>
                      <p className="text-sm text-zinc-400 mt-2">{opt.subtitle}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-orange-500/40 bg-gradient-to-br from-orange-500/10 via-zinc-900/90 to-amber-500/10 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-2 text-orange-400 text-sm font-semibold">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    Your Personalized Power House Match
                  </div>
                  <div className="text-xs text-zinc-400">
                    {selectedGoalObj?.title} · {selectedLevelObj?.title} · {selectedDaysObj?.title}
                  </div>
                </div>

                <h3 className="font-display text-3xl sm:text-5xl text-white tracking-wide">
                  {result.planName}
                </h3>
                <p className="text-zinc-300 mt-3 max-w-2xl leading-relaxed">{result.summary}</p>

                <div className="grid sm:grid-cols-3 gap-4 my-6 pt-5 border-t border-white/10">
                  <div>
                    <p className="text-xs text-zinc-400">Recommended Tier</p>
                    <p className="text-sm font-semibold text-amber-300 mt-1">{result.recommendedTier}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400">Weekly Split</p>
                    <p className="text-sm font-semibold text-white mt-1">{result.split}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400">Lead Coach Match</p>
                    <p className="text-sm font-semibold text-white mt-1">{result.coachMatch}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton
                    onClick={() =>
                      onBookTrial({
                        source: 'Goal Quiz',
                        goal: `${selectedGoalObj?.title || 'Fitness'} — ${result.planName}`,
                        notes: `Level: ${selectedLevelObj?.title}, Frequency: ${selectedDaysObj?.title}, Recommended: ${result.recommendedTier}`,
                      })
                    }
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-bold text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Book Free Trial
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="px-5 py-3.5 rounded-xl border border-white/15 text-sm font-medium text-zinc-200 hover:bg-white/5 transition-colors"
                  >
                    Retake Quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
