
import React, { useState, useEffect } from 'react';
import { solveProblemWithAlgorithm } from '../services/geminiService';
import { Loader2, Wand2, ArrowRight, History, Trash2 } from 'lucide-react';
import { SolverHistory } from '../types';

const ProblemSolver: React.FC = () => {
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<SolverHistory[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('musk_solver_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const saveToHistory = (newSolution: any, prob: string) => {
    const newItem: SolverHistory = {
      id: Date.now().toString(),
      problem: prob,
      solution: newSolution,
      date: new Date().toLocaleString()
    };
    const updated = [newItem, ...history].slice(0, 10);
    setHistory(updated);
    localStorage.setItem('musk_solver_history', JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('musk_solver_history');
  };

  const handleSolve = async () => {
    if (!problem.trim()) return;
    setIsLoading(true);
    const result = await solveProblemWithAlgorithm(problem);
    if (result) {
      setSolution(result);
      saveToHistory(result, problem);
    }
    setIsLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto py-8 md:py-12 px-4">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* 控制台主界面 */}
        <div className="flex-grow">
          <div className="text-center md:text-left mb-8">
            <h2 className="text-3xl md:text-4xl font-black mb-4 flex items-center gap-3">
               <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
               工程任务控制台
            </h2>
            <p className="text-gray-400">正在接入神经链路... 请输入需要优化的工程或生活难题。</p>
          </div>

          <div className="glass p-4 md:p-6 rounded-2xl mb-8 relative border-t-4 border-t-white">
            <textarea
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="输入你的挑战..."
              className="w-full bg-transparent border-none p-2 text-white text-lg focus:outline-none min-h-[120px] resize-none"
            />
            <div className="flex justify-between items-center mt-4">
               <div className="text-[10px] text-gray-500 font-mono">STATUS: READY_FOR_INPUT</div>
               <button
                  onClick={handleSolve}
                  disabled={isLoading || !problem.trim()}
                  className="bg-white text-black font-bold px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-red-600 hover:text-white transition-all disabled:opacity-30 uppercase text-sm tracking-widest"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 className="w-4 h-4" />}
                  运行算法
                </button>
            </div>
          </div>

          {solution && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {Object.entries(solution).map(([key, value]: [string, any], index) => (
                <div key={key} className="glass p-5 rounded-xl border-l-2 border-blue-500 bg-blue-900/10">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-blue-500">STEP_0{index + 1}</span>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300">
                        {key.replace(/_/g, ' ')}
                    </h3>
                  </div>
                  <p className="text-white leading-relaxed text-base">{value as string}</p>
                </div>
              ))}
              <button 
                  onClick={() => {setProblem(''); setSolution(null);}}
                  className="w-full py-4 border border-dashed border-gray-700 rounded-xl text-gray-500 hover:text-white transition-colors text-sm"
              >
                  初始化新任务
              </button>
            </div>
          )}
        </div>

        {/* 历史记录侧边栏 */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <div className="glass p-6 rounded-2xl h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                <History className="w-4 h-4" /> 历史记录
              </h3>
              {history.length > 0 && (
                <button onClick={clearHistory} className="text-gray-600 hover:text-red-500">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            
            {history.length === 0 ? (
              <p className="text-gray-600 text-xs italic">暂无历史分析记录</p>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {setProblem(item.problem); setSolution(item.solution);}}
                    className="w-full text-left p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all group"
                  >
                    <p className="text-xs text-gray-500 mb-1">{item.date}</p>
                    <p className="text-sm font-medium truncate group-hover:text-blue-400">{item.problem}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSolver;
