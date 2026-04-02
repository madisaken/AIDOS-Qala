import React from 'react';
import { 
  Building2, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  MapPin, 
  Plus,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { mockProjects } from '../constants';

const ProjectsPage: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest mb-2">
            <Building2 size={14} />
            <span>Управление активами</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight">Мои проекты</h1>
        </div>
        <button className="btn-primary px-8">
          <Plus size={18} />
          Новый проект
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="card p-0 overflow-hidden group hover:shadow-2xl hover:shadow-accent/10"
          >
            <div className="h-56 relative overflow-hidden">
              <img 
                src={project.image} 
                alt={project.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute top-4 right-4">
                <span className={`badge ${project.status === 'construction' ? 'badge-amber' : 'badge-blue'} backdrop-blur-md bg-white/10 text-white border-white/20`}>
                  {project.status === 'construction' ? 'Строительство' : 'Проектирование'}
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 text-white/80 text-[10px] font-bold uppercase tracking-widest mb-2">
                  <MapPin size={12} />
                  Golden District • Участок {project.plotId}
                </div>
                <h3 className="text-2xl font-bold text-white leading-tight">{project.name}</h3>
              </div>
            </div>
            
            <div className="p-8 space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-1">Бюджет</div>
                  <div className="text-lg font-bold text-text-primary">${(project.budget.plan / 1000000).toFixed(1)}M</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-1">Стадия</div>
                  <div className="text-lg font-bold text-accent">{project.stage}</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-text-secondary uppercase tracking-widest">Общий прогресс</span>
                  <span className="text-accent">{project.progress}%</span>
                </div>
                <div className="h-2.5 bg-bg-input rounded-full overflow-hidden p-0.5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${project.progress}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-accent rounded-full shadow-[0_0_12px_rgba(14,165,233,0.4)]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border-glass">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-bg-surface-solid bg-bg-input flex items-center justify-center text-[10px] font-bold text-text-secondary">
                      U{i}
                    </div>
                  ))}
                </div>
                <Link to={`/projects/${project.id}`} className="btn-secondary px-6 py-3 text-sm font-bold">
                  Управление
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Add Project Card */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="card border-dashed border-2 border-border-glass bg-transparent flex flex-col items-center justify-center p-12 group hover:border-accent/50 transition-all min-h-[400px]"
        >
          <div className="w-20 h-20 rounded-full bg-bg-input flex items-center justify-center text-text-tertiary mb-6 group-hover:bg-accent group-hover:text-white transition-all shadow-inner">
            <Plus size={40} />
          </div>
          <h3 className="text-2xl font-bold text-text-secondary mb-2 group-hover:text-text-primary transition-colors">Добавить проект</h3>
          <p className="text-sm text-text-tertiary font-medium text-center">Создайте новый проект на основе <br /> выбранного участка</p>
        </motion.button>
      </div>
    </div>
  );
};

export default ProjectsPage;
