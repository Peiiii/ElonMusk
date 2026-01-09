
import React from 'react';
import CourseShell from './CourseShell';
import { Target, ShieldAlert, Zap, AlertTriangle, ArrowRight } from 'lucide-react';

interface HighAgencyViewProps {
  onBack: () => void;
}

const HighAgencyView: React.FC<HighAgencyViewProps> = ({ onBack }) => {
  return (
    <CourseShell title="高主观能动性：意志之箭" moduleIndex="MODULE_03" onBack={onBack}>
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-32 flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-3/5">
            <h2 className="text-5xl md:text-8xl font-black mb-8 leading-none italic uppercase tracking-tighter">
              HIGH<br /><span className="text-red-600">AGENCY</span>
            </h2>
            <p className="text-xl text-gray-300 font-light leading-relaxed mb-10">
              这是马斯克团队最看重的非技术能力。不找借口，不等待许可，只看结果。如果你想要某样东西，就去弄明白它，然后去实现它。
            </p>
            <div className="flex flex-wrap gap-4">
               {['NO EXCUSES', 'RADICAL OWNERSHIP', 'PROBLEM SOLVER'].map(tag => (
                 <span key={tag} className="px-6 py-2 rounded-full border border-red-500/30 text-red-500 text-[10px] font-black tracking-widest bg-red-500/5">
                   {tag}
                 </span>
               ))}
            </div>
          </div>
          <div className="md:w-2/5 relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-red-500/20 animate-spin-slow flex items-center justify-center">
                 <div className="w-48 h-48 md:w-60 md:h-60 rounded-full bg-red-600/10 border border-red-600/40 flex items-center justify-center">
                    <Target className="text-red-600 w-16 h-16 md:w-24 md:h-24 drop-shadow-[0_0_20px_rgba(220,38,38,0.5)]" />
                 </div>
              </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-32">
           <div className="glass p-12 rounded-[3rem] border-red-500/10">
              <div className="flex items-center gap-3 mb-8">
                 <AlertTriangle className="text-red-500" />
                 <h4 className="text-2xl font-black uppercase italic">拒绝“被动模式”</h4>
              </div>
              <ul className="space-y-6">
                 {[
                   "不要说‘这不符合公司规定’，要问‘这规定是谁定的？逻辑在哪？’",
                   "不要等待分配资源，要主动去‘窃取’、借用或创造资源。",
                   "如果一个人挡了你的路，绕过他，或直接和他理论。",
                   "除了物理定律，没什么能真正阻止你。"
                 ].map((text, i) => (
                   <li key={i} className="flex gap-4 items-start">
                      <span className="text-red-500 font-black italic">X</span>
                      <p className="text-gray-400 text-sm">{text}</p>
                   </li>
                 ))}
              </ul>
           </div>
           
           <div className="glass p-12 rounded-[3rem] border-blue-500/10">
              <div className="flex items-center gap-3 mb-8">
                 <Zap className="text-blue-500" />
                 <h4 className="text-2xl font-black uppercase italic">极致的责任感</h4>
              </div>
              <p className="text-gray-400 mb-8 leading-relaxed">
                在特斯拉，如果你发现地上的一个零件没装好，即使你不是装配工，你也有责任确保它被正确处理。如果你没做，你就是失败的一部分。
              </p>
              <div className="p-6 bg-blue-600/5 rounded-2xl border border-blue-500/10">
                 <p className="text-xs font-mono text-blue-400">“Ownership is the fundamental difference between a worker and a leader.”</p>
              </div>
           </div>
        </div>
      </div>
    </CourseShell>
  );
};

export default HighAgencyView;
