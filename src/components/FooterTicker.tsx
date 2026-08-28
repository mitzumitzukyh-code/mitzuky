import React from 'react';
import { Users, Compass, Coins, Activity, ShieldAlert, Cpu } from 'lucide-react';
import { LiveStats } from '../types';

interface FooterTickerProps {
  stats: LiveStats;
}

export const FooterTicker: React.FC<FooterTickerProps> = ({ stats }) => {
  return (
    <footer id="app-footer-ticker" className="w-full border-t border-purple-900/50 bg-[#07030e]/95 backdrop-blur-md py-3 px-4 sm:px-6 text-xs text-purple-300/80">
      <div className="max-w-[1720px] mx-auto flex flex-wrap items-center justify-between gap-4">
        
        {/* Live status indicators */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-rajdhani font-semibold">
          
          {/* Players Online */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-purple-400/80 uppercase tracking-wider text-[11px]">PLAYERS ONLINE:</span>
            <span className="text-slate-100 font-bold">{stats.playersOnline.toLocaleString()}</span>
          </div>

          {/* Active Routes */}
          <div className="flex items-center gap-1.5 border-l border-purple-900/60 pl-4">
            <Compass className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-purple-400/80 uppercase tracking-wider text-[11px]">ACTIVE ROUTES:</span>
            <span className="text-slate-100 font-bold">{stats.activeRoutes}</span>
          </div>

          {/* Solo Banked Today */}
          <div className="flex items-center gap-1.5 border-l border-purple-900/60 pl-4">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-purple-400/80 uppercase tracking-wider text-[11px]">SOLO BANKED TODAY:</span>
            <span className="text-amber-400 font-bold">{stats.goldBankedToday}</span>
          </div>

          {/* API Response */}
          <div className="hidden md:flex items-center gap-1.5 border-l border-purple-900/60 pl-4">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-purple-400/80 uppercase tracking-wider text-[11px]">API RESPONSE:</span>
            <span className="text-slate-100 font-bold">{stats.apiResponseMs}ms</span>
          </div>
        </div>

        {/* Right side: WoW Retail Midnight Patch Badge */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-950/70 border border-purple-800/60 text-[11px] font-rajdhani font-bold text-purple-200 shadow-sm">
            <div className="w-4 h-4 rounded bg-purple-700/60 flex items-center justify-center text-[10px] text-amber-300 font-black border border-purple-400/40">
              W
            </div>
            <span className="text-amber-400 font-cinzel">WOW RETAIL:</span>
            <span className="text-slate-200 tracking-wider">MIDNIGHT / PARCHE VOID / 13.0</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
