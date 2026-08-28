import React, { useState } from 'react';
import { Coins, ChevronRight, Plus, CheckCircle2, ArrowUpDown, Filter, Sparkles, RefreshCw } from 'lucide-react';
import { GoldSplitRow } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS } from '../assets/images';
import { WoWCurrencyDisplay } from './WoWCurrencyDisplay';
import { TableSkeletonLoader } from './TableSkeletonLoader';

interface GoldSplitsTableProps {
  splits: GoldSplitRow[];
  onSelectRow: (row: GoldSplitRow) => void;
  onAddNewRun: () => void;
}

export const GoldSplitsTable: React.FC<GoldSplitsTableProps> = ({
  splits,
  onSelectRow,
  onAddNewRun,
}) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const filteredSplits = splits.filter((item) => {
    if (filterType === 'all') return true;
    return item.type === filterType;
  });

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  const handleCopyMacro = (row: GoldSplitRow, e: React.MouseEvent) => {
    e.stopPropagation();
    const macroText = `/p [WoW Gold Tracker] Reparto ${row.service}: Total ${row.totalGold.toLocaleString()}g | Comisión ${row.communityCutPercent}% | Neto c/u: ${row.netPerPerson.toLocaleString()}g (${row.membersCount} boosters)`;
    navigator.clipboard?.writeText(macroText);
    setCopiedId(row.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="gold-splits-section" className="rounded-xl border border-purple-900/50 bg-[#10091f]/90 p-4 sm:p-5 shadow-lg shadow-purple-950/40 backdrop-blur-md space-y-3">
      
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-900/40 pb-3">
        <div>
          <h2 className="font-cinzel text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2">
            <span>REPARTOS DE ORO</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800/50 font-rajdhani font-semibold">
              EN VIVO
            </span>
          </h2>
          <p className="text-xs text-purple-300/60 font-medium">
            Historial de repartos de oro en tiempo real
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick filter pills */}
          <div className="hidden sm:flex items-center bg-purple-950/60 border border-purple-800/40 rounded-lg p-0.5 text-xs">
            <button
              onClick={() => setFilterType('all')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${filterType === 'all' ? 'bg-purple-800/70 text-amber-300 font-semibold' : 'text-purple-300/70 hover:text-purple-200'}`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilterType('mythic')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${filterType === 'mythic' ? 'bg-purple-800/70 text-amber-300 font-semibold' : 'text-purple-300/70 hover:text-purple-200'}`}
            >
              Míticas
            </button>
            <button
              onClick={() => setFilterType('raid')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${filterType === 'raid' ? 'bg-purple-800/70 text-amber-300 font-semibold' : 'text-purple-300/70 hover:text-purple-200'}`}
            >
              Raids
            </button>
          </div>

          <button
            onClick={handleRefresh}
            title="Sincronizar Repartos"
            className="p-2 rounded-lg bg-purple-950/80 hover:bg-purple-900 border border-purple-800/50 text-purple-300 hover:text-amber-300 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-amber-400' : ''}`} />
          </button>

          <button
            id="btn-add-split"
            onClick={onAddNewRun}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-300 bg-purple-900/40 hover:bg-purple-800/60 border border-purple-700/50 transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Registrar Run</span>
          </button>
        </div>
      </div>

      {/* Table or Skeleton Loader */}
      {isLoading ? (
        <TableSkeletonLoader rows={4} variant="splits" showHeader={false} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-purple-900/40 text-purple-300/70 uppercase text-[11px] font-rajdhani font-bold tracking-wider">
                <th className="pb-2.5 pl-2">Servicio</th>
                <th className="pb-2.5">Oro Total</th>
                <th className="pb-2.5 text-center">Comisión</th>
                <th className="pb-2.5 text-right pr-2">Neto / Person</th>
                <th className="pb-2.5 text-center w-12">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-950/60 font-medium">
              {filteredSplits.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => onSelectRow(row)}
                  className="group hover:bg-purple-900/25 transition-colors cursor-pointer"
                >
                  {/* Servicio Column with Asset Thumbnail */}
                  <td className="py-2.5 pl-2 text-slate-200 font-medium group-hover:text-amber-300 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg overflow-hidden border border-purple-800/50 bg-[#170c2c] shrink-0">
                        <img 
                          src={row.imageUrl || ASSETS.goldChest} 
                          alt={row.service}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-100 group-hover:text-amber-300 transition-colors">{row.service}</div>
                        <div className="text-[10px] text-purple-300/60 font-rajdhani">{row.date} • {row.membersCount} Boosters</div>
                      </div>
                    </div>
                  </td>

                  {/* Oro Total Column */}
                  <td className="py-2.5 font-rajdhani font-semibold text-slate-300 text-sm">
                    <WoWCurrencyDisplay amount={row.totalGold} size="sm" />
                  </td>

                  {/* Comisión Column */}
                  <td className="py-2.5 text-center font-rajdhani font-semibold text-purple-300">
                    <span className="inline-block px-2 py-0.5 rounded bg-purple-950/70 border border-purple-800/40 text-xs">
                      {row.communityCutPercent}%
                    </span>
                  </td>

                  {/* Neto Column */}
                  <td className="py-2.5 text-right pr-2">
                    <WoWCurrencyDisplay amount={row.netPerPerson} size="md" showGlow />
                  </td>

                  {/* Action Column */}
                  <td className="py-2.5 text-center">
                    <button
                      onClick={(e) => handleCopyMacro(row, e)}
                      title="Copiar Macro de chat de WoW"
                      className="p-1.5 rounded bg-purple-950/50 hover:bg-purple-800 text-purple-300 hover:text-amber-300 border border-purple-800/40 transition-colors"
                    >
                      {copiedId === row.id ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Table Footer */}
      <div className="pt-2 flex items-center justify-between text-[11px] text-purple-300/60 font-rajdhani">
        <span>Mostrando {filteredSplits.length} repartos registrados hoy</span>
        <button 
          onClick={() => setFilterType('all')} 
          className="hover:text-amber-300 transition-colors underline cursor-pointer"
        >
          Ver todos los registros
        </button>
      </div>

    </div>
  );
};
