
import React from 'react';
import CourseShell from './CourseShell';
import FirstPrinciplesLab from './FirstPrinciplesLab';
import { Zap, Layers, Beaker } from 'lucide-react';

interface FirstPrinciplesViewProps {
  onBack: () => void;
}

const FirstPrinciplesView: React.FC<FirstPrinciplesViewProps> = ({ onBack }) => {
  return (
    <CourseShell title="第一性原理：世界观重构" moduleIndex="模块 01" onBack={onBack}>
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none italic uppercase tracking-tighter">
              重组<br /><span className="text-blue-600 text-6xl md:text-8xl">现实世界</span>
            </h2>
            <div className="p-8 glass rounded-[2.5rem] border-blue-500/20 mb-8 relative">
                <Zap className="absolute -top-4 -left-4 text-blue-500 fill-blue-500 animate-pulse" />
                <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
                  “物理定律是唯一的真理。其他一切都只是建议。回归原子，重新组装你的世界。”
                </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             {[
               { val: "2%", label: "原材料成本占比" },
               { val: "98%", label: "流程优化空间" },
               { val: "10X", label: "创新量级提升" },
               { val: "∞", label: "未来可能性" }
             ].map((stat, i) => (
               <div key={i} className="glass p-6 rounded-3xl border-white/5 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-blue-500 mb-1 italic">{stat.val}</span>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{stat.label}</span>
               </div>
             ))}
          </div>
        </div>

        {/* 交互实验室集成 */}
        <div className="mb-32">
            <div className="flex items-center gap-4 mb-12">
               <Beaker className="text-blue-500 w-8 h-8" />
               <h3 className="text-3xl font-black uppercase italic">实战：第一性原理实验室</h3>
            </div>
            <div className="glass p-2 rounded-[3rem] border-blue-500/30 overflow-hidden">
               <FirstPrinciplesLab />
            </div>
        </div>

        {/* 核心方法论 */}
        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {[
            { 
              title: "DECONSTRUCTION", 
              subtitle: "彻底解构", 
              desc: "像剥洋葱一样剥掉所有的‘专家建议’和‘行业惯例’。直到你触及无法被反驳的物理定律。",
              icon: <Layers className="text-blue-500" />
            },
            { 
              title: "ATOMIZATION", 
              subtitle: "原子化事实", 
              desc: "找出最基础的真理。例如：一枚火箭的铝合金原材料到底值多少钱？",
              icon: <Zap className="text-yellow-500" />
            },
            { 
              title: "SYNTHESIS", 
              subtitle: "重新合成", 
              desc: "基于基础事实，寻找一种从未有过的、避开了所有传统弯路的‘最短路径’。",
              icon: <Beaker className="text-red-500" />
            }
          ].map((item, i) => (
            <div key={i} className="glass p-10 rounded-[3rem] border-white/5 hover:bg-blue-600/[0.03] transition-all group">
               <div className="mb-8 p-4 bg-gray-900 rounded-2xl w-fit group-hover:scale-110 transition-transform">{item.icon}</div>
               <p className="text-blue-500 font-mono text-[10px] uppercase tracking-widest mb-1">{item.title}</p>
               <h4 className="text-2xl font-black mb-4 uppercase">{item.subtitle}</h4>
               <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </CourseShell>
  );
};

export default FirstPrinciplesView;
