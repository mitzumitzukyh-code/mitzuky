import React, { useState } from 'react';
import { X, ShieldCheck, UserCheck, KeyRound, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS } from '../assets/images';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (username: string) => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [characterName, setCharacterName] = useState('VoidWalker-Sanguino');
  const [realm, setRealm] = useState('EU-Sanguino (Midnight)');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess(characterName);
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
        className="relative w-full max-w-sm rounded-2xl border border-purple-800/60 bg-[#120a24] p-5 sm:p-6 shadow-2xl shadow-purple-950 z-10 space-y-4 text-center"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg hover:bg-purple-900/40 text-purple-400 hover:text-purple-200 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-amber-500 to-purple-600 p-[2px] shadow-xl overflow-hidden">
          <img 
            src={ASSETS.avatar} 
            alt="Void Elf Avatar"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <div>
          <h3 className="font-cinzel text-lg font-bold text-white">
            Iniciar Sesión Booster
          </h3>
          <p className="text-xs text-purple-300/70 mt-0.5">
            Accede a tu cuenta de WoW Gold Tracker Midnight
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-3 text-left">
          <div>
            <label className="text-xs font-semibold text-purple-200">Personaje de WoW</label>
            <input
              type="text"
              value={characterName}
              onChange={(e) => setCharacterName(e.target.value)}
              required
              placeholder="Nombre-Reino"
              className="w-full mt-1 bg-[#180f2d] border border-purple-800/60 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-purple-500 font-rajdhani font-semibold"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-purple-200">Reino / Servidor</label>
            <input
              type="text"
              value={realm}
              onChange={(e) => setRealm(e.target.value)}
              required
              className="w-full mt-1 bg-[#180f2d] border border-purple-800/60 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-purple-500 font-rajdhani"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl font-bold font-rajdhani tracking-wider uppercase text-purple-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:brightness-110 shadow-lg shadow-amber-950 transition-all cursor-pointer mt-2"
          >
            Acceder al Panel
          </button>
        </form>
      </motion.div>
    </div>
  );
};
