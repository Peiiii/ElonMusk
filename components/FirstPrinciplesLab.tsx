
import React, { useState } from 'react';
import { deconstructItem } from '../services/geminiService';
import { DeconstructionResult } from '../types';
import { Atom, Loader2, Info, ChevronRight } from 'lucide-react';

const FirstPrinciplesLab: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<DeconstructionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRun = async () => {
    if (!input) return;
    setLoading(true);
    const data = await deconstructItem(input);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black mb-4 flex items-center justify-center gap-4">
          <Atom className="text-blue-500 animate-spin-slow" />
          第一性原理实验室
        </h2>
        <p className="text-gray-400">输入任何复杂系统或产品，将其降维打击至原子级别。</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/3">
          <div className="glass p-6 rounded-3xl border-blue-500/20">
            <label className="text-xs font-mono text-blue-500 uppercase tracking-widest mb-4 block">待分析目标</label>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="例如：电动车电池、摩天大楼、教育系统"
              className="w-full bg-black/40 border border-white/10 rounded-xl p-4 mb-4 focus:border-blue-500 outline-none transition-all"
            />
            <button 
              onClick={handleRun}
              disabled={loading || !input}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : '开始原子化拆解'}
            </button>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3 text-xs text-gray-500">
                <Info className="w-4 h-4 text-blue-500 mt-0.5" />
                <p>马斯克注：我们往往认为某种东西昂贵是因为惯例。实验室将告诉你它的物理极限成本。</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-grow min-h-[400px]">
          {!result && !loading ? (
            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-3xl opacity-30">
              <Atom className="w-16 h-16 mb-4" />
              <p>等待实验室初始化数据...</p>
            </div>
          ) : loading ? (
            <div className="h-full flex flex-col items-center justify-center glass rounded-3xl">
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full" />
                <div className="absolute inset-0 border-4 border-t-blue-500 rounded-full animate-spin" />
              </div>
              <p className="font-mono text-sm animate-pulse">正在进行物理降维分析...</p>
            </div>
          ) : result && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass p-6 rounded-2xl border-l-4 border-blue-500">
                  <h4 className="text-xs font-mono text-blue-400 mb-4 uppercase">基础材料拆解</h4>
                  <div className="space-y-3">
                    {result.baseMaterials.map((m, i) => (
                      <div key={i} className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                        <span className="text-gray-300">{m.name}</span>
                        <div className="text-right">
                          <span className="font-mono text-blue-400">{m.proportion}</span>
                          <span className="text-[10px] text-gray-600 ml-2">估价: {m.costEstimate}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="glass p-6 rounded-2xl border-l-4 border-purple-500">
                  <h4 className="text-xs font-mono text-purple-400 mb-4 uppercase">涉及物理定律</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.physicalLaws.map((law, i) => (
                      <span key={i} className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs text-purple-300">
                        {law}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="glass p-8 rounded-3xl bg-gradient-to-br from-blue-900/10 to-transparent">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <ChevronRight className="text-blue-500" />
                  颠覆性创新切入点
                </h4>
                <p className="text-gray-300 leading-relaxed text-lg italic">"{result.innovationPivot}"</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FirstPrinciplesLab;
