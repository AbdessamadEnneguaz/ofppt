import { useState } from 'react';
import { CurriculumSection } from './components/CurriculumSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InteractiveCodePreview } from './components/InteractiveCodePreview';
import { QuizAndDownloadSection } from './components/QuizAndDownloadSection';

export default function App() {
  const [selectedChapterId, setSelectedChapterId] = useState('classes-objets');

  const handleJumpToChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    const section = document.getElementById('programme');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#050811] text-[#F8FAFC] overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          src="/assets/aistudio/PixelDrop-1080p-e1_AfqPShyfBctF6Ot32zu6BegqCjL03JVU9-IRbIVJUJX33kDL_2J-_090bdd7f.jpg"
          alt=""
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050811]/60 via-[#050811]/45 to-[#050811]/88" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050811]/88 via-[#050811]/35 to-[#050811]/30" />
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <CurriculumSection
            selectedChapterId={selectedChapterId}
            onSelectChapter={setSelectedChapterId}
          />
          <InteractiveCodePreview />
          <QuizAndDownloadSection onJumpToChapter={handleJumpToChapter} />
          <FaqSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
