import React, { useState } from 'react';
import { Filter, MapPin, Maximize2, FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { PLOTS } from '../data/mock';
import { cn } from '../lib/utils';

export function Marketplace() {
  const [selectedPlot, setSelectedPlot] = useState<any>(null);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Маркетплейс участков</h1>
          <p className="text-slate-500">Доступные земельные ресурсы города Алатау</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            <Filter size={16} />
            Фильтры
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors">
            Подать заявку
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PLOTS.map((plot) => (
          <div 
            key={plot.id} 
            className="glass-card overflow-hidden group cursor-pointer hover:ring-2 hover:ring-accent/20 transition-all"
            onClick={() => setSelectedPlot(plot)}
          >
            <div className="h-48 bg-slate-200 relative">
              <img 
                src={`https://picsum.photos/seed/${plot.id}/800/600`} 
                alt={plot.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4">
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                  plot.status === 'free' ? "bg-success/10 text-success border-success/20" : 
                  plot.status === 'processing' ? "bg-warning/10 text-warning border-warning/20" : 
                  "bg-slate-100 text-slate-500 border-slate-200"
                )}>
                  {plot.status === 'free' ? 'Свободен' : plot.status === 'processing' ? 'В работе' : 'Продан'}
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{plot.name}</h3>
                <p className="text-accent font-bold">₸{(plot.price / 1000000).toFixed(0)} млн</p>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                <MapPin size={14} />
                {plot.district}
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 p-2 rounded-lg">
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Площадь</p>
                  <p className="text-sm font-bold">{plot.area} га</p>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg">
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Назначение</p>
                  <p className="text-sm font-bold truncate">{plot.usage}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {plot.utilities.map(u => (
                  <span key={u} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded">
                    {u}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPlot && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">{selectedPlot.name} — Паспорт участка</h2>
                <p className="text-sm text-slate-500">ID: {selectedPlot.id} | {selectedPlot.district}</p>
              </div>
              <button 
                onClick={() => setSelectedPlot(null)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <Maximize2 size={20} className="rotate-45" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <img 
                    src={`https://picsum.photos/seed/${selectedPlot.id}-map/800/800`} 
                    alt="Map"
                    className="w-full aspect-square bg-slate-100 rounded-xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="glass-card p-4 border-accent/20 bg-accent/5">
                    <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                      <AlertCircle size={16} className="text-accent" />
                      Аналитика Citipedia
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Участок находится в зоне высокой инвестиционной привлекательности. Прогнозируемый рост стоимости земли в данном районе: +15% в год. Ближайшая точка подключения к магистральному газу — 150м.
                    </p>
                  </div>
                </div>

                <div className="space-y-8">
                  <section>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Технические параметры</h4>
                    <div className="space-y-3">
                      {[
                        { label: 'Кадастровый номер', value: '12:034:005:128' },
                        { label: 'Целевое назначение', value: selectedPlot.usage },
                        { label: 'Ограничения', value: 'Охранная зона ЛЭП (5%)' },
                        { label: 'Плотность застройки', value: '2.4' },
                        { label: 'Высотность', value: 'До 12 этажей' },
                      ].map(item => (
                        <div key={item.label} className="flex justify-between py-2 border-b border-slate-50">
                          <span className="text-sm text-slate-500">{item.label}</span>
                          <span className="text-sm font-bold">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Документация (Data Room)</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        'Акт на право частной собственности.pdf',
                        'Топографическая съемка 1:500.dwg',
                        'Технические условия (Вода/Канал).pdf',
                        'Заключение экологов.pdf'
                      ].map(doc => (
                        <div key={doc} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer group">
                          <div className="flex items-center gap-3">
                            <FileText size={18} className="text-slate-400" />
                            <span className="text-sm font-medium">{doc}</span>
                          </div>
                          <button className="text-accent opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold">Скачать</button>
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className="pt-6">
                    <button className="w-full py-4 bg-accent text-white rounded-xl font-bold shadow-lg shadow-accent/20 hover:bg-accent/90 transition-all">
                      Забронировать участок
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
