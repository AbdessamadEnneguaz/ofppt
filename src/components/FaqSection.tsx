import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { DOWNLOAD_URL, FAQ_ITEMS } from '../utils/pooGuide';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="questions" className="py-20 bg-[#050811]/86 backdrop-blur-md border-t border-white/10">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-sm font-medium text-[#93C5FD] mb-2">Questions fréquentes</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Tout savoir avant de télécharger
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F5C542]"
                >
                  <span className="font-display text-lg font-semibold text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#94A3B8] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div id={`${item.id}-panel`} className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-16 pt-12 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-white">
              Prêt à réviser la POO sur de bonnes bases ?
            </h3>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              148 pages, 42 schémas UML et 25 exercices corrigés en un seul fichier PDF.
            </p>
          </div>
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-[#0F172A] bg-[#F5C542] hover:bg-[#E0AE24] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
          >
            <span>Accéder au PDF</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
