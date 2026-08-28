import React, { useState } from 'react';
import { 
  ScrollText, 
  Coins, 
  DollarSign, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Eye, 
  Copy, 
  Flag, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight, 
  RefreshCw, 
  Sparkles, 
  FileText, 
  Key, 
  Check, 
  Layers, 
  Users, 
  Sword, 
  Shield, 
  HeartHandshake, 
  Calendar, 
  ArrowUpRight, 
  Percent,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS } from '../assets/images';

export type RunContentType = 'M+ (M+10/15/20)' | 'Raid (Normal/Heroica)' | 'Raid (Mítica / GDKP)' | 'Carries PvP (Arena/RBG)';
export type RunAuditStatus = 'COMPLETADO' | 'PENDIENTE' | 'DISPUTADO' | 'REEMBOLSADO';

export interface TeamMember {
  name: string;
  battleTag: string;
  role: 'Tank' | 'Healer' | 'DPS';
  characterClass: 'Death Knight' | 'Demon Hunter' | 'Druid' | 'Evoker' | 'Hunter' | 'Mage' | 'Monk' | 'Paladin' | 'Priest' | 'Rogue' | 'Shaman' | 'Warlock' | 'Warrior';
  payoutGold: number;
  isVip: boolean;
  status: 'Pagado' | 'Pendiente';
}

export interface SettlementRunLog {
  id: string;
  hashId: string;
  timestamp: string;
  formattedDate: string;
  contentType: RunContentType;
  serviceDetail: string;
  dungeonOrRaid: string;
  leaderName: string;
  leaderBattleTag: string;
  realm: string;
  clientBuyer: string;
  grossGold: number;
  feePercent: number;
  platformFeeGold: number;
  netPotGold: number;
  payoutPerBooster: number;
  boosterCount: number;
  status: RunAuditStatus;
  verificationSignature: string;
  partyMembers: TeamMember[];
  disputeNotes?: string;
}

