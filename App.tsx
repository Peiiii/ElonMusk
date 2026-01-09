
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import ProblemSolver from './components/ProblemSolver';
import CaseStudies from './components/CaseStudies';
import { Section } from './types';
import { MUSK_PRINCIPLES, THE_ALGORITHM_DETAIL } from './constants';
import { getDailyWisdom } from './services/geminiService';
import { 
  ArrowRight, 
  CheckCircle2, 
  Zap,
  Globe,
  Rocket,
  MessageSquare
} from 'lucide-react';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>(Section.HOME);
  const [wisdom, setWisdom] = useState<string>('加载神经元数据...');

  useEffect(() => {
    getDailyWisdom().then(setWisdom);
  }, []);

  // 首页组件
  const Home = () => (
    <div className="animate-in fade-in duration-700">
      <section className="relative min-h-[75vh] flex flex-col items-center justify-center text-center px-4 md:px-6 overflow-hidden py-12">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-blue-600/10 rounded-full blur-[80px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-[100px] animate-pulse delay-700" />
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 animate-bounce">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em]">v0.1.0 Stable Build</span>
        </div>

        <h1 className="text-4xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter leading-[1.1] md:leading-none">
          思维<br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            第一性原理
          </span>
        </h1>
        
        {/* 每日金句模块 */}
        <div className="max-w-xl mx-auto mb-10 p-4 border-l border-r border-white/10 relative">
            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gray-600" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gray-600" />
            <p className="text-gray-400 text-sm md:text-base italic font-light px-4">
               "{wisdom}"
            </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto px-6">
          <button 
            onClick={() => setCurrentSection(Section.ALGORITHM)}
            className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2 w-full md:w-auto"
          >
            开启课程 <ArrowRight className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setCurrentSection(Section.SOLVER)}
            className="glass px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all w-full md:w-auto flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5" /> 运行求解器
          </button>
        </div>
      </section>

      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {MUSK_PRINCIPLES.map((principle) => (
            <div key={principle.id} className="glass p-6 md:p-8 rounded-3xl hover:border-gray-500 transition-all group">
              <div className="mb-6 p-4 rounded-2xl bg-gray-900 w-fit group-hover:scale-110 transition-transform">
                {principle.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">{principle.title}</h3>
              <p className="text-blue-400 font-mono text-xs uppercase tracking-wider mb-4">{principle.subtitle}</p>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">{principle.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const AlgorithmView = () => (
    <div className="max-w-4xl mx-auto py-12 md:py-20 px-4 md:px-6 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="mb-12 md:mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tighter italic">THE ALGORITHM</h2>
        <p className="text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
          这是马斯克用于优化特斯拉和 SpaceX 生产线的“五步递归演算法”。
        </p>
      </div>
      
      <div className="space-y-8 md:space-y-12 relative">
        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 to-transparent opacity-30 md:block" />
        {THE_ALGORITHM_DETAIL.map((step, idx) => (
          <div key={idx} className="flex flex-row gap-4 md:gap-8 items-start relative">
            <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-black text-xl md:text-2xl z-10 border border-blue-500/30">
              {idx + 1}
            </div>
            <div className="glass p-6 md:p-8 rounded-2xl md:rounded-3xl flex-grow group hover:border-blue-500/50 transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-blue-500">{step.icon}</div>
                <h3 className="text-lg md:text-2xl font-bold">{step.title}</h3>
              </div>
              <p className="text-gray-300 text-base md:text-lg mb-6 leading-relaxed italic border-l-2 border-gray-700 pl-4">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentSection) {
      case Section.HOME: return <Home />;
      case Section.ALGORITHM: return <AlgorithmView />;
      case Section.FIRST_PRINCIPLES: return (
        <div className="animate-in fade-in duration-500">
            {/* 逻辑复用之前的页面内容 */}
            <div className="max-w-4xl mx-auto py-12 md:py-20 px-4">
                <h2 className="text-3xl md:text-5xl font-black mb-8">第一性原理实战</h2>
                <div className="glass p-6 md:p-10 rounded-2xl md:rounded-3xl mb-12">
                    <p className="text-lg md:text-2xl font-light text-gray-300 leading-relaxed mb-8 italic">
                        “回归到基本的物理真理，从零开始推理。”
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-6 bg-red-900/10 border border-red-900/20 rounded-xl">
                            <h4 className="text-red-400 font-bold mb-2">类比思维 (传统)</h4>
                            <p className="text-sm">“既然别人都这么做，那我也这么做。”</p>
                        </div>
                        <div className="p-6 bg-blue-900/10 border border-blue-900/20 rounded-xl">
                            <h4 className="text-blue-400 font-bold mb-2">第一性原理 (马斯克)</h4>
                            <p className="text-sm">“基本事实是什么？我们能把它做到极致吗？”</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      );
      case Section.SOLVER: return <ProblemSolver />;
      case Section.CASES: return <CaseStudies />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-[#f9fafb] selection:bg-blue-500/30">
      <Navigation currentSection={currentSection} setSection={setCurrentSection} />
      <main className="pb-24 md:pb-12 md:pt-16">
        {renderContent()}
      </main>
      
      <footer className="py-12 px-4 text-center border-t border-gray-800 mt-12 mb-20 md:mb-0">
        <div className="flex justify-center gap-8 mb-8 text-gray-500">
            <Globe className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            <Rocket className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            <Zap className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
        </div>
        <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest leading-loose">
            致力于使人类成为多行星物种 — v0.1.0 稳定版
        </p>
      </footer>
    </div>
  );
};

export default App;
