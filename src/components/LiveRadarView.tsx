import React, { useState, useEffect, useRef } from 'react';
import { 
  Radio, 
  Zap, 
  TrendingUp, 
  TrendingDown, 
  SlidersHorizontal, 
  RefreshCw, 
  Copy, 
  Check, 
  ExternalLink, 
  Search, 
  ShieldAlert, 
  Sparkles, 
  Flame, 
  Coins, 
  Filter, 
  ArrowUpRight, 
  Activity, 
  Bell, 
  Volume2, 
  VolumeX, 
  Layers, 
  Clock, 
  ChevronRight,
  Database,
  ArrowRight,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WoWCurrencyDisplay } from './WoWCurrencyDisplay';
import { ASSETS } from '../assets/images';

export interface SniperAlertItem {
  id: string;
  name: string;
  category: 'consumibles' | 'materiales' | 'equipo';
  detectedPrice: number;
  marketAvgPrice: number;
  profitMarginPercent: number;
  netProfitGold: number;
  rarity: 'epic' | 'rare' | 'uncommon' | 'legendary';
  realm: string;
  timestamp: string;
  volumeAvailable: number;
  ahScanCommand: string;
  imageUrl?: string;
  isHot?: boolean;
}

export interface TickerEvent {
  id: string;
  time: string;
  type: 'surge' | 'dump' | 'snipe' | 'run' | 'arbitrage';
  text: string;
  highlightText?: string;
  profitOrAmount?: string;
  trend?: 'up' | 'down' | 'neutral';
}

const INITIAL_SNIPER_ALERTS: SniperAlertItem[] = [
  {
    id: 'snip-1',
    name: 'Loto Arcano Sombrío (Midnight R3)',
    category: 'materiales',
    detectedPrice: 1250,
    marketAvgPrice: 2850,
    profitMarginPercent: 56.1,
    netProfitGold: 1600,
    rarity: 'epic',
    realm: 'Aggramar-US',
    timestamp: 'Hace 4s',
    volumeAvailable: 45,
    ahScanCommand: '/tsm search "Loto Arcano Sombrío"/exact',
    imageUrl: ASSETS.goldChest,
    isHot: true,
  },
  {
    id: 'snip-2',
    name: 'Frasco de Caos de Quel\'Thalas',
    category: 'consumibles',
    detectedPrice: 380,
    marketAvgPrice: 620,
    profitMarginPercent: 38.7,
    netProfitGold: 240,
    rarity: 'rare',
    realm: 'Aggramar-US',
    timestamp: 'Hace 11s',
    volumeAvailable: 120,
    ahScanCommand: '/tsm search "Frasco de Caos de Quel\'Thalas"/exact',
    imageUrl: ASSETS.auctionTerminal,
    isHot: true,
  },
  {
    id: 'snip-3',
    name: 'Sortija Forjada en el Vacío Ilvl 645',
    category: 'equipo',
    detectedPrice: 45000,
    marketAvgPrice: 89000,
    profitMarginPercent: 49.4,
    netProfitGold: 44000,
    rarity: 'epic',
    realm: 'Aggramar-US',
    timestamp: 'Hace 23s',
    volumeAvailable: 1,
    ahScanCommand: '/tsm search "Sortija Forjada en el Vacío"/exact',
    imageUrl: ASSETS.raidBoss,
    isHot: false,
  },
  {
    id: 'snip-4',
    name: 'Mena de Nullstone Cristalizada',
    category: 'materiales',
    detectedPrice: 640,
    marketAvgPrice: 910,
    profitMarginPercent: 29.6,
    netProfitGold: 270,
    rarity: 'rare',
    realm: 'Aggramar-US',
    timestamp: 'Hace 38s',
    volumeAvailable: 88,
    ahScanCommand: '/tsm search "Mena de Nullstone Cristalizada"/exact',
    imageUrl: ASSETS.goldChest,
    isHot: false,
  },
  {
    id: 'snip-5',
    name: 'Poción de Temeridad Sombría R3',
    category: 'consumibles',
    detectedPrice: 110,
    marketAvgPrice: 195,
    profitMarginPercent: 43.5,
    netProfitGold: 85,
    rarity: 'rare',
    realm: 'Aggramar-US',
    timestamp: 'Hace 52s',
    volumeAvailable: 250,
    ahScanCommand: '/tsm search "Poción de Temeridad Sombría"/exact',
    imageUrl: ASSETS.auctionTerminal,
    isHot: true,
  },
  {
    id: 'snip-6',
    name: 'Gargantilla de Canto Astral Ilvl 639',
    category: 'equipo',
    detectedPrice: 28000,
    marketAvgPrice: 42500,
    profitMarginPercent: 34.1,
    netProfitGold: 14500,
    rarity: 'epic',
    realm: 'Aggramar-US',
    timestamp: 'Hace 1m',
    volumeAvailable: 2,
    ahScanCommand: '/tsm search "Gargantilla de Canto Astral"/exact',
    imageUrl: ASSETS.pvpArena,
    isHot: false,
  },
];

