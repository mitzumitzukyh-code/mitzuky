import React, { useState } from 'react';
import { 
  Sparkles, 
  Terminal, 
  ArrowUpRight, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Coins, 
  Bookmark, 
  BookmarkCheck, 
  ChevronRight, 
  Lock, 
  Crown, 
  Bell, 
  ShieldCheck, 
  Flame, 
  ExternalLink,
  Search,
  CheckCircle2,
  Filter,
  Layers,
  ArrowRight,
  Zap,
  Info,
  PackageCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  FARMING_GUIDES, 
  LIVE_MARKET_TICKER, 
  VIP_BENEFITS, 
  VIP_EXCLUSIVE_GUIDES, 
  INITIAL_GOLD_SPLITS 
} from '../data/mockData';
import { ASSETS } from '../assets/images';
import { FarmingGuide } from '../types';

interface FreeUserDashboardProps {
  onExploreRoutes: () => void;
  onOpenAuctionTerminal: () => void;
  onOpenSignIn: () => void;
  onNotify: (msg: string) => void;
}

interface ClassicAuctionItem {
  id: string;
  name: string;
  quality: 'epic' | 'rare' | 'uncommon';
  ilvl: number;
  type: string;
  useText: string;
  icon: string;
  quantity: number;
  gold: number;
  silver: number;
  copper: number;
  profitMargin: string;
  timeRemaining: string;
}

const CLASSIC_AH_ITEMS: ClassicAuctionItem[] = [
  {
    id: 'ah-1',
    name: 'Loto Arcano Sombrío',
    quality: 'epic',
    ilvl: 610,
    type: 'Hierba de Midnight (Rank 3)',
    useText: 'Uso: Componente esencial para frascos de raid de la Liberación de Silvermoon.',
    icon: '🌿',
    quantity: 200,
    gold: 145,
    silver: 20,
    copper: 0,
    profitMargin: '+24.8%',
    timeRemaining: 'Largo',
  },
  {
    id: 'ah-2',
    name: 'Bismuto Abisal Enriquecido',
    quality: 'rare',
    ilvl: 590,
    type: 'Mineral de Forja & Ingeniería',
    useText: 'Uso: Fundición de lingotes abisales para armaduras de placas míticas.',
    icon: '💎',
    quantity: 120,
    gold: 88,
    silver: 50,
    copper: 0,
    profitMargin: '+18.2%',
    timeRemaining: 'Muy Largo',
  },
  {
    id: 'ah-3',
    name: 'Runa Sombría de Potencia R3',
    quality: 'epic',
    ilvl: 620,
    type: 'Mejora Consumible de Arma',
    useText: 'Uso: Aumenta el poder de hechizos y daño del Vacío en +850 durante 2 horas.',
    icon: '✨',
    quantity: 50,
    gold: 2450,
    silver: 0,
    copper: 0,
    profitMargin: '+35.6%',
    timeRemaining: 'Medio',
  },
];

