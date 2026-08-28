import React from 'react';
import { Users, Shield, Coins, ArrowRight, ExternalLink, Sparkles, ChevronRight, Zap } from 'lucide-react';
import { MythicService } from '../types';
import { motion } from 'motion/react';
import { ASSETS } from '../assets/images';

interface MythicGridProps {
  services: MythicService[];
  onSelectServiceForCalc: (service: MythicService) => void;
  onViewAllRoutes: () => void;
  onOpenDetails: (service: MythicService) => void;
}

export const MythicGrid: React.FC<MythicGridProps> = ({
  services,
  onSelectServiceForCalc,
  onViewAllRoutes,
  onOpenDetails,
}) => {
  return (
    <div id="mythic-plus-section" className="space-y-3.5">
      {/* Header with Title & Action */}
      <div className="flex items-center justify-between pb-1">
        <div>
          <h2 className="font-cinzel text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span>MÍTICAS+ (M+)</span>
          </h2>
          <p className="text-xs text-purple-300/60 font-medium">
            Tarjeres de mazmorras con Midnight expansion tieres
          </p>
        </div>

        <button 
          id="view-all-routes-btn"
          onClick={onViewAllRoutes}
          className="text-xs font-semibold text-purple-300 hover:text-amber-300 transition-colors flex items-center gap-1 hover:underline cursor-pointer"
        >
          <span>View all Routes</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Grid of 3 Mythic cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {services.map((item, idx) => {
          // Badge color styling matching the original screenshot
          let badgeClass = 'bg-blue-950/80 text-sky-300 border-sky-500/60 shadow-[0_0_10px_rgba(56,189,248,0.3)]';
          if (item.badgeColor === 'orange') {
            badgeClass = 'bg-amber-950/80 text-amber-300 border-amber-500/60 shadow-[0_0_10px_rgba(245,158,11,0.3)]';
          } else if (item.badgeColor === 'purple') {
            badgeClass = 'bg-purple-950/80 text-purple-300 border-purple-500/60 shadow-[0_0_10px_rgba(168,85,247,0.3)]';
          }

          return (
            <motion.div
              key={item.id}
              id={`mythic-card-${item.id}`}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="relative group rounded-xl border border-purple-900/50 bg-[#120b22]/90 hover:bg-[#180f2d] p-3 sm:p-3.5 flex flex-col justify-between transition-all shadow-md shadow-purple-950/40 backdrop-blur-md hover:border-purple-600/60 overflow-hidden"
            >
              {/* Card Top Row: Title + Level Badge */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-cinzel text-sm sm:text-base font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                      {item.name}
                    </h3>
                    <div className="text-[10px] text-purple-300/70 font-rajdhani font-semibold">
                      {item.dungeonsIncluded[0]}
                    </div>
                  </div>
                  
                  {/* Badge */}
                  <span className={`w-7 h-7 rounded-full border flex items-center justify-center text-[11px] font-bold font-rajdhani ${badgeClass}`}>
                    {item.badgeLevel}
                  </span>
                </div>

                {/* Specs List */}
                <div className="space-y-1.5 text-[11px] font-medium text-purple-200/70 mb-2.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-purple-300/80">
                      <Users className="w-3 h-3 text-purple-400" />
                      <span>Bosses</span>
                    </span>
                    <span className="text-slate-300 font-semibold font-rajdhani text-xs">
                      {item.dungeonBosses} bosses
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-purple-300/80">
                      <Shield className="w-3 h-3 text-indigo-400" />
                      <span>Mínimo iLvl</span>
                    </span>
                    <span className="text-amber-300/90 font-bold font-rajdhani text-xs">
                      {item.minIlvl}+
                    </span>
                  </div>

                  <div className="pt-1 border-t border-purple-900/40 flex items-center justify-between">
                    <span className="text-purple-300/80 text-[10px] uppercase tracking-wider font-rajdhani">
                      Estimado Oro per run
                    </span>
                    <span className="font-rajdhani text-xs sm:text-sm font-bold text-amber-400 gold-text-glow flex items-center gap-1">
                      <Coins className="w-3 h-3 text-amber-400" />
                      <span>{item.currencyPrefix || `${item.estimatedGold.toLocaleString()} g`}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Action Button */}
              <button
                id={`btn-calc-${item.id}`}
                onClick={() => onSelectServiceForCalc(item)}
                className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-bold uppercase tracking-wider font-rajdhani transition-all text-purple-100 bg-[#24133d] hover:bg-purple-700/80 border border-purple-600/50 hover:border-purple-400 shadow-sm flex items-center justify-center gap-1 cursor-pointer active:scale-95 group/btn"
              >
                <span>{idx === 0 ? 'VER GUÍA' : 'CALCULAR REPARTO'}</span>
                <ArrowRight className="w-3 h-3 text-purple-300 group-hover/btn:translate-x-0.5 transition-transform" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
