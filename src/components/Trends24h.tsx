import React from 'react';
import { TrendingUp, Flame, Shield, Swords, Sparkles, ChevronRight } from 'lucide-react';
import { TrendItem } from '../types';
import { motion } from 'motion/react';

interface Trends24hProps {
  trends: TrendItem[];
  onSelectTrend: (trend: TrendItem) => void;
}

export const Trends24h: React.FC<Trends24hProps> = ({ trends, onSelectTrend }) => {
  return (
    <div id="trends-24h-box" className="rounded-xl border border-purple-900/50 bg-[#10091f]/90 p-4 sm:p-5 shadow-lg shadow-purple-950/40 backdrop-blur-md space-y-3">
      
      {/* Header */}
      <div className="border-b border-purple-900/40 pb-2 flex items-center justify-between">
        <div>
          <h2 className="font-cinzel text-xs sm:text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>TRES TRENDS (24H)</span>
          </h2>
          <p className="text-[10px] text-purple-300/60 font-medium">
            Top Gainers (21H)
          </p>
        </div>

        <span className="text-[10px] px-2 py-0.5 rounded bg-purple-950 border border-purple-800/40 text-purple-300 font-rajdhani font-semibold">
          LIVE TICKER
        </span>
      </div>

      {/* Trend items list */}
      <div className="space-y-2">
        {trends.map((item) => {
          let Icon = TrendingUp;
          let iconBg = 'bg-purple-950 border-purple-800/50 text-purple-400';

          if (item.iconType === 'mythic') {
            Icon = Sparkles;
            iconBg = 'bg-blue-950/80 border-sky-600/50 text-sky-400';
          } else if (item.iconType === 'raid') {
            Icon = Swords;
            iconBg = 'bg-purple-950/80 border-purple-600/50 text-purple-400';
          } else if (item.iconType === 'pvp') {
            Icon = Shield;
            iconBg = 'bg-amber-950/80 border-amber-600/50 text-amber-400';
          }

          return (
            <motion.div
              key={item.id}
              whileHover={{ x: 2 }}
              onClick={() => onSelectTrend(item)}
              className="flex items-center justify-between p-2 rounded-lg bg-[#160d2a]/80 hover:bg-[#1f123b] border border-purple-900/30 hover:border-purple-700/50 transition-all cursor-pointer group"
            >
              {/* Left: Icon + Title */}
              <div className="flex items-center gap-2.5">
                <div className={`w-7 h-7 rounded-md border flex items-center justify-center ${iconBg}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-200 group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </span>
                </div>
              </div>

              {/* Right: Percentage & Gold Amount */}
              <div className="flex items-center gap-3 font-rajdhani font-bold text-xs">
                <span className="text-emerald-400 flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" />
                  +{item.percentage}%
                </span>
                <span className="text-amber-400">
                  {item.amountGold.toLocaleString()}g
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
