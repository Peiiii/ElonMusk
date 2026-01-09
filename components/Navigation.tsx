
import React from 'react';
import { Section } from '../types';
import { LayoutGrid, Rocket, Zap, BookOpen, BrainCircuit, Terminal } from 'lucide-react';

interface NavigationProps {
  currentSection: Section;
  setSection: (section: Section) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentSection, setSection }) => {
  const navItems = [
    { id: Section.HOME, label: '课程', icon: <LayoutGrid className="w-5 h-5" /> },
    { id: Section.WISDOM, label: '文库', icon: <BookOpen className="w-5 h-5" /> },
    { id: Section.SOLVER, label: '导师', icon: <Terminal className="w-5 h-5" /> },
    { id: Section.REFACTOR, label: '重构', icon: <BrainCircuit className="w-5 h-5" /> },
    { id: Section.ALGORITHM, label: '五步法', icon: <Rocket className="w-5 h-5" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:top-0 md:bottom-auto glass z-50 px-2 md:px-8 py-3 flex justify-around md:justify-start items-center space-x-0 md:space-x-8">
      <div className="hidden md:flex items-center space-x-2 mr-8">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Zap className="text-white w-5 h-5 fill-white" />
        </div>
        <span className="font-black tracking-tighter text-xl uppercase italic">Musk Academy</span>
      </div>
      
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setSection(item.id)}
          className={`flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-2 transition-all duration-200 relative px-2 py-1 ${
            currentSection === item.id 
              ? 'text-white' 
              : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          {item.icon}
          <span className="text-[10px] md:text-xs font-medium tracking-widest">{item.label}</span>
          {currentSection === item.id && (
            <div className="absolute -bottom-1 md:-bottom-3 left-0 right-0 h-0.5 bg-blue-500" />
          )}
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
