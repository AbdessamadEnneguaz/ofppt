import { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import {
  DOWNLOAD_URL,
  QUIZ_QUESTIONS,
  calculateQuizResult,
  getChaptersByIds,
} from '../utils/pooGuide';

interface QuizAndDownloadSectionProps {
  onJumpToChapter: (chapterId: string) => void;
}

export function QuizAndDownloadSection({ onJumpToChapter }: QuizAndDownloadSectionProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedForCurrent = answers[currentQuestion.id];
  const answeredCount = Object.keys(answers).length;
  const quizResult = showResult ? calculateQuizResult(answers) : null;
  const recommendedChapters = quizResult ? getChaptersByIds(quizResult.recommendedChapterIds) : [];

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleNext = () => {
    if (!selectedForCurrent) return;
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowResult(false);
  };

  return (
    <section id="quiz" className="py-20 bg-[#070B14]/82 backdrop-blur-md border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#93C5FD] mb-2">Test rapide (3 questions)</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Par quel chapitre commencer votre lecture ?
            </h2>

            {!showResult ? (
              <div className="mt-8 bg-[#0B1120]/85 border border-white/12 rounded-xl p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 text-xs font-mono text-[#94A3B8] tabular-nums mb-5">
                  <span>
                    Question {currentIndex + 1} sur {QUIZ_QUESTIONS.length}
                  </span>
                  <span>
                    {answeredCount}/{QUIZ_QUESTIONS.length} répondue(s)
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white leading-snug">
                  {currentQuestion.prompt}
                </h3>

                <fieldset className="mt-6 space-y-3">
                  <legend className="sr-only">{currentQuestion.prompt}</legend>
                  {currentQuestion.options.map((option) => {
                    const isChecked = selectedForCurrent === option.id;
                    return (
                      <label
                        key={option.id}
                        className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                          isChecked
                            ? 'border-[#F5C542] bg-[#F5C542]/10 text-white'
                            : 'border-white/10 bg-[#050811]/60 text-[#E2E8F0] hover:border-white/25'
                        }`}
                      >
                        <input
                          type="radio"
                          name={currentQuestion.id}
                          value={option.id}
                          checked={isChecked}
                          onChange={() => handleSelectOption(option.id)}
                          className="mt-1 h-4 w-4 accent-[#F5C542] shrink-0"
                        />
                        <span className="text-sm sm:text-base leading-relaxed">{option.label}</span>
                      </label>
                    );
                  })}
                </fieldset>

                {selectedForCurrent && (
                  <p className="mt-5 text-sm text-[#CBD5E1] leading-relaxed">
                    <strong className="font-semibold text-white">
                      {selectedForCurrent === currentQuestion.correctOptionId
                        ? 'Bonne réponse. '
                        : 'À revoir dans le guide. '}
                    </strong>
                    {currentQuestion.explanation}
                  </p>
                )}

                <div className="mt-7 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                    className="text-sm font-medium text-[#CBD5E1] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    Précédent
                  </button>

                  <button
                    type="button"
                    disabled={!selectedForCurrent}
                    onClick={handleNext}
                    className="px-5 py-2.5 text-sm font-semibold text-[#0F172A] bg-[#F5C542] hover:bg-[#E0AE24] disabled:bg-white/15 disabled:text-white/40 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
                  >
                    {currentIndex < QUIZ_QUESTIONS.length - 1 ? 'Question suivante' : 'Voir mon résultat'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-8 bg-[#0B1120]/85 border border-white/12 rounded-xl p-6 sm:p-8" aria-live="polite">
                <p className="font-mono text-sm text-[#F5C542] tabular-nums">
                  Score : {quizResult?.score} / {quizResult?.total}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {quizResult?.levelLabel}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                  {quizResult?.recommendation}
                </p>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="text-sm font-semibold text-white mb-3">
                    Chapitres conseillés dans le PDF
                  </p>
                  <ul className="space-y-2">
                    {recommendedChapters.map((chapter) => (
                      <li key={chapter.id}>
                        <button
                          type="button"
                          onClick={() => onJumpToChapter(chapter.id)}
                          className="text-left text-sm font-medium text-[#F5C542] hover:text-[#FDE047] underline underline-offset-4 transition-colors"
                        >
                          {chapter.number}. {chapter.title} ({chapter.pages})
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Recommencer le quiz</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <aside id="telecharger" className="lg:col-span-5 bg-[#0B1120]/90 border border-white/12 rounded-xl p-6 sm:p-8">
            <p className="text-sm font-medium text-[#93C5FD]">Fiche du document</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
              Guide Complet POO (PDF)
            </h3>

            <dl className="mt-6 divide-y divide-white/10 text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Longueur</dt>
                <dd className="font-mono font-medium text-white tabular-nums">148 pages</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Exercices corrigés</dt>
                <dd className="font-mono font-medium text-white tabular-nums">25 cas pratiques</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Schémas inclus</dt>
                <dd className="font-mono font-medium text-white tabular-nums">42 diagrammes UML</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Langages</dt>
                <dd className="font-medium text-white">Java, Python, PHP 8</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Format</dt>
                <dd className="font-medium text-white">PDF A4 · Lecture &amp; impression</dd>
              </div>
            </dl>

            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-[#0F172A] bg-[#F5C542] hover:bg-[#E0AE24] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
            >
              <span>Télécharger maintenant</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <p className="mt-4 text-xs leading-relaxed text-[#94A3B8]">
              Redirection vers le lien officiel du guide (<span className="font-mono text-[#CBD5E1]">installyourfiles.com</span>). Une brève étape de vérification partenaire peut être demandée avant l’accès au PDF.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
