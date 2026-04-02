import React, { useState } from 'react';
import { 
  Building2, 
  Eye, 
  MessageSquare, 
  Handshake, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  TrendingUp, 
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { mockPlots, currentUser } from '../constants';

const OwnerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'objects' | 'requests' | 'analytics'>('objects');
  const [searchQuery, setSearchQuery] = useState('');

  const ownerPlots = mockPlots.filter(plot => plot.owner === currentUser.company);

  const stats = [
    { label: 'Мои объекты', value: ownerPlots.length, icon: <Building2 size={20} />, color: 'bg-accent-light text-accent' },
    { label: 'Просмотры', value: '1,248', icon: <Eye size={20} />, color: 'bg-info-light text-info', trend: '+12%' },
    { label: 'Запросы', value: '24', icon: <MessageSquare size={20} />, color: 'bg-warning-light text-warning', trend: '+5%' },
    { label: 'Сделки', value: '2', icon: <Handshake size={20} />, color: 'bg-success-light text-success' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-text-primary">Кабинет владельца</h1>
          <p className="text-text-secondary">Управление объектами и аналитика спроса</p>
        </div>
        <button className="btn-primary">
          <Plus size={20} />
          Добавить объект
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="card p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                {stat.icon}
              </div>
              {stat.trend && (
                <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend.startsWith('+') ? 'text-success' : 'text-error'}`}>
                  {stat.trend.startsWith('+') ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {stat.trend}
                </div>
              )}
            </div>
            <div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-text-tertiary uppercase font-bold tracking-widest mt-1">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {[
          { id: 'objects', label: 'Мои объекты', icon: <Building2 size={16} /> },
          { id: 'requests', label: 'Входящие запросы', icon: <MessageSquare size={16} /> },
          { id: 'analytics', label: 'Аналитика спроса', icon: <TrendingUp size={16} /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-4 text-sm font-bold transition-all flex items-center gap-2 border-b-2 ${
              activeTab === tab.id 
                ? 'border-accent text-accent' 
                : 'border-transparent text-text-tertiary hover:text-text-primary'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'objects' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
              <div className="relative flex-grow max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={18} />
                <input 
                  type="text" 
                  placeholder="Поиск по названию или кадастру..." 
                  className="input pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="btn-secondary">
                <Filter size={18} />
                Фильтры
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {ownerPlots.map((plot) => (
                <motion.div 
                  key={plot.id}
                  whileHover={{ y: -2 }}
                  className="card p-6 flex flex-col md:flex-row gap-6 items-center bg-bg-surface-solid"
                >
                  <div className="w-16 h-16 bg-bg-base rounded-2xl flex items-center justify-center text-accent flex-shrink-0">
                    <Building2 size={32} />
                  </div>
                  <div className="flex-grow w-full">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-lg">{plot.name}</h3>
                          {plot.verified && <CheckCircle2 size={16} className="text-success" />}
                        </div>
                        <div className="text-xs text-text-tertiary font-bold uppercase tracking-widest">{plot.cadastral}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-accent">₸{(plot.total / 1000000).toFixed(1)} млн</div>
                        <div className="text-xs text-text-tertiary font-bold uppercase tracking-widest">{plot.area.toLocaleString()} м²</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-6 mt-4">
                      <div className="flex items-center gap-2">
                        <Eye size={14} className="text-text-tertiary" />
                        <span className="text-xs text-text-secondary">Просмотры: <span className="font-bold text-text-primary">{plot.views}</span></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageSquare size={14} className="text-text-tertiary" />
                        <span className="text-xs text-text-secondary">Запросы: <span className="font-bold text-text-primary">{plot.requests}</span></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${plot.srs >= 70 ? 'bg-success' : 'bg-warning'}`}></div>
                        <span className="text-xs text-text-secondary">SRS: <span className="font-bold text-text-primary">{plot.srs}</span></span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <button className="flex-grow md:flex-grow-0 btn-secondary py-2 px-4 text-sm">Редактировать</button>
                    <button className="btn-secondary p-2"><MoreVertical size={18} /></button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="card p-0 overflow-hidden bg-bg-surface-solid">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-bg-base border-b border-border">
                    <th className="p-4 text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Компания</th>
                    <th className="p-4 text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Объект</th>
                    <th className="p-4 text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Намерение</th>
                    <th className="p-4 text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Бюджет</th>
                    <th className="p-4 text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Статус</th>
                    <th className="p-4 text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Дата</th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { company: 'BI Group', plot: 'GD-002', intent: 'Покупка', budget: '₸300M', status: 'new', date: '12.03.2026' },
                    { company: 'Bazis-A', plot: 'GD-002', intent: 'Покупка', budget: '₸280M', status: 'pending', date: '10.03.2026' },
                    { company: 'Ramms', plot: 'GD-001', intent: 'Аренда', budget: '₸2.5M/мес', status: 'rejected', date: '05.03.2026' },
                  ].map((req, i) => (
                    <tr key={i} className="hover:bg-bg-hover transition-colors group">
                      <td className="p-4">
                        <div className="font-bold text-sm">{req.company}</div>
                        <div className="text-[10px] text-text-tertiary font-bold uppercase tracking-widest">Верифицирован ✅</div>
                      </td>
                      <td className="p-4 font-bold text-sm text-accent">{req.plot}</td>
                      <td className="p-4 text-sm">{req.intent}</td>
                      <td className="p-4 font-bold text-sm">{req.budget}</td>
                      <td className="p-4">
                        <span className={`badge ${
                          req.status === 'new' ? 'badge-blue' : 
                          req.status === 'pending' ? 'badge-amber' : 'badge-red'
                        }`}>
                          {req.status === 'new' ? 'Новый' : req.status === 'pending' ? 'В работе' : 'Отклонен'}
                        </span>
                      </td>
                      <td className="p-4 text-xs text-text-secondary">{req.date}</td>
                      <td className="p-4 text-right">
                        <button className="p-2 hover:bg-bg-base rounded-lg transition-colors">
                          <ChevronRight size={18} className="text-text-tertiary group-hover:text-accent" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card p-8 bg-bg-surface-solid">
              <h3 className="text-lg font-display font-bold mb-6">Динамика просмотров</h3>
              <div className="h-64 bg-bg-base rounded-2xl flex items-center justify-center text-text-tertiary">
                <TrendingUp size={48} className="opacity-20" />
                <span className="ml-4 font-bold uppercase tracking-widest text-xs">График просмотров</span>
              </div>
            </div>
            <div className="card p-8 bg-bg-surface-solid">
              <h3 className="text-lg font-display font-bold mb-6">География интереса</h3>
              <div className="space-y-4">
                {[
                  { label: 'Казахстан', value: 85 },
                  { label: 'Китай', value: 8 },
                  { label: 'ОАЭ', value: 4 },
                  { label: 'Турция', value: 3 },
                ].map((item, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{item.label}</span>
                      <span>{item.value}%</span>
                    </div>
                    <div className="h-2 bg-bg-base rounded-full overflow-hidden">
                      <div className="h-full bg-accent" style={{ width: `${item.value}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;
