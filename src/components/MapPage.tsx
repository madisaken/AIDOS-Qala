import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Filter, 
  Layers, 
  Navigation, 
  Maximize2, 
  Plus, 
  Minus, 
  Info, 
  Bot, 
  Send, 
  X, 
  ChevronRight, 
  Building2, 
  MapPin, 
  TrendingUp, 
  Zap, 
  User, 
  Sparkles,
  ChevronLeft,
  LayoutGrid,
  Compass,
  MousePointer2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MapContainer, TileLayer, Polygon, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { mockPlots } from '../constants';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';

// Fix for Leaflet marker icons
import L from 'leaflet';
const DefaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const MapPage: React.FC = () => {
  const [selectedPlot, setSelectedPlot] = useState<any>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: 'Привет! Я GeoAI Qala. Я помогу вам найти идеальный участок в Алатау. Какой тип недвижимости вас интересует?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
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
          systemInstruction: "Вы — GeoAI Qala, интеллектуальный помощник по поиску земельных участков в городе Алатау. Вы помогаете пользователям анализировать карту, находить подходящие зоны (ПДП) и оценивать инвестиционный потенциал. Будьте энергичны, полезны и ориентированы на данные.",
        }
      });

      const assistantMessage = response.text || "Извините, произошла ошибка.";
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Ошибка связи с AI." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative h-[calc(100vh-80px)] w-full overflow-hidden bg-bg-base">
      {/* Map Background */}
      <div className="absolute inset-0 z-0">
        <MapContainer 
          center={[43.85, 77.05]} 
          zoom={13} 
          className="h-full w-full"
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          {mockPlots.map(plot => (
            <Polygon
              key={plot.id}
              positions={plot.coordinates as any}
              pathOptions={{
                fillColor: selectedPlot?.id === plot.id ? '#0EA5E9' : '#334155',
                fillOpacity: selectedPlot?.id === plot.id ? 0.6 : 0.3,
                color: selectedPlot?.id === plot.id ? '#0EA5E9' : '#475539',
                weight: selectedPlot?.id === plot.id ? 3 : 1,
              }}
              eventHandlers={{
                click: () => {
                  setSelectedPlot(plot);
                  setIsSidebarOpen(true);
                },
              }}
            >
              <Popup className="custom-popup">
                <div className="p-4 bg-bg-surface-solid rounded-2xl shadow-2xl border border-border-glass">
                  <h4 className="font-bold text-lg mb-1 text-text-primary">Участок {plot.id}</h4>
                  <p className="text-xs text-text-tertiary font-bold uppercase tracking-widest">{plot.type}</p>
                </div>
              </Popup>
            </Polygon>
          ))}
        </MapContainer>
      </div>

      {/* Top Search Bar */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 w-full max-w-3xl px-4">
        <div className="glass p-2.5 rounded-[32px] shadow-2xl flex items-center gap-3 bg-bg-surface-solid/80 backdrop-blur-2xl border border-border-glass">
          <div className="flex-grow flex items-center gap-4 px-8 py-4 bg-bg-input rounded-[24px] shadow-inner">
            <Search size={22} className="text-text-tertiary" />
            <input 
              type="text" 
              placeholder="Поиск по кадастру, району или типу..." 
              className="bg-transparent border-none focus:ring-0 text-text-primary w-full text-sm font-bold placeholder:text-text-tertiary"
            />
          </div>
          <button className="p-4 hover:bg-bg-input rounded-[20px] transition-all text-text-secondary hover:text-accent">
            <Filter size={22} />
          </button>
          <button className="btn-primary py-4 px-10 rounded-[20px] text-sm font-bold shadow-lg shadow-accent/20 hover:scale-105 active:scale-95 transition-all">
            Найти
          </button>
        </div>
      </div>

      {/* Left Sidebar - Plot Details */}
      <AnimatePresence>
        {isSidebarOpen && selectedPlot && (
          <motion.div
            initial={{ x: -400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -400, opacity: 0 }}
            className="absolute left-8 top-32 bottom-8 w-[420px] z-20 glass rounded-[40px] overflow-hidden flex flex-col bg-bg-surface-solid/90 backdrop-blur-3xl shadow-2xl border border-border-glass"
          >
            <div className="p-10 space-y-10 overflow-y-auto no-scrollbar flex-grow">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="badge badge-blue">Доступен</span>
                    <span className="badge badge-amber">Инвест-проект</span>
                  </div>
                  <h2 className="text-4xl font-display font-bold text-text-primary tracking-tight">Участок {selectedPlot.id}</h2>
                  <p className="text-sm text-text-tertiary font-bold uppercase tracking-widest flex items-center gap-2">
                    <MapPin size={14} className="text-accent" />
                    Golden District, Алатау
                  </p>
                </div>
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-3 hover:bg-bg-input rounded-full transition-all text-text-tertiary hover:text-text-primary"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-bg-input rounded-[32px] border border-border-glass shadow-inner group hover:bg-bg-surface-solid transition-all">
                  <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-2">Площадь</div>
                  <div className="text-2xl font-display font-bold text-text-primary">{selectedPlot.area} га</div>
                </div>
                <div className="p-6 bg-bg-input rounded-[32px] border border-border-glass shadow-inner group hover:bg-bg-surface-solid transition-all">
                  <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-2">Цена</div>
                  <div className="text-2xl font-display font-bold text-accent">${(selectedPlot.price / 1000000).toFixed(1)}M</div>
                </div>
              </div>

              {/* SRS Score */}
              <div className="p-8 bg-accent/5 rounded-[40px] border border-accent/20 shadow-inner relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-white shadow-lg shadow-accent/20">
                        <Zap size={24} />
                      </div>
                      <span className="font-bold text-lg text-text-primary">SRS Score</span>
                    </div>
                    <span className="text-3xl font-display font-bold text-accent">{selectedPlot.srs}/100</span>
                  </div>
                  <div className="h-3 bg-bg-input rounded-full overflow-hidden shadow-inner border border-border-glass">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedPlot.srs}%` }}
                      className="h-full bg-accent rounded-full shadow-lg shadow-accent/40"
                    ></motion.div>
                  </div>
                  <p className="mt-6 text-sm text-text-secondary leading-relaxed font-medium">
                    Высокая готовность к застройке. Все коммуникации подведены к границе участка. Потенциал роста цены: +15% в год.
                  </p>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
              </div>

              {/* Details List */}
              <div className="space-y-6">
                <h4 className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Характеристики</h4>
                <div className="space-y-2">
                  {[
                    { label: 'Кадастровый номер', value: selectedPlot.cadastral },
                    { label: 'Целевое назначение', value: selectedPlot.type },
                    { label: 'Зонирование ПДП', value: 'Ж-4 (Многоэтажная)' },
                    { label: 'Ограничения', value: 'Нет' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-4 rounded-2xl hover:bg-bg-input transition-all group">
                      <span className="text-sm text-text-secondary font-medium">{item.label}</span>
                      <span className="text-sm font-bold text-text-primary group-hover:text-accent transition-colors">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-8 bg-bg-surface-solid border-t border-border-glass flex gap-4">
              <button className="flex-grow btn-primary py-5 rounded-[24px] font-bold text-lg shadow-xl shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                Оставить запрос
              </button>
              <button className="p-5 bg-bg-input hover:bg-bg-hover rounded-[24px] transition-all shadow-md text-accent border border-border-glass">
                <TrendingUp size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right Sidebar - GeoAI Qala Chat */}
      <div className="absolute right-8 top-32 bottom-8 z-20 flex flex-col gap-6 items-end">
        {/* Chat Toggle Button (if closed) */}
        {!isChatOpen && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsChatOpen(true)}
            className="w-20 h-20 bg-accent text-white rounded-[28px] flex items-center justify-center shadow-2xl shadow-accent/40 border-4 border-white/20 relative group"
          >
            <Bot size={36} />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-success rounded-full border-4 border-bg-base animate-pulse"></div>
            <div className="absolute right-full mr-4 px-4 py-2 bg-bg-surface-solid rounded-xl text-xs font-bold text-text-primary shadow-xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none border border-border-glass">
              Спросить GeoAI
            </div>
          </motion.button>
        )}

        {/* Chat Window */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ x: 400, opacity: 0, scale: 0.9 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: 400, opacity: 0, scale: 0.9 }}
              className="w-[420px] h-full glass rounded-[40px] overflow-hidden flex flex-col bg-bg-surface-solid/90 backdrop-blur-3xl shadow-2xl border border-border-glass"
            >
              {/* Chat Header */}
              <div className="p-8 bg-accent text-white flex items-center justify-between shadow-xl relative overflow-hidden">
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-14 h-14 bg-white/20 rounded-[20px] flex items-center justify-center backdrop-blur-md shadow-inner border border-white/20">
                    <Bot size={32} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg">GeoAI Qala</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                      <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Интеллектуальный поиск</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="p-3 hover:bg-white/10 rounded-full transition-all relative z-10"
                >
                  <X size={24} />
                </button>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              </div>

              {/* Chat Messages */}
              <div 
                ref={chatScrollRef}
                className="flex-grow overflow-y-auto p-8 space-y-8 no-scrollbar"
              >
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md ${
                        msg.role === 'user' ? 'bg-accent text-white' : 'bg-bg-input text-accent'
                      }`}>
                        {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                      </div>
                      <div className={`p-5 rounded-[24px] text-sm font-medium leading-relaxed shadow-sm ${
                        msg.role === 'user' 
                          ? 'bg-accent text-white rounded-tr-none' 
                          : 'bg-bg-input text-text-primary rounded-tl-none border border-border-glass'
                      }`}>
                        <div className="markdown-body">
                          <Markdown>{msg.content}</Markdown>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex gap-4 items-center">
                      <div className="w-10 h-10 rounded-xl bg-bg-input text-accent flex items-center justify-center shadow-md">
                        <Bot size={20} className="animate-pulse" />
                      </div>
                      <div className="flex gap-1.5 p-3 bg-bg-input rounded-full border border-border-glass">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce [animation-delay:0.4s]"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="p-8 bg-bg-surface-solid border-t border-border-glass">
                <div className="relative">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Напишите сообщение..." 
                    className="w-full bg-bg-input border border-border-glass rounded-[24px] py-5 px-8 pr-16 text-sm text-text-primary focus:outline-none focus:border-accent shadow-inner transition-all"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      input.trim() && !isLoading ? 'bg-accent text-white shadow-lg shadow-accent/20 hover:scale-105' : 'bg-bg-base text-text-tertiary'
                    }`}
                  >
                    <Send size={20} />
                  </button>
                </div>
                <div className="mt-4 flex gap-3 overflow-x-auto no-scrollbar pb-1">
                  {['Где ЖК?', 'Топ участков', 'ПДП Golden District'].map(tag => (
                    <button 
                      key={tag}
                      onClick={() => setInput(tag)}
                      className="whitespace-nowrap px-4 py-2 bg-bg-input rounded-xl text-[10px] font-bold text-text-tertiary hover:text-accent transition-all border border-border-glass hover:border-accent/30"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Map Controls */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-12 z-20 flex items-center gap-6">
        <div className="glass p-2.5 rounded-full flex items-center gap-2 bg-bg-surface-solid/80 backdrop-blur-2xl border border-border-glass shadow-2xl">
          <button className="p-4 hover:bg-bg-input rounded-full transition-all text-text-secondary hover:text-accent"><Plus size={24} /></button>
          <div className="w-px h-8 bg-border-glass"></div>
          <button className="p-4 hover:bg-bg-input rounded-full transition-all text-text-secondary hover:text-accent"><Minus size={24} /></button>
        </div>
        <button className="glass p-5 rounded-full bg-bg-surface-solid/80 backdrop-blur-2xl border border-border-glass shadow-2xl text-text-secondary hover:text-accent transition-all">
          <Layers size={28} />
        </button>
        <button className="glass p-5 rounded-full bg-bg-surface-solid/80 backdrop-blur-2xl border border-border-glass shadow-2xl text-text-secondary hover:text-accent transition-all">
          <Navigation size={28} />
        </button>
        <button className="glass p-5 rounded-full bg-bg-surface-solid/80 backdrop-blur-2xl border border-border-glass shadow-2xl text-text-secondary hover:text-accent transition-all">
          <MousePointer2 size={28} />
        </button>
      </div>
    </div>
  );
};

export default MapPage;
