
import React from 'react';
import CourseShell from './CourseShell';
import ProblemSolver from './ProblemSolver';
import { THE_ALGORITHM_DETAIL } from '../data/algorithm';
import { Cpu, ShieldCheck, CheckCircle, Rocket } from 'lucide-react';

interface AlgorithmViewProps {
  onBack: () => void;
}

const AlgorithmView: React.FC<AlgorithmViewProps> = ({ onBack }) => {
  return (
    <CourseShell title="工程演算法：极致闭环" moduleIndex="MODULE_02" onBack={onBack}>
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-32 text-center md:text-left">
          <h2 className="text-5xl md:text-8xl font-black mb-8 leading-none italic uppercase tracking-tighter">
            THE<br /><span className="text-blue-600">ALGORITHM</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl">
            在星舰工厂和超级工厂反复验证的迭代模型。它不仅是为了制造机器，更是为了制造“制造机器的机器”。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-32 items-start">
           <div className="space-y-6">
              {THE_ALGORITHM_DETAIL.map((step, idx) => (
                <div key={idx} className="glass p-8 rounded-[2.5rem] flex gap-6 items-start border-white/5 hover:border-blue-500/30 transition-all group">
                  <span className="text-4xl font-black text-blue-500/20 italic select-none mt-2">0{idx + 1}</span>
                  <div>
                    <h3 className="text-xl font-black mb-2 uppercase italic group-hover:text-blue-500 transition-colors">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm font-light">{step.desc}</p>
                  </div>
                </div>
              ))}
           </div>
           
           <div className="sticky top-24">
              <div className="glass p-10 rounded-[3rem] border-blue-500/20 bg-gradient-to-br from-blue-900/10 to-transparent">
                 <div className="flex items-center gap-4 mb-8">
                    <Rocket className="text-blue-500 w-8 h-8" />
                    <h4 className="text-2xl font-black uppercase italic">实战任务控制台</h4>
                 </div>
                 <ProblemSolver />
                 <div className="mt-8 flex items-center gap-3 text-xs text-blue-500/50 font-mono">
                    <ShieldCheck size={14} />
                    <span>ENCRYPTION: AES-256 ACTIVE</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </CourseShell>
  );
};

export default AlgorithmView;
