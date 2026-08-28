import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Sparkles, Swords, Compass, Coins, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (actionType: string, payload?: any) => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectAction,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open
          (window as any).__openSearchModal?.();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const searchItems = [
    { title: 'Mítica +10 Dungeon Carry', category: 'Míticas+', type: 'mythic-10', icon: Sparkles },
    { title: 'Mítica +15 Dungeon Carry (+12.6k gold)', category: 'Míticas+', type: 'mythic-15', icon: Sparkles },
    { title: 'Mítica +20 Timed (Santuario del Eclipse)', category: 'Míticas+', type: 'mythic-20', icon: Sparkles },
    { title: 'Liberación de Silvermoon (Heroic Full Clear)', category: 'Raids', type: 'raid-h', icon: Swords },
    { title: 'Liberación de Silvermoon (Mythic Push)', category: 'Raids', type: 'raid-m', icon: Swords },
    { title: 'Ruta de Farm: Loto de Medianoche & Menas de Vacío', category: 'Rutas', type: 'routes', icon: Compass },
    { title: 'Calculadora de Repartos para Guilds', category: 'Herramientas', type: 'calc', icon: Coins },
  ];

  const filtered = searchItems.filter((i) => 
    i.title.toLowerCase().includes(query.toLowerCase()) || 
    i.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#07040d]/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-xl rounded-2xl border border-purple-800/60 bg-[#120a24] p-4 shadow-2xl shadow-purple-950 z-10 space-y-4"
          >
            {/* Input search */}
            <div className="flex items-center gap-3 border-b border-purple-900/60 pb-3">
              <Search className="w-5 h-5 text-purple-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Busca servicios, raids, rutas o items de WoW..."
                className="w-full bg-transparent text-sm sm:text-base text-slate-100 placeholder-purple-400/50 focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-purple-900/40 text-purple-400 hover:text-purple-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-80 overflow-y-auto space-y-1.5 pr-1">
              <div className="text-[11px] font-rajdhani font-semibold text-purple-400/80 uppercase px-2">
                Sugerencias y Servicios de Élite
              </div>
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-purple-400/60">
                  No se encontraron resultados para "{query}"
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        onSelectAction(item.type);
                        onClose();
                      }}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-purple-900/40 border border-transparent hover:border-purple-700/50 transition-all text-left group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-purple-950/80 border border-purple-800/60 flex items-center justify-center text-amber-400">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-amber-300 transition-colors">
                            {item.title}
                          </div>
                          <div className="text-[10px] text-purple-400/70 font-rajdhani">
                            {item.category}
                          </div>
                        </div>
                      </div>

                      <ArrowRight className="w-4 h-4 text-purple-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                    </button>
                  );
                })
              )}
            </div>

            {/* Bottom shortcut helper */}
            <div className="pt-2 border-t border-purple-950 flex items-center justify-between text-[11px] text-purple-400/60 font-rajdhani">
              <span>Navega con teclas ↑ ↓ y presiona Enter</span>
              <span className="bg-purple-950 px-1.5 py-0.5 rounded border border-purple-800/40">ESC para cerrar</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
