import React, { useState } from 'react';
import { 
  Building2, 
  ChevronLeft, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  TrendingUp, 
  MapPin, 
  FileText, 
  Camera, 
  Box, 
  ChevronDown,
  ChevronUp,
  Download,
  Phone,
  ArrowLeft,
  Share2,
  Plus,
  Activity,
  Maximize2,
  AlertTriangle,
  Check,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { mockProjects } from '../constants';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<'monitoring' | 'permits'>('monitoring');
  
  const project = mockProjects.find(p => p.id === id);

  if (!project) return <div className="p-20 text-center font-bold text-2xl">Проект не найден</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      {/* Breadcrumbs & Header */}
      <div className="space-y-6">
        <Link to="/projects" className="inline-flex items-center gap-2 text-text-tertiary hover:text-accent font-bold text-xs uppercase tracking-widest transition-colors">
          <ArrowLeft size={14} />
          Назад к проектам
        </Link>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className={`badge ${project.status === 'construction' ? 'badge-amber' : 'badge-blue'}`}>
                {project.status === 'construction' ? 'Строительство' : 'Проектирование'}
              </span>
              <span className="text-text-tertiary text-xs font-bold uppercase tracking-widest">ID: {project.id}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-text-primary tracking-tight">{project.name}</h1>
            <div className="flex items-center gap-4 mt-4 text-text-secondary font-medium">
              <span className="flex items-center gap-1.5"><MapPin size={16} className="text-accent" /> Golden District, уч. {project.plotId}</span>
              <span className="text-text-tertiary">•</span>
              <span className="flex items-center gap-1.5"><Calendar size={16} className="text-accent" /> Сдача: {new Date(project.plannedEnd).toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })}</span>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button className="btn-secondary glass px-6">
              <Share2 size={18} />
              Поделиться
            </button>
            <button className="btn-primary px-8">
              <Plus size={18} />
              Обновить статус
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1.5 bg-bg-input rounded-[24px] w-fit border border-border-glass">
        <button 
          onClick={() => setActiveTab('monitoring')}
          className={`px-8 py-3 rounded-[18px] text-sm font-bold transition-all flex items-center gap-2
            ${activeTab === 'monitoring' ? 'bg-bg-surface-solid text-accent shadow-lg' : 'text-text-secondary hover:text-text-primary'}`}
        >
          <Activity size={18} />
          Мониторинг
        </button>
        <button 
          onClick={() => setActiveTab('permits')}
          className={`px-8 py-3 rounded-[18px] text-sm font-bold transition-all flex items-center gap-2
            ${activeTab === 'permits' ? 'bg-bg-surface-solid text-accent shadow-lg' : 'text-text-secondary hover:text-text-primary'}`}
        >
          <FileText size={18} />
          Разрешения
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'monitoring' ? (
          <motion.div 
            key="monitoring"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-10"
          >
            {/* Left Column: Progress & Timeline */}
            <div className="lg:col-span-2 space-y-10">
              {/* Progress Card */}
              <div className="card p-10 space-y-10">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Прогресс строительства</h3>
                  <div className="text-right">
                    <div className="text-4xl font-display font-bold text-accent">{project.progress}%</div>
                    <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Общий показатель</div>
                  </div>
                </div>
                
                <div className="space-y-8">
                  {project.monitoring.stages.map((stage, idx) => (
                    <div key={idx} className="space-y-3">
                      <div className="flex justify-between items-end">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${stage.status === 'completed' ? 'bg-success' : 'bg-accent animate-pulse'}`}></div>
                          <span className="font-bold text-text-primary">{stage.name}</span>
                        </div>
                        <span className="text-sm font-bold text-text-secondary">{stage.progress}%</span>
                      </div>
                      <div className="h-2.5 bg-bg-input rounded-full overflow-hidden p-0.5">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${stage.progress}%` }}
                          transition={{ duration: 1, delay: idx * 0.1 }}
                          className={`h-full rounded-full ${stage.status === 'completed' ? 'bg-success shadow-[0_0_12px_rgba(16,185,129,0.4)]' : 'bg-accent shadow-[0_0_12px_rgba(14,165,233,0.4)]'}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold px-2">Фотоотчеты</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {project.monitoring.images.map((img, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      className="aspect-square rounded-[24px] overflow-hidden border border-border-glass shadow-lg relative group cursor-pointer"
                    >
                      <img src={img.url} alt="Progress" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Maximize2 size={24} className="text-white" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Risks & Budget */}
            <div className="space-y-10">
              {/* Budget Card */}
              <div className="card p-8 bg-accent text-white shadow-2xl shadow-accent/20">
                <h3 className="text-lg font-bold mb-8 opacity-80 uppercase tracking-widest">Бюджет проекта</h3>
                <div className="space-y-8">
                  <div>
                    <div className="text-4xl font-display font-bold mb-1">${(project.budget.plan / 1000000).toFixed(1)}M</div>
                    <div className="text-xs font-bold opacity-60 uppercase tracking-widest">Плановый бюджет</div>
                  </div>
                  <div className="pt-6 border-t border-white/20">
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-xs font-bold uppercase tracking-widest opacity-80">Освоено</span>
                      <span className="text-xl font-bold">{project.budget.percent}%</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white rounded-full" style={{ width: `${project.budget.percent}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Risks Card */}
              <div className="card p-8 space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <AlertTriangle size={20} className="text-warning" />
                  Риски и отклонения
                </h3>
                <div className="space-y-4">
                  {project.risks.map((risk, idx) => (
                    <div key={idx} className={`p-5 rounded-2xl border flex items-start gap-3 ${
                      risk.level === 'warning' ? 'bg-warning-light border-warning/20 text-warning' : 'bg-error-light border-error/20 text-error'
                    }`}>
                      <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                      <p className="text-sm font-bold leading-snug">{risk.text}</p>
                    </div>
                  ))}
                  {project.risks.length === 0 && (
                    <div className="p-5 bg-success-light border border-success/20 rounded-2xl text-success flex items-start gap-3">
                      <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5" />
                      <p className="text-sm font-bold leading-snug">Риски не обнаружены. Проект идет по графику.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="permits"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-10"
          >
            {/* Permits Stepper */}
            <div className="lg:col-span-2 card p-10">
              <h3 className="text-2xl font-bold mb-12">Разрешительная документация</h3>
              <div className="space-y-0 relative">
                {/* Vertical line */}
                <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-border-glass"></div>
                
                {project.permits.steps.map((step, idx) => (
                  <div key={idx} className="relative pl-16 pb-12 last:pb-0">
                    <div className={`absolute left-0 w-12 h-12 rounded-2xl flex items-center justify-center z-10 shadow-lg
                      ${step.status === 'completed' ? 'bg-success text-white' : 
                        step.status === 'current' ? 'bg-accent text-white animate-pulse' : 'bg-bg-input text-text-tertiary'}`}
                    >
                      {step.status === 'completed' ? <Check size={24} /> : idx + 1}
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <h4 className="text-xl font-bold text-text-primary">{step.name}</h4>
                        <span className={`badge w-fit ${
                          step.status === 'completed' ? 'badge-green' : 
                          step.status === 'current' ? 'badge-blue' : 'badge-amber'
                        }`}>
                          {step.status === 'completed' ? 'Завершено' : 
                           step.status === 'current' ? 'В работе' : 'Ожидание'}
                        </span>
                      </div>
                      <p className="text-text-secondary font-medium leading-relaxed">{step.name} — {step.duration}</p>
                      
                      {step.status === 'current' && (
                        <div className="flex flex-wrap gap-3 pt-2">
                          <button className="btn-primary py-2 px-4 text-xs">Загрузить документ</button>
                          <button className="btn-secondary py-2 px-4 text-xs glass">Связаться с органом</button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Authorities Info */}
            <div className="space-y-10">
              <div className="card p-8 space-y-6">
                <h3 className="text-xl font-bold">Государственные органы</h3>
                <div className="space-y-6">
                  {[
                    { name: 'Управление урбанистики', contact: '+7 (727) 333-XX-XX', role: 'АПЗ, Согласование эскиза' },
                    { name: 'ГАСК Алатау', contact: '+7 (727) 444-XX-XX', role: 'Уведомление о начале СМР' },
                    { name: 'ЦОН / E-Gov', contact: '1414', role: 'Регистрация прав' },
                  ].map((org, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="font-bold text-text-primary">{org.name}</div>
                      <div className="text-xs text-text-tertiary font-bold uppercase tracking-widest">{org.role}</div>
                      <div className="text-sm text-accent font-medium">{org.contact}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetail;
