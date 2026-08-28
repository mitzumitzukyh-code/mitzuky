import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Wifi, 
  RefreshCw, 
  Users, 
  Coins, 
  Bell, 
  ChevronDown, 
  LayoutDashboard, 
  UserCheck, 
  BookOpen, 
  Sliders, 
  ScrollText, 
  MessageSquare, 
  Sparkles, 
  Search, 
  Edit3, 
  Trash2, 
  Plus, 
  Crown, 
  ShieldCheck, 
  Flame, 
  TrendingUp, 
  Send, 
  Check, 
  X, 
  AlertCircle,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Terminal,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS } from '../assets/images';
import { AdminUserManagementView } from './AdminUserManagementView';
import { AdminGuidesCatalogView } from './AdminGuidesCatalogView';
import { AdminAuctionSettingsView } from './AdminAuctionSettingsView';
import { AdminSettlementLogsView } from './AdminSettlementLogsView';
import { AdminWebhooksView } from './AdminWebhooksView';

interface AdminGuideItem {
  id: string;
  name: string;
  category: 'Hierbas' | 'Minería' | 'Raw Gold' | 'Sastrería' | 'Consumibles';
  status: 'PÚBLICA' | 'SOLO VIP' | 'BORRADOR';
  goldPerHour: string;
}

const INITIAL_ADMIN_GUIDES: AdminGuideItem[] = [
  {
    id: 'g-1',
    name: "Cosecha Veloz Quel'Thalas",
    category: 'Hierbas',
    status: 'PÚBLICA',
    goldPerHour: '3,50g',
  },
  {
    id: 'g-2',
    name: 'Minería en Azj-Kahet (Vetas Ricas)',
    category: 'Minería',
    status: 'SOLO VIP',
    goldPerHour: '4,20g',
  },
  {
    id: 'g-3',
    name: 'Pesca Nocturna de Anguilas',
    category: 'Consumibles',
    status: 'SOLO VIP',
    goldPerHour: '3,50g',
  },
  {
    id: 'g-4',
    name: 'Farmeo de Paños de Seda Sombría',
    category: 'Sastrería',
    status: 'BORRADOR',
    goldPerHour: '3,50g',
  },
  {
    id: 'g-5',
    name: 'Flipping Multirreino Cross-Realm 13.0',
    category: 'Raw Gold',
    status: 'SOLO VIP',
    goldPerHour: '12,00g',
  },
  {
    id: 'g-6',
    name: 'Ruta Perimetral de Loto Arcano',
    category: 'Hierbas',
    status: 'PÚBLICA',
    goldPerHour: '2,90g',
  },
];

interface SystemLog {
  id: string;
  timestamp: string;
  tag: string;
  message: string;
  user?: string;
  amount?: string;
  level: 'info' | 'success' | 'warn' | 'error';
}

const INITIAL_LOGS: SystemLog[] = [
  { id: 'l-1', timestamp: '15:42:01', tag: 'RUN_REGISTERED', message: 'M+15 (8,040g) por User_892', level: 'info' },
  { id: 'l-2', timestamp: '15:41:30', tag: 'AH_SCAN', message: '14,200 items actualizados en Reinos EU/US', level: 'info' },
  { id: 'l-3', timestamp: '15:40:55', tag: 'NEW_VIP_SUB', message: 'User_901 -> Premium Plan (Suscripción 30d)', level: 'success' },
  { id: 'l-4', timestamp: '15:40:12', tag: 'RUN_REGISTERED', message: 'M+20 Timed (18,400g) por VoidRaid_Lead', level: 'info' },
  { id: 'l-5', timestamp: '15:39:40', tag: 'AH_SCAN', message: '1,200 items actualizados', level: 'info' },
  { id: 'l-6', timestamp: '15:38:10', tag: 'COMMISSION_SET', message: 'M+ split cut 15% aplicado por VoidMaster', level: 'warn' },
  { id: 'l-7', timestamp: '15:37:22', tag: 'DISCORD_ALERT', message: 'Webhook disparado: [Loto Arcano < 120g]', level: 'info' },
];

