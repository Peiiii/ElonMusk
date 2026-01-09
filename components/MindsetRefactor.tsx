
import React from 'react';
import { useMindsetRefactor } from '../hooks';
import { BrainCircuit, Loader2, Sparkles, MoveRight } from 'lucide-react';

const MindsetRefactor: React.FC = () => {
  const { input, setInput, result, isLoading, handleRefactor } = useMindsetRefactor();

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black mb-4 flex items-center justify-center gap-3">
          <BrainCircuit className="text-blue-500" />
          思维重构器
        </h2>
        <p className="text-gray-400">将类比思维转化为第一性原理。打破思维定势，重构逻辑底座。</p>
      </div>

      <div className="glass p-6 md:p-8 rounded-3xl mb-12">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入一句你觉得难以逾越的‘常识’... (例如：‘我想创业，但我没有资金’)"
          className="w-full bg-black/40 border border-white/5 rounded-2xl p-6 text-lg text-white focus:outline-none focus:border-blue-500 transition-all min-h-[150px] resize-none"
        />
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleRefactor}
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 transition-all disabled:opacity-30 shadow-[0_4px_20px_rgba(37,99,235,0.3)]"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles className="w-5 h-5" />}
            开始思维重构
          </button>
        </div>
      </div>

      {result && (
        <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-2xl border-l-4 border-red-500/50">
              <h4 className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] mb-3">平庸思维 (被动)</h4>
              <p className="text-gray-400">{result.conventional}</p>
            </div>
            <div className="glass p-6 rounded-2xl border-l-4 border-green-500/50">
              <h4 className="text-[10px] font-bold text-green-500 uppercase tracking-[0.2em] mb-3">重构思维 (主动)</h4>
              <p className="text-white font-medium">{result.muskStyle}</p>
            </div>
          </div>
          <div className="glass p-8 rounded-3xl bg-blue-600/5 border-blue-500/10">
             <div className="flex items-center gap-2 mb-4">
                <MoveRight className="text-blue-500" />
                <h4 className="text-lg font-bold">逻辑跃迁解析</h4>
             </div>
             <p className="text-gray-300 leading-relaxed italic">"{result.logicShift}"</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MindsetRefactor;
