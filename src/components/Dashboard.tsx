import React from 'react';
import { 
  Building2, 
  TrendingUp, 
  Handshake, 
  Clock, 
  ChevronRight, 
  MapPin, 
  Plus, 
  CheckCircle2, 
  AlertCircle,
  LayoutDashboard,
  Download,
  Bell
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { mockProjects, mockDeals } from '../constants';

const Dashboard: React.FC = () => {
  const activeProjects = mockProjects.slice(0, 2);
  const activeDeals = mockDeals.filter(d => d.status !== 'closed');
  const totalBudget = mockProjects.reduce((acc, p) => acc + p.budget.plan, 0);
  const spentBudget = mockProjects.reduce((acc, p) => acc + (p.budget.plan * p.budget.percent / 100), 0);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest mb-2">
            <LayoutDashboard size={14} />
            <span>Обзор платформы</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight">Моя панель</h1>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary glass px-6">
            <Download size={18} />
            Отчет
          </button>
          <Link to="/map" className="btn-primary px-8">
            <Plus size={18} />
            Новый проект
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Активные проекты', value: mockProjects.length.toString(), icon: <Building2 size={24} />, color: 'blue', trend: '+1 в этом месяце' },
          { label: 'Сделок в работе', value: activeDeals.length.toString(), icon: <Handshake size={24} />, color: 'amber', trend: '3 на стадии эскроу' },
          { label: 'Общий бюджет', value: `$${(totalBudget / 1000000).toFixed(1)}M`, icon: <TrendingUp size={24} />, color: 'green', trend: `${(spentBudget / totalBudget * 100).toFixed(1)}% освоено` },
          { label: 'Уведомления', value: '12', icon: <Bell size={24} />, color: 'red', trend: '4 требуют внимания' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="card p-8 group hover:border-accent/30"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg
                ${stat.color === 'blue' ? 'bg-info shadow-info/20' : 
                  stat.color === 'amber' ? 'bg-warning shadow-warning/20' : 
                  stat.color === 'green' ? 'bg-success shadow-success/20' : 'bg-error shadow-error/20'}`}
              >
                {stat.icon}
              </div>
              <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Live</div>
            </div>
            <div className="text-3xl font-display font-bold text-text-primary mb-1">{stat.value}</div>
            <div className="text-sm font-bold text-text-secondary mb-4">{stat.label}</div>
            <div className="text-xs text-text-tertiary font-medium flex items-center gap-1">
              <div className="w-1 h-1 rounded-full bg-accent animate-pulse"></div>
              {stat.trend}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Active Projects */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              Активные проекты
              <span className="px-2 py-0.5 rounded-md bg-accent/10 text-accent text-xs font-bold">{mockProjects.length}</span>
            </h2>
            <Link to="/projects" className="text-accent text-sm font-bold hover:underline">Все проекты</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                className="card p-0 overflow-hidden group"
              >
                <div className="h-40 relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="badge badge-blue bg-white/20 text-white border-white/20 backdrop-blur-md">
                      {project.status === 'construction' ? 'Стройка' : 'Проектирование'}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-4 line-clamp-1">{project.name}</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-2">
                        <span className="text-text-secondary uppercase tracking-widest">Прогресс</span>
                        <span className="text-accent">{project.progress}%</span>
                      </div>
                      <div className="h-2 bg-bg-input rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${project.progress}%` }}
                          transition={{ duration: 1, delay: 0.6 }}
                          className="h-full bg-accent rounded-full shadow-[0_0_8px_rgba(14,165,233,0.5)]"
                        />
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <div className="flex items-center gap-2 text-xs text-text-tertiary font-bold uppercase tracking-widest">
                        <MapPin size={12} />
                        Участок {project.plotId}
                      </div>
                      <Link to={`/projects/${project.id}`} className="p-2 rounded-xl bg-bg-input hover:bg-accent hover:text-white transition-all">
                        <ChevronRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Activity / Deals */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Сделки</h2>
            <Link to="/deals" className="text-accent text-sm font-bold hover:underline">Все сделки</Link>
          </div>
          
          <div className="card p-6 space-y-6">
            {activeDeals.slice(0, 3).map((deal, idx) => (
              <div key={deal.id} className={`flex gap-4 ${idx !== 2 ? 'pb-6 border-b border-border-glass' : ''}`}>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0
                  ${deal.status === 'escrow' ? 'bg-success-light text-success' : 'bg-info-light text-info'}`}
                >
                  {deal.status === 'escrow' ? <CheckCircle2 size={20} /> : <Clock size={20} />}
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-sm line-clamp-1">Участок {deal.plotId}</h4>
                    <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">2ч назад</span>
                  </div>
                  <p className="text-xs text-text-secondary font-medium mb-2">
                    {deal.status === 'escrow' ? 'Сделка в эскроу' : 'Переговоры по цене'}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-text-primary">${deal.price.toLocaleString()}</span>
                    <span className={`badge ${deal.status === 'escrow' ? 'badge-green' : 'badge-blue'}`}>
                      {deal.status === 'escrow' ? 'Эскроу' : 'В работе'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            
            <button className="w-full py-4 rounded-2xl bg-bg-input text-text-secondary text-sm font-bold hover:bg-bg-hover transition-all flex items-center justify-center gap-2">
              Показать больше
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