const ERROR_LOGS = [
  { id: 'err-1', time: '15:35:12', msg: 'Blizzard Battle.net OAuth token refreshed (retry #1)', code: 'WARN_AUTH' },
  { id: 'err-2', time: '15:22:04', msg: 'Rate limit soft-throttle en Realm Illidan AH API (200ms sleep)', code: 'AH_RATE_LIMIT' },
  { id: 'err-3', time: '14:58:30', msg: 'Discord Webhook payload delayed 1.2s due to network jitter', code: 'WEBHOOK_LATENCY' },
  { id: 'err-4', time: '14:15:00', msg: 'Deprecación de endpoint Blizzard C_AuctionHouse.GetBrowseResults', code: 'API_DEPRECATION' },
  { id: 'err-5', time: '13:40:19', msg: 'Cache miss en item #210940 (Bismuto R3)', code: 'CACHE_MISS' },
  { id: 'err-6', time: '12:10:05', msg: 'Reintento de sincronización de precios de Silvermoon AH', code: 'SYNC_RETRY' },
  { id: 'err-7', time: '11:04:44', msg: 'Conexión SSL renovada con cluster de réplica', code: 'SSL_RENEW' },
];

interface AdminTerminalViewProps {
  onNotify: (msg: string) => void;
  onCloseAdmin?: () => void;
}

