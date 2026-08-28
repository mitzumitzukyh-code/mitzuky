import React, { useState, useEffect } from 'react';
import { 
  X, 
  Crown, 
  CheckCircle2, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Coins, 
  Flame, 
  TrendingUp, 
  Bot, 
  Award, 
  Lock, 
  Check, 
  ArrowRight,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WoWCurrencyDisplay } from './WoWCurrencyDisplay';

export interface VIPUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgradeSuccess?: (plan: string) => void;
  initialPlan?: 'monthly' | 'annual' | 'gold_token';
}

export const VIPUpgradeModal: React.FC<VIPUpgradeModalProps> = ({
  isOpen,
  onClose,
  onUpgradeSuccess,
  initialPlan = 'annual',
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual' | 'gold_token'>(initialPlan);
  const [isProcessing, setIsProcessing] = useState(false);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubscribe = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onUpgradeSuccess?.(selectedPlan);
      onClose();
    }, 1200);
  };

  const perks = [
    {
      title: 'Radar de Subasta Ultrarrápido (AH Core 13.0)',
      desc: 'Latencia menor a 1 segundo en alertas de flipping y snipes con margen >20%.',
      icon: <Zap className="w-4 h-4 text-amber-400" />,
    },
    {
      title: 'Arbitraje Entre Reinos & Cross-Realm Sniping',
      desc: 'Compara 50+ servidores en simultáneo para comprar barato y transferir con alta rentabilidad.',
      icon: <TrendingUp className="w-4 h-4 text-amber-400" />,
    },
    {
      title: 'Calculadora de Repartos & Macros In-Game Ilimitadas',
      desc: 'Generador de comandos /run y /w para repartir oro en M+, Raids míticas y GDKP sin errores.',
      icon: <Coins className="w-4 h-4 text-amber-400" />,
    },
    {
      title: 'Bot Privado de Discord & Telegram Push',
      desc: 'Recibe alertas instantáneas en tu móvil o canal de hermandad con menciones automáticas.',
      icon: <Bot className="w-4 h-4 text-amber-400" />,
    },
    {
      title: 'Auditoría Criptográfica & Registro Inmutable',
      desc: 'Historial completo con firmas SHA256 para resolver disputas de comisiones y pagos de boosters.',
      icon: <ShieldCheck className="w-4 h-4 text-amber-400" />,
    },
    {
      title: 'Rutas de Farmeo Secretas Midnight (120k+ g/h)',
      desc: 'Acceso a mapas dinámicos de hierbas, menas y spots de farmeo de tela optimizados por parche.',
      icon: <Flame className="w-4 h-4 text-amber-400" />,
    },
  ];

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vip-modal-title"
      >
        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-2xl sm:max-w-3xl rounded-3xl bg-gradient-to-b from-[#140a2b] via-[#0d061c] to-[#080312] border-2 border-amber-400/60 shadow-2xl shadow-purple-950/90 overflow-hidden text-slate-100 flex flex-col max-h-[92vh]"
        >
          {/* Top Decorative Banner */}
          <div className="relative px-6 py-6 sm:px-8 sm:py-7 bg-gradient-to-r from-purple-950 via-indigo-950 to-purple-950 border-b border-purple-800/60 flex items-center justify-between overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-1/4 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 left-10 w-48 h-48 bg-purple-600/20 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 p-[2px] shadow-lg shadow-amber-500/30 flex items-center justify-center shrink-0">
                <div className="w-full h-full rounded-[14px] bg-[#0c061a] flex items-center justify-center text-amber-400">
                  <Crown className="w-6 h-6 fill-amber-400" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 id="vip-modal-title" className="font-cinzel text-xl sm:text-2xl font-black text-amber-300 gold-text-glow">
                    Membresía VIP Midnight 13.0
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                    PRO ACCESS
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-purple-300/80 font-rajdhani font-semibold mt-0.5">
                  Maximiza tus ganancias de oro con el arsenal definitivo de subasta, repartos y bots.
                </p>
              </div>
            </div>

            {/* Close Button X */}
            <button
              onClick={onClose}
              aria-label="Cerrar modal de membresía VIP"
              className="relative z-10 p-2 rounded-xl bg-purple-950/80 border border-purple-700/60 text-purple-300 hover:text-white hover:border-amber-400 transition-all cursor-pointer group"
            >
              <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            </button>
          </div>

          {/* Scrollable Modal Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
            
            {/* Pricing / Plan Selection Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              
              {/* Option 1: Monthly */}
              <div
                onClick={() => setSelectedPlan('monthly')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between relative ${
                  selectedPlan === 'monthly'
                    ? 'bg-purple-900/40 border-amber-400 shadow-lg shadow-amber-500/10 ring-1 ring-amber-400/40'
                    : 'bg-purple-950/30 border-purple-800/60 hover:border-purple-600/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-cinzel text-sm font-bold text-white">Plan Mensual</span>
                    {selectedPlan === 'monthly' && <Check className="w-4 h-4 text-amber-400" />}
                  </div>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="font-cinzel text-2xl font-black text-amber-300">$14.99</span>
                    <span className="text-[11px] text-purple-300/70 font-mono">/mes</span>
                  </div>
                  <p className="text-[11px] text-purple-300/70 font-rajdhani mt-1">
                    Facturación mensual flexible. Cancela cuando quieras.
                  </p>
                </div>
              </div>

              {/* Option 2: Annual (Best Value) */}
              <div
                onClick={() => setSelectedPlan('annual')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between relative ${
                  selectedPlan === 'annual'
                    ? 'bg-gradient-to-b from-purple-900/60 to-indigo-950/60 border-amber-400 shadow-xl shadow-amber-500/20 ring-2 ring-amber-400/60'
                    : 'bg-purple-950/30 border-purple-800/60 hover:border-purple-600/60'
                }`}
              >
                <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-cinzel font-black text-[9px] uppercase tracking-wider shadow-md">
                  Ahorra 45%
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-cinzel text-sm font-bold text-amber-300">Pase Anual VIP</span>
                    {selectedPlan === 'annual' && <Check className="w-4 h-4 text-amber-400" />}
                  </div>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="font-cinzel text-2xl font-black text-amber-300">$7.99</span>
                    <span className="text-[11px] text-purple-300/70 font-mono">/mes</span>
                  </div>
                  <p className="text-[11px] text-emerald-400 font-rajdhani font-semibold mt-1">
                    $95.88 facturado anualmente. Incluye todos los updates 13.0.
                  </p>
                </div>
              </div>

              {/* Option 3: In-Game Gold Token */}
              <div
                onClick={() => setSelectedPlan('gold_token')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between relative ${
                  selectedPlan === 'gold_token'
                    ? 'bg-purple-900/40 border-amber-400 shadow-lg shadow-amber-500/10 ring-1 ring-amber-400/40'
                    : 'bg-purple-950/30 border-purple-800/60 hover:border-purple-600/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-cinzel text-sm font-bold text-white">Pago con Oro</span>
                    {selectedPlan === 'gold_token' && <Check className="w-4 h-4 text-amber-400" />}
                  </div>
                  <div className="mt-2 flex items-baseline gap-1">
                    <WoWCurrencyDisplay amount={250000} format="compact" size="lg" showGlow />
                    <span className="text-[11px] text-purple-300/70 font-mono">/mes</span>
                  </div>
                  <p className="text-[11px] text-purple-300/70 font-rajdhani mt-1">
                    Paga con oro de tu hermandad o reino verificado.
                  </p>
                </div>
              </div>

            </div>

            {/* VIP Benefits List */}
            <div className="space-y-3">
              <h4 className="font-cinzel text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Beneficios Exclusivos Incluidos en tu Cuenta:</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {perks.map((perk, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#0e071e]/90 border border-purple-800/40 hover:border-purple-600/60 transition-colors flex items-start gap-3"
                  >
                    <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-400/30 shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <h5 className="font-cinzel font-bold text-xs text-slate-100">
                        {perk.title}
                      </h5>
                      <p className="text-[11px] text-purple-300/70 font-rajdhani leading-snug mt-0.5">
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Guarantee Badge */}
            <div className="p-3 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-between text-xs text-emerald-300 font-rajdhani">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Garantía de Satisfacción 100%: 7 días de prueba sin compromiso.</span>
              </div>
              <span className="font-mono font-bold text-[10px] text-emerald-400 bg-emerald-900/40 px-2 py-0.5 rounded">
                SSL 256-BIT SECURE
              </span>
            </div>

          </div>

          {/* Modal Footer with Primary CTA */}
          <div className="p-5 sm:p-6 bg-[#090314] border-t border-purple-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="text-xs text-purple-300 font-rajdhani">
                Acceso inmediato a todas las funciones VIP y terminales 13.0
              </div>
              <div className="text-[11px] text-purple-400/70 font-mono">
                Activación en menos de 30 segundos
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-purple-300 hover:text-white transition-colors text-xs font-semibold cursor-pointer"
              >
                Quizás más tarde
              </button>

              <motion.button
                id="vip-upgrade-cta-btn"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubscribe}
                disabled={isProcessing}
                className="flex-1 sm:flex-none px-7 py-3 rounded-xl font-cinzel font-black text-sm text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-xl shadow-amber-500/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                {isProcessing ? (
                  <>
                    <Sparkles className="w-4 h-4 text-black animate-spin" />
                    <span>PROCESANDO UPGRADE...</span>
                  </>
                ) : (
                  <>
                    <Crown className="w-4 h-4 text-black fill-black" />
                    <span>CONSEGUIR ACCESO TOTAL</span>
                    <ArrowRight className="w-4 h-4 text-black stroke-[3]" />
                  </>
                )}
              </motion.button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