const INITIAL_RUN_LOGS: SettlementRunLog[] = [
  {
    id: 'run-9842',
    hashId: '#RUN-9842',
    timestamp: '2026-08-28T16:10:00Z',
    formattedDate: '28/08/2026 16:10',
    contentType: 'M+ (M+10/15/20)',
    serviceDetail: 'M+15 Cosecha Veloz en Tiempo',
    dungeonOrRaid: 'Criptas de Quel\'Thalas (+15)',
    leaderName: 'VoidLeader',
    leaderBattleTag: 'VoidLeader#1102',
    realm: 'Quel\'Thalas-US',
    clientBuyer: 'GoldBuyerX#1999 (Ragnaros)',
    grossGold: 80000,
    feePercent: 15,
    platformFeeGold: 12000,
    netPotGold: 68000,
    payoutPerBooster: 17000,
    boosterCount: 4,
    status: 'COMPLETADO',
    verificationSignature: '0x8f4b29a17e5d83c41098ef7321ac45d8b76e2109',
    partyMembers: [
      { name: 'VoidLeader', battleTag: 'VoidLeader#1102', role: 'Tank', characterClass: 'Death Knight', payoutGold: 17000, isVip: true, status: 'Pagado' },
      { name: 'HolySun', battleTag: 'HolySun#2231', role: 'Healer', characterClass: 'Priest', payoutGold: 17000, isVip: true, status: 'Pagado' },
      { name: 'ShadowFrost', battleTag: 'Frosty#1402', role: 'DPS', characterClass: 'Mage', payoutGold: 17000, isVip: false, status: 'Pagado' },
      { name: 'AbyssalRage', battleTag: 'Rager#3391', role: 'DPS', characterClass: 'Warrior', payoutGold: 17000, isVip: true, status: 'Pagado' },
    ],
  },
  {
    id: 'run-9841',
    hashId: '#RUN-9841',
    timestamp: '2026-08-28T15:45:00Z',
    formattedDate: '28/08/2026 15:45',
    contentType: 'Raid (Normal/Heroica)',
    serviceDetail: 'Liberación de Silvermoon Heroica 8/8 (AOTC)',
    dungeonOrRaid: 'Silvermoon Core (Heroic)',
    leaderName: 'ArcaneMaster',
    leaderBattleTag: 'ArcaneMaster#1923',
    realm: 'Area52-US',
    clientBuyer: 'VIPGuildCarry#3341',
    grossGold: 650000,
    feePercent: 20,
    platformFeeGold: 130000,
    netPotGold: 520000,
    payoutPerBooster: 52000,
    boosterCount: 10,
    status: 'COMPLETADO',
    verificationSignature: '0x3c99a81e102f94b87201cda789324e908b1a4732',
    partyMembers: [
      { name: 'ArcaneMaster', battleTag: 'ArcaneMaster#1923', role: 'Tank', characterClass: 'Paladin', payoutGold: 52000, isVip: true, status: 'Pagado' },
      { name: 'EluneGrace', battleTag: 'Elune#1145', role: 'Healer', characterClass: 'Druid', payoutGold: 52000, isVip: true, status: 'Pagado' },
      { name: 'VoidWalker', battleTag: 'VWalker#4401', role: 'DPS', characterClass: 'Warlock', payoutGold: 52000, isVip: true, status: 'Pagado' },
      { name: 'FelHunter', battleTag: 'FelH#5521', role: 'DPS', characterClass: 'Demon Hunter', payoutGold: 52000, isVip: false, status: 'Pagado' },
    ],
  },
  {
    id: 'run-9840',
    hashId: '#RUN-9840',
    timestamp: '2026-08-28T14:20:00Z',
    formattedDate: '28/08/2026 14:20',
    contentType: 'Raid (Mítica / GDKP)',
    serviceDetail: 'GDKP Pot Subasta Mítica (Bosses 1-4)',
    dungeonOrRaid: 'Foso Abisal de Azj-Kahet (Mítico)',
    leaderName: 'KaelthasReborn',
    leaderBattleTag: 'Kael#2024',
    realm: 'Illidan-US',
    clientBuyer: 'WhaleInvestor#9090',
    grossGold: 1200000,
    feePercent: 25,
    platformFeeGold: 300000,
    netPotGold: 900000,
    payoutPerBooster: 45000,
    boosterCount: 20,
    status: 'EN REVISIÓN / PENDIENTE' as RunAuditStatus,
    verificationSignature: '0x55aa33ff90124bce8812fec90234a45bc890e123',
    partyMembers: [
      { name: 'KaelthasReborn', battleTag: 'Kael#2024', role: 'Tank', characterClass: 'Death Knight', payoutGold: 45000, isVip: true, status: 'Pendiente' },
      { name: 'MistweaverX', battleTag: 'Mist#3912', role: 'Healer', characterClass: 'Monk', payoutGold: 45000, isVip: false, status: 'Pendiente' },
      { name: 'SinisterBlade', battleTag: 'Sin#1029', role: 'DPS', characterClass: 'Rogue', payoutGold: 45000, isVip: true, status: 'Pendiente' },
    ],
  },
  {
    id: 'run-9839',
    hashId: '#RUN-9839',
    timestamp: '2026-08-28T12:50:00Z',
    formattedDate: '28/08/2026 12:50',
    contentType: 'M+ (M+10/15/20)',
    serviceDetail: 'M+20 Llave Alta en Tiempo + Teletransporte',
    dungeonOrRaid: 'Grim Batol (+20)',
    leaderName: 'ShadowStep',
    leaderBattleTag: 'Step#1337',
    realm: 'Ragnaros-US',
    clientBuyer: 'PveFanatic#8821',
    grossGold: 150000,
    feePercent: 15,
    platformFeeGold: 22500,
    netPotGold: 127500,
    payoutPerBooster: 31875,
    boosterCount: 4,
    status: 'DISPUTADO',
    disputeNotes: 'El booster DPS reportó que el comprador no entregó el 10% restante antes de abrir el cofre.',
    verificationSignature: '0x77ee11bb66224310ff981290bb3459c019283746',
    partyMembers: [
      { name: 'ShadowStep', battleTag: 'Step#1337', role: 'DPS', characterClass: 'Rogue', payoutGold: 31875, isVip: true, status: 'Pendiente' },
      { name: 'ShieldWall', battleTag: 'Shield#7781', role: 'Tank', characterClass: 'Warrior', payoutGold: 31875, isVip: false, status: 'Pendiente' },
      { name: 'RestoNature', battleTag: 'Resto#9901', role: 'Healer', characterClass: 'Druid', payoutGold: 31875, isVip: true, status: 'Pendiente' },
      { name: 'DracoBreath', battleTag: 'Draco#4412', role: 'DPS', characterClass: 'Evoker', payoutGold: 31875, isVip: true, status: 'Pendiente' },
    ],
  },
  {
    id: 'run-9838',
    hashId: '#RUN-9838',
    timestamp: '2026-08-28T10:15:00Z',
    formattedDate: '28/08/2026 10:15',
    contentType: 'Carries PvP (Arena/RBG)',
    serviceDetail: 'Coaching 3v3 a 2400 Rating (Gladiador Boost)',
    dungeonOrRaid: 'Arena de Maldraxxus / Nagrand',
    leaderName: 'GladiatorKing',
    leaderBattleTag: 'GladKing#2109',
    realm: 'Tichondrius-US',
    clientBuyer: 'PvpPug#5501',
    grossGold: 300000,
    feePercent: 10,
    platformFeeGold: 30000,
    netPotGold: 270000,
    payoutPerBooster: 135000,
    boosterCount: 2,
    status: 'COMPLETADO',
    verificationSignature: '0x12bb99cc441098aa762109ffe341098ab9018273',
    partyMembers: [
      { name: 'GladiatorKing', battleTag: 'GladKing#2109', role: 'DPS', characterClass: 'Warrior', payoutGold: 135000, isVip: true, status: 'Pagado' },
      { name: 'PvpPal', battleTag: 'PvpPal#8812', role: 'Healer', characterClass: 'Paladin', payoutGold: 135000, isVip: true, status: 'Pagado' },
    ],
  },
  {
    id: 'run-9837',
    hashId: '#RUN-9837',
    timestamp: '2026-08-27T23:30:00Z',
    formattedDate: '27/08/2026 23:30',
    contentType: 'M+ (M+10/15/20)',
    serviceDetail: 'M+10 Farmeo Rápido de Crestas',
    dungeonOrRaid: 'Ara-Kara (+10)',
    leaderName: 'SpeedRunGod',
    leaderBattleTag: 'SpeedGod#3321',
    realm: 'Quel\'Thalas-US',
    clientBuyer: 'AltsLeveling#1201',
    grossGold: 45000,
    feePercent: 10,
    platformFeeGold: 4500,
    netPotGold: 40500,
    payoutPerBooster: 10125,
    boosterCount: 4,
    status: 'COMPLETADO',
    verificationSignature: '0x99dd44ee11003322ff8877665544332211009988',
    partyMembers: [
      { name: 'SpeedRunGod', battleTag: 'SpeedGod#3321', role: 'Tank', characterClass: 'Demon Hunter', payoutGold: 10125, isVip: true, status: 'Pagado' },
      { name: 'ChainHealer', battleTag: 'Chain#9941', role: 'Healer', characterClass: 'Shaman', payoutGold: 10125, isVip: false, status: 'Pagado' },
      { name: 'WildBeast', battleTag: 'Beast#2289', role: 'DPS', characterClass: 'Hunter', payoutGold: 10125, isVip: true, status: 'Pagado' },
      { name: 'ArcaneBeam', battleTag: 'Beam#7712', role: 'DPS', characterClass: 'Mage', payoutGold: 10125, isVip: false, status: 'Pagado' },
    ],
  },
  {
    id: 'run-9836',
    hashId: '#RUN-9836',
    timestamp: '2026-08-27T20:10:00Z',
    formattedDate: '27/08/2026 20:10',
    contentType: 'Raid (Normal/Heroica)',
    serviceDetail: 'Raid Normal 8/8 Gear Funneling',
    dungeonOrRaid: 'Silvermoon Core (Normal)',
    leaderName: 'VoidLeader',
    leaderBattleTag: 'VoidLeader#1102',
    realm: 'Quel\'Thalas-US',
    clientBuyer: 'CasualAlt#8901',
    grossGold: 220000,
    feePercent: 20,
    platformFeeGold: 44000,
    netPotGold: 176000,
    payoutPerBooster: 17600,
    boosterCount: 10,
    status: 'REEMBOLSADO',
    disputeNotes: 'Caída de servidores de Blizzard impidió terminar el último boss. Reembolsado al cliente 100%.',
    verificationSignature: '0x88ff11ee33229988aa7766554433221100998877',
    partyMembers: [
      { name: 'VoidLeader', battleTag: 'VoidLeader#1102', role: 'Tank', characterClass: 'Death Knight', payoutGold: 0, isVip: true, status: 'Pagado' },
    ],
  },
];