const INITIAL_TICKER_STREAM: TickerEvent[] = [
  {
    id: 'tk-1',
    time: '16:02:10',
    type: 'surge',
    text: 'Loto Arcano Sombrío subió',
    highlightText: '+18.4% en 5 min',
    profitOrAmount: '2,850g/u',
    trend: 'up',
  },
  {
    id: 'tk-2',
    time: '16:01:45',
    type: 'run',
    text: 'Run M+15 registrada:',
    highlightText: '12,600g netos',
    profitOrAmount: 'x4 Boosters',
    trend: 'neutral',
  },
  {
    id: 'tk-3',
    time: '16:01:12',
    type: 'snipe',
    text: '🚨 Sniper detectó',
    highlightText: 'Sortija Ilvl 645 a 45,000g',
    profitOrAmount: '+49% ROI',
    trend: 'up',
  },
  {
    id: 'tk-4',
    time: '16:00:30',
    type: 'arbitrage',
    text: 'Arbitraje Cross-Realm:',
    highlightText: 'Illidan → Aggramar (+34k)',
    profitOrAmount: 'Mena Nullstone',
    trend: 'up',
  },
  {
    id: 'tk-5',
    time: '15:59:58',
    type: 'dump',
    text: 'Volcado de mercado:',
    highlightText: '500x Frascos a 380g (-38%)',
    profitOrAmount: 'AH Aggramar',
    trend: 'down',
  },
  {
    id: 'tk-6',
    time: '15:59:15',
    type: 'run',
    text: 'Silvermoon Heroic Raid:',
    highlightText: 'Reparto 185,000g',
    profitOrAmount: '12 Boosters',
    trend: 'neutral',
  },
  {
    id: 'tk-7',
    time: '15:58:40',
    type: 'surge',
    text: 'Aceite de Hojas del Vacío',
    highlightText: '+24.1% demanda',
    profitOrAmount: '890g/u',
    trend: 'up',
  },
];

const REALMS_LIST = [
  'Aggramar-US',
  'Area 52-US',
  'Illidan-US',
  'Ragnaros-US',
  'Stormrage-US',
  'Quel\'Thalas-US',
  'Silvermoon-EU',
  'Tarren Mill-EU',
  'Kazzak-EU',
];

interface LiveRadarViewProps {
  onNotify?: (message: string, variant?: 'success' | 'warning' | 'error' | 'info', title?: string) => void;
  onOpenAuctionTerminal?: () => void;
  onSendToCalculator?: (gold: number, label: string) => void;
}

