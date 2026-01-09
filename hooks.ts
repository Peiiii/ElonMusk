
import { useState, useEffect, useCallback, useRef } from 'react';
import { solveProblemWithAlgorithm, refactorMindset, getDailyWisdom, mentorChat } from './services/geminiService';
import { SolverHistory, RefactorResult } from './types';

// 导师对话 Hooks
export const useMentorChat = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: '我是你的 AI 导师。我的目标是质疑你的假设并强迫你回归基本事实。你想拆解什么问题？' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const newMessages = [...messages, { role: 'user' as const, content: text }];
    setMessages(newMessages);
    setIsLoading(true);

    const response = await mentorChat(newMessages, text);
    setMessages([...newMessages, { role: 'assistant' as const, content: response }]);
    setIsLoading(false);
  };

  return { messages, sendMessage, isLoading, scrollRef };
};

// 求解器逻辑 Hooks
export const useProblemSolver = () => {
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<SolverHistory[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('musk_solver_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem('musk_solver_history');
  }, []);

  const handleSolve = async () => {
    if (!problem.trim()) return;
    setIsLoading(true);
    const result = await solveProblemWithAlgorithm(problem);
    if (result) {
      setSolution(result);
      const newItem: SolverHistory = {
        id: Date.now().toString(),
        problem,
        solution: result,
        date: new Date().toLocaleString()
      };
      const updated = [newItem, ...history].slice(0, 10);
      setHistory(updated);
      localStorage.setItem('musk_solver_history', JSON.stringify(updated));
    }
    setIsLoading(false);
  };

  return {
    problem, setProblem,
    solution, setSolution,
    isLoading,
    history,
    handleSolve,
    clearHistory
  };
};

// 思维重构逻辑 Hooks
export const useMindsetRefactor = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<RefactorResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleRefactor = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    const data = await refactorMindset(input);
    setResult(data);
    setIsLoading(false);
  };

  return {
    input, setInput,
    result,
    isLoading,
    handleRefactor
  };
};

// 全局智慧状态 Hooks
export const useDailyWisdom = () => {
  const [wisdom, setWisdom] = useState<string>('正在同步思维模型...');
  
  useEffect(() => {
    getDailyWisdom().then(setWisdom);
  }, []);

  return wisdom;
};
