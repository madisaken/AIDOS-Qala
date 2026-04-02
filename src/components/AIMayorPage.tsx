import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  User, 
  Sparkles, 
  Building2, 
  FileText, 
  Scale, 
  Info,
  ChevronRight,
  Plus,
  History,
  Paperclip
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';

const AIMayorPage: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: 'Приветствую! Я AIDOS — ваш интеллектуальный ассистент по развитию города Алатау. Я помогу вам проанализировать ПДП, оценить инвестиционный потенциал участков и подготовить документы для сделки. Какой район или тип недвижимости вас интересует?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...messages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
          })),
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: "You are AIDOS, a professional PropTech AI assistant for Alatau City, Kazakhstan. You help investors find land, analyze PDP (Detailed Planning Project), and understand regulations. Be concise, professional, and helpful. Use data-driven insights.",
        }
      });

      const assistantMessage = response.text || "Извините, произошла ошибка при обработке запроса.";
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Произошла ошибка. Пожалуйста, попробуйте позже." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-white shadow-lg shadow-accent/20">
            <Sparkles size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-text-primary">AIDOS AI Assistant</h1>
            <div className="flex items-center gap-2 text-[10px] font-bold text-success uppercase tracking-widest">
              <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></div>
              Система активна
            </div>
          </div>
        </div>
        <button className="btn-secondary glass px-6">
          <History size={18} />
          История
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-grow card p-0 overflow-hidden flex flex-col border border-border-glass shadow-2xl relative">
        <div 
          ref={scrollRef}
          className="flex-grow overflow-y-auto p-8 space-y-8 scroll-smooth no-scrollbar"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md
                    ${msg.role === 'user' ? 'bg-accent text-white' : 'bg-bg-input text-accent'}`}
                  >
                    {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                  </div>
                  <div className={`p-6 rounded-[24px] text-sm font-medium leading-relaxed shadow-sm
                    ${msg.role === 'user' 
                      ? 'bg-accent text-white rounded-tr-none' 
                      : 'bg-bg-input text-text-primary rounded-tl-none border border-border-glass'}`}
                  >
                    <div className="markdown-body">
                      <Markdown>{msg.content}</Markdown>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-bg-input flex items-center justify-center text-accent shadow-md">
                  <Bot size={20} />
                </div>
                <div className="flex gap-1.5 p-4 bg-bg-input rounded-full border border-border-glass">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-8 bg-bg-surface-solid border-t border-border-glass">
          <div className="relative flex items-center gap-4">
            <div className="flex-grow relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Спросите о ПДП, налогах или свободных участках..." 
                className="w-full bg-bg-input border border-border-glass rounded-[24px] py-5 pl-8 pr-16 text-sm focus:outline-none focus:border-accent transition-all shadow-inner"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                <button className="p-2 text-text-tertiary hover:text-accent transition-colors">
                  <Paperclip size={20} />
                </button>
              </div>
            </div>
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
            >
              <Send size={24} />
            </button>
          </div>
          <div className="mt-4 flex justify-center gap-6">
            {['Анализ ПДП', 'Оценка участка', 'Налоговые льготы'].map((hint, i) => (
              <button 
                key={i}
                onClick={() => setInput(hint)}
                className="text-[10px] font-bold text-text-tertiary hover:text-accent uppercase tracking-widest transition-colors"
              >
                {hint}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIMayorPage;
