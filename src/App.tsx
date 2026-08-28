import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MythicGrid } from './components/MythicGrid';
import { GoldSplitsTable } from './components/GoldSplitsTable';
import { RaidPanel } from './components/RaidPanel';
import { QuickCalculator } from './components/QuickCalculator';
import { Trends24h } from './components/Trends24h';
import { FooterTicker } from './components/FooterTicker';
import { QuickSearchModal } from './components/QuickSearchModal';
import { NewRunModal } from './components/NewRunModal';
import { SignInModal } from './components/SignInModal';
import { ExploreRoutesModal } from './components/ExploreRoutesModal';
import { AuctionTerminalModal } from './components/AuctionTerminalModal';
import { AuctionTerminalView } from './components/AuctionTerminalView';
import { FreeUserDashboard } from './components/FreeUserDashboard';
import { AdminTerminalView } from './components/AdminTerminalView';
import { LiveRadarView } from './components/LiveRadarView';
import { VIPUpgradeModal } from './components/VIPUpgradeModal';
import { ToastContainer, ToastItem, ToastVariant } from './components/ToastNotification';
import { WoWCurrencyDisplay } from './components/WoWCurrencyDisplay';
import { 
  MYTHIC_SERVICES, 
  RAID_TIERS, 
  INITIAL_GOLD_SPLITS, 
  TRENDS_24H, 
  LIVE_STATS 
} from './data/mockData';
import { MythicService, RaidTier, GoldSplitRow, TrendItem } from './types';
import { Sparkles, CheckCircle2, Crown } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  // Navigation & Modal States
  const [activeTab, setActiveTab] = useState<string>('carries');
  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);
  const [newRunModalOpen, setNewRunModalOpen] = useState<boolean>(false);
  const [signInModalOpen, setSignInModalOpen] = useState<boolean>(false);
  const [routesModalOpen, setRoutesModalOpen] = useState<boolean>(false);
  const [auctionModalOpen, setAuctionModalOpen] = useState<boolean>(false);
  const [vipModalOpen, setVipModalOpen] = useState<boolean>(false);
  const [userSignedIn, setUserSignedIn] = useState<boolean>(false);
  const [isVIPUser, setIsVIPUser] = useState<boolean>(false);

  // App Data States
  const [goldSplits, setGoldSplits] = useState<GoldSplitRow[]>(INITIAL_GOLD_SPLITS);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Calculator State injected into QuickCalculator
  const [calcKey, setCalcKey] = useState<number>(0);
  const [calcInitialGold, setCalcInitialGold] = useState<number>(10500);
  const [calcInitialCut, setCalcInitialCut] = useState<number>(70);
  const [calcInitialMembers, setCalcInitialMembers] = useState<number>(1);

  // Enhanced Toast Notification System
  const showToast = (message: string, variant: ToastVariant = 'success', title?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const newToast: ToastItem = {
      id,
      message,
      variant,
      title,
      duration: variant === 'error' ? 5500 : 4000,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setToasts((prev) => [...prev.slice(-4), newToast]);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Backward compatibility alias for showNotification
  const showNotification = (msg: string) => {
    if (msg.toLowerCase().includes('error') || msg.toLowerCase().includes('falló') || msg.toLowerCase().includes('disput')) {
      showToast(msg, 'error');
    } else if (msg.toLowerCase().includes('advertencia') || msg.toLowerCase().includes('límite') || msg.toLowerCase().includes('rate limit')) {
      showToast(msg, 'warning');
    } else {
      showToast(msg, 'success');
    }
  };

  // When user clicks a Mythic+ Card to calculate
  const handleSelectMythicForCalc = (service: MythicService) => {
    setCalcInitialGold(service.estimatedGold);
    setCalcInitialCut(20);
    setCalcInitialMembers(4);
    setCalcKey((prev) => prev + 1);
    showNotification(`Cargado ${service.name} (${service.estimatedGold.toLocaleString()}g) en la Calculadora`);
    
    // Smooth scroll to calculator on mobile if needed
    const calcEl = document.getElementById('quick-calculator-box');
    if (calcEl && window.innerWidth < 1024) {
      calcEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // When user clicks a Raid card
  const handleSelectRaidForCalc = (raid: RaidTier) => {
    setCalcInitialGold(raid.goldPerRun);
    setCalcInitialCut(15);
    setCalcInitialMembers(19);
    setCalcKey((prev) => prev + 1);
    showNotification(`Cargado ${raid.name} (+${raid.goldPerRun.toLocaleString()}g) en la Calculadora`);

    const calcEl = document.getElementById('quick-calculator-box');
    if (calcEl && window.innerWidth < 1024) {
      calcEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // When user clicks a row in the table
  const handleSelectTableRow = (row: GoldSplitRow) => {
    setCalcInitialGold(row.totalGold);
    setCalcInitialCut(row.communityCutPercent);
    setCalcInitialMembers(row.membersCount);
    setCalcKey((prev) => prev + 1);
    showNotification(`Reparto de "${row.service}" transferido a la calculadora`);
  };

  // When user clicks a Trend
  const handleSelectTrend = (trend: TrendItem) => {
    setCalcInitialGold(trend.amountGold * 10);
    setCalcInitialCut(15);
    setCalcInitialMembers(4);
    setCalcKey((prev) => prev + 1);
    showNotification(`Cargado trend ${trend.title} en la Calculadora`);
  };

  // Adding a new run to table
  const handleAddNewRun = (newRowData: Omit<GoldSplitRow, 'id' | 'date' | 'status'>) => {
    const newRow: GoldSplitRow = {
      ...newRowData,
      id: `split-${Date.now()}`,
      date: 'Ahora mismo',
      status: 'Completado',
    };
    setGoldSplits([newRow, ...goldSplits]);
    showNotification(`¡Reparto de "${newRow.service}" registrado con éxito!`);
  };

  // Handle global search action
  const handleSearchAction = (type: string) => {
    if (type.startsWith('mythic')) {
      const match = MYTHIC_SERVICES.find(m => m.id.includes(type.split('-')[1])) || MYTHIC_SERVICES[0];
      handleSelectMythicForCalc(match);
    } else if (type.startsWith('raid')) {
      const match = RAID_TIERS.find(r => r.id.includes(type.split('-')[1])) || RAID_TIERS[0];
      handleSelectRaidForCalc(match);
    } else if (type === 'routes') {
      setRoutesModalOpen(true);
    } else if (type === 'calc') {
      const calcEl = document.getElementById('quick-calculator-box');
      calcEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Attach search modal helper for ⌘K
  React.useEffect(() => {
    (window as any).__openSearchModal = () => setSearchModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#07040D] bg-void-radial text-slate-100 flex flex-col font-sans selection:bg-purple-600 selection:text-amber-300">
      
      {/* Abyssal System Toasts Container (Bottom Right 3-variant alert system) */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

      {/* Main Top Header Navigation */}
      <Header
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenSignIn={() => setSignInModalOpen(true)}
        onOpenVIP={() => setVipModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'radar') showToast('Live Radar 13.0 activo: Monitoreando 342 rutas en tiempo real', 'info', 'RADAR CORE');
        }}
        userSignedIn={userSignedIn}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-[1720px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-5">
        
        {/* Conditional Views: Admin Terminal vs Guides vs Auction Terminal vs Carries Dashboard */}
        {activeTab === 'admin' ? (
          <AdminTerminalView
            onNotify={showNotification}
            onCloseAdmin={() => setActiveTab('carries')}
          />
        ) : activeTab === 'guides' ? (
          <FreeUserDashboard
            onExploreRoutes={() => setRoutesModalOpen(true)}
            onOpenAuctionTerminal={() => setActiveTab('auction')}
            onOpenSignIn={() => setSignInModalOpen(true)}
            onNotify={showNotification}
          />
        ) : activeTab === 'radar' ? (
          <LiveRadarView
            onNotify={showToast}
            onOpenAuctionTerminal={() => setActiveTab('auction')}
            onSendToCalculator={(gold, label) => {
              setCalcInitialGold(gold > 0 ? gold : 25);
              setCalcInitialCut(15);
              setCalcInitialMembers(1);
              setCalcKey((prev) => prev + 1);
              setActiveTab('carries');
              showToast(`Cargado precio de "${label}" en la calculadora`, 'info', 'CALCULADORA');
            }}
          />
        ) : activeTab === 'auction' ? (
          <AuctionTerminalView
            onBackToCarries={() => setActiveTab('carries')}
            onSelectForCalc={(gold, label) => {
              setCalcInitialGold(gold > 0 ? gold : 25);
              setCalcInitialCut(15);
              setCalcInitialMembers(1);
              setCalcKey((prev) => prev + 1);
              showNotification(`Cargado precio de "${label}" en la calculadora`);
            }}
          />
        ) : (
          /* Dashboard 2-Column Grid matching reference layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
            
            {/* Left Column (Principal): Hero Section (Full width of left column) + Míticas+ (Compact) + Repartos de Oro */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-4">
              
              {/* Hero Section (Ancho Completo de la Columna Principal) */}
              <HeroSection
                onExploreRoutes={() => setRoutesModalOpen(true)}
                onOpenAuctionTerminal={() => setActiveTab('auction')}
              />

              {/* MÍTICAS+ (M+) Grid con 3 tarjetas compactas */}
              <MythicGrid
                services={MYTHIC_SERVICES}
                onSelectServiceForCalc={handleSelectMythicForCalc}
                onViewAllRoutes={() => setRoutesModalOpen(true)}
                onOpenDetails={handleSelectMythicForCalc}
              />

              {/* REPARTOS DE ORO Tabla en vivo */}
              <GoldSplitsTable
                splits={goldSplits}
                onSelectRow={handleSelectTableRow}
                onAddNewRun={() => setNewRunModalOpen(true)}
              />

            </div>

            {/* Right Column (Sidebar): Panel lateral derecho vertical flex-col gap-4 */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-4">
              
              {/* 1. Bloque RAIDS (Liberación de Silvermoon N, H, M) + Botón "CALCULADORA DE REPARTO" */}
              <RaidPanel
                raids={RAID_TIERS}
                onSelectRaidForCalc={handleSelectRaidForCalc}
                onOpenCalculator={() => {
                  const calcEl = document.getElementById('quick-calculator-box');
                  calcEl?.scrollIntoView({ behavior: 'smooth' });
                  showNotification('Calculadora de Reparto lista para configurar');
                }}
              />

              {/* 2. CALCULADORA DE REPARTO RÁPIDA (inputs, porcentaje, copiar macro) */}
              <QuickCalculator
                key={calcKey}
                initialGold={calcInitialGold}
                initialCut={calcInitialCut}
                initialMembers={calcInitialMembers}
                onSaveToSplits={(total, cut, members, net) => {
                  handleAddNewRun({
                    service: `Cálculo Rápido (${members}p)`,
                    type: 'custom',
                    totalGold: total,
                    communityCutPercent: cut,
                    membersCount: members,
                    netPerPerson: net,
                  });
                }}
              />

              {/* 3. TRES TRENDS (24H) */}
              <Trends24h
                trends={TRENDS_24H}
                onSelectTrend={handleSelectTrend}
              />

            </div>

          </div>
        )}

      </main>

      {/* Live Bottom Ticker Footer */}
      <FooterTicker stats={LIVE_STATS} />

      {/* Modals & Dialogs */}
      <QuickSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectAction={handleSearchAction}
      />

      <NewRunModal
        isOpen={newRunModalOpen}
        onClose={() => setNewRunModalOpen(false)}
        onAddRun={handleAddNewRun}
      />

      <SignInModal
        isOpen={signInModalOpen}
        onClose={() => setSignInModalOpen(false)}
        onSuccess={(user) => {
          setUserSignedIn(true);
          showNotification(`¡Sesión iniciada como ${user}!`);
        }}
      />

      <ExploreRoutesModal
        isOpen={routesModalOpen}
        onClose={() => setRoutesModalOpen(false)}
      />

      <AuctionTerminalModal
        isOpen={auctionModalOpen}
        onClose={() => setAuctionModalOpen(false)}
      />

      <VIPUpgradeModal
        isOpen={vipModalOpen}
        onClose={() => setVipModalOpen(false)}
        onUpgradeSuccess={(plan) => {
          setIsVIPUser(true);
          showToast(`¡Membresía VIP (${plan}) activada con éxito! Acceso total a Terminales y Bots 13.0`, 'success', 'VIP ACTIVADO');
        }}
      />

    </div>
  );
}
