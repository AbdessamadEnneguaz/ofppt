import { DOWNLOAD_URL } from '../utils/pooGuide';

export function Footer() {
  return (
    <footer className="bg-[#040710]/92 backdrop-blur-md border-t border-white/10 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-bold text-white">Atelier POO</p>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Ressource pédagogique sur la Programmation Orientée Objet · Java, Python &amp; PHP 8
          </p>
        </div>

        <nav aria-label="Liens de pied de page" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#CBD5E1]">
          <a href="#programme" className="hover:text-white transition-colors whitespace-nowrap">
            Programme
          </a>
          <a href="#exemples" className="hover:text-white transition-colors whitespace-nowrap">
            Exemples
          </a>
          <a href="#quiz" className="hover:text-white transition-colors whitespace-nowrap">
            Quiz
          </a>
          <a href="#questions" className="hover:text-white transition-colors whitespace-nowrap">
            Questions
          </a>
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#F5C542] hover:text-[#FDE047] transition-colors whitespace-nowrap"
          >
            Télécharger
          </a>
        </nav>
      </div>
    </footer>
  );
}
