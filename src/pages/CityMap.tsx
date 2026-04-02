import React, { useState } from 'react';
import { 
  Layers, 
  Search, 
  Navigation, 
  Info, 
  MapPin, 
  Building2, 
  Zap, 
  Droplets,
  ChevronRight
} from 'lucide-react';
import { PLOTS } from '../data/mock';
import { cn } from '../lib/utils';

export function CityMap() {
  const [activeLayers, setActiveLayers] = useState(['plots', 'projects']);
  const [selectedObject, setSelectedObject] = useState<any>(null);

  const toggleLayer = (layer: string) => {
    setActiveLayers(prev => 
      prev.includes(layer) ? prev.filter(l => l !== layer) : [...prev, layer]
    );
  };

  return (
    <div className="h-[calc(100vh-120px)] relative rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100">
      {/* Map Background Placeholder */}
      <div className="absolute inset-0 bg-[#E2E8F0] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        {/* Mock Map Elements */}
        <svg className="w-full h-full">
          {/* River/Water */}
          <path d="M0,200 Q400,150 800,300 T1600,250" fill="none" stroke="#93C5FD" strokeWidth="40" opacity="0.5" />
          
          {/* Main Roads */}
          <path d="M0,400 L1600,400" stroke="#CBD5E1" strokeWidth="12" />
          <path d="M800,0 L800,1000" stroke="#CBD5E1" strokeWidth="12" />
          
          {/* Plots Layer */}
          {activeLayers.includes('plots') && PLOTS.map((plot, i) => (
            <g 
              key={plot.id} 
              className="cursor-pointer group"
              onClick={() => setSelectedObject(plot)}
            >
              <rect 
                x={200 + i * 300} 
                y={300 + i * 100} 
                width="120" 
                height="80" 
                fill={plot.status === 'free' ? '#10B981' : '#F59E0B'} 
                fillOpacity="0.2" 
                stroke={plot.status === 'free' ? '#10B981' : '#F59E0B'} 
                strokeWidth="2"
                className="transition-all group-hover:fill-opacity-40"
              />
              <circle 
                cx={260 + i * 300} 
                cy={340 + i * 100} 
                r="4" 
                fill={plot.status === 'free' ? '#10B981' : '#F59E0B'} 
              />
            </g>
          ))}

          {/* Infrastructure Layer */}
          {activeLayers.includes('infra') && (
            <g>
              <circle cx="400" cy="400" r="10" fill="#EF4444" fillOpacity="0.2" stroke="#EF4444" />
              <text x="415" y="405" className="text-[10px] fill-slate-500 font-bold">Подстанция "Алатау-1"</text>
            </g>
          )}
        </svg>
      </div>

      {/* Map Controls */}
      <div className="absolute top-6 left-6 space-y-4">
        <div className="glass-card p-2 flex flex-col gap-2">
          <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors">
            <Navigation size={20} />
          </button>
          <div className="h-px bg-slate-100 mx-2"></div>
          <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors font-bold text-lg">
            +
          </button>
          <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors font-bold text-lg">
            -
          </button>
        </div>

        <div className="glass-card p-4 w-64">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Слои данных</h4>
          <div className="space-y-3">
            {[
              { id: 'plots', label: 'Участки', icon: MapPin, color: 'text-success' },
              { id: 'projects', label: 'Проекты', icon: Building2, color: 'text-accent' },
              { id: 'infra', label: 'Инфраструктура', icon: Zap, color: 'text-warning' },
              { id: 'water', label: 'Водоснабжение', icon: Droplets, color: 'text-blue-500' },
            ].map(layer => (
              <label key={layer.id} className="flex items-center justify-between cursor-pointer group">
                <div className="flex items-center gap-3">
                  <layer.icon size={16} className={cn("transition-colors", activeLayers.includes(layer.id) ? layer.color : "text-slate-300")} />
                  <span className={cn("text-sm transition-colors", activeLayers.includes(layer.id) ? "text-slate-900 font-medium" : "text-slate-500")}>
                    {layer.label}
                  </span>
                </div>
                <input 
                  type="checkbox" 
                  checked={activeLayers.includes(layer.id)}
                  onChange={() => toggleLayer(layer.id)}
                  className="w-4 h-4 rounded border-slate-300 text-accent focus:ring-accent"
                />
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Search Bar on Map */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-full max-w-md">
        <div className="glass-card p-2 flex items-center gap-2">
          <Search className="ml-2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Поиск по карте..." 
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm"
          />
          <div className="h-6 w-px bg-slate-200 mx-2"></div>
          <button className="px-3 py-1.5 bg-accent text-white rounded-lg text-xs font-bold">Найти</button>
        </div>
      </div>

      {/* Object Details Panel */}
      {selectedObject && (
        <div className="absolute top-6 right-6 bottom-6 w-80 glass-card p-0 overflow-hidden flex flex-col animate-in slide-in-from-right duration-300">
          <div className="h-40 bg-slate-200 relative">
            <img 
              src={`https://picsum.photos/seed/${selectedObject.id}/400/300`} 
              alt={selectedObject.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <button 
              onClick={() => setSelectedObject(null)}
              className="absolute top-3 right-3 p-1.5 bg-black/20 backdrop-blur-md text-white rounded-full hover:bg-black/40 transition-colors"
            >
              <Maximize2 size={14} className="rotate-45" />
            </button>
          </div>
          <div className="p-6 flex-1 overflow-y-auto">
            <h3 className="text-lg font-bold mb-1">{selectedObject.name}</h3>
            <p className="text-xs text-slate-500 mb-6">{selectedObject.district}</p>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">Статус</span>
                <span className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                  selectedObject.status === 'free' ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                )}>
                  {selectedObject.status === 'free' ? 'Свободен' : 'В работе'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">Площадь</span>
                <span className="text-sm font-bold">{selectedObject.area} га</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">Цена</span>
                <span className="text-sm font-bold text-accent">₸{(selectedObject.price / 1000000).toFixed(0)} млн</span>
              </div>
            </div>

            <div className="mt-8 space-y-2">
              <button className="w-full py-2.5 bg-accent text-white rounded-lg text-sm font-bold hover:bg-accent/90 transition-colors">
                Открыть паспорт
              </button>
              <button className="w-full py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors">
                Маршрут
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Legend / Info */}
      <div className="absolute bottom-6 left-6 glass-card px-4 py-2 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-success rounded-full opacity-50"></div>
          <span className="text-[10px] font-medium text-slate-600">Свободно</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-warning rounded-full opacity-50"></div>
          <span className="text-[10px] font-medium text-slate-600">В работе</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-danger rounded-full opacity-50"></div>
          <span className="text-[10px] font-medium text-slate-600">Продано</span>
        </div>
      </div>
    </div>
  );
}

import { Maximize2 } from 'lucide-react';
