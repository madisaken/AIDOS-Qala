import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Building2, 
  BarChart3, 
  Handshake, 
  Bot, 
  Bell, 
  Sun, 
  Moon, 
  Menu, 
  X,
  ChevronDown,
  Globe,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import MapPage from './components/MapPage';
import ProjectsPage from './components/ProjectsPage';
import ProjectDetail from './components/ProjectDetail';
import DealsPage from './components/DealsPage';
import AIMayorPage from './components/AIMayorPage';
import { currentUser } from './constants';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const navLinks = [
    { name: 'Моя панель', path: '/panel', icon: <LayoutDashboard size={18} /> },
    { name: 'Карта', path: '/map', icon: <MapIcon size={18} /> },
    { name: 'Мои проекты', path: '/projects', icon: <Building2 size={18} /> },
    { name: 'Сделки', path: '/deals', icon: <Handshake size={18} /> },
    { name: 'AI-мэрия', path: '/ai', icon: <Bot size={18} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-[100] bg-bg-elevated backdrop-blur-xl border-b border-border-glass h-16 flex items-center px-4 sm:px-8 justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
              <span className="font-display font-bold text-lg">A</span>
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-text-primary">AIDOS</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${
                  location.pathname === link.path 
                    ? 'bg-accent text-white shadow-lg shadow-accent/20' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 bg-bg-input border border-border rounded-full text-xs font-bold text-text-secondary">
            <Globe size={14} />
            <span>RU</span>
            <ChevronDown size={12} />
          </div>

          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-bg-hover text-text-secondary transition-colors"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <button className="p-2 rounded-full hover:bg-bg-hover text-text-secondary relative transition-colors">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full border-2 border-bg-elevated"></span>
          </button>

          <div className="h-8 w-px bg-border mx-2 hidden sm:block"></div>

          <button className="flex items-center gap-3 pl-2 pr-4 py-1.5 hover:bg-bg-hover rounded-full transition-colors group">
            <div className="w-8 h-8 bg-accent-light rounded-full flex items-center justify-center text-accent font-bold text-sm">
              {currentUser.avatar}
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-bold text-text-primary group-hover:text-accent transition-colors">{currentUser.company}</div>
              <div className="text-[10px] text-text-tertiary uppercase font-bold tracking-widest">Инвестор</div>
            </div>
            <ChevronDown size={14} className="text-text-tertiary" />
          </button>

          <button 
            className="lg:hidden p-2 rounded-full hover:bg-bg-hover text-text-secondary"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[200] bg-bg-base lg:hidden"
          >
            <div className="p-6 flex flex-col h-full">
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white">
                    <span className="font-display font-bold text-lg">A</span>
                  </div>
                  <span className="font-display font-bold text-xl tracking-tight">AIDOS</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`p-4 rounded-2xl text-lg font-bold flex items-center gap-4 ${
                      location.pathname === link.path 
                        ? 'bg-accent text-white' 
                        : 'text-text-secondary hover:bg-bg-hover'
                    }`}
                  >
                    {link.icon}
                    {link.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto p-6 bg-bg-surface rounded-3xl border border-border-glass">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-accent-light rounded-full flex items-center justify-center text-accent font-bold text-lg">
                    {currentUser.avatar}
                  </div>
                  <div>
                    <div className="font-bold">{currentUser.company}</div>
                    <div className="text-sm text-text-tertiary uppercase font-bold tracking-widest">Инвестор</div>
                  </div>
                </div>
                <button className="w-full btn-secondary">Выйти</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/panel" element={<Dashboard />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/deals" element={<DealsPage />} />
          <Route path="/ai" element={<AIMayorPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-bg-surface-solid border-t border-border py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white">
                <span className="font-display font-bold text-lg">A</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight">AIDOS</span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Alatau Investment & Data OS — цифровая экосистема для управления земельными активами и инвестициями.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold text-text-primary uppercase tracking-widest mb-6">Платформа</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><Link to="/map" className="hover:text-accent transition-colors">Карта участков</Link></li>
              <li><Link to="/deals" className="hover:text-accent transition-colors">Сделки и Эскроу</Link></li>
              <li><Link to="/ai" className="hover:text-accent transition-colors">AI-мэрия</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-text-primary uppercase tracking-widest mb-6">Компания</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><a href="#" className="hover:text-accent transition-colors">О проекте</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Новости</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Контакты</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Политика конфиденциальности</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-text-primary uppercase tracking-widest mb-6">Поддержка</h4>
            <div className="space-y-4">
              <p className="text-sm text-text-secondary">Есть вопросы? Мы на связи 24/7</p>
              <a href="mailto:support@aidos.kz" className="text-accent font-bold hover:underline">support@aidos.kz</a>
              <div className="flex gap-4 mt-4">
                <div className="w-8 h-8 bg-bg-base rounded-lg flex items-center justify-center text-text-secondary hover:text-accent transition-colors cursor-pointer">
                  <Globe size={18} />
                </div>
                <div className="w-8 h-8 bg-bg-base rounded-lg flex items-center justify-center text-text-secondary hover:text-accent transition-colors cursor-pointer">
                  <Search size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-tertiary font-bold uppercase tracking-widest">© 2026 AIDOS. Все права защищены.</p>
          <div className="flex gap-8 text-xs text-text-tertiary font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-text-primary transition-colors">Казахстан, г. Алатау</a>
            <a href="#" className="hover:text-text-primary transition-colors">Версия 2.0.4-beta</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
