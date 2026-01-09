
import React, { useEffect } from 'react';
import { ArrowLeft, Share2, MoreHorizontal, Terminal, Activity } from 'lucide-react';

interface CourseShellProps {
  children: React.ReactNode;
  onBack: () => void;
  title: string;
  moduleIndex: string;
}

const CourseShell: React.FC<CourseShellProps> = ({ children, onBack, title, moduleIndex }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen pb-32">
      {/* 顶部 HUD 导航栏 */}
      <div className="sticky top-0 z-[60] glass border-b border-white/5 px-4 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all border border-white/10 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <p className="text-[10px] font-mono text-blue-500 uppercase tracking-[0.2em] leading-none mb-1">
              任务控制中心 / {moduleIndex}
            </p>
            <h3 className="text-sm font-bold tracking-wider">{title}</h3>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
           <div className="hidden lg:flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
              <Activity className="w-3 h-3 text-blue-500 animate-pulse" />
              <span className="text-[10px] font-mono text-blue-500 uppercase">神经链路：稳定</span>
           </div>
           <div className="flex items-center gap-2">
              <button className="p-2 text-gray-500 hover:text-white transition-colors" title="分享"><Share2 size={18} /></button>
              <button className="p-2 text-gray-500 hover:text-white transition-colors" title="更多"><MoreHorizontal size={18} /></button>
           </div>
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        {children}
      </div>

      {/* 底部悬浮控制台 */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-1.5 glass rounded-2xl border-white/10 shadow-2xl scale-90 md:scale-100">
         <button onClick={onBack} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]">
            <Terminal size={14} />
            <span className="text-xs font-bold tracking-widest">结束学习并返回</span>
         </button>
         <div className="w-px h-6 bg-white/10 mx-1" />
         <div className="px-4 text-[10px] font-mono text-gray-500">
            坐标: 0x{Math.floor(Math.random() * 9999).toString(16).toUpperCase()}
         </div>
      </div>
    </div>
  );
};

export default CourseShell;
