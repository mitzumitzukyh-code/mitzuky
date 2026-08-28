import React, { useState } from 'react';
import { 
  Sliders, 
  Coins, 
  RefreshCw, 
  Zap, 
  ShieldCheck, 
  AlertTriangle, 
  Check, 
  Clock, 
  DollarSign, 
  Sparkles, 
  Crown, 
  Users, 
  Flame, 
  Plus, 
  X, 
  RotateCcw, 
  Save, 
  HelpCircle, 
  CheckCircle2, 
  TrendingUp, 
  Lock, 
  SlidersHorizontal,
  Layers,
  BarChart3,
  Percent,
  Download,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminAuctionSettingsViewProps {
  onNotify: (msg: string) => void;
}

export const AdminAuctionSettingsView: React.FC<AdminAuctionSettingsViewProps> = ({ onNotify }) => {
  // =========================================================================
  // STATE: Bloque 1 - Comisiones de Servicios (Boosts & Raids)
  // =========================================================================
  const [feeMPlusStandard, setFeeMPlusStandard] = useState<number>(10); // M+10 a M+15
  const [feeMPlusHighKey, setFeeMPlusHighKey] = useState<number>(15);   // M+20 o superior
  const [feeRaidNormalHeroic, setFeeRaidNormalHeroic] = useState<number>(20); // Raid N/H
  const [feeRaidMythicGDKP, setFeeRaidMythicGDKP] = useState<number>(25);   // Raid Mítica / GDKP
  const [vipDiscountEnabled, setVipDiscountEnabled] = useState<boolean>(true); // -5% VIP Discount

  // =========================================================================
  // STATE: Bloque 2 - Parámetros del Motor de Subastas (AH Engine)
  // =========================================================================
  const [scanInterval, setScanInterval] = useState<string>('60'); // 30, 60, 300 segundos
  const [minProfitMargin, setMinProfitMargin] = useState<number>(15); // > 15%
  const [blacklistTags, setBlacklistTags] = useState<string[]>([
    'Frasco del Vacío R1',
    'Paño Sombrío T1',
    'Mena Impura de Bismuto',
    'Piel Rasgada de Lince'
  ]);
  const [newTagInput, setNewTagInput] = useState<string>('');
  const [ignoreLowVolume, setIgnoreLowVolume] = useState<boolean>(true); // < 5 unidades

  // =========================================================================
  // STATE: Bloque 3 - Restricciones de Uso (Free vs VIP Limits)
  // =========================================================================
  const [freeQueryLimit, setFreeQueryLimit] = useState<number>(20);
  const [vipQueryLimit, setVipQueryLimit] = useState<number>(5000);
  const [freeAlertDelay, setFreeAlertDelay] = useState<string>('300'); // 300 = 5 min

  // =========================================================================
  // STATE: Bloque 4 - Simulación & Calculadora de Prueba (Live Test Playground)
  // =========================================================================
  const [testRunAmount, setTestRunAmount] = useState<number>(350000); // 350k gold default
  const [testServiceType, setTestServiceType] = useState<string>('mplus_high'); // standard, high, raid_nh, raid_mythic
  const [testBoosterCount, setTestBoosterCount] = useState<number>(4);
  const [testIsVipTeam, setTestIsVipTeam] = useState<boolean>(true);

  // Status message after saving
  const [lastSavedTimestamp, setLastSavedTimestamp] = useState<string>(
    '28/08/2026 a las 15:30 (por VoidMaster)'
  );
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState<boolean>(false);

  // Helper to add tag
  const handleAddTag = () => {
    if (!newTagInput.trim()) return;
    if (blacklistTags.includes(newTagInput.trim())) {
      onNotify('El ítem ya se encuentra en la lista de exclusión');
      return;
    }
    setBlacklistTags([...blacklistTags, newTagInput.trim()]);
    setNewTagInput('');
    setHasUnsavedChanges(true);
    onNotify('Ítem añadido a la lista negra');
  };

  // Helper to remove tag
  const handleRemoveTag = (tagToRemove: string) => {
    setBlacklistTags(blacklistTags.filter((t) => t !== tagToRemove));
    setHasUnsavedChanges(true);
    onNotify(`"${tagToRemove}" eliminado de la lista negra`);
  };

  // Save All Changes
  const handleSaveAll = () => {
    const now = new Date();
    const formatted = `${now.toLocaleDateString()} a las ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} (por VoidMaster)`;
    setLastSavedTimestamp(formatted);
    setHasUnsavedChanges(false);
    onNotify('Todos los parámetros de subasta y comisiones han sido guardados y aplicados en caliente');
  };

  // Reset to Defaults
  const handleResetDefaults = () => {
    setFeeMPlusStandard(10);
    setFeeMPlusHighKey(15);
    setFeeRaidNormalHeroic(20);
    setFeeRaidMythicGDKP(25);
    setVipDiscountEnabled(true);
    setScanInterval('60');
    setMinProfitMargin(15);
    setBlacklistTags(['Frasco del Vacío R1', 'Paño Sombrío T1', 'Mena Impura de Bismuto', 'Piel Rasgada de Lince']);
    setIgnoreLowVolume(true);
    setFreeQueryLimit(20);
    setVipQueryLimit(5000);
    setFreeAlertDelay('300');
    setHasUnsavedChanges(true);
    onNotify('Configuraciones restablecidas a los valores por defecto del sistema');
  };

  // =========================================================================
  // CÁLCULO DE SIMULACIÓN EN VIVO (PLAYGROUND)
  // =========================================================================
  const getEffectiveFeePercent = () => {
    let baseFee = 10;
    if (testServiceType === 'mplus_std') baseFee = feeMPlusStandard;
    else if (testServiceType === 'mplus_high') baseFee = feeMPlusHighKey;
    else if (testServiceType === 'raid_nh') baseFee = feeRaidNormalHeroic;
    else if (testServiceType === 'raid_mythic') baseFee = feeRaidMythicGDKP;

    if (testIsVipTeam && vipDiscountEnabled) {
      baseFee = Math.max(0, baseFee - 5);
    }
    return baseFee;
  };

  const calculatedFeePercent = getEffectiveFeePercent();
  const calculatedPlatformRetention = Math.round((testRunAmount * calculatedFeePercent) / 100);
  const calculatedNetPot = testRunAmount - calculatedPlatformRetention;
  const calculatedPerBooster = testBoosterCount > 0 ? Math.round(calculatedNetPot / testBoosterCount) : 0;

  return (
    <div className="w-full space-y-5 font-sans animate-in fade-in duration-300">
      
      {/* =========================================================================
          1. ENCABEZADO DE LA SECCIÓN (SECTION HEADER)
          ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-cinzel text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
              Configuración de Subasta & Parámetros de Comisión
            </h2>
            <span className="text-[10px] font-mono font-bold text-amber-300 px-2 py-0.5 rounded-full bg-amber-950/70 border border-amber-500/40 flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400" />
              <span>AH Engine 13.0</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-purple-300/80 font-rajdhani font-semibold mt-0.5">
            Ajuste del motor de escaneo de la AH, retención de comisiones por servicio y umbrales de alertas financieras.
          </p>
        </div>

        {/* Botón de Acción Principal: Guardar Todos los Cambios */}
        <div className="flex items-center gap-2.5">
          {hasUnsavedChanges && (
            <span className="text-[11px] font-mono text-amber-400 bg-amber-950/80 border border-amber-600/60 px-2.5 py-1 rounded-lg flex items-center gap-1.5 animate-pulse">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Cambios pendientes</span>
            </span>
          )}

          <motion.button
            id="admin-save-auction-settings-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSaveAll}
            className="px-5 py-2.5 rounded-xl font-cinzel font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Save className="w-4 h-4 text-black stroke-[2.5]" />
            <span>Guardar Todos los Cambios</span>
          </motion.button>
        </div>
      </div>

      {/* =========================================================================
          2. TARJETAS DE ESTADO DEL SISTEMA FINANCIERO (TOP STATUS GRID)
          ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Card 1: Frecuencia de Escaneo AH */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-cyan-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Frecuencia de Escaneo AH
            </span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <RefreshCw className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-xl sm:text-2xl font-black text-cyan-300 flex items-center gap-2">
              <span>Cada 1 minuto</span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Ultra Sync (API Blizzard Online)</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 w-[92%]" />
          </div>
        </div>

        {/* Card 2: Comisión Promedio Retenida */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-amber-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Comisión Promedio Retenida
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Percent className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-xl sm:text-2xl font-black text-amber-400 gold-text-glow flex items-center gap-2">
              <span>12.5%</span>
              <span className="text-xs font-rajdhani px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Ponderado
              </span>
            </div>
            <div className="text-[11px] font-mono text-purple-300/80 font-medium mt-0.5">
              Calculadora de Repartos M+ y Raids
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-400 to-yellow-300 w-[65%]" />
          </div>
        </div>

        {/* Card 3: Ingreso Estimado del Sistema */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-emerald-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Ingreso Estimado del Sistema
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Coins className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-xl sm:text-2xl font-black text-emerald-300 flex items-center gap-2">
              <span>1.8M Gold</span>
              <span className="text-xs font-mono text-purple-300 font-normal">/ ~$640 USD</span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-3 h-3 text-emerald-400" />
              <span>+24.8% en el ciclo mensual</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-[84%]" />
          </div>
        </div>

      </div>

      {/* =========================================================================
          3. PANEL PRINCIPAL DE AJUSTES (LAYOUT DE 2 COLUMNAS / 4 BLOQUES)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* =======================================================================
            BLOQUE 1: Configuración de Comisiones de Servicios (Boosts & Raids)
            ======================================================================= */}
        <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 p-5 shadow-2xl backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-purple-900/60 border border-purple-700/50 flex items-center justify-center text-purple-300">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-cinzel text-sm sm:text-base font-bold text-white">
                  1. Comisiones de Servicios (Boosts & Raids)
                </h3>
                <p className="text-[11px] text-purple-300/70 font-rajdhani">
                  Retención de plataforma aplicada en el cálculo de splits automáticos.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-purple-300 bg-purple-950 px-2 py-0.5 rounded border border-purple-800/50">
              Auto-Split Engine
            </span>
          </div>

          <div className="space-y-4 text-xs">
            
            {/* Slider 1: Míticas+ Standard (M+10 a M+15) */}
            <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-800/40 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-white font-rajdhani text-xs sm:text-sm">
                    Comisión Míticas+ (M+10 a M+15)
                  </span>
                  <p className="text-[10px] text-purple-300/70">Llaves de nivel medio y farmeo de piedras de valor</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={feeMPlusStandard}
                    onChange={(e) => {
                      setFeeMPlusStandard(Number(e.target.value));
                      setHasUnsavedChanges(true);
                    }}
                    className="w-14 px-2 py-1 text-center font-mono font-bold text-amber-400 bg-[#0c061a] border border-purple-700/60 rounded-lg focus:outline-none focus:border-amber-400"
                  />
                  <span className="font-mono text-purple-300 font-bold">%</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                value={feeMPlusStandard}
                onChange={(e) => {
                  setFeeMPlusStandard(Number(e.target.value));
                  setHasUnsavedChanges(true);
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {/* Slider 2: Míticas+ Alta Llave (M+20 o superior) */}
            <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-800/40 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-white font-rajdhani text-xs sm:text-sm flex items-center gap-1.5">
                    <span>Comisión Míticas+ Alta Llave (M+20+)</span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Hardcore</span>
                  </span>
                  <p className="text-[10px] text-purple-300/70">Logro Héroe de Piedra Angular y teletransportes</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={feeMPlusHighKey}
                    onChange={(e) => {
                      setFeeMPlusHighKey(Number(e.target.value));
                      setHasUnsavedChanges(true);
                    }}
                    className="w-14 px-2 py-1 text-center font-mono font-bold text-amber-400 bg-[#0c061a] border border-purple-700/60 rounded-lg focus:outline-none focus:border-amber-400"
                  />
                  <span className="font-mono text-purple-300 font-bold">%</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                value={feeMPlusHighKey}
                onChange={(e) => {
                  setFeeMPlusHighKey(Number(e.target.value));
                  setHasUnsavedChanges(true);
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {/* Slider 3: Raid Normal / Heroica */}
            <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-800/40 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-white font-rajdhani text-xs sm:text-sm">
                    Comisión Raid (Liberación de Silvermoon - Normal/Heroica)
                  </span>
                  <p className="text-[10px] text-purple-300/70">Full clear o venta de bosses finales AOTC</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={feeRaidNormalHeroic}
                    onChange={(e) => {
                      setFeeRaidNormalHeroic(Number(e.target.value));
                      setHasUnsavedChanges(true);
                    }}
                    className="w-14 px-2 py-1 text-center font-mono font-bold text-amber-400 bg-[#0c061a] border border-purple-700/60 rounded-lg focus:outline-none focus:border-amber-400"
                  />
                  <span className="font-mono text-purple-300 font-bold">%</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                value={feeRaidNormalHeroic}
                onChange={(e) => {
                  setFeeRaidNormalHeroic(Number(e.target.value));
                  setHasUnsavedChanges(true);
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {/* Slider 4: Raid Mítica / GDKP */}
            <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-800/40 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-white font-rajdhani text-xs sm:text-sm flex items-center gap-1.5">
                    <span>Comisión Raid Mítica / GDKP Pots</span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-purple-600/30 text-purple-200 border border-purple-500/40">Elite Tier</span>
                  </span>
                  <p className="text-[10px] text-purple-300/70">Subastas de botín de alto valor y monturas míticas</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={feeRaidMythicGDKP}
                    onChange={(e) => {
                      setFeeRaidMythicGDKP(Number(e.target.value));
                      setHasUnsavedChanges(true);
                    }}
                    className="w-14 px-2 py-1 text-center font-mono font-bold text-amber-400 bg-[#0c061a] border border-purple-700/60 rounded-lg focus:outline-none focus:border-amber-400"
                  />
                  <span className="font-mono text-purple-300 font-bold">%</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                value={feeRaidMythicGDKP}
                onChange={(e) => {
                  setFeeRaidMythicGDKP(Number(e.target.value));
                  setHasUnsavedChanges(true);
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {/* Toggle Switch: Descuento VIP 5% */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-amber-950/20 border border-amber-500/40">
              <div className="flex items-center gap-2.5">
                <Crown className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <span className="font-bold text-amber-300 font-rajdhani text-xs">
                    Descuento Automático VIP (-5%)
                  </span>
                  <p className="text-[10px] text-purple-300/80">
                    Aplica 5% de descuento en la retención si el equipo cuenta con boosters VIP.
                  </p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={vipDiscountEnabled}
                  onChange={(e) => {
                    setVipDiscountEnabled(e.target.checked);
                    setHasUnsavedChanges(true);
                  }}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-purple-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-purple-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500 border border-purple-800"></div>
              </label>
            </div>

          </div>
        </div>

        {/* =======================================================================
            BLOQUE 2: Parámetros del Motor de la Casa de Subastas (AH Engine)
            ======================================================================= */}
        <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 p-5 shadow-2xl backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-cinzel text-sm sm:text-base font-bold text-white">
                  2. Parámetros del Motor de la AH (AH Engine)
                </h3>
                <p className="text-[11px] text-purple-300/70 font-rajdhani">
                  Frecuencia de sincronización de API y filtros de alertas de arbitraje.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-700/50">
              Live Scanner
            </span>
          </div>

          <div className="space-y-4 text-xs">
            
            {/* Intervalo de Escaneo */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-800/40 space-y-1.5">
                <label className="block text-purple-300 font-rajdhani font-semibold text-xs">
                  Intervalo de Escaneo por API
                </label>
                <select
                  value={scanInterval}
                  onChange={(e) => {
                    setScanInterval(e.target.value);
                    setHasUnsavedChanges(true);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[#0c061a] border border-purple-700/60 text-white focus:outline-none focus:border-amber-400 font-mono text-xs cursor-pointer"
                >
                  <option value="30">30 segundos (Real-Time Burst)</option>
                  <option value="60">1 minuto (Ultra Sync Estándar)</option>
                  <option value="300">5 minutos (Eco Mode)</option>
                </select>
                <p className="text-[9px] text-purple-400/80 font-mono">Consumo estimado: 1,440 calls/día</p>
              </div>

              {/* Margen de Ganancia Mínimo */}
              <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-800/40 space-y-1.5">
                <label className="block text-purple-300 font-rajdhani font-semibold text-xs">
                  Margen Mínimo para Alertas
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={5}
                    max={100}
                    value={minProfitMargin}
                    onChange={(e) => {
                      setMinProfitMargin(Number(e.target.value));
                      setHasUnsavedChanges(true);
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-[#0c061a] border border-purple-700/60 text-white font-mono font-bold focus:outline-none focus:border-amber-400 text-xs"
                  />
                  <span className="font-mono text-amber-400 font-bold">%</span>
                </div>
                <p className="text-[9px] text-emerald-400/80 font-mono">Dispara alertas con beneficio &gt; {minProfitMargin}%</p>
              </div>
            </div>

            {/* Filtro de Exclusión de Ítems (Blacklist) */}
            <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-800/40 space-y-2">
              <label className="block text-purple-300 font-rajdhani font-semibold text-xs">
                Filtro de Exclusión de Ítems (Blacklist / Manipulación)
              </label>
              <p className="text-[10px] text-purple-300/70">
                Evita alertas falsas de ítems con precios inflados artificialmente por bots o subastas fantasmas.
              </p>

              {/* Chips container */}
              <div className="flex flex-wrap gap-1.5 min-h-[36px] p-2 bg-[#0c061a] border border-purple-800/60 rounded-xl">
                {blacklistTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-950/70 border border-rose-800/60 text-rose-300 text-[11px] font-mono"
                  >
                    <span>{tag}</span>
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>

              {/* Add tag input */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newTagInput}
                  onChange={(e) => setNewTagInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                  placeholder="Escribe el nombre del ítem a excluir..."
                  className="flex-1 px-3 py-1.5 rounded-lg bg-[#0c061a] border border-purple-700/60 text-white placeholder-purple-400/50 text-xs focus:outline-none focus:border-amber-400"
                />
                <button
                  onClick={handleAddTag}
                  className="px-3 py-1.5 rounded-lg bg-purple-900/80 hover:bg-purple-800 border border-purple-700/60 text-purple-200 hover:text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Añadir</span>
                </button>
              </div>
            </div>

            {/* Toggle Switch: Ignorar subastas con bajo volumen */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-purple-950/40 border border-purple-800/40">
              <div>
                <span className="font-bold text-white font-rajdhani text-xs">
                  Filtro Anti-Bait de Volumen Mínimo
                </span>
                <p className="text-[10px] text-purple-300/80">
                  Ignorar subastas con volumen &lt; 5 unidades para prevenir falsos positivos de sniping.
                </p>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={ignoreLowVolume}
                  onChange={(e) => {
                    setIgnoreLowVolume(e.target.checked);
                    setHasUnsavedChanges(true);
                  }}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-purple-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-purple-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500 border border-purple-800"></div>
              </label>
            </div>

          </div>
        </div>

        {/* =======================================================================
            BLOQUE 3: Restricciones de Uso (Free vs VIP Limits)
            ======================================================================= */}
        <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 p-5 shadow-2xl backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Crown className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-cinzel text-sm sm:text-base font-bold text-white">
                  3. Restricciones de Uso (Free vs VIP Limits)
                </h3>
                <p className="text-[11px] text-purple-300/70 font-rajdhani">
                  Control de cuotas de consultas a la AH y tiempos de entrega de alertas.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/40">
              Tier Gate
            </span>
          </div>

          <div className="space-y-4 text-xs">
            
            {/* Free vs VIP Query Limits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* Free Limit */}
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 font-rajdhani font-bold text-xs">
                    Límite Consultas AH (Free)
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">Básico</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={5}
                    max={100}
                    value={freeQueryLimit}
                    onChange={(e) => {
                      setFreeQueryLimit(Number(e.target.value));
                      setHasUnsavedChanges(true);
                    }}
                    className="w-full px-3 py-1.5 rounded-lg bg-[#0c061a] border border-slate-700 text-white font-mono text-xs focus:outline-none focus:border-purple-400"
                  />
                  <span className="font-mono text-slate-400 text-[11px]">req/h</span>
                </div>
                <p className="text-[9px] text-slate-400 font-mono">20 búsquedas manuales por hora</p>
              </div>

              {/* VIP Limit */}
              <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/40 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-amber-300 font-rajdhani font-bold text-xs flex items-center gap-1">
                    <Crown className="w-3 h-3 text-amber-400" />
                    <span>Límite Consultas AH (VIP)</span>
                  </span>
                  <span className="text-[10px] font-mono text-amber-400 font-bold">Sin Bloqueos</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={500}
                    max={10000}
                    value={vipQueryLimit}
                    onChange={(e) => {
                      setVipQueryLimit(Number(e.target.value));
                      setHasUnsavedChanges(true);
                    }}
                    className="w-full px-3 py-1.5 rounded-lg bg-[#0c061a] border border-amber-500/60 text-amber-300 font-mono text-xs focus:outline-none focus:border-amber-400 font-bold"
                  />
                  <span className="font-mono text-amber-400 text-[11px]">req/h</span>
                </div>
                <p className="text-[9px] text-amber-400/80 font-mono">Ilimitado / 5,000 requests/hora</p>
              </div>

            </div>

            {/* Delay en Alertas */}
            <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-800/40 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-white font-rajdhani text-xs">
                    Demora en Alertas de Subasta (Free Users)
                  </span>
                  <p className="text-[10px] text-purple-300/70">
                    Retraso programado para incentivar la suscripción al pase VIP.
                  </p>
                </div>
                <select
                  value={freeAlertDelay}
                  onChange={(e) => {
                    setFreeAlertDelay(e.target.value);
                    setHasUnsavedChanges(true);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#0c061a] border border-purple-700/60 text-purple-200 text-xs font-mono focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  <option value="180">3 minutos de delay</option>
                  <option value="300">5 minutos de delay</option>
                  <option value="600">10 minutos de delay</option>
                </select>
              </div>

              {/* Status Alertas VIP */}
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30">
                <div className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[11px] font-bold text-amber-300 font-rajdhani">
                    Alertas para Usuarios VIP:
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono font-bold text-[10px] border border-emerald-500/40 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Tiempo Real (&lt; 10s)</span>
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* =======================================================================
            BLOQUE 4: Simulación & Calculadora de Prueba (Live Test Playground)
            ======================================================================= */}
        <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 p-5 shadow-2xl backdrop-blur-xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-cinzel text-sm sm:text-base font-bold text-white">
                    4. Simulación & Calculadora de Prueba
                  </h3>
                  <p className="text-[11px] text-purple-300/70 font-rajdhani">
                    Prueba en tiempo real de la retención de comisiones antes de guardar.
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-600/50">
                Live Playground
              </span>
            </div>

            {/* Inputs de prueba */}
            <div className="space-y-3 mt-3 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Monto Total */}
                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                    Monto Total de la Run (Gold)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step={10000}
                      value={testRunAmount}
                      onChange={(e) => setTestRunAmount(Number(e.target.value))}
                      className="w-full pl-3 pr-8 py-2 rounded-xl bg-[#0c061a] border border-purple-700/60 text-amber-400 font-mono font-bold focus:outline-none focus:border-amber-400 text-xs"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-300 font-mono text-xs">g</span>
                  </div>
                </div>

                {/* Tipo de Servicio */}
                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                    Tipo de Servicio
                  </label>
                  <select
                    value={testServiceType}
                    onChange={(e) => setTestServiceType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0c061a] border border-purple-700/60 text-white font-rajdhani font-semibold text-xs focus:outline-none focus:border-amber-400 cursor-pointer"
                  >
                    <option value="mplus_std">Mítica+ (M+10 a M+15) [{feeMPlusStandard}%]</option>
                    <option value="mplus_high">Mítica+ Alta Llave (M+20+) [{feeMPlusHighKey}%]</option>
                    <option value="raid_nh">Raid Normal/Heroica [{feeRaidNormalHeroic}%]</option>
                    <option value="raid_mythic">Raid Mítica / GDKP [{feeRaidMythicGDKP}%]</option>
                  </select>
                </div>
              </div>

              {/* Selector de boosters y toggle de equipo VIP */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-2.5 rounded-xl bg-purple-950/40 border border-purple-800/40">
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-purple-400" />
                  <span className="text-purple-200 font-rajdhani text-xs">Boosters en el grupo:</span>
                  <select
                    value={testBoosterCount}
                    onChange={(e) => setTestBoosterCount(Number(e.target.value))}
                    className="bg-[#0c061a] border border-purple-700/60 text-white rounded-lg px-2 py-0.5 text-xs font-mono cursor-pointer"
                  >
                    <option value={1}>1 (Solo)</option>
                    <option value={2}>2 (Duo)</option>
                    <option value={4}>4 Boosters (M+ Team)</option>
                    <option value={10}>10 Boosters (Raid Core)</option>
                    <option value={20}>20 Boosters (Mythic Raid)</option>
                  </select>
                </div>

                <label className="flex items-center gap-1.5 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={testIsVipTeam}
                    onChange={(e) => setTestIsVipTeam(e.target.checked)}
                    className="rounded accent-amber-400"
                  />
                  <span className="text-amber-300 font-rajdhani font-semibold flex items-center gap-1">
                    <Crown className="w-3 h-3 text-amber-400" />
                    <span>Equipo con VIP (-5%)</span>
                  </span>
                </label>
              </div>

            </div>
          </div>

          {/* Resultados de la Simulación */}
          <div className="mt-3 p-4 rounded-xl bg-gradient-to-br from-purple-950/80 via-[#0e071e] to-black border border-purple-700/70 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono border-b border-purple-800/50 pb-2">
              <span className="text-purple-300 font-semibold">Tasa de Comisión Efectiva:</span>
              <span className="font-bold text-amber-400 gold-text-glow text-xs">{calculatedFeePercent}%</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              
              {/* Retención */}
              <div className="p-2 rounded-lg bg-amber-950/30 border border-amber-500/40">
                <span className="text-[10px] font-rajdhani font-bold text-amber-300 uppercase block">
                  Retención Plataforma
                </span>
                <span className="font-mono font-black text-amber-400 text-xs sm:text-sm gold-text-glow">
                  {calculatedPlatformRetention.toLocaleString()} g
                </span>
              </div>

              {/* Pozo Neto */}
              <div className="p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/40">
                <span className="text-[10px] font-rajdhani font-bold text-emerald-300 uppercase block">
                  Pozo Neto a Repartir
                </span>
                <span className="font-mono font-black text-emerald-400 text-xs sm:text-sm">
                  {calculatedNetPot.toLocaleString()} g
                </span>
              </div>

              {/* Pago Individual */}
              <div className="p-2 rounded-lg bg-cyan-950/30 border border-cyan-500/40">
                <span className="text-[10px] font-rajdhani font-bold text-cyan-300 uppercase block">
                  Pago Individual ({testBoosterCount})
                </span>
                <span className="font-mono font-black text-cyan-300 text-xs sm:text-sm">
                  {calculatedPerBooster.toLocaleString()} g
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* =========================================================================
          4. FOOTER DE ACCIONES & REGISTRO DE AUDITORÍA
          ========================================================================= */}
      <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-purple-300/80 font-rajdhani">
        
        {/* Registro de Auditoría */}
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-purple-400 shrink-0" />
          <span>
            Última modificación guardada: <strong className="text-white font-mono">{lastSavedTimestamp}</strong>
          </span>
        </div>

        {/* Botones Secundarios */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={handleResetDefaults}
            className="px-3.5 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 text-purple-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restablecer por Defecto</span>
          </button>

          <button
            onClick={() => {
              const exportData = {
                feeMPlusStandard,
                feeMPlusHighKey,
                feeRaidNormalHeroic,
                feeRaidMythicGDKP,
                vipDiscountEnabled,
                scanInterval,
                minProfitMargin,
                blacklistTags,
                ignoreLowVolume,
                freeQueryLimit,
                vipQueryLimit,
                freeAlertDelay,
                timestamp: new Date().toISOString()
              };
              const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `ah-commission-settings-${Date.now()}.json`;
              a.click();
              URL.revokeObjectURL(url);
              onNotify('Archivo JSON de configuración exportado');
            }}
            className="px-3.5 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 text-purple-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer font-semibold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar JSON</span>
          </button>
        </div>

      </div>

    </div>
  );
};
