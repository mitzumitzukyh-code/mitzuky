import React, { useState } from 'react';
import { X, Terminal, TrendingUp, TrendingDown, Coins, RefreshCw, Layers, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS } from '../assets/images';

interface AuctionTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuctionTerminalModal: React.FC<AuctionTerminalModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const commodities = [
    { name: 'Dracothyst Imbuido de Vacío', price: 4250, change: +14.2, supply: '14,230', trend: 'up' },
    { name: 'Frasco de Furia Crepuscular (Tier 3)', price: 890, change: -3.5, supply: '85,400', trend: 'down' },
    { name: 'Poción de Poder del Vacío', price: 340, change: +8.1, supply: '120,500', trend: 'up' },
    { name: 'Mena de Medianoche Primordial', price: 185, change: +22.4, supply: '45,200', trend: 'up' },
    { name: 'Loto de las Sombras 13.0', price: 950, change: +5.8, supply: '32,100', trend: 'up' },
    { name: 'Ficha de WoW (WoW Token EU)', price: 385000, change: -1.2, supply: 'N/A', trend: 'down' },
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
        {/* Banner with Auction Terminal Artwork */}
        <div className="relative -mx-5 sm:-mx-6 -mt-5 sm:-mt-6 h-32 overflow-hidden border-b border-purple-800/50">
          <img 
            src={ASSETS.auctionTerminal} 
            alt="Auction House Terminal" 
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
            <div className="w-8 h-8 rounded-lg bg-[#0d0718]/90 border border-amber-500/50 flex items-center justify-center text-amber-400 shadow-lg">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-cinzel text-lg font-bold text-white drop-shadow-md">
                Terminal de Casa de Subastas (AH)
              </h3>
              <p className="text-[11px] text-purple-200/80">
                Precios de consumibles y reactivos en tiempo real • Región EU / US
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-purple-900/40 text-purple-400 uppercase text-[11px] font-rajdhani font-bold">
                <th className="pb-2">Reactivo / Item</th>
                <th className="pb-2">Precio Mercado</th>
                <th className="pb-2 text-center">Variación 24h</th>
                <th className="pb-2 text-right">Volumen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-950/60 font-medium">
              {commodities.map((item, idx) => (
                <tr key={idx} className="hover:bg-purple-900/20 transition-colors">
                  <td className="py-2.5 text-slate-200 font-semibold">{item.name}</td>
                  <td className="py-2.5 font-rajdhani font-bold text-amber-400">
                    <span className="flex items-center gap-1">
                      <Coins className="w-3 h-3" />
                      <span>{item.price.toLocaleString()}g</span>
                    </span>
                  </td>
                  <td className="py-2.5 text-center font-rajdhani font-bold">
                    <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded ${
                      item.trend === 'up' ? 'text-emerald-400 bg-emerald-950/50' : 'text-rose-400 bg-rose-950/50'
                    }`}>
                      {item.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {item.change > 0 ? `+${item.change}%` : `${item.change}%`}
                    </span>
                  </td>
                  <td className="py-2.5 text-right font-rajdhani text-purple-300">
                    {item.supply}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-2 flex items-center justify-between text-xs text-purple-400/70 font-rajdhani">
          <span>Actualizado vía Blizzard Game Data API hace 12s</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider font-rajdhani text-purple-200 bg-purple-900/50 hover:bg-purple-900 border border-purple-700/50 cursor-pointer"
          >
            Cerrar Terminal
          </button>
        </div>
      </motion.div>
    </div>
  );
};
