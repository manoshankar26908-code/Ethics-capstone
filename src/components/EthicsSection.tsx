import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import {
  ETHICS_PRINCIPLES,
  ETHICS_QUIZ,
  ETHICS_SCENARIOS,
} from '../data/amdContent';
import { evaluateEthicsQuiz } from '../utils/amdLogic';

export function EthicsSection() {
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState<number>(0);
  const [scenarioChoices, setScenarioChoices] = useState<Record<string, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const activeScenario = ETHICS_SCENARIOS[selectedScenarioIdx] ?? ETHICS_SCENARIOS[0];
  const chosenOptionId = scenarioChoices[activeScenario.id];
  const chosenOption = activeScenario.options.find((opt) => opt.id === chosenOptionId);

  const quizEval = useMemo(
    () => evaluateEthicsQuiz(quizAnswers, ETHICS_QUIZ),
    [quizAnswers]
  );

  return (
    <section
      id="engineering-ethics"
      aria-labelledby="ethics-heading"
      className="py-16 sm:py-24 bg-slate-50 dark:bg-[#0B1626] border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#0E4D3B] dark:text-cyan-400">
            07. Professional Moral Duty
          </p>
          <h2
            id="ethics-heading"
            className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white"
          >
            Engineering Ethics in AMD Management
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Technical feasibility alone never guarantees ethical engineering. Guided by professional
            standards such as the ASCE Code of Ethics, engineers managing sulfate and heavy-metal
            removal uphold four non-negotiable moral pillars.
          </p>
        </div>

        {/* Four Core Ethical Principles */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ETHICS_PRINCIPLES.map((principle) => (
            <article
              key={principle.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1A2E]"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#0E4D3B] dark:text-cyan-400">
                  Principle {principle.number}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B192C] dark:text-white">
                  {principle.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#0E4D3B] dark:text-cyan-300">
                  {principle.coreDuty}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {principle.applicationToAmd}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Guiding Ethical Question
                </p>
                <p className="mt-1 text-xs italic leading-relaxed text-slate-700 dark:text-slate-200">
                  “{principle.engineeringQuestion}”
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Engineering Decision Scenarios */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D1A2E]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0B192C] dark:text-white">
                Interactive Engineering Decision Scenarios
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Evaluate real-world operational trade-offs and inspect how each choice aligns with
                professional engineering ethics.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Decision scenarios">
              {ETHICS_SCENARIOS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedScenarioIdx === idx}
                  onClick={() => setSelectedScenarioIdx(idx)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedScenarioIdx === idx
                      ? 'border-[#0E4D3B] bg-[#0E4D3B] text-white dark:border-cyan-500 dark:bg-cyan-600'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  Scenario 0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-display text-lg font-semibold text-[#0B192C] dark:text-white">
              {activeScenario.title}
            </h4>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {activeScenario.context}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3">
              {activeScenario.options.map((option) => {
                const isSelected = chosenOptionId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      setScenarioChoices((prev) => ({
                        ...prev,
                        [activeScenario.id]: option.id,
                      }))
                    }
                    className={`rounded-xl border p-4 text-left text-sm transition-colors ${
                      isSelected
                        ? 'border-[#0E4D3B] bg-emerald-50/70 text-[#0B192C] font-medium dark:border-cyan-500 dark:bg-cyan-950/50 dark:text-white'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#08111E] dark:text-slate-200 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {chosenOption && (
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#08111E]">
                <p
                  className={`text-xs font-semibold ${
                    chosenOption.ethicalRating === 'Aligned with Engineering Ethics'
                      ? 'text-[#0E4D3B] dark:text-emerald-400'
                      : chosenOption.ethicalRating === 'Ethically Unacceptable'
                      ? 'text-red-700 dark:text-red-400'
                      : 'text-amber-700 dark:text-amber-300'
                  }`}
                >
                  Ethical Assessment: {chosenOption.ethicalRating}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {chosenOption.analysis}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Engineering Ethics & AMD Knowledge Quiz */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D1A2E]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0B192C] dark:text-white">
                Engineering Ethics &amp; AMD Assessment Quiz
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Test your command of pyrite oxidation chemistry, historical remediation lessons,
                Indian environmental law, and ethical responsibility.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <div className="font-mono text-lg font-bold tabular-nums text-[#0E4D3B] dark:text-cyan-300">
                  {quizEval.correctCount} / {quizEval.totalQuestions}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {quizEval.answeredCount} answered
                </div>
              </div>
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Quiz</span>
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ETHICS_QUIZ.map((q, qIndex) => {
              const userChoice = quizAnswers[q.id];
              const hasAnswered = typeof userChoice === 'number';
              const isCorrect = hasAnswered && userChoice === q.correctIndex;

              return (
                <fieldset
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#08111E]"
                >
                  <legend className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    Question 0{qIndex + 1} · {q.principleTag}
                  </legend>
                  <p className="mt-2 text-sm font-semibold leading-snug text-[#0B192C] dark:text-white">
                    {q.question}
                  </p>

                  <div className="mt-3.5 space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const selected = userChoice === optIdx;
                      const showRight = hasAnswered && optIdx === q.correctIndex;
                      const showWrong = hasAnswered && selected && optIdx !== q.correctIndex;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          aria-pressed={selected}
                          className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${
                            showRight
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-100'
                              : showWrong
                              ? 'border-red-500 bg-red-50 text-red-950 font-medium dark:border-red-500 dark:bg-red-950/50 dark:text-red-100'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0D1A2E] dark:text-slate-200 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span>{opt}</span>
                          {showRight && (
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {showWrong && (
                            <XCircle
                              className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <p
                      className={`mt-3 text-xs leading-relaxed ${
                        isCorrect
                          ? 'text-emerald-800 dark:text-emerald-300'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <strong className="font-semibold">
                        {isCorrect ? 'Correct:' : 'Explanation:'}
                      </strong>{' '}
                      {q.explanation}
                    </p>
                  )}
                </fieldset>
              );
            })}
          </div>

          {quizEval.isComplete && (
            <div className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 sm:p-5 dark:border-emerald-800 dark:bg-emerald-950/35 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[#0E4D3B] dark:text-emerald-300">
                  Quiz Complete — {quizEval.readinessLabel}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  You answered {quizEval.correctCount} out of {quizEval.totalQuestions} questions
                  correctly ({quizEval.percentage}%).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="rounded-lg bg-[#0E4D3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A3B2D] dark:bg-cyan-600 dark:hover:bg-cyan-500 whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                Retake Quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
