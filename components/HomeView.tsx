
import React from 'react';
import { Section } from '../types';
import { MUSK_PRINCIPLES } from '../data/principles';
import { useDailyWisdom } from '../hooks';
import { 
  ArrowRight, 
  BookOpen,
  Play,
  Zap,
  Globe
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (section: Section) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const wisdom = useDailyWisdom();

  return (
    <div className="animate-in fade-in duration-1000">
      {/* 核心展示区 */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
           <div className="scanline" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-600/5 rounded-full blur-[150px]" />
        </div>

        <div className="z-10 max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full hud-border bg-blue-500/5 mb-10 animate-in slide-in-from-top-6 duration-700">
              <Globe className="w-4 h-4 text-blue-500" />
              <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-blue-400">多行星文明思维系统 v0.6</span>
          </div>

          <h1 className="text-6xl md:text-9xl font-black mb-10 tracking-tighter leading-none uppercase italic text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
            思维<span className="text-blue-600">控制台</span>
          </h1>
          
          <div className="max-w-2xl mx-auto mb-16 p-8 glass rounded-[2.5rem] border-blue-500/10 hover:border-blue-500/30 transition-all group">
              <p className="text-gray-400 text-lg md:text-xl italic font-light leading-relaxed group-hover:text-gray-200 transition-colors">
                 "{wisdom}"
              </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <button 
              onClick={() => onNavigate(Section.WISDOM)}
              className="bg-white text-black px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              接入思维文库
            </button>
            <button 
              onClick={() => onNavigate(Section.SOLVER)}
              className="glass px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-600/10 transition-all border-blue-500/20"
            >
              启动 AI 导师
            </button>
          </div>
        </div>
      </section>

      {/* 课程列表区 */}
      <section className="py-24 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-l-4 border-blue-600 pl-8">
            <div>
                <h2 className="text-4xl font-black uppercase tracking-tighter italic">核心思维模块</h2>
                <p className="text-gray-500 font-mono text-[10px] mt-2 uppercase tracking-[0.3em]">选择目标模块进行深度认知重构</p>
            </div>
            <div className="hidden md:block text-right mt-6 md:mt-0">
               <div className="text-[10px] font-mono text-gray-700 uppercase mb-1">系统整体效能</div>
               <div className="text-2xl font-black text-blue-500 tracking-widest italic">98.2%</div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {MUSK_PRINCIPLES.map((principle, index) => (
            <div 
              key={principle.id} 
              className="group relative perspective-card"
            >
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex items-center justify-center font-mono text-lg font-black group-hover:bg-blue-600 group-hover:text-white transition-all z-20">
                0{index + 1}
              </div>
              
              <div className="glass h-full p-10 rounded-[3rem] border-white/5 hover:border-blue-600/30 transition-all flex flex-col items-start relative overflow-hidden group-hover:-translate-y-2">
                <div className="mb-10 p-5 rounded-3xl bg-blue-600/10 border border-blue-500/20 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  {principle.icon}
                </div>
                
                <h3 className="text-3xl font-black mb-2 uppercase italic tracking-tighter group-hover:text-blue-500 transition-colors">
                  {principle.title}
                </h3>
                <p className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.3em] mb-8">{principle.subtitle}</p>
                <p className="text-gray-400 leading-relaxed text-sm mb-10 flex-grow group-hover:text-gray-300 transition-colors">
                  {principle.description}
                </p>
                
                <button 
                  onClick={() => {
                      if(principle.id === 'first-principles') onNavigate(Section.FIRST_PRINCIPLES);
                      else if(principle.id === 'engineering-algorithm') onNavigate(Section.ALGORITHM);
                      else if(principle.id === 'high-agency') onNavigate(Section.HIGH_AGENCY);
                  }}
                  className="w-full py-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-blue-600 text-white transition-all font-black uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-3 shadow-inner"
                >
                  <Play size={14} className="fill-current" />
                  开启学习任务
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;
