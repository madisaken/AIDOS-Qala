import React from 'react';
import { 
  ArrowRight, 
  Map as MapIcon, 
  BarChart3, 
  Handshake, 
  Bot, 
  ShieldCheck, 
  Zap, 
  Building2,
  ChevronRight,
  Search,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg-base overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-8 border border-accent/20">
              <Sparkles size={14} />
              <span>Будущее PropTech в Казахстане</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-bold text-text-primary mb-8 tracking-tighter leading-[0.9]">
              Alatau <span className="text-accent">Investment</span> & Data OS
            </h1>
            <p className="text-xl text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
              Единая экосистема для поиска, анализа и покупки коммерческих земельных участков. 
              Объединяем данные ПДП, кадастра и AI-аналитику для вашего бизнеса.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-20">
              <Link to="/map" className="btn-primary py-5 px-10 text-lg shadow-2xl shadow-accent/30">
                Начать поиск на карте
                <ArrowRight size={22} />
              </Link>
              <Link to="/panel" className="btn-secondary py-5 px-10 text-lg glass">
                Личный кабинет
              </Link>
            </div>
          </motion.div>

          {/* Search Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
            className="max-w-5xl mx-auto relative"
          >
            <div className="glass p-3 rounded-[48px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)]">
              <div className="bg-bg-surface-solid rounded-[40px] p-6 flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-grow flex items-center gap-4 px-8 py-4 bg-bg-input rounded-3xl w-full border border-border-glass">
                  <Search size={24} className="text-text-tertiary" />
                  <input 
                    type="text" 
                    placeholder="Введите кадастровый номер или район..." 
                    className="bg-transparent border-none focus:ring-0 text-text-primary w-full font-medium text-lg"
                  />
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  <button className="flex-grow md:flex-grow-0 px-8 py-4 bg-bg-base rounded-3xl text-sm font-bold hover:bg-bg-hover transition-all border border-border-glass">
                    Golden District
                  </button>
                  <button className="flex-grow md:flex-grow-0 btn-primary px-10">
                    Найти
                  </button>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-accent/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -z-10 animate-pulse [animation-delay:1s]"></div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-border-glass bg-bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: 'Участков в базе', value: '1,200+' },
              { label: 'Общая площадь', value: '45,000 га' },
              { label: 'Активных сделок', value: '85' },
              { label: 'Инвесторов', value: '300+' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-display font-bold text-text-primary mb-2">{stat.value}</div>
                <div className="text-xs font-bold text-text-tertiary uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
              Инструменты для <span className="text-accent">профессионалов</span> рынка
            </h2>
            <p className="text-xl text-text-secondary font-medium">Всё, что нужно для эффективных инвестиций в землю в одном окне</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: 'Интерактивная карта ПДП',
                desc: 'Все данные детального планирования города в реальном времени. Зонирование, сети, ограничения и перспективное развитие.',
                icon: <MapIcon className="text-accent" size={32} />,
              },
              {
                title: 'AI-аналитика Best Use',
                desc: 'Автоматический расчет наиболее эффективного использования участка, финансовой модели и рисков застройки.',
                icon: <BarChart3 className="text-accent" size={32} />,
              },
              {
                title: 'Безопасные сделки',
                desc: 'Интегрированный эскроу-сервис и прямое взаимодействие с владельцами при поддержке ведущих банков Казахстана.',
                icon: <Handshake className="text-accent" size={32} />,
              },
              {
                title: 'Мониторинг проектов',
                desc: 'Отслеживайте прогресс строительства, статус разрешительных документов и финансовые показатели в реальном времени.',
                icon: <Building2 className="text-accent" size={32} />,
              },
              {
                title: 'AI-мэрия',
                desc: 'Ваш персональный консультант по нормативным вопросам, градостроительным регламентам и процедурам согласования.',
                icon: <Bot className="text-accent" size={32} />,
              },
              {
                title: 'Верификация данных',
                desc: 'Все участки и владельцы проходят строгую многоуровневую проверку. Только актуальная и достоверная информация.',
                icon: <ShieldCheck className="text-accent" size={32} />,
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className="card p-10 bg-bg-surface-solid hover:shadow-2xl hover:shadow-accent/5"
              >
                <div className="w-16 h-16 bg-accent-light rounded-[24px] flex items-center justify-center mb-8">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-bg-surface/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="glass p-4 rounded-[56px] shadow-2xl relative z-10">
                <img 
                  src="https://picsum.photos/seed/aidos-map-v2/1200/900" 
                  alt="AIDOS Map Preview" 
                  className="rounded-[44px] shadow-lg"
                />
                <div className="absolute -bottom-10 -right-10 glass p-8 rounded-[32px] shadow-2xl max-w-xs">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-success-light rounded-2xl flex items-center justify-center text-success">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">88/100</div>
                      <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">SRS Score</div>
                    </div>
                  </div>
                  <p className="text-sm text-text-secondary font-medium leading-relaxed">Высокая готовность участка к застройке в Golden District</p>
                </div>
              </div>
              {/* Decorative circles */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] bg-accent/10 rounded-full blur-[120px] -z-10"></div>
            </div>
            
            <div>
              <h2 className="text-5xl font-display font-bold mb-12 leading-tight">
                Платформа, объединяющая <span className="text-accent">всех участников</span> рынка
              </h2>
              <div className="space-y-10">
                {[
                  { role: 'Инвесторы', benefit: 'Находите лучшие участки и анализируйте их доходность за считанные минуты.' },
                  { role: 'Девелоперы', benefit: 'Управляйте проектами, разрешениями и мониторьте стройку онлайн.' },
                  { role: 'Владельцы', benefit: 'Выставляйте участки на продажу и получайте прямые запросы от бизнеса.' },
                  { role: 'Банки', benefit: 'Финансируйте проверенные проекты с прозрачной аналитикой и данными.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-white flex-shrink-0 mt-1 shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                      <Zap size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-2xl mb-2">{item.role}</h4>
                      <p className="text-text-secondary text-lg font-medium leading-relaxed">{item.benefit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto glass p-16 md:p-24 rounded-[80px] text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-10 tracking-tight">Готовы инвестировать <br /> в Алатау?</h2>
            <p className="text-xl text-text-secondary mb-16 max-w-2xl mx-auto font-medium leading-relaxed">
              Присоединяйтесь к лидерам рынка и начните использовать данные для роста вашего бизнеса уже сегодня.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/panel" className="btn-primary py-5 px-12 text-lg shadow-2xl shadow-accent/30">
                Создать аккаунт
              </Link>
              <Link to="/map" className="btn-secondary py-5 px-12 text-lg glass">
                Смотреть карту
              </Link>
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] -ml-64 -mb-64"></div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