export const LiveRadarView: React.FC<LiveRadarViewProps> = ({
  onNotify,
  onOpenAuctionTerminal,
  onSendToCalculator,
}) => {
  // State
  const [selectedRealm, setSelectedRealm] = useState<string>('Aggramar-US');
  const [minProfitThreshold, setMinProfitThreshold] = useState<number>(20);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'consumibles' | 'materiales' | 'equipo'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLivePaused, setIsLivePaused] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [alerts, setAlerts] = useState<SniperAlertItem[]>(INITIAL_SNIPER_ALERTS);
  const [tickerStream, setTickerStream] = useState<TickerEvent[]>(INITIAL_TICKER_STREAM);
  const [pulseKey, setPulseKey] = useState<number>(0);
  const [latencyMs, setLatencyMs] = useState<number>(38);
  const tickerContainerRef = useRef<HTMLDivElement>(null);

  // Periodic Simulated Live Market Ingestion (Every 3.5 seconds)
  useEffect(() => {
    if (isLivePaused) return;

    const interval = setInterval(() => {
      setPulseKey((prev) => prev + 1);
      setLatencyMs(Math.floor(25 + Math.random() * 30));

      // 50% chance to push a live ticker item
      if (Math.random() > 0.4) {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        const randomEvents: Array<Omit<TickerEvent, 'id' | 'time'>> = [
          {
            type: 'surge',
            text: 'Mena de Nullstone subió',
            highlightText: `+${(Math.random() * 15 + 5).toFixed(1)}% demanda`,
            profitOrAmount: `${Math.floor(800 + Math.random() * 300)}g/u`,
            trend: 'up',
          },
          {
            type: 'snipe',
            text: '🚨 Sniper detectó oferta:',
            highlightText: `Loto Arcano a ${(Math.random() * 30 + 10).toFixed(0)}% desc`,
            profitOrAmount: '+52% ROI',
            trend: 'up',
          },
          {
            type: 'run',
            text: 'Run M+18 completada:',
            highlightText: `${(Math.floor(Math.random() * 15 + 10) * 1000).toLocaleString()}g pozo`,
            profitOrAmount: 'Neto repartido',
            trend: 'neutral',
          },
          {
            type: 'dump',
            text: 'Stock masivo en AH:',
            highlightText: 'Poción de Temeridad x200',
            profitOrAmount: `${Math.floor(90 + Math.random() * 40)}g/u`,
            trend: 'down',
          },
        ];

        const chosen = randomEvents[Math.floor(Math.random() * randomEvents.length)];
        const newEvent: TickerEvent = {
          id: `tk-${Date.now()}`,
          time: timeStr,
          ...chosen,
        };

        setTickerStream((prev) => [newEvent, ...prev.slice(0, 19)]);
      }
    }, 3200);

    return () => clearInterval(interval);
  }, [isLivePaused]);

  // Handle Command Copy
  const handleCopyCommand = (item: SniperAlertItem, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(item.ahScanCommand);
    setCopiedId(item.id);
    onNotify?.(`Comando copiado para "${item.name}": ${item.ahScanCommand}`, 'success', 'TSM / AH COMMAND COPIED');
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Filter Alerts
  const filteredAlerts = alerts.filter((item) => {
    if (item.profitMarginPercent < minProfitThreshold) return false;
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (searchQuery.trim() && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getRarityBadge = (rarity: SniperAlertItem['rarity']) => {
    switch (rarity) {
      case 'legendary':
        return 'text-orange-400 bg-orange-950/80 border-orange-500/50';
      case 'epic':
        return 'text-purple-400 bg-purple-950/80 border-purple-500/50';
      case 'rare':
        return 'text-blue-400 bg-blue-950/80 border-blue-500/50';
      default:
        return 'text-emerald-400 bg-emerald-950/80 border-emerald-500/50';
    }
  };

  return (
    <div className="w-full space-y-5">
      
      {/* 1. Header del Radar */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#140a2b] via-[#0d061c] to-[#120726] border-2 border-purple-800/60 shadow-2xl shadow-purple-950/80 p-5 sm:p-6 overflow-hidden">
        {/* Background glow flares */}
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-10 w-60 h-60 bg-purple-600/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Title & Live Status */}
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-700 p-[2px] shadow-lg shadow-emerald-500/30 shrink-0">
              <div className="w-full h-full rounded-[14px] bg-[#0c061a] flex items-center justify-center text-emerald-400">
                <Radio className={`w-6 h-6 ${isLivePaused ? 'opacity-40' : 'animate-pulse text-emerald-400'}`} />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-cinzel text-xl sm:text-2xl font-black text-amber-300 gold-text-glow tracking-wide flex items-center gap-2">
                  <span>LIVE RADAR</span>
                  <span className="text-sm sm:text-base">📡</span>
                  <span className="text-xs sm:text-sm text-purple-300/80 font-mono font-normal">
                    — MONITOR DE MERCADO EN TIEMPO REAL
                  </span>
                </h1>
              </div>

              {/* Pulsing Sync Tag & Latency */}
              <div className="flex flex-wrap items-center gap-2.5 mt-1.5 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-bold shadow-sm">
                  <span className="relative flex h-2 w-2">
                    {!isLivePaused && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    )}
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${isLivePaused ? 'bg-amber-500' : 'bg-emerald-400'}`} />
                  </span>
                  <span>{isLivePaused ? 'SYNC EN PAUSA' : 'LIVE SYNC API (1s)'}</span>
                </span>

                <span className="text-purple-300/70 flex items-center gap-1">
                  <Activity className="w-3 h-3 text-emerald-400" />
                  <span>Latencia:</span>
                  <span className="text-emerald-300 font-bold">{latencyMs}ms</span>
                </span>

                <span className="text-purple-300/70 hidden sm:inline">•</span>
                <span className="text-purple-300/70 hidden sm:inline">Blizzard Auction API 13.0 Core</span>
              </div>
            </div>
          </div>

          {/* Right Controls: Realm Selector & Sound / Pause Controls */}
          <div className="flex flex-wrap items-center gap-2.5 sm:self-center">
            
            {/* Realm Selector Dropdown */}
            <div className="flex items-center gap-1.5 bg-[#090314]/90 border border-purple-700/60 rounded-xl px-3 py-1.5">
              <span className="text-[11px] font-cinzel text-purple-300 uppercase tracking-wider font-bold">Reino:</span>
              <select
                value={selectedRealm}
                onChange={(e) => {
                  setSelectedRealm(e.target.value);
                  onNotify?.(`Cambiando radar al reino ${e.target.value}`, 'info', 'REINO ACTUALIZADO');
                }}
                className="bg-transparent text-xs font-bold font-mono text-amber-300 outline-none cursor-pointer pr-1"
              >
                {REALMS_LIST.map((r) => (
                  <option key={r} value={r} className="bg-[#0f071d] text-slate-100">
                    {r}
                  </option>
                ))}
              </select>
            </div>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                onNotify?.(soundEnabled ? 'Alertas de sonido silenciadas' : 'Alertas de sonido activadas', 'info');
              }}
              title={soundEnabled ? 'Silenciar alertas' : 'Activar alertas'}
              className="p-2 rounded-xl bg-purple-950/80 border border-purple-700/60 text-purple-300 hover:text-amber-300 hover:border-amber-400/50 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>

            {/* Pause / Resume Live Sync */}
            <button
              onClick={() => {
                setIsLivePaused(!isLivePaused);
                onNotify?.(
                  isLivePaused ? 'Transmisión en vivo reanudada' : 'Transmisión en vivo en pausa',
                  isLivePaused ? 'success' : 'warning'
                );
              }}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                isLivePaused
                  ? 'bg-amber-950/60 border-amber-500/50 text-amber-300 hover:bg-amber-900/60'
                  : 'bg-purple-950/80 border-purple-700/60 text-purple-200 hover:text-white'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${!isLivePaused ? 'animate-spin text-emerald-400' : 'text-amber-400'}`} />
              <span>{isLivePaused ? 'REANUDAR' : 'PAUSAR'}</span>
            </button>

          </div>

        </div>

      </div>

      {/* 2. Control Bar: Filtros de Sensibilidad (Sliders + Categorías + Búsqueda) */}
      <div className="rounded-2xl bg-[#0c061a]/95 border border-purple-900/60 p-4 shadow-xl backdrop-blur-xl space-y-4">
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Slider: Umbral de Ganancia Mínima (% Profit) */}
          <div className="flex-1 max-w-md space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="font-cinzel text-purple-200 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
                <span>Sensibilidad de Alertas (Margen Mínimo):</span>
              </span>
              <span className="font-mono font-bold text-amber-300 bg-purple-950/90 border border-amber-400/40 px-2 py-0.5 rounded-md">
                &gt; {minProfitThreshold}% Profit
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-purple-300/60">0%</span>
              <input
                type="range"
                min="5"
                max="60"
                step="5"
                value={minProfitThreshold}
                onChange={(e) => setMinProfitThreshold(Number(e.target.value))}
                className="w-full h-2 bg-purple-950 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <span className="text-[10px] font-mono text-purple-300/60">60%</span>
            </div>
          </div>

          {/* Quick Preset Buttons for Profit */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-purple-300/70 font-rajdhani font-semibold hidden sm:inline">Presets:</span>
            {[15, 25, 40, 50].map((preset) => (
              <button
                key={preset}
                onClick={() => setMinProfitThreshold(preset)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                  minProfitThreshold === preset
                    ? 'bg-amber-400 text-black border-amber-300'
                    : 'bg-purple-950/60 text-purple-300 border-purple-800/50 hover:border-amber-400/50'
                }`}
              >
                &gt;{preset}%
              </button>
            ))}
          </div>

        </div>

        {/* Categories & Search Input */}
        <div className="pt-3 border-t border-purple-900/40 flex flex-wrap items-center justify-between gap-3">
          
          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-cinzel text-purple-300 font-bold mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-amber-400" />
              <span>Categoría:</span>
            </span>

            {[
              { id: 'all', label: 'Todos los Ítems' },
              { id: 'consumibles', label: '🧪 Consumibles (Frascos/Pociones)' },
              { id: 'materiales', label: '🌿 Materiales & Menas' },
              { id: 'equipo', label: '⚔️ Equipo BOE' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-3 py-1 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-purple-900 border border-amber-400 text-amber-300 shadow-md'
                    : 'bg-purple-950/50 border border-purple-800/40 text-purple-300/80 hover:text-white hover:bg-purple-900/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative min-w-[200px] flex-1 sm:flex-none">
            <Search className="w-3.5 h-3.5 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar ítem detectado..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-xs text-slate-100 placeholder-purple-400/60 focus:border-amber-400 outline-none transition-colors"
            />
          </div>

        </div>

      </div>

      {/* 3. Main Split View: Left (Sniper Alert Flipping Grid) + Right (Live Ticker Stream) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* LEFT COLUMN: Panel de Alertas Sniper (Flipping Grid) (8 Cols) */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-3.5">
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              <h2 className="font-cinzel text-base font-bold text-white uppercase tracking-wider">
                Oportunidades Sniper Detectadas
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-purple-900/60 border border-purple-700/50 text-[10px] font-mono text-purple-300 font-bold">
                {filteredAlerts.length} listas para Flipping
              </span>
            </div>

            <button
              onClick={onOpenAuctionTerminal}
              className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 hover:underline cursor-pointer"
            >
              <span>Abrir Terminal de Subasta</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Grid of Sniper Alert Cards */}
          {filteredAlerts.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#0c061a]/90 border border-purple-900/40 text-center space-y-3">
              <ShieldAlert className="w-8 h-8 text-amber-400 mx-auto" />
              <h3 className="font-cinzel text-sm font-bold text-slate-200">No hay alertas con los filtros actuales</h3>
              <p className="text-xs text-purple-300/70 font-rajdhani max-w-sm mx-auto">
                Prueba a reducir el umbral de ganancia mínima (&gt;{minProfitThreshold}%) o cambiar de categoría.
              </p>
              <button
                onClick={() => {
                  setMinProfitThreshold(15);
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-3 py-1.5 rounded-xl bg-purple-900/60 hover:bg-purple-800 text-xs font-bold text-amber-300 border border-purple-700 cursor-pointer"
              >
                Restablecer Filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <AnimatePresence>
                {filteredAlerts.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative rounded-2xl bg-gradient-to-b from-[#120824] to-[#0a0414] border border-purple-800/50 hover:border-amber-400/70 shadow-lg hover:shadow-purple-950/60 p-4 transition-all flex flex-col justify-between group overflow-hidden"
                  >
                    {/* Top Hot Pill & Profit Margin */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {/* Thumbnail */}
                        <div className="w-10 h-10 rounded-xl overflow-hidden border border-purple-700/60 bg-[#160b2d] shrink-0 p-0.5">
                          <img
                            src={item.imageUrl || ASSETS.goldChest}
                            alt={item.name}
                            className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
                          />
                        </div>

                        {/* Title & Category */}
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-xs sm:text-sm text-slate-100 group-hover:text-amber-300 transition-colors truncate">
                            {item.name}
                          </h3>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded border font-bold uppercase ${getRarityBadge(item.rarity)}`}>
                              {item.category}
                            </span>
                            <span className="text-[10px] text-purple-400/70 font-mono">
                              {item.timestamp}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Profit % Pill Badge */}
                      <div className="shrink-0 flex flex-col items-end">
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-950/90 border border-emerald-500/60 text-emerald-400 font-mono font-black text-xs sm:text-sm shadow-sm flex items-center gap-0.5">
                          <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                          <span>+{item.profitMarginPercent.toFixed(1)}%</span>
                        </span>
                        <span className="text-[9px] text-emerald-400/80 font-mono font-bold mt-0.5">
                          PROFIT
                        </span>
                      </div>
                    </div>

                    {/* Middle: Detected Price vs Market Average Price */}
                    <div className="my-3 p-2.5 rounded-xl bg-[#07030e]/80 border border-purple-900/40 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <div className="text-[10px] font-cinzel text-purple-400/70 uppercase">Precio Detectado</div>
                        <div className="mt-0.5">
                          <WoWCurrencyDisplay amount={item.detectedPrice} size="sm" />
                        </div>
                        <div className="text-[10px] text-purple-400/60 font-mono mt-0.5">
                          Stock: {item.volumeAvailable} u
                        </div>
                      </div>

                      <div className="border-l border-purple-900/40 pl-2">
                        <div className="text-[10px] font-cinzel text-purple-400/70 uppercase">Precio Medio AH</div>
                        <div className="mt-0.5">
                          <WoWCurrencyDisplay amount={item.marketAvgPrice} size="sm" />
                        </div>
                        <div className="text-[10px] text-emerald-400 font-mono font-bold mt-0.5 flex items-center gap-0.5">
                          <span>Ganancia:</span>
                          <span className="text-amber-300">+{item.netProfitGold.toLocaleString()}g</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Bar: Copiar Comando / AH Search */}
                    <div className="flex items-center gap-2 pt-1 border-t border-purple-900/30">
                      
                      {/* Action 1: Copy Command */}
                      <button
                        onClick={(e) => handleCopyCommand(item, e)}
                        className={`flex-1 py-1.5 px-2.5 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          copiedId === item.id
                            ? 'bg-emerald-950 border border-emerald-500 text-emerald-300'
                            : 'bg-purple-900/40 hover:bg-purple-800/60 border border-purple-700/60 text-amber-300 hover:border-amber-400'
                        }`}
                        title="Copiar comando de búsqueda TSM / AH para pegar dentro de WoW"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>¡COPIADO!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-amber-400" />
                            <span>COPIAR COMANDO</span>
                          </>
                        )}
                      </button>

                      {/* Action 2: Send to Repartos/Calculadora */}
                      {onSendToCalculator && (
                        <button
                          onClick={() => onSendToCalculator(item.detectedPrice, item.name)}
                          title="Enviar precio a la calculadora de repartos"
                          className="p-1.5 rounded-xl bg-purple-950/70 hover:bg-purple-900 border border-purple-800 text-purple-300 hover:text-amber-300 transition-colors cursor-pointer"
                        >
                          <Coins className="w-4 h-4 text-amber-400" />
                        </button>
                      )}

                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Live Ticker Stream (Continuous Vertical Scroll) (4 Cols) */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-3.5">
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
              <h2 className="font-cinzel text-base font-bold text-white uppercase tracking-wider">
                Live Ticker Stream
              </h2>
            </div>

            <span className="text-[10px] font-mono text-purple-400/80 bg-purple-950/80 px-2 py-0.5 rounded-md border border-purple-800/40">
              Auto-Scroll 1s
            </span>
          </div>

          {/* Ticker Container Box */}
          <div className="rounded-2xl bg-gradient-to-b from-[#0e071e] to-[#07030e] border border-purple-900/60 shadow-xl overflow-hidden flex flex-col">
            
            {/* Header bar of Ticker */}
            <div className="px-4 py-2.5 bg-purple-950/50 border-b border-purple-900/50 flex items-center justify-between text-[11px] font-cinzel text-purple-300 font-bold">
              <span>Transmisión de Eventos en Tiempo Real</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>

            {/* Scrollable list */}
            <div 
              ref={tickerContainerRef}
              className="p-3 space-y-2 max-h-[460px] overflow-y-auto divide-y divide-purple-950/60"
            >
              <AnimatePresence initial={false}>
                {tickerStream.map((event) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="pt-2 first:pt-0 flex items-start gap-2.5 text-xs font-rajdhani"
                  >
                    {/* Timestamp Tag */}
                    <span className="font-mono text-[10px] text-purple-400/70 bg-purple-950/80 px-1.5 py-0.5 rounded border border-purple-800/40 shrink-0 mt-0.5">
                      [{event.time}]
                    </span>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-slate-200 font-medium">
                          {event.text}{' '}
                          {event.highlightText && (
                            <strong className="text-amber-300 font-bold">{event.highlightText}</strong>
                          )}
                        </span>
                      </div>

                      {event.profitOrAmount && (
                        <div className="text-[11px] font-mono text-emerald-400/90 mt-0.5 flex items-center gap-1">
                          {event.trend === 'up' && <TrendingUp className="w-3 h-3 text-emerald-400" />}
                          {event.trend === 'down' && <TrendingDown className="w-3 h-3 text-rose-400" />}
                          <span>{event.profitOrAmount}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Ticker Bottom Quick Summary */}
            <div className="p-3 bg-[#0a0414] border-t border-purple-900/40 text-[11px] font-rajdhani text-purple-300/70 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Database className="w-3.5 h-3.5 text-amber-400" />
                <span>342 Rutas & Subastas Monitoreadas</span>
              </span>
              <span className="text-emerald-400 font-mono font-bold">100% OK</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
