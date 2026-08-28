import React, { useState } from 'react';
import { Calculator, Coins, Percent, Users, Copy, Check, Sparkles, RefreshCw, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuickCalculatorProps {
  initialGold?: number;
  initialCut?: number;
  initialMembers?: number;
  onSaveToSplits?: (total: number, cut: number, members: number, net: number) => void;
}

export const QuickCalculator: React.FC<QuickCalculatorProps> = ({
  initialGold = 10500,
  initialCut = 70,
  initialMembers = 1,
  onSaveToSplits,
}) => {
  const [totalGold, setTotalGold] = useState<number>(initialGold);
  const [commissionCut, setCommissionCut] = useState<number>(initialCut);
  const [membersCount, setMembersCount] = useState<number>(initialMembers);
  const [copied, setCopied] = useState<boolean>(false);
  const [presetLabel, setPresetLabel] = useState<string>('Personalizado');

  // Math calculations
  const sanitizedTotal = Math.max(0, totalGold || 0);
  const sanitizedCut = Math.min(100, Math.max(0, commissionCut || 0));
  const sanitizedMembers = Math.max(1, membersCount || 1);

  const communityFee = (sanitizedTotal * sanitizedCut) / 100;
  const netPool = sanitizedTotal - communityFee;
  const netPerMember = netPool / sanitizedMembers;

  // Formatter for display
  const formatGold = (val: number) => {
    if (val >= 1000000) {
      return (val / 1000000).toFixed(2) + 'M';
    }
    return val.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  const handleCopyMacro = () => {
    const text = `/p [WoW Gold Tracker] Reparto: Total ${sanitizedTotal.toLocaleString()}g | Comisión ${sanitizedCut}% (${communityFee.toLocaleString()}g) | Neto: ${netPool.toLocaleString()}g | Por booster (${sanitizedMembers}): +${netPerMember.toLocaleString(undefined, { maximumFractionDigits: 0 })}g`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const applyPreset = (gold: number, cut: number, members: number, label: string) => {
    setTotalGold(gold);
    setCommissionCut(cut);
    setMembersCount(members);
    setPresetLabel(label);
  };

  return (
    <div id="quick-calculator-box" className="rounded-xl border border-purple-900/50 bg-[#10091f]/90 p-4 sm:p-5 shadow-lg shadow-purple-950/40 backdrop-blur-md space-y-4">
      
      {/* Header */}
      <div className="border-b border-purple-900/40 pb-2.5 flex items-center justify-between">
        <div>
          <h2 className="font-cinzel text-sm sm:text-base font-bold tracking-tight text-white flex items-center gap-2">
            <Calculator className="w-4 h-4 text-purple-400" />
            <span>CALCULADORA DE REPARTO RÁPIDA</span>
          </h2>
          <p className="text-[11px] text-purple-300/60 font-medium">
            Calculadora de reparto rápida
          </p>
        </div>

        {/* Quick Presets Menu */}
        <div className="flex gap-1 text-[10px]">
          <button
            onClick={() => applyPreset(10500, 70, 1, 'Default')}
            className="px-2 py-0.5 rounded bg-purple-950/80 hover:bg-purple-800/80 text-purple-300 border border-purple-700/40 font-rajdhani transition-colors"
          >
            Reset
          </button>
          <button
            onClick={() => applyPreset(12600, 20, 4, 'M+15')}
            className="px-2 py-0.5 rounded bg-purple-950/80 hover:bg-purple-800/80 text-amber-300 border border-purple-700/40 font-rajdhani transition-colors"
          >
            M+15
          </button>
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-3">
        {/* Field 1: Oro Total Cobrado */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-purple-200 flex items-center justify-between">
            <span>Oro Total Cobrado</span>
            <span className="text-[10px] text-purple-400 font-rajdhani">en oro / gold</span>
          </label>
          <div className="relative flex items-center">
            <input
              id="calc-input-total-gold"
              type="number"
              value={totalGold || ''}
              onChange={(e) => setTotalGold(Number(e.target.value))}
              placeholder="10,500"
              className="w-full bg-[#180f2d] border border-purple-800/60 rounded-lg px-3 py-2 text-sm sm:text-base font-rajdhani font-bold text-slate-100 placeholder-purple-400/40 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 shadow-inner"
            />
            <div className="absolute right-3 flex items-center gap-1 text-amber-400 text-xs font-rajdhani font-semibold pointer-events-none">
              <Coins className="w-3.5 h-3.5" />
              <span>ORO</span>
            </div>
          </div>
        </div>

        {/* Field 2: Porcentaje Comisión */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-purple-200 flex items-center justify-between">
            <span>Porcentaje Comisión</span>
            <span className="text-amber-300 font-rajdhani font-bold text-xs">{sanitizedCut}%</span>
          </label>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                id="calc-input-commission"
                type="number"
                min="0"
                max="100"
                value={commissionCut || ''}
                onChange={(e) => setCommissionCut(Number(e.target.value))}
                placeholder="70"
                className="w-full bg-[#180f2d] border border-purple-800/60 rounded-lg px-3 py-1.5 text-sm font-rajdhani font-bold text-slate-100 focus:outline-none focus:border-purple-500 shadow-inner"
              />
              <span className="absolute right-3 top-2 text-purple-400 text-xs font-bold">%</span>
            </div>

            {/* Quick % buttons */}
            <div className="flex gap-1">
              {[10, 20, 70].map((cut) => (
                <button
                  key={cut}
                  onClick={() => setCommissionCut(cut)}
                  className={`px-2 py-1 rounded text-xs font-rajdhani font-semibold transition-colors ${
                    commissionCut === cut 
                      ? 'bg-purple-700 text-amber-300 border border-purple-400' 
                      : 'bg-purple-950/60 hover:bg-purple-900 text-purple-300 border border-purple-800/40'
                  }`}
                >
                  {cut}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Field 3: Integrantes */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-purple-200 flex items-center justify-between">
            <span>Integrantes</span>
            <span className="text-purple-400 text-[10px]">Boosters en el run</span>
          </label>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                id="calc-input-members"
                type="number"
                min="1"
                max="40"
                value={membersCount || ''}
                onChange={(e) => setMembersCount(Number(e.target.value))}
                placeholder="1"
                className="w-full bg-[#180f2d] border border-purple-800/60 rounded-lg px-3 py-1.5 text-sm font-rajdhani font-bold text-slate-100 focus:outline-none focus:border-purple-500 shadow-inner"
              />
              <Users className="absolute right-3 top-2 w-3.5 h-3.5 text-purple-400" />
            </div>

            {/* Quick members buttons */}
            <div className="flex gap-1">
              {[1, 2, 4, 19].map((num) => (
                <button
                  key={num}
                  onClick={() => setMembersCount(num)}
                  className={`px-2 py-1 rounded text-xs font-rajdhani font-semibold transition-colors ${
                    membersCount === num 
                      ? 'bg-purple-700 text-amber-300 border border-purple-400' 
                      : 'bg-purple-950/60 hover:bg-purple-900 text-purple-300 border border-purple-800/40'
                  }`}
                >
                  {num === 4 ? '4 (M+)' : num === 19 ? '19 (Raid)' : `${num}`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Result Box (Matching the +2,02 oro neon green in image) */}
      <div className="pt-2 border-t border-purple-900/40">
        <div className="bg-[#0b0517] rounded-xl border border-purple-800/60 p-3.5 flex items-center justify-between shadow-inner relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />

          <div>
            <div className="text-xs font-semibold text-purple-200 font-sans">
              Neto / Integrante
            </div>
            <div className="text-[10px] text-purple-400/75">
              Comisión: {communityFee.toLocaleString(undefined, { maximumFractionDigits: 0 })}g ({sanitizedCut}%)
            </div>
          </div>

          <div className="text-right">
            <div className="font-rajdhani text-xl sm:text-2xl font-black text-emerald-400 drop-shadow-[0_0_12px_rgba(52,211,153,0.6)]">
              +{formatGold(netPerMember)} oro
            </div>
            <div className="text-[10px] text-emerald-300/80 font-rajdhani font-semibold">
              Neto Total: {formatGold(netPool)}g
            </div>
          </div>
        </div>
      </div>

      {/* Macro Copy & Action Buttons */}
      <div className="flex gap-2 pt-1">
        <button
          id="btn-copy-macro"
          onClick={handleCopyMacro}
          className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold text-purple-200 bg-purple-950/70 hover:bg-purple-900 border border-purple-700/40 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">¡Copiado a Portapapeles!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-purple-300" />
              <span>Copiar Macro de Grupo</span>
            </>
          )}
        </button>

        {onSaveToSplits && (
          <button
            onClick={() => onSaveToSplits(sanitizedTotal, sanitizedCut, sanitizedMembers, Math.round(netPerMember))}
            title="Guardar en Repartos de Oro"
            className="px-3 py-2 rounded-lg text-xs font-semibold text-amber-300 bg-amber-950/30 hover:bg-amber-950/60 border border-amber-500/40 transition-colors flex items-center justify-center cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </button>
        )}
      </div>

    </div>
  );
};
