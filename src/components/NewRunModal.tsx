import React, { useState } from 'react';
import { X, Plus, Coins, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoldSplitRow } from '../types';
import { ASSETS } from '../assets/images';

interface NewRunModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddRun: (newRow: Omit<GoldSplitRow, 'id' | 'date' | 'status'>) => void;
}

export const NewRunModal: React.FC<NewRunModalProps> = ({
  isOpen,
  onClose,
  onAddRun,
}) => {
  const [service, setService] = useState('Mítica +18 Timed');
  const [type, setType] = useState<'mythic' | 'raid' | 'pvp' | 'custom'>('mythic');
  const [totalGold, setTotalGold] = useState<number>(24000);
  const [cutPercent, setCutPercent] = useState<number>(15);
  const [members, setMembers] = useState<number>(4);

  if (!isOpen) return null;

  const getImageForType = (runType: string) => {
    switch (runType) {
      case 'mythic':
        return ASSETS.mythicDungeon;
      case 'raid':
        return ASSETS.raidBoss;
      case 'pvp':
        return ASSETS.pvpArena;
      default:
        return ASSETS.goldChest;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fee = (totalGold * cutPercent) / 100;
    const net = Math.round((totalGold - fee) / Math.max(1, members));
    onAddRun({
      service,
      type,
      totalGold,
      communityCutPercent: cutPercent,
      membersCount: members,
      netPerPerson: net,
      imageUrl: getImageForType(type),
    });
    onClose();
  };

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
        className="relative w-full max-w-md rounded-2xl border border-purple-800/60 bg-[#120a24] p-5 sm:p-6 shadow-2xl shadow-purple-950 z-10 space-y-4"
      >
        <div className="flex items-center justify-between border-b border-purple-900/60 pb-3">
          <div className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-400" />
            <h3 className="font-cinzel text-lg font-bold text-white">
              Registrar Nuevo Reparto
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-purple-900/40 text-purple-400 hover:text-purple-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="text-xs font-semibold text-purple-200">Nombre del Servicio</label>
            <input
              type="text"
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
              className="w-full mt-1 bg-[#180f2d] border border-purple-800/60 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-purple-200">Tipo de Contenido</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full mt-1 bg-[#180f2d] border border-purple-800/60 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-purple-500 cursor-pointer"
              >
                <option value="mythic">Míticas+ (M+)</option>
                <option value="raid">Raid</option>
                <option value="pvp">PvP / Arena</option>
                <option value="custom">Custom</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-purple-200">Oro Total Cobrado</label>
              <input
                type="number"
                value={totalGold}
                onChange={(e) => setTotalGold(Number(e.target.value))}
                required
                className="w-full mt-1 bg-[#180f2d] border border-purple-800/60 rounded-lg px-3 py-2 text-sm text-slate-100 font-rajdhani font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-purple-200">Comisión Comunidad (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={cutPercent}
                onChange={(e) => setCutPercent(Number(e.target.value))}
                required
                className="w-full mt-1 bg-[#180f2d] border border-purple-800/60 rounded-lg px-3 py-2 text-sm text-slate-100 font-rajdhani font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-purple-200">Boosters (Integrantes)</label>
              <input
                type="number"
                min="1"
                max="40"
                value={members}
                onChange={(e) => setMembers(Number(e.target.value))}
                required
                className="w-full mt-1 bg-[#180f2d] border border-purple-800/60 rounded-lg px-3 py-2 text-sm text-slate-100 font-rajdhani font-bold"
              />
            </div>
          </div>

          {/* Dynamic Preview */}
          <div className="p-3 rounded-xl bg-[#0a0515] border border-purple-800/60 flex items-center justify-between">
            <span className="text-xs text-purple-300">Neto estimado por persona:</span>
            <span className="font-rajdhani text-lg font-bold text-emerald-400">
              +{Math.round((totalGold - (totalGold * cutPercent) / 100) / Math.max(1, members)).toLocaleString()} Oro
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl font-bold font-rajdhani tracking-wider uppercase text-purple-100 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 border border-purple-400/40 shadow-lg shadow-purple-950 transition-all cursor-pointer"
          >
            Añadir a Repartos de Oro
          </button>
        </form>
      </motion.div>
    </div>
  );
};
