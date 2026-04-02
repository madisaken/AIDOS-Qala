import React from 'react';
import { 
  Activity, 
  Calendar, 
  DollarSign, 
  AlertTriangle, 
  ChevronRight,
  Camera,
  Box
} from 'lucide-react';
import { PROJECTS } from '../data/mock';
import { cn } from '../lib/utils';

export function Monitoring() {
  const project = PROJECTS[0];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Мониторинг проекта</h1>
          <p className="text-slate-500">{project.name} | {project.developer}</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            <Camera size={16} />
            Live Камеры
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors">
            Отчет за неделю
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* 3D Placeholder */}
          <div className="glass-card aspect-video relative overflow-hidden bg-slate-900 group">
            <img 
              src="https://picsum.photos/seed/alatau-3d/1200/800?grayscale" 
              alt="3D Model Placeholder"
              className="w-full h-full object-cover opacity-40"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8">
              <Box size={48} className="mb-4 text-accent animate-bounce" />
              <h3 className="text-xl font-bold mb-2">Цифровой двойник (3D BIM)</h3>
              <p className="text-slate-400 max-w-md text-sm">
                Интерактивная модель проекта интегрирована с графиком СМР. Нажмите для входа в режим инспекции.
              </p>
              <button className="mt-6 px-6 py-2 bg-accent rounded-full text-sm font-bold hover:bg-accent/90 transition-all">
                Открыть модель
              </button>
            </div>
            <div className="absolute bottom-4 left-4 flex gap-2">
              <span className="px-2 py-1 bg-black/50 backdrop-blur-md rounded text-[10px] font-mono text-white">LOD: 400</span>
              <span className="px-2 py-1 bg-black/50 backdrop-blur-md rounded text-[10px] font-mono text-white">SYNC: 2m ago</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-accent/10 text-accent rounded-lg">
                  <Activity size={20} />
                </div>
                <h4 className="font-bold text-sm">Прогресс</h4>
              </div>
              <p className="text-2xl font-bold">{project.progress}%</p>
              <div className="w-full h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-accent" style={{ width: `${project.progress}%` }}></div>
              </div>
            </div>

            <div className="glass-card p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-success/10 text-success rounded-lg">
                  <DollarSign size={20} />
                </div>
                <h4 className="font-bold text-sm">Бюджет</h4>
              </div>
              <p className="text-2xl font-bold">₸{(project.spent / 1000000000).toFixed(1)} / {(project.budget / 1000000000).toFixed(1)}</p>
              <p className="text-[10px] text-slate-500 mt-1">млрд тенге (освоено 44%)</p>
            </div>

            <div className="glass-card p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-warning/10 text-warning rounded-lg">
                  <Calendar size={20} />
                </div>
                <h4 className="font-bold text-sm">Сроки</h4>
              </div>
              <p className="text-2xl font-bold">640 дн.</p>
              <p className="text-[10px] text-slate-500 mt-1">до завершения (по графику)</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="font-bold mb-6 flex items-center justify-between">
              Карточки рисков
              <span className="text-xs font-normal text-slate-500">Всего: 4</span>
            </h3>
            <div className="space-y-4">
              {[
                { title: 'Задержка поставки лифтов', level: 'high', desc: 'Риск срыва сроков на 2 недели' },
                { title: 'Повышение цен на арматуру', level: 'medium', desc: 'Влияние на бюджет: +2.5%' },
                { title: 'Погодные условия (ветер)', level: 'low', desc: 'Остановка крановых работ' },
              ].map(risk => (
                <div key={risk.title} className="p-4 rounded-xl border border-slate-100 bg-slate-50">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm font-bold pr-4">{risk.title}</h4>
                    <span className={cn(
                      "w-2 h-2 rounded-full",
                      risk.level === 'high' ? "bg-danger shadow-[0_0_8px_rgba(239,68,68,0.5)]" :
                      risk.level === 'medium' ? "bg-warning" : "bg-success"
                    )}></span>
                  </div>
                  <p className="text-xs text-slate-500">{risk.desc}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-sm font-bold text-slate-500 hover:text-accent transition-colors flex items-center justify-center gap-1">
              Все риски
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-bold mb-6">Ключевые события</h3>
            <div className="space-y-6">
              {[
                { date: '20 Мар', event: 'Заливка плиты 12 этажа', status: 'upcoming' },
                { date: '15 Мар', event: 'Завершение остекления блока А', status: 'completed' },
                { date: '10 Мар', event: 'Подключение к электросетям', status: 'completed' },
              ].map(item => (
                <div key={item.event} className="flex gap-4">
                  <div className="text-center min-w-[48px]">
                    <p className="text-xs font-bold text-slate-900">{item.date.split(' ')[0]}</p>
                    <p className="text-[10px] text-slate-500 uppercase">{item.date.split(' ')[1]}</p>
                  </div>
                  <div className="flex-1">
                    <p className={cn(
                      "text-sm font-medium",
                      item.status === 'completed' ? "text-slate-400 line-through" : "text-slate-900"
                    )}>
                      {item.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
