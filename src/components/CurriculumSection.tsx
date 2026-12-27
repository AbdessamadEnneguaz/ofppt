import { ArrowUpRight } from 'lucide-react';
import { CHAPTERS, DOWNLOAD_URL, type GuideChapter } from '../utils/pooGuide';
import { ResilientImage } from './ResilientImage';

interface CurriculumSectionProps {
  selectedChapterId: string;
  onSelectChapter: (chapterId: string) => void;
}

export function CurriculumSection({ selectedChapterId, onSelectChapter }: CurriculumSectionProps) {
  const activeChapter: GuideChapter =
    CHAPTERS.find((chapter) => chapter.id === selectedChapterId) ?? CHAPTERS[0];

  return (
    <section id="programme" className="py-20 bg-[#070B14]/82 backdrop-blur-md border-y border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#93C5FD] mb-2">Sommaire détaillé</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white max-w-xl">
              Cinq chapitres construits pour vos TP et vos examens
            </h2>
          </div>
          <p className="text-sm text-[#CBD5E1] max-w-sm">
            Sélectionnez un module ci-dessous pour consulter ses notions clés et son exercice pratique tiré du PDF.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CHAPTERS.map((chapter, index) => {
            const isSelected = chapter.id === activeChapter.id;
            const isWide = index === 0 || index === 3;
            const isCapstone = index === CHAPTERS.length - 1;

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                aria-pressed={isSelected}
                className={`group text-left rounded-xl border transition-colors overflow-hidden flex ${
                  isCapstone
                    ? 'md:col-span-3 flex-col md:flex-row md:items-center md:justify-between'
                    : `${isWide ? 'md:col-span-2' : 'md:col-span-1'} flex-col justify-between`
                } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542] ${
                  isSelected
                    ? 'border-[#F5C542] bg-[#0F172A]/90'
                    : 'border-white/10 bg-[#0B1120]/75 hover:border-white/30'
                }`}
              >
                {chapter.imageSrc && (
                  <div className="w-full h-44 sm:h-48 overflow-hidden bg-[#0F172A]">
                    <ResilientImage
                      src={chapter.imageSrc}
                      alt={chapter.imageAlt ?? chapter.title}
                      fallbackTitle={chapter.title}
                      className="w-full h-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                )}

                <div className={`p-6 flex-1 flex flex-col ${isCapstone ? 'md:flex-row md:items-center md:justify-between md:gap-10 md:py-7 md:px-8' : ''}`}>
                  <div className={isCapstone ? 'max-w-2xl' : 'flex-1 flex flex-col'}>
                    <div className={`flex items-baseline gap-4 mb-3 ${isCapstone ? 'justify-start' : 'justify-between'}`}>
                      <span className="font-mono text-sm font-medium text-[#F5C542] tabular-nums">
                        {chapter.number}.
                      </span>
                      <span className="text-xs text-[#94A3B8] font-mono tabular-nums whitespace-nowrap">
                        {chapter.pages}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-white">
                      {chapter.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1] flex-1">
                      {chapter.summary}
                    </p>
                  </div>

                  <p className={`text-xs font-medium shrink-0 whitespace-nowrap ${isSelected ? 'text-[#F5C542]' : 'text-[#E2E8F0]'} ${isCapstone ? 'mt-5 md:mt-0' : 'mt-5'}`}>
                    {isSelected ? 'Chapitre affiché ci-dessous' : `${chapter.duration} · Voir le détail`}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="mt-10 pt-10 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#94A3B8] tabular-nums mb-2">
              Chapitre {activeChapter.number} <span aria-hidden="true">·</span> {activeChapter.pages} <span aria-hidden="true">·</span> {activeChapter.duration}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {activeChapter.title}
            </h3>
            <ul className="mt-5 space-y-3">
              {activeChapter.lessons.map((lesson, idx) => (
                <li key={lesson} className="flex items-baseline gap-3 text-sm sm:text-base text-[#E2E8F0]">
                  <span className="font-mono text-xs text-[#F5C542] tabular-nums shrink-0">
                    {activeChapter.number}.{idx + 1}
                  </span>
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l border-white/10">
            <p className="text-sm font-semibold text-white">Exercice extrait du chapitre</p>
            <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
              {activeChapter.exercisePrompt}
            </p>

            <p className="mt-5 text-sm font-semibold text-white">Objectif concret</p>
            <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
              {activeChapter.outcome}
            </p>

            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F5C542] hover:text-[#FDE047] underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              <span>Télécharger le corrigé complet dans le PDF</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
