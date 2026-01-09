
import React from 'react';
import { Rocket, Zap, CheckCircle2 } from 'lucide-react';

const CaseStudies: React.FC = () => {
  const cases = [
    {
      company: 'SpaceX',
      title: '猎鹰9号垂直回收',
      challenge: '轨道发射的成本极高，因为火箭在使用一次后就会被丢弃。',
      application: '通过第一性原理重新审视火箭推进剂和结构成本。结论：原材料成本仅占总成本的2%左右。核心在于：重复利用。',
      result: '实现了人类历史上首次商业火箭垂直回收，发射成本降低了近 90%。',
      icon: <Rocket className="w-8 h-8 text-blue-400" />
    },
    {
      company: 'Tesla',
      title: 'Model 3 生产地狱',
      challenge: '传统的汽车组装依赖大量的人工和极度复杂的流水线。',
      application: '应用五步法：删除了多余的线束；在尝试自动化（第五步）之前先进行了大量的流程简化（第三步）。',
      result: '成功突破周产 5000 辆的目标，让 Tesla 摆脱破产危机。',
      icon: <Zap className="w-8 h-8 text-yellow-400" />
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-in fade-in duration-500">
      <h2 className="text-4xl font-black mb-12 text-center">实战案例分析</h2>
      <div className="space-y-12">
        {cases.map((c, i) => (
          <div key={i} className="glass p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              {c.icon}
            </div>
            <div className="flex items-center gap-4 mb-6">
              <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-mono uppercase tracking-widest">{c.company}</span>
              <h3 className="text-2xl font-bold">{c.title}</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-red-400 text-xs font-bold uppercase tracking-widest mb-2">挑战挑战挑战</h4>
                <p className="text-gray-300 leading-relaxed">{c.challenge}</p>
              </div>
              <div>
                <h4 className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2">思维应用</h4>
                <p className="text-gray-300 leading-relaxed">{c.application}</p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-white/5 flex items-start gap-4">
               <CheckCircle2 className="text-green-500 flex-shrink-0 mt-1" />
               <p className="text-white font-medium">{c.result}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudies;
