import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { DOWNLOAD_URL, GUIDE_STATS } from '../utils/pooGuide';

export function HeroSection() {
  return (
    <section id="top" className="pt-16 pb-16 lg:pt-28 lg:pb-24 min-h-[calc(100vh-4rem)] flex flex-col justify-between">
      <div className="max-w-6xl mx-auto px-6 w-full flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#93C5FD] mb-5 tracking-[0.01em]">
              Édition PDF 2026 <span aria-hidden="true">·</span> Java, Python &amp; PHP 8 <span aria-hidden="true">·</span> Format A4 imprimable
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-white max-w-2xl drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]">
              Maîtrisez la Programmation Orientée Objet sans zone d’ombre
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-[#E2E8F0] max-w-[56ch] drop-shadow-[0_1px_10px_rgba(0,0,0,0.6)]">
              Un manuel clair et progressif conçu pour les étudiants et développeurs francophones : passez des classes aux principes SOLID avec des schémas UML lisibles, du code commenté et 25 exercices corrigés.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-[#0F172A] bg-[#F5C542] hover:bg-[#E0AE24] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
              >
                <span>Télécharger le guide PDF</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#programme"
                className="inline-flex items-center justify-center gap-2 px-0 sm:px-3 py-3.5 text-base font-medium text-white hover:text-[#F5C542] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542] rounded-lg"
              >
                <span>Voir le sommaire</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#CBD5E1] max-w-lg">
              Le lien ouvre notre page partenaire de vérification (installyourfiles.com) pour accéder immédiatement au fichier PDF complet.
            </p>
          </div>

          <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
        </div>

        <div className="mt-16 pt-8 border-t border-white/15 bg-[#050811]/45 backdrop-blur-sm rounded-xl px-6 pb-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {GUIDE_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-white tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-[#CBD5E1]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