export const AdminTerminalView: React.FC<AdminTerminalViewProps> = ({ onNotify, onCloseAdmin }) => {
  // Sidebar state
  const [activeMenu, setActiveMenu] = useState<string>('metrics');
  
  // Commission settings
  const [mPlusCommission, setMPlusCommission] = useState<number>(10);
  const [raidCommission, setRaidCommission] = useState<number>(70);
  const [enabledSplits, setEnabledSplits] = useState<{ mplus: boolean; raids: boolean }>({
    mplus: true,
    raids: true,
  });

  // Guides table management
  const [guides, setGuides] = useState<AdminGuideItem[]>(INITIAL_ADMIN_GUIDES);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [newGuideName, setNewGuideName] = useState<string>('');
  const [newGuideCategory, setNewGuideCategory] = useState<AdminGuideItem['category']>('Hierbas');
  const [newGuideStatus, setNewGuideStatus] = useState<AdminGuideItem['status']>('PÚBLICA');
  const [newGuideGold, setNewGuideGold] = useState<string>('3,50g');

  // Error logs popover
  const [isErrorLogsOpen, setIsErrorLogsOpen] = useState<boolean>(false);

  // Filtered guides
  const filteredGuides = guides.filter(g => 
    g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateGuide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuideName.trim()) return;
    const created: AdminGuideItem = {
      id: `g-${Date.now()}`,
      name: newGuideName,
      category: newGuideCategory,
      status: newGuideStatus,
      goldPerHour: newGuideGold,
    };
    setGuides([created, ...guides]);
    setIsCreateModalOpen(false);
    setNewGuideName('');
    onNotify(`Ruta "${created.name}" creada exitosamente como ${created.status}`);
  };

  const handleDeleteGuide = (id: string, name: string) => {
    setGuides(guides.filter(g => g.id !== id));
    onNotify(`Guía "${name}" eliminada del catálogo.`);
  };

  const handleToggleStatus = (id: string) => {
    setGuides(guides.map(g => {
      if (g.id !== id) return g;
      const nextStatus = g.status === 'PÚBLICA' ? 'SOLO VIP' : g.status === 'SOLO VIP' ? 'BORRADOR' : 'PÚBLICA';
      return { ...g, status: nextStatus };
    }));
    onNotify('Estado de la guía actualizado');
  };

  return (
    <div className="w-full space-y-5 animate-in fade-in duration-300 pb-12 font-sans">
      
      {/* =========================================================================
          1. BAR SUPERIOR ADMINISTRATIVO (ADMIN HEADER)
          ========================================================================= */}
      <header className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 px-4 sm:px-6 py-3.5 shadow-2xl backdrop-blur-2xl flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden">
        
        {/* Ambient Top Glow */}
        <div className="pointer-events-none absolute -top-10 left-1/4 w-96 h-20 bg-purple-600/15 blur-3xl" />
        
        {/* Left: Logo & System Health Badges */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full md:w-auto justify-between md:justify-start">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 via-amber-500 to-purple-800 p-0.5 shadow-lg shadow-amber-500/20">
              <div className="w-full h-full bg-[#0d0718] rounded-[6px] flex items-center justify-center font-cinzel font-black text-amber-400 text-base">
                W
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-cinzel font-black text-base sm:text-lg text-white tracking-wide">
                  WoW Gold Tracker
                </span>
                <span className="text-[10px] font-mono font-bold text-amber-300 px-2 py-0.5 rounded bg-purple-950/90 border border-purple-700/60 shadow-inner">
                  [ADMIN CORE v13.0]
                </span>
              </div>
            </div>
          </div>

          {/* Badges de Estado del Servidor */}
          <div className="flex items-center gap-2 overflow-x-auto text-[11px] font-rajdhani font-semibold">
            {/* Sistema: En Línea */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Sistema: <strong className="font-bold text-white">En Línea</strong></span>
            </div>

            {/* Ping API WoW */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-950/70 border border-purple-700/50 text-purple-200">
              <Wifi className="w-3.5 h-3.5 text-emerald-400" />
              <span>Ping API WoW: <strong className="font-mono text-emerald-300">12ms</strong></span>
            </div>

            {/* Sincronización AH */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-950/70 border border-purple-700/50 text-purple-200">
              <RefreshCw className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Sincronización AH: <strong className="text-purple-100">Hace 45s</strong></span>
            </div>
          </div>
        </div>

        {/* Right: Indicadores Globales & Perfil Admin */}
        <div className="flex items-center gap-3 sm:gap-4 w-full md:w-auto justify-end">
          
          {/* Total Usuarios (Free vs VIP) */}
          <div className="hidden lg:flex flex-col text-right">
            <span className="text-[10px] uppercase font-rajdhani font-bold text-purple-300/80">
              Total Usuarios
            </span>
            <div className="text-xs font-bold font-mono text-white flex items-center gap-1">
              <span>12,847</span>
              <span className="text-[10px] text-purple-400 font-sans">
                (<span className="text-emerald-400 font-semibold">Free</span> vs <span className="text-amber-400 font-semibold">VIP</span>)
              </span>
            </div>
          </div>

          {/* Ingresos Totales en Oro / USD */}
          <div className="hidden xl:flex flex-col text-right">
            <span className="text-[10px] uppercase font-rajdhani font-bold text-purple-300/80">
              Ingresos Totales
            </span>
            <div className="text-xs font-bold font-mono text-amber-400 gold-text-glow flex items-center gap-1">
              <Coins className="w-3.5 h-3.5 text-amber-400 inline" />
              <span>8.4M+ Gold</span>
              <span className="text-purple-300 font-normal">/</span>
              <span className="text-emerald-300">$12,500 USD</span>
            </div>
          </div>

          {/* Error Logs Bell with red bubble '7' */}
          <div className="relative">
            <button
              id="admin-error-logs-btn"
              onClick={() => setIsErrorLogsOpen(!isErrorLogsOpen)}
              className="relative p-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-purple-200 hover:text-white transition-all cursor-pointer shadow-md"
              title="7 logs de error detectados"
            >
              <Bell className="w-4 h-4 text-purple-300" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-[10px] font-black text-white flex items-center justify-center border-2 border-[#0c061a] animate-pulse">
                7
              </span>
            </button>

            {/* Error Logs Dropdown Popover */}
            <AnimatePresence>
              {isErrorLogsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-purple-700 bg-[#0d0718]/95 backdrop-blur-2xl p-3 shadow-2xl z-50 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-purple-800/60">
                    <div className="flex items-center gap-1.5 text-rose-400 font-rajdhani font-bold">
                      <AlertCircle className="w-4 h-4" />
                      <span>7 LOGS DE AUDITORÍA & ADVERTENCIAS</span>
                    </div>
                    <button 
                      onClick={() => setIsErrorLogsOpen(false)}
                      className="text-purple-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1 font-mono text-[11px]">
                    {ERROR_LOGS.map(err => (
                      <div key={err.id} className="p-2 rounded bg-purple-950/60 border border-purple-900/60 hover:border-purple-700/60 transition-colors">
                        <div className="flex items-center justify-between text-[10px] text-purple-400">
                          <span className="text-amber-400">{err.code}</span>
                          <span>{err.time}</span>
                        </div>
                        <p className="text-slate-300 text-[11px] mt-0.5">{err.msg}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      setIsErrorLogsOpen(false);
                      onNotify('Logs de auditoría exportados al portapapeles');
                    }}
                    className="w-full py-1.5 rounded-lg bg-purple-900/80 hover:bg-purple-800 text-purple-200 text-center font-medium transition-colors"
                  >
                    Exportar Registro Completo
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* VoidMaster (Admin) Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-purple-700/60 bg-purple-950/70 shadow-inner">
            <img 
              src={ASSETS.avatar} 
              alt="VoidMaster Admin" 
              className="w-6 h-6 rounded-full object-cover border border-amber-400"
            />
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-amber-300 font-rajdhani">
                VoidMaster <span className="text-purple-400 font-normal">(Admin)</span>
              </span>
              <ChevronDown className="w-3 h-3 text-purple-400" />
            </div>
          </div>

        </div>
      </header>

      {/* =========================================================================
          LAYOUT INFERIOR: SIDEBAR IZQUIERDO + PANEL CENTRAL
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* =====================================================================
            2. SIDEBAR IZQUIERDO DE NAVEGACIÓN ADMIN
            ===================================================================== */}
        <aside className="lg:col-span-3 xl:col-span-2 space-y-2 rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-3 shadow-xl backdrop-blur-xl">
          <div className="px-3 py-2 text-[10px] font-rajdhani font-bold tracking-widest text-purple-400 uppercase border-b border-purple-800/40">
            Navegación Admin
          </div>

          <nav className="space-y-1">
            {/* Dashboard / Métricas (Activo) */}
            <button
              onClick={() => setActiveMenu('metrics')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeMenu === 'metrics'
                  ? 'bg-gradient-to-r from-purple-900/90 to-purple-800/60 border border-purple-500/80 text-white shadow-lg shadow-purple-950'
                  : 'text-purple-300/80 hover:text-white hover:bg-purple-950/60'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-purple-300" />
              <span>Dashboard / Métricas</span>
            </button>

            {/* Gestión de Usuarios */}
            <button
              onClick={() => {
                setActiveMenu('users');
                onNotify('Visualizando Gestión de Usuarios (Roles: Free, VIP, Admin, Moderator)');
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeMenu === 'users'
                  ? 'bg-gradient-to-r from-purple-900/90 to-purple-800/60 border border-purple-500/80 text-white shadow-lg'
                  : 'text-purple-300/80 hover:text-white hover:bg-purple-950/60'
              }`}
            >
              <Users className="w-4 h-4 text-purple-400" />
              <span>Gestión de Usuarios</span>
            </button>

            {/* Catálogo de Guías & Rutas */}
            <button
              onClick={() => {
                setActiveMenu('guides');
                onNotify('Editor de Catálogo de Guías & Rutas');
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeMenu === 'guides'
                  ? 'bg-gradient-to-r from-purple-900/90 to-purple-800/60 border border-purple-500/80 text-white shadow-lg'
                  : 'text-purple-300/80 hover:text-white hover:bg-purple-950/60'
              }`}
            >
              <BookOpen className="w-4 h-4 text-purple-400" />
              <span>Catálogo de Guías & Rutas</span>
            </button>

            {/* Ajustes de Subasta & Comisiones */}
            <button
              onClick={() => {
                setActiveMenu('commissions');
                onNotify('Configuración de % de Retención y Comisiones');
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeMenu === 'commissions'
                  ? 'bg-gradient-to-r from-purple-900/90 to-purple-800/60 border border-purple-500/80 text-white shadow-lg'
                  : 'text-purple-300/80 hover:text-white hover:bg-purple-950/60'
              }`}
            >
              <Sliders className="w-4 h-4 text-purple-400" />
              <span>Ajustes de Subasta & Com.</span>
            </button>

            {/* Logs de Repartos & Boosts */}
            <button
              onClick={() => {
                setActiveMenu('splits');
                onNotify('Auditoría de Repartos de Oro M+ y Raids');
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeMenu === 'splits'
                  ? 'bg-gradient-to-r from-purple-900/90 to-purple-800/60 border border-purple-500/80 text-white shadow-lg'
                  : 'text-purple-300/80 hover:text-white hover:bg-purple-950/60'
              }`}
            >
              <ScrollText className="w-4 h-4 text-purple-400" />
              <span>Logs de Repartos & Boosts</span>
            </button>

            {/* Configuración de Webhooks / Discord */}
            <button
              onClick={() => {
                setActiveMenu('webhooks');
                onNotify('Ajustes de Webhooks de Discord y Telegram en vivo');
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeMenu === 'webhooks'
                  ? 'bg-gradient-to-r from-purple-900/90 to-purple-800/60 border border-purple-500/80 text-white shadow-lg'
                  : 'text-purple-300/80 hover:text-white hover:bg-purple-950/60'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-purple-400" />
              <span>Webhooks / Discord</span>
            </button>
          </nav>

          {/* Quick status summary footer */}
          <div className="pt-3 mt-3 border-t border-purple-800/40 p-2 text-[10px] text-purple-400/80 space-y-1">
            <div className="flex justify-between">
              <span>Modo:</span>
              <span className="text-emerald-400 font-bold">SUPERADMIN</span>
            </div>
            <div className="flex justify-between">
              <span>Cluster:</span>
              <span className="text-purple-200">US-West-2</span>
            </div>
          </div>
        </aside>

        {/* =====================================================================
            3 & 4. PANEL CENTRAL (METRICAS TOP CARDS + 2 COLUMNAS DE CONTROL) OR USER MANAGEMENT
            ===================================================================== */}
        <main className="lg:col-span-9 xl:col-span-10 space-y-5">
          {activeMenu === 'users' ? (
            <AdminUserManagementView onNotify={onNotify} />
          ) : activeMenu === 'guides' ? (
            <AdminGuidesCatalogView onNotify={onNotify} />
          ) : activeMenu === 'commissions' ? (
            <AdminAuctionSettingsView onNotify={onNotify} />
          ) : activeMenu === 'splits' ? (
            <AdminSettlementLogsView onNotify={onNotify} />
          ) : activeMenu === 'webhooks' ? (
            <AdminWebhooksView onNotify={onNotify} />
          ) : (
            <>
              {/* Header Panel Central */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-cinzel text-xl sm:text-2xl font-black tracking-tight text-white">
                    Panel Central
                  </h2>
                  <p className="text-xs text-purple-300/70 font-rajdhani font-semibold">
                    MÉTRICAS & ANALÍTICAS GLOBALES (TOP CARDS)
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-purple-300 bg-purple-950/80 border border-purple-800/50 px-2.5 py-1 rounded-lg">
                    LIVE FEED: 13.0.4
                  </span>
                </div>
              </div>

          {/* ===================================================================
              3. TOP CARDS (GRID DE 4 TARJETAS)
              =================================================================== */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            
            {/* CARD 1: Flujo de Oro Procesado con Sparkline miniatura */}
            <div className="rounded-xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-purple-600/70 transition-all">
              <div className="space-y-1">
                <span className="text-[11px] font-rajdhani font-semibold text-purple-300/80 uppercase">
                  Flujo de Oro Procesado
                </span>
                <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-white">
                  34.6M <span className="text-amber-400 gold-text-glow">Gold</span>
                </div>
              </div>

              {/* Sparkline Graphic (SVG Wave) */}
              <div className="mt-3 w-full h-12 relative overflow-hidden">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 200 45" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="goldGreenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="60%" stopColor="#34d399" />
                      <stop offset="100%" stopColor="#fbbf24" />
                    </linearGradient>
                    <linearGradient id="goldGreenArea" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Area fill */}
                  <path
                    d="M 0,38 Q 30,32 55,34 T 110,20 T 150,26 T 200,8 L 200,45 L 0,45 Z"
                    fill="url(#goldGreenArea)"
                  />
                  
                  {/* Line Stroke */}
                  <path
                    d="M 0,38 Q 30,32 55,34 T 110,20 T 150,26 T 200,8"
                    fill="none"
                    stroke="url(#goldGreenGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="200" cy="8" r="4" fill="#fbbf24" className="animate-ping opacity-75" />
                  <circle cx="200" cy="8" r="3" fill="#fbbf24" />
                </svg>
              </div>
            </div>

            {/* CARD 2: Suscripciones VIP Activas */}
            <div className="rounded-xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-purple-600/70 transition-all">
              <div className="space-y-1">
                <span className="text-[11px] font-rajdhani font-semibold text-purple-300/80 uppercase">
                  Suscripciones VIP Activas
                </span>
                <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-white">
                  2,510
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  <span>+15.4%</span>
                  <span className="text-purple-400/80 font-normal">/ 7.2%</span>
                </div>
              </div>

              {/* Purple gradient horizontal bar */}
              <div className="mt-4 pt-2">
                <div className="w-full h-1.5 rounded-full bg-purple-950 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-purple-600 via-indigo-500 to-amber-400 w-[68%]" />
                </div>
              </div>
            </div>

            {/* CARD 3: Runs Registradas Hoy */}
            <div className="rounded-xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-purple-600/70 transition-all">
              <div className="space-y-1.5">
                <span className="text-[11px] font-rajdhani font-semibold text-purple-300/80 uppercase">
                  Runs Registradas Hoy
                </span>
                
                <div className="space-y-1 text-xs font-medium">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-purple-300">
                      <span className="w-4 h-4 rounded bg-purple-900/80 border border-purple-600/60 text-[9px] font-bold text-purple-200 flex items-center justify-center font-mono">M+</span>
                      <span>M+10:</span>
                    </span>
                    <span className="text-white font-mono font-bold">128</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-sky-300">
                      <span className="w-4 h-4 rounded bg-sky-950 border border-sky-600/60 text-[9px] font-bold text-sky-200 flex items-center justify-center font-mono">+15</span>
                      <span>M+15:</span>
                    </span>
                    <span className="text-white font-mono font-bold">75</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-amber-300">
                      <span className="w-4 h-4 rounded bg-amber-950 border border-amber-600/60 text-[9px] font-bold text-amber-200 flex items-center justify-center font-mono">20</span>
                      <span>M+20:</span>
                    </span>
                    <span className="text-white font-mono font-bold">32</span>
                  </div>

                  <div className="flex items-center justify-between pt-0.5 border-t border-purple-900/40">
                    <span className="flex items-center gap-1.5 text-indigo-300">
                      <Flame className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Raids (Midnight Expansion):</span>
                    </span>
                    <span className="text-amber-400 font-mono font-bold">21</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 4: Alertas de Mercado Atrapadas */}
            <div className="rounded-xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-purple-600/70 transition-all">
              <div className="space-y-1">
                <span className="text-[11px] font-rajdhani font-semibold text-purple-300/80 uppercase">
                  Alertas de Mercado Atrapadas
                </span>
                <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-white">
                  8,912
                </div>
              </div>

              {/* Bot Icons: Telegram & Discord */}
              <div className="mt-3 pt-2 border-t border-purple-800/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-sky-600/20 border border-sky-500/40 flex items-center justify-center text-sky-400" title="Telegram Bot Live">
                    <Send className="w-3.5 h-3.5" />
                  </div>
                  <div className="w-7 h-7 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400" title="Discord Webhook Live">
                    <MessageSquare className="w-3.5 h-3.5" />
                  </div>
                </div>
                <span className="text-[10px] text-purple-300/70 font-rajdhani font-medium">
                  → notificaciones enviadas
                </span>
              </div>
            </div>

          </div>

          {/* ===================================================================
              4. SECCIÓN PRINCIPAL (2 COLUMNAS DE CONTROL)
              =================================================================== */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            
            {/* =================================================================
                COLUMNA IZQUIERDA: GESTIÓN DE GUÍAS Y CONTENIDO VIP
                ================================================================= */}
            <div className="xl:col-span-7 space-y-3.5 rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 sm:p-5 shadow-2xl backdrop-blur-xl">
              
              {/* Header Columna Izquierda & Botón Crear Ruta */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-purple-800/40">
                <div>
                  <h3 className="font-cinzel text-base font-bold text-white">
                    Columna Izquierda
                  </h3>
                  <p className="text-[11px] text-purple-300/70 font-rajdhani font-semibold">
                    (GESTIÓN DE GUÍAS Y CONTENIDO VIP)
                  </p>
                </div>

                {/* Botón destacado superior: + Crear Nueva Ruta de Farming */}
                <motion.button
                  id="admin-create-guide-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsCreateModalOpen(true)}
                  className="px-4 py-2 rounded-xl font-cinzel font-bold text-xs text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-lg shadow-amber-500/25 flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4 text-black stroke-[3]" />
                  <span>+ Crear Nueva Ruta de Farming</span>
                </motion.button>
              </div>

              {/* Tabla de administración de contenido */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-purple-200 font-rajdhani">
                    Tabla de administración de contenido
                  </span>

                  {/* Search Bar */}
                  <div className="relative w-full sm:w-56">
                    <Search className="w-3.5 h-3.5 text-purple-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Buscar..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-purple-950/70 border border-purple-800/60 text-xs text-purple-200 placeholder-purple-400/60 focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                {/* Table Component */}
                <div className="overflow-x-auto rounded-xl border border-purple-900/50 bg-[#0e071e]/80">
                  <table className="w-full text-left text-xs">
                    <thead className="text-[10px] font-rajdhani font-bold text-purple-300/80 uppercase bg-purple-950/80 border-b border-purple-800/50">
                      <tr>
                        <th className="px-3 py-2.5">Nombre de la Guía</th>
                        <th className="px-3 py-2.5">Categoría</th>
                        <th className="px-3 py-2.5">Estado</th>
                        <th className="px-3 py-2.5">Estimado g/h</th>
                        <th className="px-3 py-2.5 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-900/30">
                      {filteredGuides.map((guide) => (
                        <tr key={guide.id} className="hover:bg-purple-900/30 transition-colors">
                          {/* Name */}
                          <td className="px-3 py-2.5 font-medium text-white truncate max-w-[180px]">
                            {guide.name}
                          </td>

                          {/* Category */}
                          <td className="px-3 py-2.5 text-purple-300">
                            {guide.category}
                          </td>

                          {/* Status Badge */}
                          <td className="px-3 py-2.5">
                            <button
                              onClick={() => handleToggleStatus(guide.id)}
                              className="cursor-pointer"
                              title="Click para cambiar estado"
                            >
                              {guide.status === 'PÚBLICA' && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-900/80 text-purple-200 border border-purple-600/50">
                                  PÚBLICA
                                </span>
                              )}
                              {guide.status === 'SOLO VIP' && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-inner">
                                  SOLO VIP
                                </span>
                              )}
                              {guide.status === 'BORRADOR' && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                                  BORRADOR
                                </span>
                              )}
                            </button>
                          </td>

                          {/* Gold est */}
                          <td className="px-3 py-2.5 font-mono font-bold text-amber-400">
                            {guide.goldPerHour}
                          </td>

                          {/* Actions: Edit & Trash */}
                          <td className="px-3 py-2.5 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleToggleStatus(guide.id)}
                                className="p-1 rounded hover:bg-purple-800/60 text-purple-300 hover:text-white transition-colors cursor-pointer"
                                title="Editar estado"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteGuide(guide.id, guide.name)}
                                className="p-1 rounded hover:bg-rose-950/60 text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                                title="Eliminar guía"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Pagination Footer */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-xs text-purple-300/80 font-rajdhani">
                  <span>Filtra de buscar</span>

                  <div className="flex items-center gap-1">
                    <button className="p-1 rounded bg-purple-950/60 border border-purple-800/40 text-purple-300 hover:text-white">
                      <ChevronsLeft className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-1 rounded bg-purple-950/60 border border-purple-800/40 text-purple-300 hover:text-white">
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2 py-0.5 rounded bg-purple-900/80 border border-purple-600/50 text-white font-mono text-[11px]">
                      {currentPage} of 12
                    </span>
                    <button className="p-1 rounded bg-purple-950/60 border border-purple-800/40 text-purple-300 hover:text-white">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-1 rounded bg-purple-950/60 border border-purple-800/40 text-purple-300 hover:text-white">
                      <ChevronsRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span>1 of 12 pages</span>
                </div>

              </div>

            </div>

            {/* =================================================================
                COLUMNA DERECHA: CALCULADORA GLOBAL DE COMISIONES & REGISTROS EN VIVO
                ================================================================= */}
            <div className="xl:col-span-5 space-y-4">
              
              {/* Bloque 1: Control de Comisiones */}
              <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 sm:p-5 shadow-2xl backdrop-blur-xl space-y-4">
                
                <div>
                  <h3 className="font-cinzel text-base font-bold text-white">
                    Columna Derecha
                  </h3>
                  <p className="text-[11px] text-purple-300/70 font-rajdhani font-semibold">
                    (CALCULADORA GLOBAL DE COMISIONES & REGISTROS EN VIVO)
                  </p>
                </div>

                <div className="space-y-3 pt-1 border-t border-purple-800/40">
                  <span className="text-xs font-semibold text-purple-200 font-rajdhani block">
                    Control de Comisiones
                  </span>

                  {/* Slider 1: M+ Comm (10%, 15%, 20%) */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-purple-300 font-medium">M+ Comm.: 10%, 15%, 20%</span>
                      <span className="px-2 py-0.5 rounded bg-purple-950 border border-purple-700/60 font-mono text-amber-400 font-bold">
                        {mPlusCommission} %
                      </span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="35"
                      step="5"
                      value={mPlusCommission}
                      onChange={(e) => {
                        setMPlusCommission(Number(e.target.value));
                        onNotify(`Comisión M+ actualizada a ${e.target.value}%`);
                      }}
                      className="w-full accent-purple-500 cursor-pointer h-2 bg-purple-950 rounded-lg"
                    />
                  </div>

                  {/* Slider 2: Raid Comm. 70% */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-purple-300 font-medium">Raid Comm.: 70%</span>
                      <span className="px-2 py-0.5 rounded bg-purple-950 border border-purple-700/60 font-mono text-amber-400 font-bold">
                        {raidCommission} %
                      </span>
                    </div>
                    <input
                      type="range"
                      min="30"
                      max="90"
                      step="5"
                      value={raidCommission}
                      onChange={(e) => {
                        setRaidCommission(Number(e.target.value));
                        onNotify(`Comisión de Raids actualizada a ${e.target.value}%`);
                      }}
                      className="w-full accent-amber-500 cursor-pointer h-2 bg-purple-950 rounded-lg"
                    />
                  </div>

                  {/* Options: Repartos de M+ y Raids toggle */}
                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer text-purple-200">
                      <input
                        type="checkbox"
                        checked={enabledSplits.mplus}
                        onChange={(e) => setEnabledSplits({ ...enabledSplits, mplus: e.target.checked })}
                        className="rounded accent-purple-600"
                      />
                      <span>🟣 Repartos de M+ y Raids</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-purple-300">
                      <input
                        type="checkbox"
                        checked={enabledSplits.raids}
                        onChange={(e) => setEnabledSplits({ ...enabledSplits, raids: e.target.checked })}
                        className="rounded accent-purple-600"
                      />
                      <span>⚫ Repartos de M+ y Raids</span>
                    </label>
                  </div>
                </div>

              </div>

              {/* Bloque 2: Logs del Sistema en Vivo (Terminal Style) */}
              <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 sm:p-5 shadow-2xl backdrop-blur-xl space-y-3">
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    <h4 className="font-cinzel text-xs sm:text-sm font-bold text-white">
                      Logs del Sistema en Vivo (Terminal Style)
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded">
                    emerald-400
                  </span>
                </div>

                {/* Console Log Terminal Box */}
                <div className="rounded-xl border border-purple-900/60 bg-[#05020c] p-3.5 font-mono text-[11px] leading-relaxed space-y-1.5 max-h-56 overflow-y-auto shadow-inner">
                  {INITIAL_LOGS.map((log) => (
                    <div key={log.id} className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-start gap-1">
                      <span className="text-emerald-500/70 select-none">&gt;</span>
                      <div>
                        <span className="text-emerald-300 font-bold">[{log.timestamp}]</span>{' '}
                        <span className="text-emerald-400 font-semibold">{log.tag}:</span>{' '}
                        <span className="text-emerald-300/90">{log.message}</span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

            </div>

          </div>
          </>
          )}

        </main>

      </div>

      {/* =========================================================================
          MODAL: + Crear Nueva Ruta de Farming
          ========================================================================= */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-2xl border border-amber-500/50 bg-[#0d0718] p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between pb-2 border-b border-purple-800/60">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <h3 className="font-cinzel text-base font-bold text-white">
                    Crear Nueva Ruta de Farming
                  </h3>
                </div>
                <button 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="text-purple-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateGuide} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                    Nombre de la Guía / Ruta
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Cosecha Veloz Quel'Thalas"
                    value={newGuideName}
                    onChange={(e) => setNewGuideName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-purple-950/80 border border-purple-700/60 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Categoría
                    </label>
                    <select
                      value={newGuideCategory}
                      onChange={(e) => setNewGuideCategory(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-lg bg-purple-950/80 border border-purple-700/60 text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value="Hierbas">Hierbas</option>
                      <option value="Minería">Minería</option>
                      <option value="Raw Gold">Raw Gold</option>
                      <option value="Sastrería">Sastrería</option>
                      <option value="Consumibles">Consumibles</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Estado
                    </label>
                    <select
                      value={newGuideStatus}
                      onChange={(e) => setNewGuideStatus(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-lg bg-purple-950/80 border border-purple-700/60 text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value="PÚBLICA">PÚBLICA</option>
                      <option value="SOLO VIP">SOLO VIP</option>
                      <option value="BORRADOR">BORRADOR</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                    Estimado Oro / Hora
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="3,50g"
                    value={newGuideGold}
                    onChange={(e) => setNewGuideGold(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-purple-950/80 border border-purple-700/60 text-amber-400 font-mono font-bold focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-purple-950 hover:bg-purple-900 text-purple-300"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg font-cinzel font-bold text-black bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 shadow-md"
                  >
                    Guardar Ruta
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
