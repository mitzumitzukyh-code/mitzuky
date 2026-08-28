import React from 'react';
import { Shield, Sparkles, Users, Award, ChevronRight, Crown, Swords, Flame } from 'lucide-react';
import { RaidTier } from '../types';
import { motion } from 'motion/react';
import { ASSETS } from '../assets/images';

interface RaidPanelProps {
  raids: RaidTier[];
  onSelectRaidForCalc: (raid: RaidTier) => void;
  onOpenCalculator: () => void;
}

export const RaidPanel: React.FC<RaidPanelProps> = ({
  raids,
  onSelectRaidForCalc,
  onOpenCalculator,
}) => {
  return (
    <div id="raid-panel-section" className="rounded-xl border border-purple-900/50 bg-[#10091f]/90 p-4 sm:p-5 shadow-lg shadow-purple-950/40 backdrop-blur-md space-y-4">
      
      {/* Panel Header with Raid Boss Artwork */}
      <div className="relative rounded-xl overflow-hidden border border-purple-800/40 h-28 sm:h-32 mb-3">
        <img 
          src={ASSETS.raidBoss} 
          alt="Liberación de Silvermoon - Void Dragon Raid"
          className="w-full h-full object-cover filter brightness-90 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10091f] via-[#10091f]/60 to-transparent" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-amber-400 font-cinzel font-bold text-sm sm:text-base gold-text-glow">
              <Crown className="w-4 h-4" />
              <span>RAIDS MIDNIGHT 13.0</span>
            </div>
            <p className="text-[11px] text-purple-200/80 font-medium">
              Liberación de Silvermoon • 8 Bosses
            </p>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-950/90 text-purple-300 border border-purple-700/50 font-rajdhani font-semibold uppercase">
            Tier 32
          </span>
        </div>
      </div>

      {/* Raids Cards Stack */}
      <div className="space-y-2.5">
        {raids.map((raid) => {
          let difficultyBadge = 'bg-blue-900/60 text-sky-300 border-sky-500/40';
          if (raid.difficulty === 'H') {
            difficultyBadge = 'bg-purple-900/60 text-purple-300 border-purple-500/40';
          } else if (raid.difficulty === 'M') {
            difficultyBadge = 'bg-amber-900/60 text-amber-300 border-amber-500/40';
          }

          return (
            <motion.div
              key={raid.id}
              id={`raid-card-${raid.id}`}
              whileHover={{ scale: 1.01 }}
              onClick={() => onSelectRaidForCalc(raid)}
              className="group relative rounded-xl border border-purple-900/40 bg-[#150d28]/90 hover:bg-[#1c1135] p-3 transition-all shadow-md cursor-pointer hover:border-purple-600/60"
            >
              {/* Top Row: Title + Payout */}
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border font-rajdhani ${difficultyBadge}`}>
                    {raid.difficulty}
                  </span>
                  <h3 className="font-cinzel text-xs sm:text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                    {raid.name}
                  </h3>
                </div>
              </div>

              {/* Specs Row */}
              <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-purple-200/70 mb-2">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3 h-3 text-purple-400" />
                  <span>{raid.bossesCount} Bosses</span>
                  <span className="font-rajdhani font-bold text-amber-400">
                    +{raid.goldPerRun.toLocaleString()}g
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-purple-300/60">iLvl: </span>
                  <span className="text-slate-200 font-bold font-rajdhani">{raid.minIlvl}+</span>
                </div>
              </div>

              {/* Loot row */}
              <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-purple-950/80 text-purple-300/80">
                <span className="truncate pr-1">
                  <span className="text-purple-400/60">Loot: </span>
                  <span className="text-amber-300/90 font-medium">{raid.achievementsLoot}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-0.5 group-hover:text-amber-400 transition-all shrink-0" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Raid Calculator Trigger Button */}
      <button
        id="btn-open-raid-calc"
        onClick={onOpenCalculator}
        className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider font-rajdhani transition-all text-purple-100 bg-gradient-to-r from-purple-800 via-purple-700 to-indigo-800 hover:from-purple-700 hover:to-indigo-700 border border-purple-400/40 shadow-lg shadow-purple-950/60 flex items-center justify-center gap-2 cursor-pointer active:scale-95 void-glow"
      >
        <Sparkles className="w-4 h-4 text-amber-300" />
        <span>CALCULADORA DE REPARTO</span>
      </button>
    </div>
  );
};