interface AdminSettlementLogsViewProps {
  onNotify: (msg: string) => void;
}

export const AdminSettlementLogsView: React.FC<AdminSettlementLogsViewProps> = ({ onNotify }) => {
  const [runs, setRuns] = useState<SettlementRunLog[]>(INITIAL_RUN_LOGS);

  // Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [contentFilter, setContentFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<string>('all');

  // Pagination
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(15);

  // Detail Modal / Drawer
  const [selectedRun, setSelectedRun] = useState<SettlementRunLog | null>(null);

  // Create Manual Run Modal
  const [isManualModalOpen, setIsManualModalOpen] = useState<boolean>(false);
  const [newRunService, setNewRunService] = useState<string>('M+15 Run en Tiempo');
  const [newRunContent, setNewRunContent] = useState<RunContentType>('M+ (M+10/15/20)');
  const [newRunLeader, setNewRunLeader] = useState<string>('VoidMaster#1337');
  const [newRunRealm, setNewRunRealm] = useState<string>("Quel'Thalas-US");
  const [newRunGrossGold, setNewRunGrossGold] = useState<number>(100000);
  const [newRunFeePercent, setNewRunFeePercent] = useState<number>(15);
  const [newRunBoosters, setNewRunBoosters] = useState<number>(4);
  const [newRunBuyer, setNewRunBuyer] = useState<string>('BuyerCustomer#2024');

  // Filter Logic
  const filteredRuns = runs.filter((run) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      run.hashId.toLowerCase().includes(q) ||
      run.leaderName.toLowerCase().includes(q) ||
      run.leaderBattleTag.toLowerCase().includes(q) ||
      run.realm.toLowerCase().includes(q) ||
      run.serviceDetail.toLowerCase().includes(q) ||
      run.clientBuyer.toLowerCase().includes(q);

    const matchesContent = contentFilter === 'all' || run.contentType === contentFilter;
    const matchesStatus = statusFilter === 'all' || run.status === statusFilter;

    return matchesSearch && matchesContent && matchesStatus;
  });

  const totalRunsCount = 1420; // Global KPI metric
  const paginatedRuns = filteredRuns.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Copy Settlement Macro
  const handleCopyMacro = (run: SettlementRunLog) => {
    const macroLines = [
      `-- Macro de Reparto para ${run.hashId} (${run.serviceDetail})`,
      `-- Pozo Neto: ${run.netPotGold.toLocaleString()} g | Pago Individual: ${run.payoutPerBooster.toLocaleString()} g`,
      ...run.partyMembers.map(m => `/w ${m.name} [WoW Gold Tracker] Tu reparto asignado es de ${m.payoutGold.toLocaleString()}g (ID: ${run.hashId})`),
    ].join('\n');

    navigator.clipboard.writeText(macroLines);
    onNotify(`Macro de reparto copiado al portapapeles para ${run.hashId}`);
  };

  // Toggle Dispute status
  const handleToggleDispute = (runId: string) => {
    setRuns(runs.map(r => {
      if (r.id === runId) {
        const nextStatus: RunAuditStatus = r.status === 'DISPUTADO' ? 'COMPLETADO' : 'DISPUTADO';
        onNotify(`Estado de auditoría de ${r.hashId} cambiado a ${nextStatus}`);
        return {
          ...r,
          status: nextStatus,
          disputeNotes: nextStatus === 'DISPUTADO' ? 'Marcado manualmente para revisión del staff.' : undefined
        };
      }
      return r;
    }));
  };

  // Handle Create Manual Run
  const handleCreateManualRun = () => {
    if (!newRunService.trim()) {
      onNotify('Por favor ingresa los detalles del servicio');
      return;
    }

    const platformFee = Math.round((newRunGrossGold * newRunFeePercent) / 100);
    const netPot = newRunGrossGold - platformFee;
    const payout = newRunBoosters > 0 ? Math.round(netPot / newRunBoosters) : 0;
    const newHash = `#RUN-${Math.floor(1000 + Math.random() * 9000)}`;

    const newLog: SettlementRunLog = {
      id: `run-${Date.now()}`,
      hashId: newHash,
      timestamp: new Date().toISOString(),
      formattedDate: 'Hoy, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      contentType: newRunContent,
      serviceDetail: newRunService,
      dungeonOrRaid: 'Servicio Manual Registrado',
      leaderName: newRunLeader.split('#')[0] || 'Leader',
      leaderBattleTag: newRunLeader,
      realm: newRunRealm,
      clientBuyer: newRunBuyer,
      grossGold: newRunGrossGold,
      feePercent: newRunFeePercent,
      platformFeeGold: platformFee,
      netPotGold: netPot,
      payoutPerBooster: payout,
      boosterCount: newRunBoosters,
      status: 'COMPLETADO',
      verificationSignature: `0x${Math.random().toString(16).substring(2)}${Math.random().toString(16).substring(2)}`,
      partyMembers: Array.from({ length: newRunBoosters }).map((_, i) => ({
        name: i === 0 ? newRunLeader.split('#')[0] : `Booster_${i + 1}`,
        battleTag: i === 0 ? newRunLeader : `Player${i + 1}#100${i}`,
        role: i === 0 ? 'Tank' : (i === 1 ? 'Healer' : 'DPS'),
        characterClass: i === 0 ? 'Death Knight' : (i === 1 ? 'Priest' : 'Mage'),
        payoutGold: payout,
        isVip: true,
        status: 'Pagado'
      }))
    };

    setRuns([newLog, ...runs]);
    setIsManualModalOpen(false);
    onNotify(`Run manual ${newHash} registrada exitosamente.`);
  };

  // Export to CSV / JSON
  const handleExportData = (type: 'csv' | 'json') => {
    if (type === 'json') {
      const dataStr = JSON.stringify(runs, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `settlement-audit-logs-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      onNotify('Archivo JSON de auditoría exportado correctamente');
    } else {
      const headers = ['ID', 'Fecha', 'Contenido', 'Servicio', 'Líder', 'Reino', 'Oro Bruto', 'Comision (%)', 'Retencion Plataforma', 'Neto Pot', 'Pago Individual', 'Estado'];
      const rows = runs.map(r => [
        r.hashId,
        r.formattedDate,
        r.contentType,
        `"${r.serviceDetail}"`,
        r.leaderBattleTag,
        r.realm,
        r.grossGold,
        r.feePercent,
        r.platformFeeGold,
        r.netPotGold,
        r.payoutPerBooster,
        r.status
      ]);
      const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `settlement-audit-logs-${Date.now()}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      onNotify('Archivo CSV de auditoría exportado correctamente');
    }
  };

  // Class Color Helper
  const getClassColor = (cClass: string) => {
    switch (cClass) {
      case 'Death Knight': return 'text-[#C41E3A]';
      case 'Demon Hunter': return 'text-[#A330C9]';
      case 'Druid': return 'text-[#FF7C0A]';
      case 'Evoker': return 'text-[#33937F]';
      case 'Hunter': return 'text-[#AAD372]';
      case 'Mage': return 'text-[#3FC7EB]';
      case 'Monk': return 'text-[#00FF98]';
      case 'Paladin': return 'text-[#F48CBA]';
      case 'Priest': return 'text-[#FFFFFF]';
      case 'Rogue': return 'text-[#FFF468]';
      case 'Shaman': return 'text-[#0070DD]';
      case 'Warlock': return 'text-[#8788EE]';
      case 'Warrior': return 'text-[#C69B6D]';
      default: return 'text-purple-300';
    }
  };

  return (
    <div className="w-full space-y-5 font-sans animate-in fade-in duration-300">
      
      {/* =========================================================================
          1. ENCABEZADO DE LA SECCIÓN (SECTION HEADER)
          ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-cinzel text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
              Auditoría & Logs de Repartos de Oro
            </h2>
            <span className="text-[10px] font-mono font-bold text-cyan-300 px-2 py-0.5 rounded-full bg-cyan-950/70 border border-cyan-500/40 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-cyan-400" />
              <span>Audit Ledger 13.0</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-purple-300/80 font-rajdhani font-semibold mt-0.5">
            Historial de transacciones de Míticas+, Raids, verificación de comisiones y firmas de pago.
          </p>
        </div>

        {/* Botones de Acción a la derecha */}
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* Exportar CSV/JSON */}
          <div className="flex items-center rounded-xl bg-purple-950/80 border border-purple-800/60 p-1">
            <button
              onClick={() => handleExportData('csv')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-purple-200 hover:text-white hover:bg-purple-900 transition-colors flex items-center gap-1 cursor-pointer"
              title="Exportar archivo CSV"
            >
              <Download className="w-3.5 h-3.5 text-purple-400" />
              <span>CSV</span>
            </button>
            <span className="text-purple-700">|</span>
            <button
              onClick={() => handleExportData('json')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-purple-200 hover:text-white hover:bg-purple-900 transition-colors flex items-center gap-1 cursor-pointer"
              title="Exportar archivo JSON"
            >
              <FileText className="w-3.5 h-3.5 text-purple-400" />
              <span>JSON</span>
            </button>
          </div>

          {/* + Registrar Run Manual (Dorado) */}
          <motion.button
            id="admin-create-manual-run-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsManualModalOpen(true)}
            className="px-4 py-2.5 rounded-xl font-cinzel font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4 text-black stroke-[3]" />
            <span>+ Registrar Run Manual</span>
          </motion.button>

        </div>
      </div>

      {/* =========================================================================
          2. TARJETAS DE RESUMEN FINANCIERO (TOP KPIS GRID)
          ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        
        {/* KPI 1: Volumen Total Procesado */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-amber-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Volumen Total Procesado
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Coins className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-black text-amber-400 gold-text-glow flex items-center gap-2">
              <span>48.2M</span>
              <span className="text-sm font-mono font-bold text-amber-300">Gold</span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <span>+3.4M esta semana</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 w-[88%]" />
          </div>
        </div>

        {/* KPI 2: Comisión de Plataforma Recaudada */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-emerald-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Comisión Plataforma Recaudada
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Percent className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-black text-emerald-300 flex items-center gap-2">
              <span>6.8M</span>
              <span className="text-sm font-mono font-bold text-amber-400">Gold</span>
            </div>
            <div className="text-[11px] font-mono text-purple-300/80 font-medium mt-0.5">
              14.1% Tasa Retención Efectiva
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-[74%]" />
          </div>
        </div>

        {/* KPI 3: Total de Runs Auditadas */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-purple-600/70 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Total de Runs Auditadas
            </span>
            <div className="w-8 h-8 rounded-lg bg-purple-900/60 border border-purple-700/50 flex items-center justify-center text-purple-300">
              <ScrollText className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-black text-white">
              1,420 Runs
            </div>
            <div className="text-[11px] font-mono text-purple-300/80 font-medium mt-0.5">
              1,120 M+ • 240 Raids • 60 PvP
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 w-[95%]" />
          </div>
        </div>

        {/* KPI 4: Tasa de Disputas / Errores */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-emerald-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Tasa de Disputas / Errores
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-black text-emerald-400 flex items-center gap-2">
              <span>0.2%</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-rajdhani font-bold border border-emerald-500/30">
                Bajo Control
              </span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <CheckCircle className="w-3 h-3 text-emerald-400" />
              <span>3 disputas abiertas</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-300 w-[98%]" />
          </div>
        </div>

      </div>

      {/* =========================================================================
          3. BARRA DE CONTROL, FILTROS & BÚSQUEDA
          ========================================================================= */}
      <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 p-3.5 sm:p-4 shadow-xl backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-3">
        
        {/* Input de Búsqueda */}
        <div className="relative w-full lg:w-96">
          <Search className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por ID de Run, Líder, Booster o Reino..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-purple-950/70 border border-purple-800/60 text-xs sm:text-sm text-white placeholder-purple-400/60 focus:outline-none focus:border-amber-400 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-white text-xs"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dropdowns Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end text-xs">
          
          {/* Filtro por Tipo de Contenido */}
          <div className="flex items-center gap-1.5 bg-purple-950/70 border border-purple-800/60 rounded-xl px-2.5 py-1.5">
            <Filter className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={contentFilter}
              onChange={(e) => setContentFilter(e.target.value)}
              className="bg-transparent text-purple-200 focus:outline-none cursor-pointer font-medium"
            >
              <option value="all" className="bg-[#0e071e] text-white">Todos los Contenidos</option>
              <option value="M+ (M+10/15/20)" className="bg-[#0e071e] text-cyan-300">Míticas+ (M+10/15/20)</option>
              <option value="Raid (Normal/Heroica)" className="bg-[#0e071e] text-purple-300">Raid (Normal/Heroica)</option>
              <option value="Raid (Mítica / GDKP)" className="bg-[#0e071e] text-amber-300">Raid (Mítica / GDKP)</option>
              <option value="Carries PvP (Arena/RBG)" className="bg-[#0e071e] text-rose-300">Carries PvP</option>
            </select>
          </div>

          {/* Filtro por Estado de Auditoría */}
          <div className="flex items-center gap-1.5 bg-purple-950/70 border border-purple-800/60 rounded-xl px-2.5 py-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-purple-200 focus:outline-none cursor-pointer font-medium"
            >
              <option value="all" className="bg-[#0e071e] text-white">Todos los Estados</option>
              <option value="COMPLETADO" className="bg-[#0e071e] text-emerald-400">Completado & Pagado</option>
              <option value="EN REVISIÓN / PENDIENTE" className="bg-[#0e071e] text-amber-400">En Revisión / Pendiente</option>
              <option value="DISPUTADO" className="bg-[#0e071e] text-rose-400">Disputado</option>
              <option value="REEMBOLSADO" className="bg-[#0e071e] text-slate-400">Reembolsado</option>
            </select>
          </div>

          {/* Rango de Fechas */}
          <div className="flex items-center gap-1.5 bg-purple-950/70 border border-purple-800/60 rounded-xl px-2.5 py-1.5">
            <Calendar className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-transparent text-purple-200 focus:outline-none cursor-pointer font-medium"
            >
              <option value="all" className="bg-[#0e071e] text-white">Todo el Historial</option>
              <option value="today" className="bg-[#0e071e] text-white">Hoy</option>
              <option value="week" className="bg-[#0e071e] text-white">Últimos 7 días</option>
              <option value="month" className="bg-[#0e071e] text-white">Este mes</option>
            </select>
          </div>

          {/* Reset Filters */}
          <button
            onClick={() => {
              setSearchQuery('');
              setContentFilter('all');
              setStatusFilter('all');
              setDateRange('all');
              onNotify('Filtros de auditoría restablecidos');
            }}
            className="p-2 rounded-xl bg-purple-950/70 hover:bg-purple-900 border border-purple-800/60 text-purple-300 hover:text-white transition-colors cursor-pointer"
            title="Restablecer filtros"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>

      {/* =========================================================================
          4. TABLA PRINCIPAL DE LOGS & AUDIT (AUDITORÍA DE TRANSACCIONES)
          ========================================================================= */}
      <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 shadow-2xl backdrop-blur-xl overflow-hidden">
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            
            {/* Table Header */}
            <thead>
              <tr className="bg-purple-950/80 border-b border-purple-800/60 text-[10px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
                <th className="px-4 py-3.5">ID / Timestamp</th>
                <th className="px-4 py-3.5">Servicio / Contenido</th>
                <th className="px-4 py-3.5">Líder / Cadena</th>
                <th className="px-4 py-3.5">Oro Bruto Cobrado</th>
                <th className="px-4 py-3.5">Comisión Aplicada</th>
                <th className="px-4 py-3.5">Neto / Booster</th>
                <th className="px-4 py-3.5">Estado</th>
                <th className="px-4 py-3.5 text-right">Acciones / Auditoría</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-purple-900/40">
              {paginatedRuns.map((run) => {
                const isCompleted = run.status === 'COMPLETADO';
                const isPending = run.status === 'EN REVISIÓN / PENDIENTE';
                const isDisputed = run.status === 'DISPUTADO';
                const isRefunded = run.status === 'REEMBOLSADO';

                return (
                  <tr 
                    key={run.id} 
                    className="hover:bg-purple-900/20 transition-colors group"
                  >
                    
                    {/* 1. ID / Timestamp */}
                    <td className="px-4 py-3">
                      <div>
                        <button
                          onClick={() => setSelectedRun(run)}
                          className="font-mono font-bold text-cyan-300 hover:text-amber-300 transition-colors text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <span>{run.hashId}</span>
                          <ArrowUpRight className="w-3 h-3 text-cyan-400 opacity-70" />
                        </button>
                        <div className="text-[10px] font-mono text-purple-300/70 flex items-center gap-1 mt-0.5">
                          <Clock className="w-2.5 h-2.5 text-purple-400" />
                          <span>{run.formattedDate}</span>
                        </div>
                      </div>
                    </td>

                    {/* 2. Servicio / Contenido */}
                    <td className="px-4 py-3">
                      <div className="space-y-0.5">
                        <div className="font-bold text-white text-xs truncate max-w-[220px]">
                          {run.serviceDetail}
                        </div>
                        <div className="flex items-center gap-1 text-[10px] font-mono text-purple-300/80">
                          <span className="px-1.5 py-0.2 rounded bg-purple-900/60 border border-purple-700/50 text-purple-200">
                            {run.contentType.split(' ')[0]}
                          </span>
                          <span className="truncate max-w-[140px] text-purple-400">{run.dungeonOrRaid}</span>
                        </div>
                      </div>
                    </td>

                    {/* 3. Líder de Grupo / Cadena */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-purple-950 border border-purple-700/60 flex items-center justify-center text-purple-300 text-[11px] font-bold shrink-0">
                          {run.leaderName[0]}
                        </div>
                        <div>
                          <div className="font-semibold text-purple-100 font-mono text-xs">
                            {run.leaderBattleTag}
                          </div>
                          <div className="text-[10px] font-mono text-purple-400">
                            {run.realm}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* 4. Oro Bruto Cobrado */}
                    <td className="px-4 py-3">
                      <div className="font-mono font-bold text-amber-400 gold-text-glow text-xs sm:text-sm">
                        {run.grossGold.toLocaleString()} g
                      </div>
                      <div className="text-[9px] font-mono text-purple-400 truncate max-w-[120px]">
                        Comprador: {run.clientBuyer.split('#')[0]}
                      </div>
                    </td>

                    {/* 5. Comisión Aplicada */}
                    <td className="px-4 py-3">
                      <div className="space-y-0.5 font-mono">
                        <div className="text-purple-200 font-semibold text-xs">
                          {run.feePercent}% <span className="text-amber-300/90 font-normal">({run.platformFeeGold.toLocaleString()} g)</span>
                        </div>
                        <div className="text-[9px] text-emerald-400/90">
                          Neto: {run.netPotGold.toLocaleString()} g
                        </div>
                      </div>
                    </td>

                    {/* 6. Neto / Booster */}
                    <td className="px-4 py-3">
                      <div className="font-mono font-bold text-cyan-300 text-xs sm:text-sm">
                        {run.payoutPerBooster.toLocaleString()} g
                      </div>
                      <div className="text-[9px] font-mono text-purple-300/80">
                        {run.boosterCount} boosters ({run.boosterCount === 4 ? 'M+ Team' : `${run.boosterCount} Core`})
                      </div>
                    </td>

                    {/* 7. Estado */}
                    <td className="px-4 py-3">
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-inner">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>COMPLETADO</span>
                        </span>
                      )}
                      {isPending && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40">
                          <Clock className="w-3 h-3 text-amber-400" />
                          <span>PENDIENTE</span>
                        </span>
                      )}
                      {isDisputed && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/40">
                          <AlertTriangle className="w-3 h-3 text-rose-400" />
                          <span>DISPUTADO</span>
                        </span>
                      )}
                      {isRefunded && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                          <span>REEMBOLSADO</span>
                        </span>
                      )}
                    </td>

                    {/* 8. Acciones / Auditoría */}
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        
                        {/* Ver Desglose */}
                        <button
                          onClick={() => setSelectedRun(run)}
                          className="p-1.5 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-800/50 text-purple-300 hover:text-white transition-colors cursor-pointer"
                          title="Ver Desglose Completo & Auditoría"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {/* Copiar Macro */}
                        <button
                          onClick={() => handleCopyMacro(run)}
                          className="p-1.5 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-800/50 text-purple-300 hover:text-amber-300 transition-colors cursor-pointer"
                          title="Copiar Macro de Pago / Reparto"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>

                        {/* Flag / Disputa */}
                        <button
                          onClick={() => handleToggleDispute(run.id)}
                          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                            isDisputed
                              ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 hover:bg-rose-500/30'
                              : 'bg-purple-950/60 border-purple-800/50 text-purple-400 hover:text-rose-400'
                          }`}
                          title={isDisputed ? 'Desmarcar Disputa' : 'Marcar Error / Disputa'}
                        >
                          <Flag className="w-3.5 h-3.5" />
                        </button>

                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>

        {/* =========================================================================
            6. PAGINACIÓN INFERIOR
            ========================================================================= */}
        <div className="p-4 border-t border-purple-800/60 bg-[#0c061a] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-purple-300/80 font-rajdhani">
          
          <div className="flex items-center gap-2">
            <span>
              Mostrando <strong className="text-white font-mono">1-{paginatedRuns.length}</strong> de <strong className="text-white font-mono">{totalRunsCount}</strong> transacciones auditadas
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(1)}
              className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-800/50 text-purple-300 hover:text-white transition-colors disabled:opacity-40 cursor-pointer"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-800/50 text-purple-300 hover:text-white transition-colors disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <span className="px-3 py-1 rounded-lg bg-purple-900/90 border border-purple-600/60 text-white font-mono font-bold text-xs">
              {currentPage} of {Math.ceil(totalRunsCount / itemsPerPage)}
            </span>

            <button 
              disabled={currentPage >= Math.ceil(totalRunsCount / itemsPerPage)}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-800/50 text-purple-300 hover:text-white transition-colors disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button 
              disabled={currentPage >= Math.ceil(totalRunsCount / itemsPerPage)}
              onClick={() => setCurrentPage(Math.ceil(totalRunsCount / itemsPerPage))}
              className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-800/50 text-purple-300 hover:text-white transition-colors disabled:opacity-40 cursor-pointer"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span>Mostrar:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="bg-purple-950 border border-purple-800/60 text-purple-200 rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
            >
              <option value={15}>15 por pág.</option>
              <option value={30}>30 por pág.</option>
              <option value={50}>50 por pág.</option>
            </select>
          </div>

        </div>

      </div>

      {/* =========================================================================
          5. MODAL DE DETALLE DE TRANSACCIÓN (RUN AUDIT DRAWER)
          ========================================================================= */}
      <AnimatePresence>
        {selectedRun && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-3xl max-h-[90vh] bg-[#0c061a] border border-purple-700/80 rounded-2xl p-5 sm:p-6 shadow-2xl overflow-y-auto space-y-5"
            >
              
              {/* Header Modal */}
              <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-mono font-bold text-xs">
                    #
                  </div>
                  <div>
                    <h3 className="font-cinzel text-base sm:text-lg font-bold text-white flex items-center gap-2">
                      <span>Auditoría de Run: {selectedRun.hashId}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                        selectedRun.status === 'COMPLETADO' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                        selectedRun.status === 'DISPUTADO' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                        'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      }`}>
                        {selectedRun.status}
                      </span>
                    </h3>
                    <p className="text-xs text-purple-300/70 font-mono">
                      Registrado el {selectedRun.formattedDate} • Servidor: {selectedRun.realm}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedRun(null)}
                  className="p-1.5 rounded-lg bg-purple-950 text-purple-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Informacion General y Desglose Financiero */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                
                <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-800/50 space-y-1">
                  <span className="text-purple-300/70 font-rajdhani uppercase text-[10px]">Oro Bruto Cobrado</span>
                  <div className="font-mono font-black text-amber-400 gold-text-glow text-lg">
                    {selectedRun.grossGold.toLocaleString()} g
                  </div>
                  <span className="text-[10px] text-purple-400 font-mono">Cliente: {selectedRun.clientBuyer}</span>
                </div>

                <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-800/50 space-y-1">
                  <span className="text-purple-300/70 font-rajdhani uppercase text-[10px]">Retención de Plataforma ({selectedRun.feePercent}%)</span>
                  <div className="font-mono font-black text-amber-300 text-lg">
                    {selectedRun.platformFeeGold.toLocaleString()} g
                  </div>
                  <span className="text-[10px] text-emerald-400 font-mono">Pozo Neto: {selectedRun.netPotGold.toLocaleString()} g</span>
                </div>

                <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/40 space-y-1">
                  <span className="text-cyan-300/80 font-rajdhani uppercase text-[10px]">Pago por Booster ({selectedRun.boosterCount} integrantes)</span>
                  <div className="font-mono font-black text-cyan-300 text-lg">
                    {selectedRun.payoutPerBooster.toLocaleString()} g
                  </div>
                  <span className="text-[10px] text-cyan-400 font-mono">100% verificado</span>
                </div>

              </div>

              {/* Dispute Alert if any */}
              {selectedRun.disputeNotes && (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800/60 text-xs flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-rose-300 block font-rajdhani font-bold">Nota de Disputa / Auditoría:</strong>
                    <p className="text-rose-200/90 text-[11px] font-mono mt-0.5">{selectedRun.disputeNotes}</p>
                  </div>
                </div>
              )}

              {/* Lista del Party / Team */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-cinzel text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    <span>Desglose de Boosters & Reparto Individual</span>
                  </h4>
                  <span className="text-[11px] font-mono text-purple-300">
                    Total Party: {selectedRun.partyMembers.length}
                  </span>
                </div>

                <div className="border border-purple-800/60 rounded-xl overflow-hidden bg-purple-950/40">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-purple-950/80 border-b border-purple-800/60 text-[10px] font-mono text-purple-300">
                        <th className="px-3 py-2">Jugador / BattleTag</th>
                        <th className="px-3 py-2">Clase / Rol</th>
                        <th className="px-3 py-2">Monto Asignado</th>
                        <th className="px-3 py-2">Membresía</th>
                        <th className="px-3 py-2 text-right">Estado de Pago</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-900/40">
                      {selectedRun.partyMembers.map((member, idx) => (
                        <tr key={idx} className="hover:bg-purple-900/20">
                          
                          <td className="px-3 py-2.5">
                            <div className="font-bold text-white font-mono">{member.name}</div>
                            <div className="text-[10px] text-purple-400 font-mono">{member.battleTag}</div>
                          </td>

                          <td className="px-3 py-2.5">
                            <div className={`font-semibold font-mono ${getClassColor(member.characterClass)}`}>
                              {member.characterClass}
                            </div>
                            <div className="text-[10px] text-purple-300/70 font-mono">
                              Rol: {member.role}
                            </div>
                          </td>

                          <td className="px-3 py-2.5 font-mono font-bold text-amber-400">
                            {member.payoutGold.toLocaleString()} g
                          </td>

                          <td className="px-3 py-2.5">
                            {member.isVip ? (
                              <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[9px] font-mono font-bold">
                                VIP Pass
                              </span>
                            ) : (
                              <span className="text-slate-400 text-[10px] font-mono">Free Tier</span>
                            )}
                          </td>

                          <td className="px-3 py-2.5 text-right font-mono">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              member.status === 'Pagado' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                            }`}>
                              {member.status}
                            </span>
                          </td>

                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Firma Criptográfica de Verificación */}
              <div className="p-3 rounded-xl bg-purple-950/80 border border-purple-800/60 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-purple-300 font-rajdhani font-bold">
                    <Key className="w-3.5 h-3.5 text-amber-400" />
                    <span>Firma Criptográfica SHA256 (Integridad Garantizada)</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/70 px-2 py-0.5 rounded border border-emerald-500/30">
                    VERIFIED
                  </span>
                </div>
                <div className="p-2 rounded bg-black/60 border border-purple-900/60 font-mono text-[11px] text-purple-200 select-all break-all">
                  {selectedRun.verificationSignature}
                </div>
              </div>

              {/* Footer Modal Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-purple-800/60">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyMacro(selectedRun)}
                    className="px-3 py-2 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-800/60 text-purple-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar Macro In-Game</span>
                  </button>

                  <button
                    onClick={() => {
                      onNotify(`Recibo oficial de ${selectedRun.hashId} descargado`);
                    }}
                    className="px-3 py-2 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-800/60 text-purple-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar Recibo (PDF)</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onNotify(`Comisiones recalculadas con éxito para ${selectedRun.hashId}`);
                      setSelectedRun(null);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-purple-900 hover:bg-purple-800 border border-purple-700/60 text-purple-200 hover:text-white text-xs font-semibold cursor-pointer"
                  >
                    Re-calcular Comisiones
                  </button>

                  <button
                    onClick={() => setSelectedRun(null)}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs cursor-pointer shadow-lg shadow-amber-500/20"
                  >
                    Cerrar Detalle
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL: + REGISTRAR RUN MANUAL
          ========================================================================= */}
      <AnimatePresence>
        {isManualModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-xl max-h-[90vh] bg-[#0c061a] border border-purple-700/80 rounded-2xl p-5 sm:p-6 shadow-2xl overflow-y-auto space-y-4"
            >
              
              {/* Header Modal */}
              <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                    <Plus className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-base font-bold text-white">
                      Registrar Run de Oro Manual
                    </h3>
                    <p className="text-xs text-purple-300/70 font-rajdhani">
                      Cálculo de retención e integración directa en el Ledger.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsManualModalOpen(false)}
                  className="p-1.5 rounded-lg bg-purple-950 text-purple-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Content */}
              <div className="space-y-3 text-xs">
                
                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                    Servicio / Descripción de la Run *
                  </label>
                  <input
                    type="text"
                    value={newRunService}
                    onChange={(e) => setNewRunService(e.target.value)}
                    placeholder="Ej. M+15 Grim Batol en Tiempo"
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Categoría de Contenido
                    </label>
                    <select
                      value={newRunContent}
                      onChange={(e) => setNewRunContent(e.target.value as RunContentType)}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value="M+ (M+10/15/20)">M+ (M+10/15/20)</option>
                      <option value="Raid (Normal/Heroica)">Raid (Normal/Heroica)</option>
                      <option value="Raid (Mítica / GDKP)">Raid (Mítica / GDKP)</option>
                      <option value="Carries PvP (Arena/RBG)">Carries PvP (Arena/RBG)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Líder de Grupo (BattleTag) *
                    </label>
                    <input
                      type="text"
                      value={newRunLeader}
                      onChange={(e) => setNewRunLeader(e.target.value)}
                      placeholder="Ej. VoidMaster#1337"
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white font-mono focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Reino / Server
                    </label>
                    <input
                      type="text"
                      value={newRunRealm}
                      onChange={(e) => setNewRunRealm(e.target.value)}
                      placeholder="Quel'Thalas-US"
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Cliente Comprador (Opcional)
                    </label>
                    <input
                      type="text"
                      value={newRunBuyer}
                      onChange={(e) => setNewRunBuyer(e.target.value)}
                      placeholder="BuyerCustomer#2024"
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Oro Bruto (g) *
                    </label>
                    <input
                      type="number"
                      step={5000}
                      value={newRunGrossGold}
                      onChange={(e) => setNewRunGrossGold(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-amber-400 font-mono font-bold focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Comisión (%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={50}
                      value={newRunFeePercent}
                      onChange={(e) => setNewRunFeePercent(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white font-mono focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      N° Boosters
                    </label>
                    <select
                      value={newRunBoosters}
                      onChange={(e) => setNewRunBoosters(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value={1}>1 (Solo)</option>
                      <option value={2}>2 (Duo PvP)</option>
                      <option value={4}>4 (M+ Core)</option>
                      <option value={10}>10 (Raid Heroic)</option>
                      <option value={20}>20 (Mythic Raid)</option>
                    </select>
                  </div>
                </div>

                {/* Previsualización del reparto */}
                <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-800/60 flex items-center justify-between font-mono text-xs">
                  <div>
                    <span className="text-purple-300 block text-[10px]">Retención Plataforma:</span>
                    <span className="font-bold text-amber-300">
                      {Math.round((newRunGrossGold * newRunFeePercent) / 100).toLocaleString()} g
                    </span>
                  </div>
                  <div>
                    <span className="text-purple-300 block text-[10px]">Pozo Neto:</span>
                    <span className="font-bold text-emerald-400">
                      {(newRunGrossGold - Math.round((newRunGrossGold * newRunFeePercent) / 100)).toLocaleString()} g
                    </span>
                  </div>
                  <div>
                    <span className="text-purple-300 block text-[10px]">Pago x Booster:</span>
                    <span className="font-bold text-cyan-300">
                      {newRunBoosters > 0 ? Math.round((newRunGrossGold - Math.round((newRunGrossGold * newRunFeePercent) / 100)) / newRunBoosters).toLocaleString() : 0} g
                    </span>
                  </div>
                </div>

              </div>

              {/* Botones */}
              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-purple-800/60">
                <button
                  onClick={() => setIsManualModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-800/60 text-purple-300 hover:text-white text-xs font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleCreateManualRun}
                  className="px-4 py-2 rounded-xl font-cinzel font-bold text-xs text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 text-black shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  Registrar Run en Ledger
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