export const FreeUserDashboard: React.FC<FreeUserDashboardProps> = ({
  onExploreRoutes,
  onOpenAuctionTerminal,
  onOpenSignIn,
  onNotify,
}) => {
  // State for user saved guides
  const [guides, setGuides] = useState<FarmingGuide[]>(FARMING_GUIDES);
  const [selectedAlertInterval, setSelectedAlertInterval] = useState<string>('5m');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [searchGuideQuery, setSearchGuideQuery] = useState<string>('');
  const [selectedAhItem, setSelectedAhItem] = useState<ClassicAuctionItem>(CLASSIC_AH_ITEMS[0]);

  // Toggle bookmark / saved
  const handleToggleBookmark = (id: string, title: string) => {
    setGuides(prev =>
      prev.map(g => (g.id === id ? { ...g, isSaved: !g.isSaved } : g))
    );
    const target = guides.find(g => g.id === id);
    if (target?.isSaved) {
      onNotify(`Guía "${title}" eliminada de tus marcadores`);
    } else {
      onNotify(`Guía "${title}" guardada en tu biblioteca`);
    }
  };

  const savedGuides = guides.filter(g => g.isSaved);

  const filteredGuides = guides.filter(g => {
    const matchesSearch = 
      g.title.toLowerCase().includes(searchGuideQuery.toLowerCase()) ||
      g.zone.toLowerCase().includes(searchGuideQuery.toLowerCase()) ||
      g.profession.toLowerCase().includes(searchGuideQuery.toLowerCase());
    
    if (selectedCategoryFilter === 'all') return matchesSearch;
    if (selectedCategoryFilter === 'herb') return matchesSearch && g.profession.includes('Herboristería');
    if (selectedCategoryFilter === 'mine') return matchesSearch && g.profession.includes('Minería');
    if (selectedCategoryFilter === 'cloth') return matchesSearch && g.profession.includes('Sastrería');
    return matchesSearch;
  });

  return (
    <div className="w-full space-y-6 animate-in fade-in duration-300 pb-8">
      
      {/* =========================================================================
          2. HERO & SUBASTA CLÁSICA (TOP GRID)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* HERO LEFT: Título "MAXIMIZA TU ORO EN AZEROTH - DATOS EN TIEMPO REAL" */}
        <div className="lg:col-span-7 xl:col-span-7 rounded-2xl border border-purple-800/40 bg-gradient-to-br from-purple-950/85 via-purple-900/45 to-[#080314] p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between shadow-2xl backdrop-blur-xl">
          
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute -top-20 -left-20 w-80 h-80 rounded-full bg-purple-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl" />
          
          {/* Arte en Hero Section: Ilustración del Cofre Abisal / Portal fusionado sin bordes rectangulares */}
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-64 sm:w-80 md:w-96 overflow-hidden z-0">
            <img 
              src={ASSETS.goldChest} 
              alt="Cofre Abisal de Oro"
              className="w-full h-full object-cover object-center opacity-40 mix-blend-screen scale-110 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
            />
          </div>
          
          <div className="relative z-10 space-y-4 max-w-xl">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/90 border border-purple-700/60 text-[11px] font-rajdhani font-bold tracking-widest text-purple-200 uppercase w-fit shadow-inner backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>SISTEMA DE ANÁLISIS 13.0 • DATOS EN VIVO</span>
            </div>

            {/* Main Titles */}
            <div className="space-y-1">
              <h1 className="font-cinzel text-2xl sm:text-3xl xl:text-4xl font-black tracking-tight text-white drop-shadow-md">
                MAXIMIZA TU ORO EN AZEROTH
              </h1>
              <h2 className="font-cinzel text-xl sm:text-2xl font-extrabold tracking-tight text-amber-400 gold-text-glow flex items-center gap-2">
                DATOS EN TIEMPO REAL & RUTAS ÓPTIMAS
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-purple-200/85 leading-relaxed font-normal">
              Descubre las mejores rutas de recolección, farmeos de materiales raros y cálculo exacto de rendimiento por hora con monitoreo en vivo de subastas cross-realm.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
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

          {/* LIVE MARKET TICKER HORIZONTAL */}
          <div className="mt-6 pt-4 border-t border-purple-800/40 relative z-10">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-rajdhani font-bold tracking-wider text-purple-300 uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                LIVE MARKET TICKER (24H AH)
              </span>
              <span className="text-[10px] text-purple-400/70 font-mono">Actualizado hace 2m</span>
            </div>

            {/* Horizontal Scrollable Ticker Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {LIVE_MARKET_TICKER.slice(0, 3).map((item) => (
                <div 
                  key={item.id}
                  className="flex items-center justify-between p-2 rounded-lg bg-purple-950/70 border border-purple-800/50 hover:border-purple-600/70 transition-all text-xs backdrop-blur-sm"
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-base">{item.icon}</span>
                    <div className="truncate">
                      <p className="text-[11px] text-purple-100 font-medium truncate">{item.name}</p>
                      <p className="text-[10px] text-amber-400 font-bold font-mono">{item.price}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded ${
                    item.isPositive ? 'text-emerald-400 bg-emerald-950/60' : 'text-rose-400 bg-rose-950/60'
                  }`}>
                    {item.change}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* HERO RIGHT: Ventana del "EXPLORADOR DE SUBASTA CLÁSICA" con estilo in-game, filas con precios oro/plata y tooltip */}
        <div className="lg:col-span-5 xl:col-span-5 rounded-2xl border border-purple-800/60 bg-[#0b0517]/95 p-4 sm:p-5 relative overflow-hidden flex flex-col justify-between shadow-2xl backdrop-blur-xl">
          
          {/* Header In-Game AH Window */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 via-yellow-600 to-purple-800 p-0.5 shadow-md">
                  <div className="w-full h-full bg-[#0a0414] rounded-[6px] flex items-center justify-center">
                    <Coins className="w-4 h-4 text-amber-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-cinzel text-sm sm:text-base font-bold text-white tracking-wide">
                    EXPLORADOR DE SUBASTA CLÁSICA
                  </h3>
                  <p className="text-[10px] text-purple-300/80 font-rajdhani font-semibold">
                    CASA DE SUBASTAS • AZEROTH 13.0
                  </p>
                </div>
              </div>

              <span className="px-2 py-0.5 text-[10px] font-bold font-mono bg-purple-900/80 text-amber-300 border border-purple-700/60 rounded">
                LIVE AH
              </span>
            </div>
          </div>

          {/* Simulated In-Game AH Table & Tooltip Grid */}
          <div className="my-3 space-y-2.5">
            
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-1 text-[10px] font-rajdhani font-bold text-purple-300/80 px-2 py-1 bg-purple-950/60 rounded border border-purple-800/40 uppercase">
              <span className="col-span-7">Ítem / Material</span>
              <span className="col-span-2 text-center">Cant.</span>
              <span className="col-span-3 text-right">Compra Ya</span>
            </div>

            {/* In-Game AH Item Rows */}
            <div className="space-y-1.5">
              {CLASSIC_AH_ITEMS.map((item) => {
                const isSelected = selectedAhItem.id === item.id;
                const qualityColor = 
                  item.quality === 'epic' ? 'text-purple-300 border-purple-600' :
                  item.quality === 'rare' ? 'text-sky-300 border-sky-600' : 'text-emerald-300 border-emerald-600';
                
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedAhItem(item)}
                    className={`grid grid-cols-12 gap-1 items-center px-2 py-1.5 rounded-lg border text-xs cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-purple-900/70 border-amber-400/80 shadow-md shadow-purple-950' 
                        : 'bg-[#110722]/80 hover:bg-purple-950/60 border-purple-900/50'
                    }`}
                  >
                    {/* Item Name + Icon */}
                    <div className="col-span-7 flex items-center gap-1.5 min-w-0">
                      <span className={`w-5 h-5 rounded border ${qualityColor} bg-black/60 flex items-center justify-center text-xs shrink-0`}>
                        {item.icon}
                      </span>
                      <span className={`truncate font-medium text-[11px] ${
                        item.quality === 'epic' ? 'text-purple-200' :
                        item.quality === 'rare' ? 'text-sky-200' : 'text-emerald-200'
                      }`}>
                        {item.name}
                      </span>
                    </div>

                    {/* Quantity */}
                    <div className="col-span-2 text-center text-[11px] font-mono text-slate-300">
                      x{item.quantity}
                    </div>

                    {/* Gold & Silver Coins */}
                    <div className="col-span-3 text-right flex items-center justify-end gap-1 font-mono text-[11px]">
                      <span className="text-amber-400 font-bold flex items-center gap-0.5">
                        {item.gold}
                        <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-amber-600 to-yellow-300 border border-amber-300 inline-block text-[7px] text-black font-bold leading-none text-center">g</span>
                      </span>
                      {item.silver > 0 && (
                        <span className="text-slate-300 text-[10px] flex items-center gap-0.5">
                          {item.silver}
                          <span className="w-2 h-2 rounded-full bg-slate-400 border border-slate-200 inline-block text-[6px] text-black font-bold leading-none text-center">s</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* In-Game Style Item Tooltip on Right/Bottom Preview */}
            <div className="p-3 rounded-xl bg-[#080210] border-2 border-purple-700/60 shadow-2xl relative space-y-1.5">
              <div className="flex items-center justify-between border-b border-purple-800/40 pb-1">
                <span className={`font-cinzel text-xs sm:text-sm font-bold ${
                  selectedAhItem.quality === 'epic' ? 'text-purple-300' :
                  selectedAhItem.quality === 'rare' ? 'text-sky-300' : 'text-emerald-300'
                }`}>
                  {selectedAhItem.name}
                </span>
                <span className="text-[10px] font-rajdhani font-bold text-amber-400">
                  {selectedAhItem.profitMargin} Margen
                </span>
              </div>

              <div className="text-[10px] text-slate-300 font-sans space-y-0.5">
                <p className="text-amber-200/90 font-medium">Nivel de objeto {selectedAhItem.ilvl}</p>
                <p className="text-purple-300/80">{selectedAhItem.type}</p>
                <p className="text-emerald-400 leading-snug">{selectedAhItem.useText}</p>
              </div>

              <div className="pt-1 border-t border-purple-900/50 flex items-center justify-between text-[10px] font-mono">
                <span className="text-purple-400">Precio compra unitario:</span>
                <span className="text-amber-400 font-bold">{selectedAhItem.gold}g {selectedAhItem.silver}s</span>
              </div>
            </div>

          </div>

          {/* Button to Open AH Terminal */}
          <button
            onClick={onOpenAuctionTerminal}
            className="w-full py-2.5 px-3 rounded-xl bg-purple-900/70 hover:bg-purple-800 border border-purple-600/60 hover:border-purple-400 text-xs sm:text-sm font-semibold text-purple-100 flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md"
          >
            <span>Abrir Terminal de Subastas Completo</span>
            <ChevronRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>

      </div>

      {/* =========================================================================
          LAYOUT PRINCIPAL INFERIOR:
          Columna Izquierda (Sección de Guías de Farming)
          Columna Derecha (Panel de Usuario Free vs Vista Previa VIP)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* =====================================================================
            COLUMNA IZQUIERDA: 3. SECCIÓN DE GUÍAS (FARMING GRID)
            ===================================================================== */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-4">
          
          {/* Header de Sección Guías */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0c061a]/95 border border-purple-900/50 rounded-xl p-3.5 shadow-lg">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <h3 className="font-cinzel text-base sm:text-lg font-bold text-white">
                  GUÍAS DE FARMING ACTIVAS
                </h3>
              </div>
              <p className="text-[11px] text-purple-300/70 font-rajdhani font-semibold">
                RUTAS OPTIMIZADAS PARA PARCHE 13.0 MIDNIGHT
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs">
              <button
                onClick={() => setSelectedCategoryFilter('all')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  selectedCategoryFilter === 'all'
                    ? 'bg-purple-700 text-white shadow-md'
                    : 'bg-purple-950/60 text-purple-300 hover:bg-purple-900/40'
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => setSelectedCategoryFilter('herb')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  selectedCategoryFilter === 'herb'
                    ? 'bg-purple-700 text-white shadow-md'
                    : 'bg-purple-950/60 text-purple-300 hover:bg-purple-900/40'
                }`}
              >
                Hierbas
              </button>
              <button
                onClick={() => setSelectedCategoryFilter('mine')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  selectedCategoryFilter === 'mine'
                    ? 'bg-purple-700 text-white shadow-md'
                    : 'bg-purple-950/60 text-purple-300 hover:bg-purple-900/40'
                }`}
              >
                Minería
              </button>
            </div>
          </div>

          {/* Grid 2x2 de Tarjetas de Guías */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filteredGuides.map((guide) => (
              <div
                key={guide.id}
                className="group relative rounded-xl border border-purple-900/50 bg-[#0e071e]/90 hover:bg-[#150a2e] hover:border-purple-600/70 transition-all p-3.5 flex flex-col justify-between shadow-xl overflow-hidden"
              >
                {/* Top: Image & Header info */}
                <div className="space-y-2.5">
                  <div className="relative w-full h-28 rounded-lg overflow-hidden border border-purple-800/40">
                    <img 
                      src={guide.imageUrl} 
                      alt={guide.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e071e] via-transparent to-black/30" />
                    
                    {/* Profession Badge */}
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold font-rajdhani bg-purple-950/90 text-purple-200 border border-purple-700/60 backdrop-blur-md">
                      {guide.profession}
                    </span>

                    {/* Bookmark action */}
                    <button
                      onClick={() => handleToggleBookmark(guide.id, guide.title)}
                      className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 hover:bg-purple-900/80 border border-purple-700/50 text-purple-200 flex items-center justify-center transition-colors cursor-pointer"
                      title={guide.isSaved ? 'Quitar de guardados' : 'Guardar guía'}
                    >
                      {guide.isSaved ? (
                        <BookmarkCheck className="w-4 h-4 text-amber-400 fill-amber-400" />
                      ) : (
                        <Bookmark className="w-4 h-4 text-purple-300" />
                      )}
                    </button>

                    {/* Zone tag bottom */}
                    <span className="absolute bottom-1.5 left-2 text-[11px] text-purple-300 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      {guide.zone}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h4 className="font-cinzel text-sm sm:text-base font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                      {guide.title}
                    </h4>
                    <p className="text-xs text-purple-200/70 line-clamp-2 mt-1 leading-snug">
                      {guide.description}
                    </p>
                  </div>
                </div>

                {/* Bottom: Gold per hour & action */}
                <div className="mt-3.5 pt-2.5 border-t border-purple-800/40 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-rajdhani text-purple-400/80 block font-semibold">
                      Estimado Oro / Hora
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-cinzel text-base font-bold text-amber-400 gold-text-glow">
                        {guide.goldPerHourFormatted}
                      </span>
                      <span className="text-[10px] font-bold font-mono text-emerald-400 bg-emerald-950/60 px-1 py-0.2 rounded">
                        +{guide.yieldGrowthPercent}%
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onNotify(`Abriendo mapa y waypoints de "${guide.title}"`);
                      onExploreRoutes();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-purple-900/60 hover:bg-purple-800 text-xs font-semibold text-purple-200 hover:text-white border border-purple-700/50 flex items-center gap-1 cursor-pointer transition-all"
                  >
                    <span>Ver Ruta</span>
                    <ArrowRight className="w-3 h-3 text-amber-400" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* =====================================================================
            COLUMNA DERECHA:
            4. Panel de Usuario Gratuito
            5. Panel VIP / Up-sell State
            ===================================================================== */}
        <div className="lg:col-span-5 xl:col-span-5 space-y-4">
          
          {/* =================================================================
              4. PANEL DE USUARIO GRATUITO
              ================================================================= */}
          <div className="rounded-xl border border-purple-800/50 bg-purple-950/60 p-4 space-y-4 shadow-xl backdrop-blur-md">
            
            {/* Header: ZONA DE USUARIO GRATUITO en texto morado/blanco */}
            <div className="flex items-center justify-between pb-2 border-b border-purple-800/40">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-purple-900 border border-purple-700 flex items-center justify-center text-purple-200">
                  <ShieldCheck className="w-4 h-4 text-purple-300" />
                </div>
                <div>
                  <h3 className="font-cinzel text-sm sm:text-base font-bold text-white">
                    ZONA DE USUARIO GRATUITO
                  </h3>
                  <p className="text-[10px] text-purple-300/70 font-rajdhani font-semibold">
                    ESTADO: CUENTA REGISTRADA FREE
                  </p>
                </div>
              </div>

              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-900/80 text-purple-200 border border-purple-600/40">
                PLAN BÁSICO
              </span>
            </div>

            {/* Mi Biblioteca de Guías Guardadas + Ilustración de la Elfa del Vacío a la derecha */}
            <div className="space-y-2 relative">
              <div className="flex items-center justify-between text-xs font-semibold text-purple-200 font-rajdhani">
                <span className="flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-amber-400" />
                  MI BIBLIOTECA DE GUÍAS GUARDADAS ({savedGuides.length})
                </span>
                <span className="text-[11px] text-purple-400">3 / 3 ranuras</span>
              </div>

              <div className="grid grid-cols-12 gap-2 items-center">
                {/* 3 Compact Guide Cards */}
                <div className="col-span-8 grid grid-cols-3 gap-1.5">
                  {savedGuides.slice(0, 3).map((guide) => (
                    <div
                      key={guide.id}
                      className="p-2 rounded-lg bg-[#0e071e]/90 border border-purple-800/50 flex flex-col justify-between hover:border-purple-600 transition-colors h-20"
                    >
                      <div className="space-y-0.5">
                        <span className="text-[8px] font-bold text-purple-400 font-rajdhani block truncate">
                          {guide.zone}
                        </span>
                        <p className="text-[10px] font-semibold text-white truncate leading-tight">
                          {guide.title}
                        </p>
                      </div>
                      <span className="text-[9px] font-bold font-mono text-amber-400">
                        {guide.goldPerHourFormatted}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Ilustración de la Elfa del Vacío en el costado derecho con fusión elegante */}
                <div className="col-span-4 h-20 rounded-lg overflow-hidden relative border border-purple-700/40 bg-purple-950/80 flex items-center justify-center group shadow-inner">
                  <img 
                    src={ASSETS.hero} 
                    alt="Elfa del Vacío Recolectora"
                    className="absolute inset-0 w-full h-full object-cover object-top opacity-85 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e071e] via-transparent to-black/30" />
                  <div className="absolute bottom-1 text-center w-full px-1">
                    <span className="text-[8px] font-rajdhani font-bold text-purple-200 bg-black/60 px-1 py-0.5 rounded border border-purple-700/50 block truncate">
                      Void Harvester
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Configuración de Alertas: Selector desplegable para alertas de subasta básicas */}
            <div className="p-3 rounded-lg bg-[#110826]/80 border border-purple-800/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-purple-200 flex items-center gap-1.5 font-rajdhani">
                  <Bell className="w-3.5 h-3.5 text-purple-400" />
                  ALERTAS DE SUBASTA BÁSICAS
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Activo (1 reino)</span>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={selectedAlertInterval}
                  onChange={(e) => {
                    setSelectedAlertInterval(e.target.value);
                    onNotify(`Frecuencia de alerta actualizada a cada ${e.target.value}`);
                  }}
                  className="flex-1 bg-purple-950/80 border border-purple-800/60 rounded-lg px-2.5 py-1.5 text-xs text-purple-200 focus:outline-none focus:border-purple-500"
                >
                  <option value="5m">Intervalo: Cada 5 minutos (Free)</option>
                  <option value="15m">Intervalo: Cada 15 minutos</option>
                  <option value="30m">Intervalo: Cada 30 minutos</option>
                  <option value="1h">Intervalo: Cada 1 hora</option>
                </select>
                
                <button
                  onClick={() => onNotify('Filtro de alertas aplicado a tu reino')}
                  className="px-3 py-1.5 rounded-lg bg-purple-900 hover:bg-purple-800 text-xs font-medium text-white border border-purple-700/50 cursor-pointer"
                >
                  Guardar
                </button>
              </div>
            </div>

            {/* Lista de Guías Completadas / Historial de Repartos */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-purple-200 font-rajdhani">
                <span>HISTORIAL RECIENTE DE REPARTOS</span>
                <span className="text-[10px] text-purple-400">Últimos 3 runs</span>
              </div>

              <div className="space-y-1.5">
                {INITIAL_GOLD_SPLITS.slice(0, 3).map((split) => (
                  <div
                    key={split.id}
                    className="flex items-center justify-between p-2 rounded-lg bg-[#0e071e]/70 border border-purple-800/30 text-xs"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="text-white font-medium truncate">{split.service}</p>
                      <p className="text-[10px] text-purple-400/80">{split.date} • Comisión: {split.communityCutPercent}%</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-amber-400 font-bold font-mono">
                        +{split.netPerPerson.toLocaleString()} g
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* =================================================================
              5. PANEL VIP / UP-SELL STATE
              ================================================================= */}
          <div className="rounded-xl border border-amber-500/60 bg-amber-950/30 p-4 space-y-4 shadow-xl shadow-amber-500/10 backdrop-blur-md relative overflow-hidden">
            
            {/* Ambient Gold Glow */}
            <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-500/15 blur-2xl" />

            {/* Header: ZONA VIP (ACCESO TOTAL) en dorado brillante */}
            <div className="flex items-center justify-between pb-2 border-b border-amber-500/30">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 shadow-md">
                  <div className="w-full h-full bg-[#120703] rounded-[6px] flex items-center justify-center">
                    <Crown className="w-4 h-4 text-amber-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-cinzel text-sm sm:text-base font-bold text-amber-400 gold-text-glow">
                    ZONA VIP (ACCESO TOTAL)
                  </h3>
                  <p className="text-[10px] text-amber-300/70 font-rajdhani font-semibold">
                    DESBLOQUEA TODO EL POTENCIAL 13.0
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
                PREMIUM
              </span>
            </div>

            {/* Biblioteca VIP: Miniaturas con overlay tenue de bloqueo o badge PRO */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-amber-300 font-rajdhani">
                <span>RUTAS & HERRAMIENTAS EXCLUSIVAS VIP</span>
                <span className="text-[10px] text-amber-400/80">3 Guías Bloqueadas</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {VIP_EXCLUSIVE_GUIDES.map((item) => (
                  <div 
                    key={item.id}
                    className="relative rounded-lg border border-amber-600/40 bg-black/50 p-2 overflow-hidden group flex flex-col justify-between h-24"
                  >
                    {/* Dimmed background thumbnail */}
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="absolute inset-0 w-full h-full object-cover opacity-20 filter blur-[1px]"
                    />
                    
                    {/* Lock Overlay */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-amber-500/30 text-amber-300 border border-amber-500/40">
                        {item.badge}
                      </span>
                      <Lock className="w-3.5 h-3.5 text-amber-400" />
                    </div>

                    <div className="relative z-10">
                      <p className="text-[10px] font-bold text-slate-100 truncate">{item.title}</p>
                      <p className="text-[9px] text-amber-400 font-mono font-bold">{item.goldEst}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Caja de Conversión: ¿QUÉ PUEDES VER AHORA (VIP)? */}
            <div className="p-3.5 rounded-xl bg-black/40 border border-amber-500/30 space-y-2.5">
              <h4 className="font-cinzel text-xs sm:text-sm font-bold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                ¿QUÉ PUEDES DESBLOQUEAR AHORA?
              </h4>

              <ul className="space-y-1.5 text-xs text-amber-100/90 font-medium">
                {VIP_BENEFITS.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-[11px] leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Destacado en dorado brillante */}
              <button
                onClick={onOpenSignIn}
                className="w-full mt-2 py-3 px-4 rounded-xl font-cinzel font-black text-xs sm:text-sm text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Crown className="w-4 h-4 text-black fill-black" />
                <span>CONSEGUIR ACCESO TOTAL VIP</span>
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
