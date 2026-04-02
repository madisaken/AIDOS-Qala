import React, { useState } from 'react';
import { 
  Handshake, 
  Search, 
  Filter, 
  ChevronRight, 
  MapPin, 
  Calendar, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  MoreVertical,
  ArrowRight,
  FileText,
  ExternalLink,
  AlertCircle,
  Building2
} from 'lucide-react';
import { motion } from 'motion/react';
import { mockDeals, mockPlots } from '../constants';

const DealsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'closed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getPlotInfo = (id: string) => mockPlots.find(p => p.id === id);

  const filteredDeals = mockDeals.filter(deal => {
    const plot = getPlotInfo(deal.plotId);
    const matchesSearch = 
      deal.plotId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deal.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (plot?.cadastral.includes(searchQuery) || false);
    
    if (activeTab === 'active') return matchesSearch && deal.status !== 'closed';
    if (activeTab === 'closed') return matchesSearch && deal.status === 'closed';
    return matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'request_sent': return <span className="badge badge-blue">Запрос отправлен</span>;
      case 'negotiation': return <span className="badge badge-amber">Переговоры</span>;
      case 'escrow': return <span className="badge badge-green">Эскроу</span>;
      case 'closed': return <span className="badge badge-blue">Сделка закрыта</span>;
      default: return null;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest mb-2">
            <Handshake size={14} />
            <span>Транзакции и сделки</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight">Мои сделки</h1>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary" size={18} />
            <input 
              type="text" 
              placeholder="Поиск по ID или объекту..." 
              className="bg-bg-input border border-border-glass rounded-2xl py-3 pl-12 pr-6 text-sm focus:outline-none focus:border-accent transition-all w-64"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="btn-secondary glass px-6">
            <Filter size={18} />
            Фильтры
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { label: 'Всего сделок', value: mockDeals.length, icon: <Handshake size={24} />, color: 'bg-accent-light text-accent' },
          { label: 'В переговорах', value: mockDeals.filter(d => d.status === 'negotiation').length, icon: <MessageSquare size={24} />, color: 'bg-warning-light text-warning' },
          { label: 'На эскроу', value: mockDeals.filter(d => d.status === 'escrow').length, icon: <CheckCircle2 size={24} />, color: 'bg-success-light text-success' },
          { label: 'Завершено', value: mockDeals.filter(d => d.status === 'closed').length, icon: <CheckCircle2 size={24} />, color: 'bg-info-light text-info' },
        ].map((stat, idx) => (
          <div key={idx} className="card p-8 flex flex-col justify-between group hover:shadow-2xl transition-all">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-inner ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <div className="text-3xl font-display font-bold text-text-primary">{stat.value}</div>
              <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mt-1">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs & List */}
      <div className="space-y-8">
        <div className="flex p-1.5 bg-bg-input rounded-[24px] w-fit border border-border-glass">
          {['all', 'active', 'closed'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-8 py-3 rounded-[18px] text-sm font-bold transition-all
                ${activeTab === tab ? 'bg-bg-surface-solid text-accent shadow-lg' : 'text-text-secondary hover:text-text-primary'}`}
            >
              {tab === 'all' ? 'Все' : tab === 'active' ? 'Активные' : 'Завершенные'}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredDeals.map((deal, idx) => {
            const plot = getPlotInfo(deal.plotId);
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="card p-8 flex flex-col lg:flex-row gap-10 items-center group hover:shadow-2xl hover:shadow-accent/5"
              >
                <div className="w-20 h-20 bg-bg-input rounded-[24px] flex items-center justify-center text-accent flex-shrink-0 shadow-inner group-hover:bg-accent group-hover:text-white transition-all">
                  <Handshake size={36} />
                </div>
                
                <div className="flex-grow w-full grid grid-cols-1 md:grid-cols-3 gap-10">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h4 className="font-bold text-2xl text-text-primary">Участок {deal.plotId}</h4>
                      {getStatusBadge(deal.status)}
                    </div>
                    <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest flex items-center gap-1.5">
                      <MapPin size={12} />
                      {plot?.cadastral}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Владелец</div>
                    <div className="text-lg font-bold text-text-primary">{deal.owner}</div>
                    <div className="text-[10px] text-success font-bold uppercase tracking-widest flex items-center gap-1.5">
                      <CheckCircle2 size={12} />
                      Верифицирован
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Последнее обновление</div>
                    <div className="text-lg font-bold text-text-primary flex items-center gap-2">
                      <Calendar size={18} className="text-text-tertiary" />
                      {new Date(deal.date).toLocaleDateString('ru-RU')}
                    </div>
                    {deal.response && (
                      <div className="text-[10px] text-accent font-bold uppercase tracking-widest flex items-center gap-1.5">
                        <MessageSquare size={12} />
                        {deal.response}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 w-full lg:w-auto">
                  <button className="flex-grow lg:flex-grow-0 btn-secondary glass px-8 py-4 text-sm font-bold">Чат</button>
                  <button className="flex-grow lg:flex-grow-0 btn-primary px-8 py-4 text-sm font-bold">Детали</button>
                  <button className="p-3 hover:bg-bg-input rounded-xl transition-colors text-text-tertiary"><MoreVertical size={20} /></button>
                </div>
              </motion.div>
            );
          })}
          
          {filteredDeals.length === 0 && (
            <div className="card p-24 text-center border-dashed border-2 border-border-glass bg-transparent">
              <div className="w-20 h-20 bg-bg-input rounded-full flex items-center justify-center text-text-tertiary mx-auto mb-6">
                <Search size={40} />
              </div>
              <h3 className="text-2xl font-bold text-text-secondary">Сделок не найдено</h3>
              <p className="text-text-tertiary mt-2 font-medium">Попробуйте изменить параметры поиска или фильтры</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DealsPage;
