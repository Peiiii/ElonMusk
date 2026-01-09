
import React, { useState } from 'react';
import { MUSK_QUOTES } from '../data/quotes';
import { Quote as QuoteIcon, Lightbulb } from 'lucide-react';

const WisdomArchive: React.FC = () => {
  const [filter, setFilter] = useState<string>('ALL');

  const categories = ['ALL', 'ENGINEERING', 'RISK', 'LEARNING', 'VISION'];

  const filteredQuotes = filter === 'ALL' 
    ? MUSK_QUOTES 
    : MUSK_QUOTES.filter(q => q.category === filter);

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 animate-in fade-in duration-700">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">思维文库</h2>
        <p className="text-gray-400">不仅是语录，更是构建未来文明的底层代码。</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest transition-all ${
              filter === cat 
                ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' 
                : 'bg-white/5 text-gray-500 hover:text-gray-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredQuotes.map((quote) => (
          <div key={quote.id} className="glass p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute -top-4 -left-4 opacity-5">
              <QuoteIcon size={120} />
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full" />
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{quote.category}</span>
              </div>
              <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8 relative z-10">
                "{quote.text}"
              </p>
            </div>

            <div className="space-y-4">
              <div className="text-xs text-blue-400 italic font-light">— {quote.context}</div>
              <div className="bg-blue-900/10 p-4 rounded-2xl border border-blue-500/10">
                <div className="flex items-center gap-2 mb-2 text-blue-400">
                  <Lightbulb size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">核心洞察</span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{quote.insight}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WisdomArchive;
