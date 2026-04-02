import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Search, 
  Map as MapIcon, 
  BarChart3, 
  Info,
  ChevronRight,
  RefreshCw,
  PlusCircle,
  History,
  Settings,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  plots?: string[]; // IDs of plots to link
}

const AIConsultant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Здравствуйте, BI Group! Я GeoAI Qala — ваш персональный консультант по инвестициям в Алатау. На основе вашего профиля девелопера, я могу помочь найти участки под ЖК или офисы. Чем я могу вам помочь сегодня?',
      timestamp: new Date(),
      suggestions: [
        'Покажи участки под офисы от 5 га в Golden District',
        'Какие участки подходят для гостиницы?',
        'Сравни участки GD-001 и GD-002 по готовности',
        'Что разрешено строить в зоне Ж-4?'
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI Response
    setTimeout(() => {
      let responseContent = '';
      let plots: string[] = [];
      let suggestions: string[] = [];

      if (text.toLowerCase().includes('офис') || text.toLowerCase().includes('golden')) {
        responseContent = 'В Golden District я нашел 3 подходящих участка под офисную застройку. Наиболее перспективным является участок GD-001 у Main Avenue с SRS 78/100. Также обратите внимание на GD-004 у Медицинского кластера.';
        plots = ['GD-001', 'GD-004'];
        suggestions = ['Рассчитай NPV для офисного центра на GD-001', 'Покажи инфраструктуру GD-001'];
      } else if (text.toLowerCase().includes('ж-4') || text.toLowerCase().includes('строить')) {
        responseContent = 'Зона Ж-4 в Алатау предназначена для многоэтажной жилой застройки (до 9-12 этажей). Плотность застройки до 45-50%. Разрешено размещение объектов обслуживания населения на первых этажах.';
        suggestions = ['Какие участки в зоне Ж-4 сейчас свободны?', 'Сравни доходность ЖК и апарт-отеля'];
      } else {
        responseContent = 'Интересный запрос. На основе данных ПДП Алатау, я могу проанализировать этот сектор. Хотите, чтобы я подготовил сравнительную таблицу по доступным участкам в этом районе?';
        suggestions = ['Да, подготовь таблицу', 'Покажи карту этого района'];
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date(),
        plots,
        suggestions
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-64px)] flex bg-bg-base overflow-hidden">
      {/* Sidebar - Chat History */}
      <aside className="hidden lg:flex w-72 flex-col bg-bg-elevated backdrop-blur-xl border-r border-border-glass">
        <div className="p-6 border-b border-border-glass">
          <button className="w-full btn-secondary py-3 text-xs font-bold flex items-center justify-center gap-2">
            <PlusCircle size={16} />
            Новый чат
          </button>
        </div>
        <div className="flex-grow overflow-y-auto p-6 space-y-8">
          <div>
            <h4 className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-4 flex items-center gap-2">
              <History size={12} />
              Недавние
            </h4>
            <div className="space-y-1">
              {['Поиск участков в Golden District', 'Анализ зоны Ж-4', 'Сравнение GD-001 и GD-002'].map((chat, idx) => (
                <button key={idx} className="w-full text-left px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors truncate">
                  {chat}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="p-6 border-t border-border-glass">
          <button className="w-full py-2 px-3 rounded-lg text-sm text-text-secondary hover:bg-bg-hover flex items-center gap-2 transition-colors">
            <Settings size={18} />
            Настройки AI
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-grow flex flex-col max-w-4xl mx-auto w-full relative">
        {/* Messages */}
        <div className="flex-grow overflow-y-auto p-6 md:p-10 space-y-8">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 md:gap-6 ${msg.role === 'assistant' ? '' : 'flex-row-reverse'}`}
            >
              <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center shadow-lg ${
                msg.role === 'assistant' ? 'bg-accent text-white shadow-accent/20' : 'bg-bg-surface-solid text-text-secondary border border-border-glass'
              }`}>
                {msg.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className={`flex flex-col max-w-[85%] ${msg.role === 'assistant' ? '' : 'items-end'}`}>
                <div className={`p-6 rounded-3xl shadow-sm border ${
                  msg.role === 'assistant' 
                    ? 'bg-bg-surface backdrop-blur-xl border-border-glass text-text-primary' 
                    : 'bg-accent text-white border-accent shadow-lg shadow-accent/10'
                }`}>
                  <div className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </div>
                  
                  {msg.plots && msg.plots.length > 0 && (
                    <div className="mt-6 flex flex-col gap-3">
                      {msg.plots.map(plotId => (
                        <Link 
                          key={plotId}
                          to="/map" 
                          className="flex items-center justify-between p-4 bg-bg-base/50 rounded-2xl border border-border-glass hover:border-accent transition-colors group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-bg-surface-solid rounded-xl flex items-center justify-center text-accent shadow-sm">
                              <MapIcon size={18} />
                            </div>
                            <div>
                              <span className="text-sm font-bold text-text-primary block">уч. {plotId}</span>
                              <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Golden District</span>
                            </div>
                          </div>
                          <ChevronRight size={18} className="text-text-tertiary group-hover:text-accent transition-colors" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {msg.suggestions && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {msg.suggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(suggestion)}
                        className="text-xs font-bold text-text-secondary bg-bg-surface-solid border border-border-glass px-4 py-2 rounded-full hover:border-accent hover:text-accent transition-all shadow-sm"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
                
                <div className="mt-2 flex items-center gap-1 text-[10px] text-text-tertiary uppercase tracking-widest font-bold">
                  <Clock size={10} />
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <div className="flex gap-4 md:gap-6">
              <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20">
                <Bot size={20} />
              </div>
              <div className="bg-bg-surface backdrop-blur-xl border border-border-glass p-4 rounded-2xl flex gap-1 items-center">
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-text-tertiary rounded-full" />
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-text-tertiary rounded-full" />
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-text-tertiary rounded-full" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 md:p-10 pt-0">
          <div className="relative max-w-3xl mx-auto">
            <div className="glass p-2 flex items-end gap-2 shadow-2xl">
              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Спросите что-нибудь об участках в Алатау..."
                className="flex-grow p-4 bg-transparent border-none focus:ring-0 text-text-primary placeholder:text-text-tertiary resize-none max-h-40 text-sm"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className={`p-4 rounded-2xl transition-all ${
                  input.trim() && !isTyping 
                    ? 'bg-accent text-white shadow-lg shadow-accent/20 hover:scale-105' 
                    : 'bg-bg-base text-text-tertiary cursor-not-allowed'
                }`}
              >
                <Send size={20} />
              </button>
            </div>
            <div className="mt-4 flex justify-center items-center gap-6 text-[10px] text-text-tertiary uppercase font-bold tracking-widest">
              <span className="flex items-center gap-1.5"><Sparkles size={12} className="text-accent" /> Powered by GeoAI Qala</span>
              <span className="flex items-center gap-1.5"><Info size={12} /> Данные ПДП Алатау 2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIConsultant;
