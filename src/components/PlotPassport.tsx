import React, { useState } from 'react';
import { 
  MapPin, 
  CheckCircle2, 
  FileText, 
  Zap, 
  Droplets, 
  Flame, 
  Wind, 
  TrendingUp, 
  Download, 
  Calculator, 
  Handshake, 
  Heart,
  Eye,
  MessageSquare,
  Calendar,
  AlertCircle,
  ChevronRight,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Plot } from '../types';

interface PlotPassportProps {
  plot: Plot;
  onClose: () => void;
}

const PlotPassport: React.FC<PlotPassportProps> = ({ plot, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'docs' | 'infra' | 'env' | 'analytics'>('overview');
  const [showBestUse, setShowBestUse] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Обзор', icon: <MapPin size={16} /> },
    { id: 'docs', label: 'Документы', icon: <FileText size={16} /> },
    { id: 'infra', label: 'Инфраструктура', icon: <Zap size={16} /> },
    { id: 'env', label: 'Окружение', icon: <Wind size={16} /> },
    { id: 'analytics', label: 'Аналитика', icon: <TrendingUp size={16} /> },
  ];

  const getSrsColor = (score: number) => {
    if (score >= 70) return 'var(--success)';
    if (score >= 40) return 'var(--warning)';
    return 'var(--error)';
  };

  return (
    <div className="flex flex-col h-full bg-bg-base">
      {/* Header */}
      <div className="p-8 pb-0">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">{plot.cadastral}</span>
              <div className="badge badge-green">
                <CheckCircle2 size={12} />
                Верифицирован
              </div>
            </div>
            <h1 className="text-3xl font-display font-bold text-text-primary">{plot.name}</h1>
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <span className="flex items-center gap-1"><MapPin size={14} /> {plot.district} District</span>
              <span className="flex items-center gap-1"><CheckCircle2 size={14} /> {plot.zoneLabel} ({plot.zone})</span>
              <span className="flex items-center gap-1"><TrendingUp size={14} /> {plot.area.toLocaleString()} м²</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Статус</div>
              <div className="text-sm font-bold text-warning">🟡 Рассматривает предложения</div>
            </div>
            <div className="w-px h-10 bg-border"></div>
            <div className="text-right">
              <div className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Владелец</div>
              <div className="text-sm font-bold text-text-primary flex items-center gap-1">
                {plot.owner}
                <CheckCircle2 size={14} className="text-success" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-4 text-sm font-bold transition-all flex items-center gap-2 border-b-2 whitespace-nowrap ${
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
      </div>

      {/* Content Area */}
      <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        <div className="flex-grow overflow-y-auto p-8 space-y-12">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-12"
              >
                {/* Map Preview */}
                <div className="h-64 bg-bg-input rounded-3xl border border-border-glass overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center text-text-tertiary">
                    <MapPin size={48} className="opacity-20" />
                  </div>
                  <div className="absolute bottom-4 left-4 glass px-4 py-2 text-xs font-bold">
                    43.290°N, 77.025°E
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {[
                    { label: 'Площадь', value: `${plot.area.toLocaleString()} м²` },
                    { label: 'Зона ПДП', value: plot.zone },
                    { label: 'Макс. этажность', value: `${plot.maxFloors} этажей` },
                    { label: 'Плотность', value: plot.density },
                    { label: 'Красные линии', value: '5 м от дороги' },
                    { label: 'Статус', value: 'Свободен' },
                  ].map((m, i) => (
                    <div key={i} className="card p-6 bg-bg-surface-solid">
                      <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-1">{m.label}</div>
                      <div className="text-lg font-bold text-text-primary">{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* SRS Block */}
                <div className="card p-8 bg-accent-subtle border-accent-border">
                  <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-bg-base" />
                        <circle 
                          cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                          strokeDasharray={364}
                          strokeDashoffset={364 - (364 * plot.srs) / 100}
                          className="text-accent transition-all duration-1000"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold">{plot.srs}</span>
                        <span className="text-[10px] font-bold text-text-tertiary uppercase">из 100</span>
                      </div>
                    </div>
                    <div className="flex-grow space-y-6 w-full">
                      <h3 className="text-xl font-display font-bold">Site Readiness Score</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                        {[
                          { label: 'Инженерные сети', score: plot.srsDetail.eng },
                          { label: 'Транспорт', score: plot.srsDetail.transport },
                          { label: 'Документация', score: plot.srsDetail.docs },
                          { label: 'Соседние проекты', score: plot.srsDetail.neighbors },
                        ].map((s, i) => (
                          <div key={i} className="space-y-1">
                            <div className="flex justify-between text-xs font-bold">
                              <span>{s.label}</span>
                              <span>{s.score}</span>
                            </div>
                            <div className="h-1.5 bg-bg-base rounded-full overflow-hidden">
                              <div className="h-full bg-accent" style={{ width: `${s.score}%` }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-bg-surface-solid rounded-xl border border-border-glass text-xs">
                        <AlertCircle size={14} className="text-accent" />
                        <span className="text-text-secondary">💡 Рекомендация: подключение газа увеличит SRS до ~75</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'docs' && (
              <motion.div key="docs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h3 className="text-xl font-display font-bold">Документация</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Правоустанавливающий акт', status: 'verified', size: '2.4 MB' },
                    { name: 'Кадастровый план', status: 'verified', size: '1.8 MB' },
                    { name: 'Выписка из ЕГКН', status: 'verified', size: '0.5 MB' },
                    { name: 'Технические условия (ТУ)', status: 'pending', size: '—' },
                  ].map((doc, i) => (
                    <div key={i} className="card p-4 flex items-center justify-between bg-bg-surface-solid group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-bg-base rounded-xl flex items-center justify-center text-text-tertiary group-hover:text-accent transition-colors">
                          <FileText size={20} />
                        </div>
                        <div>
                          <div className="text-sm font-bold">{doc.name}</div>
                          <div className="text-[10px] text-text-tertiary uppercase font-bold tracking-widest">{doc.size}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {doc.status === 'verified' ? (
                          <div className="badge badge-green">Проверено</div>
                        ) : (
                          <div className="badge badge-amber">В работе</div>
                        )}
                        <button className="p-2 hover:bg-bg-hover rounded-lg transition-colors">
                          <Download size={18} className="text-text-tertiary" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'infra' && (
              <motion.div key="infra" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: 'Дороги', value: plot.infra.roads, icon: <MapPin size={20} />, status: 'success' },
                  { label: 'Электро', value: plot.infra.electro, icon: <Zap size={20} />, status: 'success' },
                  { label: 'Вода', value: plot.infra.water, icon: <Droplets size={20} />, status: 'success' },
                  { label: 'Газ', value: plot.infra.gas, icon: <Flame size={20} />, status: 'warning' },
                  { label: 'Канализация', value: plot.infra.sewer, icon: <Droplets size={20} />, status: 'warning' },
                ].map((infra, i) => (
                  <div key={i} className="card p-6 bg-bg-surface-solid flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${infra.status === 'success' ? 'bg-success-light text-success' : 'bg-warning-light text-warning'}`}>
                      {infra.icon}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-text-tertiary uppercase tracking-widest mb-1">{infra.label}</div>
                      <div className="text-base font-bold">{infra.value}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'analytics' && (
              <motion.div key="analytics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                {!showBestUse ? (
                  <div className="card p-12 text-center space-y-6 bg-bg-surface-solid relative overflow-hidden">
                    <div className="absolute inset-0 bg-bg-base/40 backdrop-blur-md z-10 flex flex-col items-center justify-center p-8">
                      <div className="w-16 h-16 bg-accent-light rounded-full flex items-center justify-center text-accent mb-6">
                        <Lock size={32} />
                      </div>
                      <h3 className="text-2xl font-display font-bold mb-2">🔒 Best Use Сценарии</h3>
                      <p className="text-text-secondary max-w-md mb-8">
                        Узнайте, что выгоднее всего построить на этом участке. AI-генерируемый отчёт на основе ПДП и рыночных данных.
                      </p>
                      <button 
                        onClick={() => setShowBestUse(true)}
                        className="btn-primary"
                      >
                        Заказать отчёт · от $1 500
                        <ChevronRight size={18} />
                      </button>
                    </div>
                    {/* Blurred content preview */}
                    <div className="grid grid-cols-3 gap-4 opacity-20 filter blur-sm">
                      {[1,2,3].map(i => <div key={i} className="h-40 bg-bg-base rounded-2xl"></div>)}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        { title: 'Офис класса A', floors: 12, gla: '9 000 м²', yield: '12-15%', demand: 'Высокий', recommended: true },
                        { title: 'Mixed-use', floors: 10, gla: '7 200 м²', yield: '10-13%', demand: 'Средний', recommended: false },
                        { title: 'Бутик-отель 4*', floors: 8, gla: '5 500 м²', yield: '8-11%', demand: 'Средний', recommended: false },
                      ].map((scenario, i) => (
                        <div key={i} className={`card p-6 bg-bg-surface-solid border-2 transition-all ${scenario.recommended ? 'border-accent shadow-lg shadow-accent/10' : 'border-transparent'}`}>
                          {scenario.recommended && <div className="text-[10px] font-bold text-accent uppercase tracking-widest mb-4">⭐ Рекомендуемый</div>}
                          <h4 className="text-lg font-bold mb-4">{scenario.title}</h4>
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                              <span className="text-text-tertiary">Этажность</span>
                              <span className="font-bold">{scenario.floors} этажей</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-text-tertiary">Площадь GLA</span>
                              <span className="font-bold">{scenario.gla}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-text-tertiary">Доходность</span>
                              <span className="font-bold text-success">{scenario.yield}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-text-tertiary">Спрос</span>
                              <span className={`font-bold ${scenario.demand === 'Высокий' ? 'text-success' : 'text-warning'}`}>{scenario.demand}</span>
                            </div>
                          </div>
                          <button className="w-full mt-6 btn-secondary py-2">Выбрать</button>
                        </div>
                      ))}
                    </div>

                    {/* Investment Model */}
                    <div className="card p-8 bg-bg-surface-solid border-border-glass">
                      <h3 className="text-xl font-display font-bold mb-8">💰 Инвестиционная модель: Офис класса A</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-4">
                          {[
                            { label: 'Стоимость земли', value: '₸562 500 000' },
                            { label: 'Стоимость стройки', value: '₸1 350 000 000' },
                            { label: 'Итого CAPEX', value: '₸1 912 500 000' },
                            { label: 'Годовой доход аренды', value: '₸324 000 000' },
                          ].map((item, i) => (
                            <div key={i} className="flex justify-between py-3 border-b border-border text-sm">
                              <span className="text-text-secondary">{item.label}</span>
                              <span className="font-bold">{item.value}</span>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-4">
                          {[
                            { label: 'Cap Rate', value: '13.5%' },
                            { label: 'IRR', value: '18.2%' },
                            { label: 'Срок окупаемости', value: '7.4 года' },
                            { label: 'NPV', value: '₸487 000 000' },
                          ].map((item, i) => (
                            <div key={i} className="flex justify-between py-3 border-b border-border text-sm">
                              <span className="text-text-secondary">{item.label}</span>
                              <span className="font-bold text-accent">{item.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-12 p-6 bg-accent-subtle rounded-2xl border border-accent-border flex flex-col md:flex-row justify-between items-center gap-6">
                        <div>
                          <div className="text-xs font-bold text-text-tertiary uppercase tracking-widest mb-1">Обоснованная цена ЗУ</div>
                          <div className="text-3xl font-bold text-accent">₸620 000 000</div>
                        </div>
                        <div className="text-sm text-text-secondary max-w-sm">
                          ✅ Текущая цена земли (₸562M) ниже обоснованной. Проект экономически целесообразен.
                        </div>
                        <button className="btn-primary">
                          Отправить запрос
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sticky Sidebar */}
        <div className="w-full lg:w-[380px] bg-bg-surface-solid border-l border-border p-8 space-y-8">
          <div className="space-y-6">
            <div>
              <div className="text-xs font-bold text-text-tertiary uppercase tracking-widest mb-1">Цена</div>
              <div className="text-3xl font-bold text-text-primary">₸38 000 / м²</div>
              <div className="text-lg font-bold text-accent mt-1">₸311 600 000 всего</div>
              <div className="text-sm text-text-tertiary mt-1">≈ $625 000</div>
            </div>

            <div className="space-y-3">
              <button className="w-full btn-primary py-4 text-base">
                <Handshake size={20} />
                Отправить запрос
              </button>
              <button className="w-full btn-secondary py-4 text-base">
                <Calculator size={20} />
                Рассчитать кредит
              </button>
            </div>

            <div className="flex gap-2">
              <button className="flex-grow btn-secondary py-3">
                <Heart size={18} />
                В избранное
              </button>
              <button className="btn-secondary p-3">
                <Download size={18} />
              </button>
            </div>
          </div>

          <div className="h-px bg-border"></div>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-text-secondary flex items-center gap-2"><Eye size={14} /> Просмотры</span>
              <span className="font-bold">187</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-text-secondary flex items-center gap-2"><MessageSquare size={14} /> Запросы</span>
              <span className="font-bold">3</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-text-secondary flex items-center gap-2"><Calendar size={14} /> Добавлен</span>
              <span className="font-bold">12 дней назад</span>
            </div>
          </div>

          <div className="p-4 bg-bg-base rounded-2xl border border-border text-xs text-text-secondary leading-relaxed">
            💡 BI Group уже владеет 2 участками в этом районе. Этот участок идеально подходит для расширения вашего портфеля.
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlotPassport;
