
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES_DATA } from '../data/caseStudies';

const CaseStudies: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-in fade-in duration-500">
      <h2 className="text-4xl font-black mb-12 text-center">实战案例分析</h2>
      <div className="space-y-12">
        {CASE_STUDIES_DATA.map((c, i) => (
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
                <h4 className="text-red-400 text-xs font-bold uppercase tracking-widest mb-2">核心挑战</h4>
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
