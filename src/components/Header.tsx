import React, { useState } from 'react';
import { 
  Search, 
  ChevronDown, 
  Sparkles, 
  ShieldCheck, 
  Compass, 
  TrendingUp, 
  Layers, 
  User, 
  Coins, 
  KeyRound, 
  SlidersHorizontal,
  Flame,
  Crown
} from 'lucide-react';
import { ASSETS } from '../assets/images';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenSignIn: () => void;
  onOpenVIP?: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userSignedIn: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenSignIn,
  onOpenVIP,
  activeTab,
  setActiveTab,
  userSignedIn,
}) => {
  const [guidesOpen, setGuidesOpen] = useState(false);

  return (
    <header id="app-header" className="sticky top-0 z-40 w-full border-b border-purple-900/40 bg-[#07040D]/90 backdrop-blur-md transition-all">
      <div className="max-w-[1720px] mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3 md:gap-6">
        
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-6">
          <button 
            id="brand-logo-btn"
            onClick={() => setActiveTab('carries')} 
            className="flex items-center gap-2.5 group text-left focus:outline-none cursor-pointer"
          >
            {/* Crest Emblem with Asset */}
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-amber-500 via-purple-700 to-indigo-950 p-[1.5px] shadow-lg shadow-purple-950/60 group-hover:scale-105 transition-transform overflow-hidden">
              <img 
                src={ASSETS.avatar} 
                alt="WoW Gold Tracker Emblem"
                className="w-full h-full object-cover rounded-[7px]"
              />
            </div>

            <div className="flex flex-col">
              <span className="font-cinzel text-base sm:text-lg md:text-xl font-black tracking-tight text-amber-400 gold-text-glow flex items-center gap-1.5">
                WoW Gold Tracker
              </span>
              <span className="text-[10px] uppercase tracking-wider text-purple-300/70 font-rajdhani font-semibold -mt-0.5">
                Midnight AH Core 13.0
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 text-sm font-medium text-purple-200/70">
            {/* Guides Dropdown & Tab */}
            <div className="relative">
              <button 
                id="nav-guides-btn"
                onClick={() => setActiveTab('guides')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'guides'
                    ? 'text-purple-100 font-bold bg-purple-900/70 border border-purple-500/60 shadow-inner shadow-purple-500/30'
                    : 'hover:text-amber-300 hover:bg-purple-900/30'
                }`}
              >
                <span>Guides</span>
                <ChevronDown className="w-3.5 h-3.5 text-purple-300" />
              </button>
            </div>


            {/* Auction Terminal Tab */}
            <button 
              id="nav-auction-btn"
              onClick={() => setActiveTab('auction')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'auction' 
                  ? 'text-purple-100 font-bold bg-purple-900/70 border border-purple-500/60 shadow-inner shadow-purple-500/30' 
                  : 'hover:text-amber-300 hover:bg-purple-900/30'
              }`}
            >
              <span>Auction Terminal</span>
              <ChevronDown className="w-3.5 h-3.5 text-purple-300" />
            </button>

            {/* Carries Tab */}
            <button 
              id="nav-carries-btn"
              onClick={() => setActiveTab('carries')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === 'carries'
                  ? 'text-purple-100 font-bold bg-purple-900/70 border border-purple-500/60 shadow-inner shadow-purple-500/30'
                  : 'hover:text-amber-300 hover:bg-purple-900/30'
              }`}
            >
              <span>Carries</span>
              <ChevronDown className="w-3.5 h-3.5 text-purple-300" />
            </button>

            {/* Live Radar */}
            <button 
              id="nav-radar-btn"
              onClick={() => setActiveTab('radar')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors ${
                activeTab === 'radar' 
                  ? 'text-amber-300 bg-purple-900/40 border border-purple-700/50' 
                  : 'hover:text-amber-300 hover:bg-purple-900/30'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Live Radar</span>
            </button>

            {/* Admin Terminal Tab */}
            <button 
              id="nav-admin-btn"
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'admin'
                  ? 'text-white font-bold bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-950 border border-amber-400/80 shadow-md shadow-amber-500/20'
                  : 'text-amber-300/80 hover:text-amber-300 hover:bg-purple-900/40 border border-purple-800/40'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="font-rajdhani font-bold tracking-wider">ADMIN CORE</span>
              <span className="text-[9px] font-mono font-bold px-1 rounded bg-purple-950 text-purple-300 border border-purple-700/50">v13.0</span>
            </button>
          </nav>
        </div>

        {/* Center: Global Search Bar */}
        <div className="flex-1 max-w-md mx-2 sm:mx-4">
          <div 
            id="global-search-bar"
            onClick={onOpenSearch}
            className="group relative flex items-center w-full cursor-pointer rounded-lg border border-purple-900/60 bg-[#120b22]/80 hover:bg-[#190f30]/90 px-3 py-1.5 text-xs sm:text-sm text-purple-300/60 hover:text-purple-200 transition-all shadow-inner focus-within:border-purple-500 focus-within:ring-1 focus-within:ring-purple-500/40"
          >
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400/70 mr-2 group-hover:text-amber-400 transition-colors" />
            <span className="truncate">Search items, routes, goutes...</span>
            
            <div className="ml-auto hidden sm:flex items-center gap-1 pl-2">
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-purple-950/90 text-purple-300 border border-purple-800/60 rounded">
                ⌘ K
              </kbd>
            </div>
          </div>
        </div>

        {/* Right: Auth & VIP Upgrade Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* VIP Upgrade Button */}
          {onOpenVIP && (
            <button
              id="header-vip-btn"
              onClick={onOpenVIP}
              className="relative group px-3 py-1.5 text-xs font-bold font-cinzel rounded-lg text-amber-300 bg-gradient-to-r from-amber-500/20 via-purple-900/40 to-yellow-500/20 border border-amber-400/60 hover:border-amber-300 hover:shadow-[0_0_12px_rgba(251,191,36,0.35)] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">PRO VIP</span>
              <span className="sm:hidden">VIP</span>
            </button>
          )}

          {userSignedIn ? (
            <button 
              onClick={() => setActiveTab('admin')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-purple-700/60 bg-purple-950/60 text-xs text-purple-200 hover:border-amber-400/60 transition-all cursor-pointer"
            >
              <img 
                src={ASSETS.avatar} 
                alt="Void Avatar" 
                className="w-5 h-5 rounded-full object-cover border border-amber-400"
              />
              <span className="hidden sm:inline font-medium text-amber-300">VoidMaster (Admin)</span>
            </button>
          ) : (
            <button 
              id="sign-in-btn"
              onClick={onOpenSignIn}
              className="relative group px-4 sm:px-5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg text-amber-300 bg-gradient-to-r from-amber-950/40 via-purple-950/50 to-amber-950/40 border border-amber-500/50 hover:border-amber-400 hover:shadow-[0_0_15px_rgba(251,191,36,0.3)] transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <User className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-12 transition-transform" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
