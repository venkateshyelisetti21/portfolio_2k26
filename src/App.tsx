import { GlobalLoading } from './components/GlobalLoading';
import { MouseGlow } from './components/MouseGlow';
import { FloatingDock } from './components/FloatingDock';
import { CommandPalette } from './components/CommandPalette';
import { ScrollProgress } from './components/ScrollProgress';
import { RecruiterQuickView } from './components/RecruiterQuickView';

import { Hero } from './sections/Hero';
import { EngineeringMetrics } from './sections/EngineeringMetrics';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { SystemDesign } from './sections/SystemDesign';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { DSA } from './sections/DSA';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';

function App() {
  return (
    <div className="bg-background min-h-screen text-text font-sans">
      <GlobalLoading />
      <MouseGlow />
      <ScrollProgress />
      <CommandPalette />
      
      <main>
        <Hero />
        <EngineeringMetrics />
        <About />
        <Experience />
        <SystemDesign />
        <Skills />
        <Projects />
        <DSA />
        <Education />
        <Contact />
      </main>

      <FloatingDock />
      <RecruiterQuickView />
    </div>
  );
}

export default App;
