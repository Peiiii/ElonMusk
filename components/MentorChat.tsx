
import React, { useState } from 'react';
import { useMentorChat } from '../hooks';
import { Terminal, Send, Loader2, User, Zap, MessageSquareQuote } from 'lucide-react';

const STARTER_PROMPTS = [
  "我想优化我的工作流程，但感觉遇到了瓶颈。",
  "我的项目成本太高了，如何进行第一性原理分析？",
  "如何质疑一个行业内的‘既定事实’？",
  "我该如何平衡疯狂的工作与学习效率？"
];

const MentorChat: React.FC = () => {
  const { messages, sendMessage, isLoading, scrollRef } = useMentorChat();
  const [input, setInput] = useState('');

  const handleSend = (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || isLoading) return;
    sendMessage(textToSend);
    setInput('');
  };

  const showStarters = messages.length <= 1 && !isLoading;

  return (
    <div className="flex flex-col h-[calc(100dvh-64px)] md:h-[calc(100vh-64px)] max-w-4xl mx-auto w-full">
      <div className="px-4 py-3 flex-shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.3)]">
            <Terminal className="text-white w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base md:text-lg font-bold italic leading-none">AI 导师互动舱</h2>
            <p className="text-[9px] font-mono text-blue-500 uppercase tracking-widest">神经链路：在线</p>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-grow overflow-y-auto px-4 space-y-6 pb-4 scroll-smooth custom-scrollbar"
      >
        <div className="glass rounded-3xl border-white/5 p-4 md:p-6 space-y-6 min-h-full">
          {messages.map((msg, i) => (
            <div 
              key={i} 
              className={`flex gap-3 md:gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-2 duration-300`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 ${
                msg.role === 'user' ? 'bg-white text-black' : 'bg-blue-900/40 text-blue-400 border border-blue-500/20'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Zap size={16} className="fill-current" />}
              </div>
              <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none'
              }`}>
                <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap font-sans">{msg.content}</p>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-4 animate-pulse">
              <div className="w-8 h-8 rounded-lg bg-blue-900/40 flex items-center justify-center border border-blue-500/20">
                 <Loader2 className="animate-spin text-blue-400" size={16} />
              </div>
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none">
                <span className="text-xs text-blue-400 font-mono flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-blue-500 rounded-full animate-ping" />
                  正在逻辑推演...
                </span>
              </div>
            </div>
          )}

          {showStarters && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
               {STARTER_PROMPTS.map((prompt, i) => (
                 <button 
                   key={i}
                   onClick={() => handleSend(prompt)}
                   className="text-left p-4 text-xs md:text-sm bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-gray-400 hover:text-white transition-all flex items-start gap-3 group"
                 >
                   <MessageSquareQuote size={16} className="text-blue-500 mt-0.5 group-hover:scale-110 transition-transform" />
                   <span>{prompt}</span>
                 </button>
               ))}
            </div>
          )}
        </div>
      </div>

      <div className="p-4 bg-gradient-to-t from-[#020617] via-[#020617] to-transparent flex-shrink-0">
        <div className="relative group max-w-4xl mx-auto">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="提出你的工程难题或逻辑假设..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-5 pr-14 md:py-5 md:pl-6 md:pr-24 text-white text-sm md:text-base focus:outline-none focus:border-blue-500 focus:bg-white/[0.08] transition-all shadow-2xl"
          />
          <button 
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all disabled:opacity-30 flex items-center gap-2 font-bold shadow-lg"
          >
            <Send size={18} />
            <span className="hidden md:inline text-[10px] tracking-widest">发送</span>
          </button>
        </div>
        <div className="mt-2 text-center">
          <p className="text-[9px] text-gray-600 uppercase tracking-widest font-mono leading-tight">
             马斯克式指引：寻求真理，而不是安慰。
          </p>
        </div>
      </div>
    </div>
  );
};

export default MentorChat;
