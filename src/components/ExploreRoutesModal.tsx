import React from 'react';
import { X, Compass, Sparkles, MapPin, Coins, Flame, Gem, Shield, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS } from '../assets/images';

interface ExploreRoutesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExploreRoutesModal: React.FC<ExploreRoutesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const routes = [
    {
      name: 'Circuito Quel\'Thalas Sombrío',
      zone: 'Bosque Canción Eterna (Void Phase)',
      goldPerHour: '65,000g / hr',
      nodes: ['Loto Crepuscular', 'Mena de Hierro Sombrío', 'Esencia del Vacío'],
      difficulty: 'Fácil (Dragonriding)',
      ilvlRecommended: 600,
    },
    {
      name: 'Ruta de Minería: Agujas de Silvermoon',
      zone: 'Santuario del Sol Apagado',
      goldPerHour: '52,000g / hr',
      nodes: ['Mena de Medianoche Pura', 'Polvo de Éter'],
      difficulty: 'Media (Mobs Elites)',
      ilvlRecommended: 615,
    },
    {
      name: 'Farm de Transmogs & BoEs Midnight',
      zone: 'Foso de la Oscuridad',
      goldPerHour: '88,000g / hr (Promedio)',
      nodes: ['BoEs Épicos Tier 32', 'Recetas Raras de Joyería'],
      difficulty: 'Grupo 5-man',
      ilvlRecommended: 620,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#07040d]/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl rounded-2xl border border-purple-800/60 bg-[#120a24] p-5 sm:p-6 shadow-2xl shadow-purple-950 z-10 space-y-4 overflow-hidden"
      >
        {/* Banner with Dungeon Routes Artwork */}
        <div className="relative -mx-5 sm:-mx-6 -mt-5 sm:-mt-6 h-32 overflow-hidden border-b border-purple-800/50">
          <img 
            src={ASSETS.mythicDungeon} 
            alt="Midnight Farming Routes" 
            className="w-full h-full object-cover filter brightness-85 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120a24] via-[#120a24]/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 rounded-lg bg-[#0a0514]/80 backdrop-blur-md hover:bg-purple-900/60 text-purple-300 hover:text-white border border-purple-700/40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-3 left-5 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0d0718]/90 border border-purple-500/50 flex items-center justify-center text-purple-300 shadow-lg">
              <Compass className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <h3 className="font-cinzel text-lg font-bold text-white drop-shadow-md">
                Rutas de Farm Activas - Midnight 13.0
              </h3>
              <p className="text-[11px] text-purple-200/80">
                Optimizadas para Herboristería, Minería y Grindeo de BoEs
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
          {routes.map((route, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-[#180f2d] border border-purple-900/40 hover:border-purple-600/50 transition-all space-y-2"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-cinzel text-sm sm:text-base font-bold text-amber-300">
                    {route.name}
                  </h4>
                  <p className="text-xs text-purple-300/80 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-purple-400" />
                    <span>{route.zone}</span>
                  </p>
                </div>
                <div className="font-rajdhani font-bold text-emerald-400 text-sm sm:text-base bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-800/40">
                  {route.goldPerHour}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {route.nodes.map((node, nIdx) => (
                  <span
                    key={nIdx}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-purple-950/80 border border-purple-800/50 text-purple-200"
                  >
                    ✦ {node}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-purple-300/70 pt-1 border-t border-purple-900/30">
                <span>Dificultad: <strong className="text-slate-200">{route.difficulty}</strong></span>
                <span>iLvl recomendado: <strong className="text-amber-400 font-rajdhani">{route.ilvlRecommended}+</strong></span>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider font-rajdhani text-purple-200 bg-purple-900/50 hover:bg-purple-900 border border-purple-700/50 cursor-pointer"
          >
            Cerrar Terminal de Rutas
          </button>
        </div>
      </motion.div>
    </div>
  );
};
