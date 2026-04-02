import React from 'react';
import { CheckCircle2, Clock, AlertCircle, ArrowRight, Building2, User } from 'lucide-react';
import { PERMIT_STEPS } from '../data/mock';
import { cn } from '../lib/utils';

export function Permits() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Трекер разрешений</h1>
          <p className="text-slate-500">Мониторинг процесса согласования проекта: Alatau Residential Complex</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-slate-500">Общий прогресс</p>
            <p className="text-lg font-bold">65%</p>
          </div>
          <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-success w-[65%]"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-card p-8">
            <h3 className="text-lg font-bold mb-8">Маршрут согласования</h3>
            
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-100"></div>
              
              <div className="space-y-12">
                {PERMIT_STEPS.map((step, index) => (
                  <div key={step.id} className="relative flex gap-8 group">
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center z-10 border-4 border-white shadow-sm transition-all",
                      step.status === 'completed' ? "bg-success text-white" :
                      step.status === 'in-progress' ? "bg-accent text-white animate-pulse" :
                      "bg-slate-100 text-slate-400"
                    )}>
                      {step.status === 'completed' ? <CheckCircle2 size={20} /> : 
                       step.status === 'in-progress' ? <Clock size={20} /> : 
                       <span className="text-sm font-bold">{index + 1}</span>}
                    </div>
                    
                    <div className="flex-1 pt-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className={cn(
                            "font-bold text-lg transition-colors",
                            step.status === 'waiting' ? "text-slate-400" : "text-slate-900"
                          )}>
                            {step.title}
                          </h4>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                              <Building2 size={12} />
                              {step.authority}
                            </span>
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                              <Clock size={12} />
                              Дедлайн: {step.deadline}
                            </span>
                          </div>
                        </div>
                        
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                          step.status === 'completed' ? "bg-success/10 text-success" :
                          step.status === 'in-progress' ? "bg-accent/10 text-accent" :
                          "bg-slate-100 text-slate-500"
                        )}>
                          {step.status === 'completed' ? 'Завершено' :
                           step.status === 'in-progress' ? 'В процессе' :
                           'Ожидание'}
                        </span>
                      </div>
                      
                      {step.status === 'in-progress' && (
                        <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                          <p className="text-sm text-slate-600 mb-3">Текущий статус: Документы на рассмотрении у экспертной комиссии.</p>
                          <div className="flex gap-2">
                            <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors">
                              Чат с куратором
                            </button>
                            <button className="px-3 py-1.5 bg-accent text-white rounded-lg text-xs font-bold hover:bg-accent/90 transition-colors">
                              Догрузить документы
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h4 className="font-bold mb-4">Ответственные лица</h4>
            <div className="space-y-4">
              {[
                { name: 'Даурен Асанов', role: 'Главный архитектор', org: 'Управление архитектуры' },
                { name: 'Елена Ким', role: 'Ведущий эксперт', org: 'Госэкспертиза' },
                { name: 'Марат Оспанов', role: 'Инспектор', org: 'ГАСК' },
              ].map(person => (
                <div key={person.name} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                    <User size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{person.name}</p>
                    <p className="text-[10px] text-slate-500">{person.role} | {person.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 bg-warning/5 border-warning/20">
            <h4 className="font-bold text-warning flex items-center gap-2 mb-2">
              <AlertCircle size={18} />
              Внимание
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Срок действия ТУ на водоснабжение истекает через 14 дней. Рекомендуется подать заявку на пролонгацию.
            </p>
            <button className="mt-4 w-full py-2 bg-warning text-white rounded-lg text-xs font-bold hover:bg-warning/90 transition-colors">
              Продлить ТУ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
