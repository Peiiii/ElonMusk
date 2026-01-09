
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HomeView from './components/HomeView';
import AlgorithmView from './components/AlgorithmView';
import MentorChat from './components/MentorChat';
import WisdomArchive from './components/WisdomArchive';
import MindsetRefactor from './components/MindsetRefactor';
import FirstPrinciplesView from './components/FirstPrinciplesView';
import HighAgencyView from './components/HighAgencyView';
import { Section } from './types';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>(Section.HOME);

  // 监听导航变化，处理自动置顶
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSection]);

  const renderContent = () => {
    const handleBack = () => setCurrentSection(Section.HOME);

    switch (currentSection) {
      case Section.HOME: 
        return <HomeView onNavigate={setCurrentSection} />;
      case Section.WISDOM: 
        return <WisdomArchive />;
      case Section.REFACTOR: 
        return <MindsetRefactor />;
      case Section.ALGORITHM: 
        return <AlgorithmView onBack={handleBack} />;
      case Section.SOLVER: 
        return <MentorChat />;
      case Section.FIRST_PRINCIPLES: 
        return <FirstPrinciplesView onBack={handleBack} />;
      case Section.HIGH_AGENCY:
        return <HighAgencyView onBack={handleBack} />;
      default: return <HomeView onNavigate={setCurrentSection} />;
    }
  };

  const isChatView = currentSection === Section.SOLVER;
  const isHomeView = currentSection === Section.HOME;

  return (
    <div className="flex flex-col min-h-screen">
      {/* 只有在非课程全屏页显示底部全局导航 */}
      {isHomeView || currentSection === Section.WISDOM || currentSection === Section.REFACTOR || isChatView ? (
        <Navigation currentSection={currentSection} setSection={setCurrentSection} />
      ) : null}
      
      <main className={`flex-grow relative ${isChatView ? 'pb-16 md:pb-0 md:pt-16' : 'pb-24 md:pb-12 md:pt-16'}`}>
        {renderContent()}
      </main>
      
      {(isHomeView) && (
        <footer className="py-16 px-4 text-center border-t border-white/5 mt-auto">
          <p className="text-gray-600 font-mono text-[10px] uppercase tracking-[0.4em] mb-4">
              Making life multiplanetary — Neural Link System Alpha v0.6
          </p>
          <div className="flex justify-center gap-8 opacity-20">
             <div className="w-12 h-1 bg-white/50" />
             <div className="w-12 h-1 bg-blue-500" />
             <div className="w-12 h-1 bg-white/50" />
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
