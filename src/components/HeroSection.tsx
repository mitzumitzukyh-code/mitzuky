import React from 'react';
import { Compass, Terminal, ArrowUpRight, Sparkles, Shield, Flame, Gem } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onExploreRoutes: () => void;
  onOpenAuctionTerminal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreRoutes,
  onOpenAuctionTerminal,
}) => {
  return (
    <section 
      id="hero-section" 
      className="relative overflow-hidden rounded-2xl border border-purple-800/40 bg-gradient-to-r from-purple-950/80 via-purple-900/40 to-black/60 p-6 sm:p-8 shadow-2xl shadow-purple-950/60 backdrop-blur-xl"
    >
      
      {/* Background ambient lighting and void aura */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_70%_45%,rgba(168,85,247,0.18)_0%,transparent_60%)]" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Left Column: Text & Call to Actions (7 cols) */}
        <div className="md:col-span-7 flex flex-col justify-center space-y-4">
          
          {/* Pill/Badge superior */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-700/60 text-[11px] font-rajdhani font-bold tracking-widest text-purple-300 uppercase w-fit shadow-inner">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-purple-200">
              • <span className="text-purple-300">MIDNIGHT EXPANSION 13.0</span> <span className="text-amber-400 font-semibold">- TIER-SET BOOSTER</span>
            </span>
          </div>

          {/* Titles */}
          <div className="space-y-0.5">
            <h1 className="font-cinzel text-3xl sm:text-4xl font-black tracking-tight text-white drop-shadow-md">
              CARRIES & BOOSTS
            </h1>
            <h2 className="font-cinzel text-2xl sm:text-3xl font-extrabold tracking-tight text-amber-400 gold-text-glow flex items-center gap-2">
              SERVICIOS DE ÉLITE
            </h2>
          </div>

          {/* Lore description text */}
          <p className="text-xs sm:text-sm text-purple-200/80 leading-relaxed font-normal max-w-xl">
            Optimiza tus ganancias en M+, Raids y cálculo de repartos. Monitorea comisiones y gestiona tu comunidad en tiempo real.
          </p>

          {/* Badges de características */}
          <div className="flex flex-wrap gap-2 pt-0.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-950/60 border border-purple-800/50 text-xs text-purple-200">
              <Shield className="w-3.5 h-3.5 text-amber-400" /> Reparto Instantáneo
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-950/60 border border-purple-800/50 text-xs text-purple-200">
              <Gem className="w-3.5 h-3.5 text-purple-400" /> Sin Riesgo de Ban
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-950/60 border border-purple-800/50 text-xs text-emerald-400 font-medium">
              <Flame className="w-3.5 h-3.5 text-amber-500" /> +15.4% Rendimiento 24h
            </span>
          </div>

          {/* Botones de acción principales */}
          <div className="flex flex-wrap items-center gap-3 pt-1.5">
            <motion.button
              id="hero-explore-routes-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreRoutes}
              className="px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 hover:from-purple-500 hover:to-indigo-600 border border-purple-400/40 shadow-lg shadow-purple-900/50 flex items-center gap-2 cursor-pointer transition-all void-glow"
            >
              <span>Explore Routes</span>
              <ArrowUpRight className="w-4 h-4 text-purple-200" />
            </motion.button>

            <motion.button
              id="hero-auction-terminal-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenAuctionTerminal}
              className="px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-purple-200 bg-[#160c2b]/90 hover:bg-[#20103e] border border-purple-700/50 hover:border-purple-500/80 shadow-md flex items-center gap-2 cursor-pointer transition-all"
            >
              <Terminal className="w-4 h-4 text-amber-400" />
              <span>&gt;_ Auction Terminal</span>
            </motion.button>
          </div>
        </div>

        {/* Lado Derecho (Arte Integrado) - Seamless Void Elf & Abyssal Chest (5 cols) */}
        <div className="md:col-span-5 relative flex items-center justify-center min-h-[220px] sm:min-h-[280px] pointer-events-none select-none">
          <div className="relative w-full h-60 sm:h-80 flex items-center justify-center">
            {/* Ambient Glows */}
            <div className="absolute w-60 h-60 rounded-full bg-purple-600/30 blur-3xl" />
            <div className="absolute w-44 h-44 rounded-full bg-amber-500/20 blur-2xl right-2 bottom-2" />

            {/* Seamless Character & Gold Chest Artwork (Directly merged into the gradient background) */}
            <img 
              src="/src/assets/images/void_elf_hero_1787938021406.jpg" 
              alt="Void Elf with Midnight tier-set and gold chest"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center filter brightness-105 contrast-110 [mask-image:radial-gradient(ellipse_at_center,rgba(0,0,0,1)_45%,rgba(0,0,0,0)_80%)]"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
