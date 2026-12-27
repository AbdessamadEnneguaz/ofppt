import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  LANGUAGE_LABELS,
  PILLAR_LABELS,
  getCodeExampleByPillar,
  type PillarKey,
  type ProgrammingLanguage,
} from '../utils/pooGuide';

const PILLARS: PillarKey[] = ['encapsulation', 'heritage', 'polymorphisme', 'abstraction'];
const LANGUAGES: ProgrammingLanguage[] = ['java', 'python', 'php'];

export function InteractiveCodePreview() {
  const [selectedPillar, setSelectedPillar] = useState<PillarKey>('polymorphisme');
  const [selectedLanguage, setSelectedLanguage] = useState<ProgrammingLanguage>('java');
  const [copied, setCopied] = useState(false);

  const example = getCodeExampleByPillar(selectedPillar);
  const snippet = example.snippets[selectedLanguage];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = snippet.code;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section id="exemples" className="py-20 bg-[#040710]/80 backdrop-blur-sm text-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#93C5FD] mb-2">Extrait interactif du PDF</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Les quatre piliers comparés dans trois langages
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              Testez directement la pédagogie du guide : la même architecture métier traduite côte à côte en Java, Python et PHP 8.
            </p>

            <div
              role="tablist"
              aria-label="Choisir un pilier de la programmation orientée objet"
              className="mt-8 flex flex-col divide-y divide-white/10 border-y border-white/10"
            >
              {PILLARS.map((pillar, idx) => {
                const isActive = pillar === selectedPillar;
                return (
                  <button
                    key={pillar}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedPillar(pillar);
                      setCopied(false);
                    }}
                    className={`py-4 px-2 text-left flex items-baseline justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F5C542] ${
                      isActive ? 'text-white' : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className={`font-mono text-xs tabular-nums ${isActive ? 'text-[#F5C542]' : 'text-[#60A5FA]'}`}>
                        0{idx + 1}
                      </span>
                      <span className="font-display text-lg font-semibold">
                        {PILLAR_LABELS[pillar]}
                      </span>
                    </span>
                    <span className={`text-xs font-medium shrink-0 ${isActive ? 'text-[#F5C542]' : ''}`}>
                      {isActive ? 'Affiché' : 'Voir'}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#CBD5E1]">
              {example.conceptSummary}
            </p>
            <p className="mt-2 font-mono text-xs text-[#94A3B8] tabular-nums">
              {example.takeaway}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl bg-[#02050C]/92 border border-white/12 overflow-hidden">
              <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Choisir un langage de programmation"
                  className="flex items-center gap-1 p-1 rounded-lg bg-[#0B1120]"
                >
                  {LANGUAGES.map((lang) => {
                    const isActive = lang === selectedLanguage;
                    return (
                      <button
                        key={lang}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => {
                          setSelectedLanguage(lang);
                          setCopied(false);
                        }}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542] ${
                          isActive
                            ? 'bg-[#F5C542] text-[#0F172A]'
                            : 'text-[#CBD5E1] hover:text-white'
                        }`}
                      >
                        {LANGUAGE_LABELS[lang]}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#94A3B8] hidden sm:inline">
                    {snippet.filename}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copier le code affiché"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#E2E8F0] hover:text-white bg-[#0B1120] hover:bg-[#1E293B] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#F5C542]" aria-hidden="true" />
                        <span>Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copier</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="px-5 pt-4 pb-1">
                <h3 className="text-sm font-semibold text-white">{example.title}</h3>
              </div>

              <pre className="p-5 pt-3 text-[13px] leading-6 overflow-x-auto text-[#E2E8F0] font-mono tabular-nums">
                <code>{snippet.code}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
