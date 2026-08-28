import React, { useState } from 'react';
import { 
  Users, 
  Crown, 
  Shield, 
  ShieldAlert, 
  Search, 
  Filter, 
  ArrowUpDown, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  Ban, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Bell, 
  ExternalLink, 
  X, 
  Check, 
  Calendar, 
  MessageSquare, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight,
  UserPlus,
  RefreshCw,
  Zap,
  Activity,
  History,
  FileText,
  Lock,
  Unlock,
  Coins
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS } from '../assets/images';

export type UserRole = 'Free' | 'VIP' | 'Moderator' | 'Admin';
export type UserStatus = 'Activo' | 'Suspendido' | 'Pendiente de Pago';

export interface AdminUser {
  id: string;
  name: string;
  battleTag: string;
  email: string;
  avatar: string;
  role: UserRole;
  status: UserStatus;
  subscriptionPlan: string;
  subscriptionExpiry: string;
  activeAlerts: string;
  maxAlerts: number;
  currentAlerts: number;
  lastActive: string;
  registeredDate: string;
  totalGoldTracked: string;
  staffNotes: string;
  recentLogs: { id: string; time: string; action: string }[];
}

const INITIAL_USERS: AdminUser[] = [
  {
    id: 'usr-1337',
    name: 'VoidMaster',
    battleTag: 'VoidMaster#1337',
    email: 'voidmaster@azeroth.gg',
    avatar: ASSETS.avatar,
    role: 'Admin',
    status: 'Activo',
    subscriptionPlan: 'Acceso Vitalicio (Core Staff)',
    subscriptionExpiry: 'Ilimitada',
    activeAlerts: '15/15 Alertas',
    maxAlerts: 15,
    currentAlerts: 15,
    lastActive: 'En línea ahora',
    registeredDate: '12 Ene 2025',
    totalGoldTracked: '14.2M Gold',
    staffNotes: 'Superadministrador principal y mantenedor de rutas 13.0',
    recentLogs: [
      { id: 'ul-1', time: 'Hace 5m', action: 'Actualizó comisiones M+ al 15%' },
      { id: 'ul-2', time: 'Hace 22m', action: 'Publicó nueva guía: Minería en Azj-Kahet' },
      { id: 'ul-3', time: 'Ayer 21:10', action: 'Aprobó 4 solicitudes VIP' },
    ],
  },
  {
    id: 'usr-2024',
    name: 'AlleriaFan',
    battleTag: 'AlleriaFan#2024',
    email: 'alleria.silvermoon@gmail.com',
    avatar: ASSETS.hero,
    role: 'VIP',
    status: 'Activo',
    subscriptionPlan: 'Plan Anual Mítico (VIP)',
    subscriptionExpiry: '24 Oct 2026',
    activeAlerts: '5/5 Alertas',
    maxAlerts: 5,
    currentAlerts: 5,
    lastActive: 'Hace 12 min',
    registeredDate: '04 Mar 2025',
    totalGoldTracked: '6.8M Gold',
    staffNotes: 'Miembro VIP verificado. Alto volumen en subastas de hierbas.',
    recentLogs: [
      { id: 'ul-4', time: 'Hace 12m', action: 'Disparó alerta de mercado: [Loto Arcano < 130g]' },
      { id: 'ul-5', time: 'Hace 1h', action: 'Calculó reparto de Raid Heroica (140,000g)' },
      { id: 'ul-6', time: 'Ayer 15:40', action: 'Descargó export CSV de transacciones AH' },
    ],
  },
  {
    id: 'usr-1199',
    name: 'KaelThas',
    battleTag: 'KaelThas#1199',
    email: 'sunstrider.magister@proton.me',
    avatar: ASSETS.avatar,
    role: 'Moderator',
    status: 'Activo',
    subscriptionPlan: 'Staff Moderator Pass',
    subscriptionExpiry: '15 Dic 2026',
    activeAlerts: '10/10 Alertas',
    maxAlerts: 10,
    currentAlerts: 8,
    lastActive: 'Hace 45 min',
    registeredDate: '20 Feb 2025',
    totalGoldTracked: '3.1M Gold',
    staffNotes: 'Moderador asignado a la revisión de rutas de recolección de QuelThalas.',
    recentLogs: [
      { id: 'ul-7', time: 'Hace 45m', action: 'Validó reporte de ruta con spawn alterado' },
      { id: 'ul-8', time: 'Hace 3h', action: 'Silenció usuario por spam en Discord AH' },
    ],
  },
  {
    id: 'usr-2088',
    name: 'GoldGoblins',
    battleTag: 'GoldGoblins#2088',
    email: 'goblins.trade@undermine.org',
    avatar: ASSETS.goldChest,
    role: 'VIP',
    status: 'Activo',
    subscriptionPlan: 'Plan Mensual Oro (VIP)',
    subscriptionExpiry: '14 Sep 2026',
    activeAlerts: '5/5 Alertas',
    maxAlerts: 5,
    currentAlerts: 4,
    lastActive: 'Hace 2 horas',
    registeredDate: '10 Jun 2025',
    totalGoldTracked: '9.4M Gold',
    staffNotes: 'Comerciante mayorista cross-realm. Excelente historial de pagos.',
    recentLogs: [
      { id: 'ul-9', time: 'Hace 2h', action: 'Sincronizó 42 transacciones de subasta' },
      { id: 'ul-10', time: 'Hace 6h', action: 'Añadió webhook de Telegram de alertas de gemas' },
    ],
  },
  {
    id: 'usr-1901',
    name: 'ShadowPriest',
    battleTag: 'ShadowPriest#1901',
    email: 'shadow.priest@azeroth.com',
    avatar: ASSETS.hero,
    role: 'Free',
    status: 'Activo',
    subscriptionPlan: 'Sin Plan (Free)',
    subscriptionExpiry: 'Sin suscripción',
    activeAlerts: '1/2 Alertas',
    maxAlerts: 2,
    currentAlerts: 1,
    lastActive: 'Ayer 18:40',
    registeredDate: '15 Jul 2025',
    totalGoldTracked: '420k Gold',
    staffNotes: 'Usuario gratuito activo. Ha guardado 3 rutas de herboristería.',
    recentLogs: [
      { id: 'ul-11', time: 'Ayer 18:40', action: 'Guardó ruta: Cosecha Veloz QuelThalas' },
      { id: 'ul-12', time: 'Ayer 18:15', action: 'Calculó run M+10 en la calculadora rápida' },
    ],
  },
  {
    id: 'usr-2440',
    name: 'MythicLead',
    battleTag: 'MythicLead#2440',
    email: 'mythic.booster@ggboost.eu',
    avatar: ASSETS.avatar,
    role: 'VIP',
    status: 'Activo',
    subscriptionPlan: 'Plan Trimestral Mítico (VIP)',
    subscriptionExpiry: '30 Nov 2026',
    activeAlerts: '5/5 Alertas',
    maxAlerts: 5,
    currentAlerts: 5,
    lastActive: 'Hace 4 horas',
    registeredDate: '28 May 2025',
    totalGoldTracked: '18.9M Gold',
    staffNotes: 'Líder de grupo de boosts M+20. Registra más de 10 runs diarias.',
    recentLogs: [
      { id: 'ul-13', time: 'Hace 4h', action: 'Registró reparto: M+20 (18,400g x 4)' },
      { id: 'ul-14', time: 'Hace 5h', action: 'Registró reparto: M+15 (8,040g x 4)' },
    ],
  },
  {
    id: 'usr-9901',
    name: 'SuspiciousBotter',
    battleTag: 'BotterPro#9901',
    email: 'auto.farmer@spammail.xyz',
    avatar: ASSETS.goldChest,
    role: 'Free',
    status: 'Suspendido',
    subscriptionPlan: 'Sin Plan (Free)',
    subscriptionExpiry: 'Cuenta Banneada',
    activeAlerts: '0/2 Alertas',
    maxAlerts: 2,
    currentAlerts: 0,
    lastActive: 'Hace 3 días',
    registeredDate: '01 Ago 2025',
    totalGoldTracked: '0 Gold',
    staffNotes: 'Suspendido permanentemente por llamadas anómalas a la API de AH (rate limit bypass).',
    recentLogs: [
      { id: 'ul-15', time: 'Hace 3d', action: 'CUENTA SUSPENDIDA por VoidMaster (Razón: API Abuse)' },
      { id: 'ul-16', time: 'Hace 3d', action: 'Superó límite de 2,000 peticiones / minuto' },
    ],
  },
  {
    id: 'usr-3301',
    name: 'AzerothTrader',
    battleTag: 'AzerothTrader#3301',
    email: 'trader.pro@blizzmail.com',
    avatar: ASSETS.hero,
    role: 'VIP',
    status: 'Pendiente de Pago',
    subscriptionPlan: 'Plan Mensual Oro (VIP)',
    subscriptionExpiry: 'Expiró hace 2 días',
    activeAlerts: '3/5 Alertas',
    maxAlerts: 5,
    currentAlerts: 3,
    lastActive: 'Hace 1 día',
    registeredDate: '12 Abr 2025',
    totalGoldTracked: '4.5M Gold',
    staffNotes: 'Intento de cobro fallido. En período de gracia de 72 horas.',
    recentLogs: [
      { id: 'ul-17', time: 'Hace 1d', action: 'Notificación de pago fallido enviada al email' },
      { id: 'ul-18', time: 'Hace 2d', action: 'Intento de renovación Stripe rechazado (Tarjeta expirada)' },
    ],
  },
];

interface AdminUserManagementViewProps {
  onNotify: (msg: string) => void;
}

export const AdminUserManagementView: React.FC<AdminUserManagementViewProps> = ({ onNotify }) => {
  // Main state
  const [users, setUsers] = useState<AdminUser[]>(INITIAL_USERS);
  
  // Filter & Search Controls
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recent');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);

  // Edit Drawer State
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState<boolean>(false);
  const [editRole, setEditRole] = useState<UserRole>('Free');
  const [editStatus, setEditStatus] = useState<UserStatus>('Activo');
  const [isManualVipEnabled, setIsManualVipEnabled] = useState<boolean>(false);
  const [manualVipDays, setManualVipDays] = useState<number>(30);
  const [editStaffNotes, setEditStaffNotes] = useState<string>('');

  // Add User / Grant VIP Modal State
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState<boolean>(false);
  const [newUserName, setNewUserName] = useState<string>('');
  const [newUserBattleTag, setNewUserBattleTag] = useState<string>('');
  const [newUserEmail, setNewUserEmail] = useState<string>('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('VIP');
  const [newUserVipDuration, setNewUserVipDuration] = useState<string>('30d');
  const [newUserNotes, setNewUserNotes] = useState<string>('');

  // User History / Logs Modal State
  const [historyUser, setHistoryUser] = useState<AdminUser | null>(null);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState<boolean>(false);

  // Filter and Sort Logic
  const filteredUsers = users
    .filter(u => {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        u.name.toLowerCase().includes(query) ||
        u.battleTag.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query) ||
        u.id.toLowerCase().includes(query);
      
      const matchesRole = roleFilter === 'all' || u.role.toLowerCase() === roleFilter.toLowerCase();
      const matchesStatus = statusFilter === 'all' || u.status.toLowerCase() === statusFilter.toLowerCase();
      
      return matchesSearch && matchesRole && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'api') {
        return b.currentAlerts - a.currentAlerts;
      }
      if (sortBy === 'gold') {
        return parseFloat(b.totalGoldTracked) - parseFloat(a.totalGoldTracked);
      }
      // default 'recent'
      return 0;
    });

  // Open Edit Drawer
  const handleOpenEdit = (user: AdminUser) => {
    setSelectedUser(user);
    setEditRole(user.role);
    setEditStatus(user.status);
    setIsManualVipEnabled(user.role === 'VIP');
    setEditStaffNotes(user.staffNotes);
    setIsEditDrawerOpen(true);
  };

  // Save Edit Drawer Changes
  const handleSaveUserChanges = () => {
    if (!selectedUser) return;
    
    let updatedPlan = selectedUser.subscriptionPlan;
    let updatedExpiry = selectedUser.subscriptionExpiry;

    if (editRole === 'VIP' && selectedUser.role !== 'VIP') {
      updatedPlan = `Plan VIP Otorgado (${manualVipDays} días)`;
      const date = new Date();
      date.setDate(date.getDate() + manualVipDays);
      updatedExpiry = date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
    } else if (editRole === 'Free' && selectedUser.role === 'VIP') {
      updatedPlan = 'Sin Plan (Free)';
      updatedExpiry = 'Sin suscripción';
    }

    const updatedUser: AdminUser = {
      ...selectedUser,
      role: editRole,
      status: editStatus,
      subscriptionPlan: updatedPlan,
      subscriptionExpiry: updatedExpiry,
      staffNotes: editStaffNotes,
      recentLogs: [
        {
          id: `log-${Date.now()}`,
          time: 'Ahora mismo',
          action: `Rol modificado a "${editRole}" y estado a "${editStatus}" por VoidMaster`,
        },
        ...selectedUser.recentLogs,
      ],
    };

    setUsers(users.map(u => u.id === selectedUser.id ? updatedUser : u));
    setIsEditDrawerOpen(false);
    onNotify(`Usuario "${selectedUser.name}" actualizado exitosamente.`);
  };

  // Quick Ban / Suspend / Reactivate
  const handleToggleSuspend = (user: AdminUser) => {
    const nextStatus: UserStatus = user.status === 'Suspendido' ? 'Activo' : 'Suspendido';
    const updated = {
      ...user,
      status: nextStatus,
      recentLogs: [
        {
          id: `log-${Date.now()}`,
          time: 'Ahora mismo',
          action: nextStatus === 'Suspendido' ? 'Cuenta SUSPENDIDA por VoidMaster' : 'Cuenta REACTIVADA por VoidMaster',
        },
        ...user.recentLogs,
      ],
    };

    setUsers(users.map(u => u.id === user.id ? updated : u));
    onNotify(nextStatus === 'Suspendido' ? `Cuenta ${user.name} suspendida.` : `Cuenta ${user.name} reactivada.`);
  };

  // Quick Role Toggle to VIP
  const handleQuickGrantVip = (user: AdminUser) => {
    const isVip = user.role === 'VIP';
    const nextRole: UserRole = isVip ? 'Free' : 'VIP';
    const updated: AdminUser = {
      ...user,
      role: nextRole,
      subscriptionPlan: nextRole === 'VIP' ? 'Plan VIP Manual (30 días)' : 'Sin Plan (Free)',
      subscriptionExpiry: nextRole === 'VIP' ? 'Expira en 30 días' : 'Sin suscripción',
      recentLogs: [
        {
          id: `log-${Date.now()}`,
          time: 'Ahora mismo',
          action: nextRole === 'VIP' ? 'Acceso VIP otorgado por 30 días' : 'Acceso VIP removido (Cambiado a Free)',
        },
        ...user.recentLogs,
      ],
    };

    setUsers(users.map(u => u.id === user.id ? updated : u));
    onNotify(nextRole === 'VIP' ? `Acceso VIP otorgado a ${user.name}` : `Acceso VIP revocado de ${user.name}`);
  };

  // Handle Create User
  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserBattleTag.trim()) return;

    const created: AdminUser = {
      id: `usr-${Math.floor(1000 + Math.random() * 9000)}`,
      name: newUserName,
      battleTag: newUserBattleTag.includes('#') ? newUserBattleTag : `${newUserBattleTag}#1001`,
      email: newUserEmail || `${newUserName.toLowerCase()}@azeroth.gg`,
      avatar: newUserRole === 'VIP' ? ASSETS.hero : ASSETS.avatar,
      role: newUserRole,
      status: 'Activo',
      subscriptionPlan: newUserRole === 'VIP' ? `Plan VIP Otorgado (${newUserVipDuration})` : 'Sin Plan (Free)',
      subscriptionExpiry: newUserRole === 'VIP' ? `Válido por ${newUserVipDuration}` : 'Sin suscripción',
      activeAlerts: newUserRole === 'VIP' ? '0/5 Alertas' : '0/2 Alertas',
      maxAlerts: newUserRole === 'VIP' ? 5 : 2,
      currentAlerts: 0,
      lastActive: 'Recién creado',
      registeredDate: 'Hoy',
      totalGoldTracked: '0 Gold',
      staffNotes: newUserNotes || 'Usuario registrado manualmente desde el Admin Core.',
      recentLogs: [
        { id: `log-${Date.now()}`, time: 'Ahora mismo', action: `Cuenta creada con rol ${newUserRole} por VoidMaster` }
      ],
    };

    setUsers([created, ...users]);
    setIsAddUserModalOpen(false);
    setNewUserName('');
    setNewUserBattleTag('');
    setNewUserEmail('');
    setNewUserNotes('');
    onNotify(`Usuario "${created.name}" (${created.role}) añadido al sistema.`);
  };

  // Count stats
  const totalCount = 12847; // Simulated total
  const vipCount = users.filter(u => u.role === 'VIP').length;
  const staffCount = users.filter(u => u.role === 'Admin' || u.role === 'Moderator').length;
  const suspendedCount = users.filter(u => u.status === 'Suspendido').length;

  return (
    <div className="w-full space-y-5 font-sans animate-in fade-in duration-300">
      
      {/* =========================================================================
          1. ENCABEZADO DE LA SECCIÓN (SECTION HEADER)
          ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-cinzel text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
              Gestión de Usuarios & Permisos
            </h2>
            <span className="text-[10px] font-mono font-bold text-amber-300 px-2 py-0.5 rounded-full bg-amber-950/70 border border-amber-500/40">
              RBAC v13.0
            </span>
          </div>
          <p className="text-xs sm:text-sm text-purple-300/80 font-rajdhani font-semibold mt-0.5">
            Administración global de cuentas, asignación de roles y control de accesos VIP.
          </p>
        </div>

        {/* Action Button: + Añadir Usuario / Otorgar VIP */}
        <motion.button
          id="admin-add-user-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsAddUserModalOpen(true)}
          className="px-4 py-2.5 rounded-xl font-cinzel font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all w-full md:w-auto"
        >
          <UserPlus className="w-4 h-4 text-black stroke-[2.5]" />
          <span>+ Añadir Usuario / Otorgar VIP</span>
        </motion.button>
      </div>

      {/* =========================================================================
          3. TARJETAS DE RESUMEN RÁPIDO (TOP USER KPIS - 4 CARDS)
          ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        
        {/* KPI 1: Total Cuentas */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-purple-600/70 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Total Cuentas
            </span>
            <div className="w-8 h-8 rounded-lg bg-purple-900/60 border border-purple-700/50 flex items-center justify-center text-purple-300">
              <Users className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-white">
              12,847
            </div>
            <div className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span>+324 registradas este mes</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 w-[84%]" />
          </div>
        </div>

        {/* KPI 2: Cuentas VIP Activas */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-amber-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Cuentas VIP Activas
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Crown className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-amber-400 gold-text-glow flex items-center gap-2">
              <span>2,510</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-rajdhani font-bold border border-amber-500/30">
                VIP
              </span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <span>+15.4% conversión</span>
              <span className="text-purple-400/80 font-normal">• 19.5% del total</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 w-[68%]" />
          </div>
        </div>

        {/* KPI 3: Moderadores / Staff */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-cyan-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Moderadores / Staff
            </span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
              <Shield className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-cyan-300 flex items-center gap-2">
              <span>18</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-rajdhani font-bold border border-cyan-500/30">
                Staff
              </span>
            </div>
            <div className="text-[11px] font-mono text-purple-300 font-medium mt-0.5">
              4 Admins • 14 Moderadores
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 w-[100%]" />
          </div>
        </div>

        {/* KPI 4: Cuentas Suspendidas / Banned */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-rose-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Cuentas Suspendidas
            </span>
            <div className="w-8 h-8 rounded-lg bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
              <Ban className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-rose-400 flex items-center gap-2">
              <span>34</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-rajdhani font-bold border border-rose-500/30">
                Banned
              </span>
            </div>
            <div className="text-[11px] font-mono text-rose-400/90 font-medium mt-0.5 flex items-center gap-1">
              <ShieldAlert className="w-3 h-3 text-rose-400" />
              <span>0.26% tasa de baneo (Audit OK)</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-rose-600 to-red-400 w-[15%]" />
          </div>
        </div>

      </div>

      {/* =========================================================================
          2. BARRA DE FILTROS Y BÚSQUEDA (CONTROL BAR)
          ========================================================================= */}
      <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 p-3.5 sm:p-4 shadow-xl backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-3">
        
        {/* Search Input */}
        <div className="relative w-full lg:w-96">
          <Search className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por nombre, BattleTag, Email o ID..."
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
          
          {/* Role Filter */}
          <div className="flex items-center gap-1.5 bg-purple-950/70 border border-purple-800/60 rounded-xl px-2.5 py-1.5">
            <Filter className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="bg-transparent text-purple-200 focus:outline-none cursor-pointer font-medium"
            >
              <option value="all" className="bg-[#0e071e] text-white">Todos los Roles</option>
              <option value="Free" className="bg-[#0e071e] text-slate-300">Rol: Free</option>
              <option value="VIP" className="bg-[#0e071e] text-amber-400">Rol: VIP</option>
              <option value="Moderator" className="bg-[#0e071e] text-cyan-300">Rol: Moderator</option>
              <option value="Admin" className="bg-[#0e071e] text-purple-300">Rol: Admin</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 bg-purple-950/70 border border-purple-800/60 rounded-xl px-2.5 py-1.5">
            <Activity className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-purple-200 focus:outline-none cursor-pointer font-medium"
            >
              <option value="all" className="bg-[#0e071e] text-white">Todos los Estados</option>
              <option value="Activo" className="bg-[#0e071e] text-emerald-400">Estado: Activo</option>
              <option value="Suspendido" className="bg-[#0e071e] text-rose-400">Estado: Suspendido</option>
              <option value="Pendiente de Pago" className="bg-[#0e071e] text-amber-400">Estado: Pendiente</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-1.5 bg-purple-950/70 border border-purple-800/60 rounded-xl px-2.5 py-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-purple-200 focus:outline-none cursor-pointer font-medium"
            >
              <option value="recent" className="bg-[#0e071e] text-white">Más recientes</option>
              <option value="api" className="bg-[#0e071e] text-white">Mayor consumo de API</option>
              <option value="gold" className="bg-[#0e071e] text-white">Mayor Oro Rastreado</option>
            </select>
          </div>

          {/* Refresh Action */}
          <button
            onClick={() => onNotify('Lista de usuarios sincronizada con el servidor')}
            className="p-2 rounded-xl bg-purple-950/70 hover:bg-purple-900 border border-purple-800/60 text-purple-300 hover:text-white transition-colors cursor-pointer"
            title="Sincronizar usuarios"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>

      {/* =========================================================================
          4. TABLA PRINCIPAL DE USUARIOS (USER DATA TABLE)
          ========================================================================= */}
      <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 shadow-2xl backdrop-blur-xl overflow-hidden">
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            
            {/* Table Header */}
            <thead>
              <tr className="bg-purple-950/80 border-b border-purple-800/60 text-[10px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
                <th className="px-4 py-3.5">Usuario / BattleTag</th>
                <th className="px-4 py-3.5">Rol Actual</th>
                <th className="px-4 py-3.5">Estado de Cuenta</th>
                <th className="px-4 py-3.5">Suscripción / Expiración</th>
                <th className="px-4 py-3.5">Uso de Webhooks / Alertas</th>
                <th className="px-4 py-3.5">Última Actividad</th>
                <th className="px-4 py-3.5 text-right">Acciones Rápidas</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-purple-900/40">
              {filteredUsers.map((user) => {
                const isVip = user.role === 'VIP';
                const isAdmin = user.role === 'Admin';
                const isMod = user.role === 'Moderator';
                const isSuspended = user.status === 'Suspendido';
                const isPending = user.status === 'Pendiente de Pago';

                return (
                  <tr 
                    key={user.id} 
                    className="hover:bg-purple-900/20 transition-colors group"
                  >
                    
                    {/* 1. Usuario / BattleTag */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-purple-700/60 bg-purple-950 shrink-0 shadow-inner">
                          <img 
                            src={user.avatar} 
                            alt={user.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-white text-xs sm:text-sm truncate">
                              {user.name}
                            </span>
                            {isAdmin && <Shield className="w-3 h-3 text-purple-400" />}
                            {isVip && <Crown className="w-3 h-3 text-amber-400" />}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-purple-300/80 font-mono">
                            <span className="text-amber-300 font-semibold">{user.battleTag}</span>
                            <span>•</span>
                            <span className="text-purple-400/60">{user.id}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* 2. Rol Actual (Color Badges) */}
                    <td className="px-4 py-3">
                      {isAdmin && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-purple-600/30 text-purple-200 border border-purple-500/60 shadow-md">
                          <Shield className="w-3 h-3 text-purple-300" />
                          <span>Admin</span>
                        </span>
                      )}
                      {isMod && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                          <Shield className="w-3 h-3 text-cyan-300" />
                          <span>Moderator</span>
                        </span>
                      )}
                      {isVip && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-inner">
                          <Crown className="w-3 h-3 text-amber-400" />
                          <span>VIP</span>
                        </span>
                      )}
                      {user.role === 'Free' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                          <span>Free</span>
                        </span>
                      )}
                    </td>

                    {/* 3. Estado de Cuenta */}
                    <td className="px-4 py-3">
                      {user.status === 'Activo' && (
                        <div className="flex items-center gap-1.5 font-medium text-emerald-400">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Activo</span>
                        </div>
                      )}
                      {isSuspended && (
                        <div className="flex items-center gap-1.5 font-bold text-rose-400">
                          <span className="w-2 h-2 rounded-full bg-rose-500" />
                          <span>Suspendido</span>
                        </div>
                      )}
                      {isPending && (
                        <div className="flex items-center gap-1.5 font-medium text-amber-300">
                          <span className="w-2 h-2 rounded-full bg-amber-400" />
                          <span>Pendiente de Pago</span>
                        </div>
                      )}
                    </td>

                    {/* 4. Suscripción / Expiración */}
                    <td className="px-4 py-3">
                      <div className="space-y-0.5">
                        <div className="text-xs font-semibold text-white truncate max-w-[170px]">
                          {user.subscriptionPlan}
                        </div>
                        <div className="text-[10px] text-purple-300/70 font-mono">
                          {user.subscriptionExpiry}
                        </div>
                      </div>
                    </td>

                    {/* 5. Uso de Webhooks / Alertas */}
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-purple-300">{user.activeAlerts}</span>
                          <span className="text-[10px] text-purple-400/80">{Math.round((user.currentAlerts / user.maxAlerts) * 100)}%</span>
                        </div>
                        <div className="w-24 bg-purple-950 h-1.5 rounded-full overflow-hidden border border-purple-900/60">
                          <div 
                            className={`h-full rounded-full ${
                              isVip ? 'bg-gradient-to-r from-amber-500 to-yellow-400' : 'bg-purple-500'
                            }`}
                            style={{ width: `${(user.currentAlerts / user.maxAlerts) * 100}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* 6. Última Actividad */}
                    <td className="px-4 py-3 text-purple-300 font-mono text-[11px]">
                      {user.lastActive}
                    </td>

                    {/* 7. Acciones Rápidas */}
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        
                        {/* Quick VIP Grant Toggle */}
                        <button
                          onClick={() => handleQuickGrantVip(user)}
                          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                            isVip
                              ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 hover:bg-amber-500/30'
                              : 'bg-purple-950/60 border-purple-800/50 text-purple-300 hover:text-amber-300 hover:border-amber-400/50'
                          }`}
                          title={isVip ? 'Remover VIP (volver a Free)' : 'Otorgar Pase VIP Directo (30 días)'}
                        >
                          <Crown className="w-3.5 h-3.5" />
                        </button>

                        {/* View Logs / History Button */}
                        <button
                          onClick={() => {
                            setHistoryUser(user);
                            setIsHistoryModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-800/50 text-purple-300 hover:text-white transition-colors cursor-pointer"
                          title="Ver Historial & Logs del Usuario"
                        >
                          <History className="w-3.5 h-3.5" />
                        </button>

                        {/* Edit Role / User Drawer */}
                        <button
                          onClick={() => handleOpenEdit(user)}
                          className="p-1.5 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-800/50 text-purple-300 hover:text-white transition-colors cursor-pointer"
                          title="Editar Rol y Permisos"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>

                        {/* Suspend / Ban / Reactivate Button */}
                        <button
                          onClick={() => handleToggleSuspend(user)}
                          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                            isSuspended
                              ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-400 hover:bg-emerald-900'
                              : 'bg-rose-950/60 border-rose-800/50 text-rose-400 hover:bg-rose-900 hover:text-white'
                          }`}
                          title={isSuspended ? 'Reactivar Cuenta' : 'Suspender / Banear Cuenta'}
                        >
                          {isSuspended ? <Unlock className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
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
            6. PAGINACIÓN AL PIE
            ========================================================================= */}
        <div className="p-4 border-t border-purple-800/60 bg-[#0c061a] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-purple-300/80 font-rajdhani">
          
          {/* Conteo de registros */}
          <div className="flex items-center gap-2">
            <span>
              Mostrando <strong className="text-white font-mono">1-{filteredUsers.length}</strong> de <strong className="text-white font-mono">{totalCount.toLocaleString()}</strong> usuarios
            </span>
          </div>

          {/* Selectores de Página y Navegación */}
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-800/50 text-purple-300 hover:text-white transition-colors disabled:opacity-50">
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-800/50 text-purple-300 hover:text-white transition-colors disabled:opacity-50">
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <span className="px-3 py-1 rounded-lg bg-purple-900/90 border border-purple-600/60 text-white font-mono font-bold text-xs">
              {currentPage} of 1,285
            </span>

            <button className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-800/50 text-purple-300 hover:text-white transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-800/50 text-purple-300 hover:text-white transition-colors">
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>

          {/* Selector de elementos por página */}
          <div className="flex items-center gap-2">
            <span>Mostrar:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              className="bg-purple-950 border border-purple-800/60 text-purple-200 rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
            >
              <option value={10}>10 por pág.</option>
              <option value={25}>25 por pág.</option>
              <option value={50}>50 por pág.</option>
            </select>
          </div>

        </div>

      </div>

      {/* =========================================================================
          5. MODAL / PANEL LATERAL DE EDICIÓN DE USUARIO (STATE CHANGE DRAWER)
          ========================================================================= */}
      <AnimatePresence>
        {isEditDrawerOpen && selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-sm animate-in fade-in">
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-lg h-full bg-[#0c061a] border-l border-purple-800/70 p-6 shadow-2xl overflow-y-auto flex flex-col justify-between"
            >
              
              <div className="space-y-5">
                
                {/* Header Drawer */}
                <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl overflow-hidden border border-amber-400/60 bg-purple-950">
                      <img src={selectedUser.avatar} alt={selectedUser.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-cinzel text-base sm:text-lg font-bold text-white">
                        {selectedUser.name}
                      </h3>
                      <p className="text-xs text-amber-400 font-mono">
                        {selectedUser.battleTag} • {selectedUser.id}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsEditDrawerOpen(false)}
                    className="p-1.5 rounded-lg bg-purple-950 text-purple-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Form Body */}
                <div className="space-y-4 text-xs">
                  
                  {/* Selector de Rol */}
                  <div className="space-y-1.5">
                    <label className="font-rajdhani font-bold text-purple-300 uppercase tracking-wider block">
                      Asignación de Rol
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Free', 'VIP', 'Moderator', 'Admin'] as UserRole[]).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            setEditRole(r);
                            if (r === 'VIP') setIsManualVipEnabled(true);
                          }}
                          className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                            editRole === r
                              ? 'bg-purple-900/80 border-amber-400 text-white shadow-lg'
                              : 'bg-purple-950/60 border-purple-850 text-purple-300 hover:bg-purple-900/40'
                          }`}
                        >
                          <div className="flex items-center gap-1.5">
                            {r === 'VIP' && <Crown className="w-3.5 h-3.5 text-amber-400" />}
                            {r === 'Admin' && <Shield className="w-3.5 h-3.5 text-purple-300" />}
                            {r === 'Moderator' && <Shield className="w-3.5 h-3.5 text-cyan-300" />}
                            <span className="font-bold">{r}</span>
                          </div>
                          {editRole === r && <Check className="w-3.5 h-3.5 text-amber-400" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Preview de Permisos del Rol */}
                  <div className="p-3 rounded-xl bg-[#070310] border border-purple-900/60 space-y-1.5">
                    <span className="text-[10px] font-rajdhani font-bold text-purple-300 uppercase">
                      Privilegios Otorgados para {editRole}:
                    </span>
                    <ul className="space-y-1 text-[11px] text-slate-300 list-disc list-inside">
                      {editRole === 'Free' && (
                        <>
                          <li>Acceso a rutas básicas y escáner AH con límite de 5 items.</li>
                          <li>Hasta 2 alertas activas de Telegram/Discord.</li>
                        </>
                      )}
                      {editRole === 'VIP' && (
                        <>
                          <li className="text-amber-300">Escáner Live AH ilimitado con alertas automáticas de márgenes.</li>
                          <li className="text-amber-300">Acceso a todas las rutas VIP y cálculos avanzados de M+/Raids.</li>
                          <li className="text-amber-300">Hasta 5 webhooks de alta prioridad concurrentes.</li>
                        </>
                      )}
                      {editRole === 'Moderator' && (
                        <>
                          <li className="text-cyan-300">Acceso al panel de moderación y auditoría de rutas comunitarias.</li>
                          <li className="text-cyan-300">Facultad para silenciar o reportar cuentas sospechosas.</li>
                        </>
                      )}
                      {editRole === 'Admin' && (
                        <>
                          <li className="text-purple-300 font-bold">Control total de servidores, comisiones de oro y base de datos.</li>
                          <li className="text-purple-300">Gestión de roles de usuarios y supervisión de cobros Stripe/AH.</li>
                        </>
                      )}
                    </ul>
                  </div>

                  {/* Toggle para Acceso VIP Manual */}
                  <div className="p-3.5 rounded-xl bg-purple-950/70 border border-purple-800/60 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Crown className="w-4 h-4 text-amber-400" />
                        <div>
                          <span className="font-rajdhani font-bold text-white text-xs block">
                            Otorgar Pase VIP Manual / Días de Prueba
                          </span>
                          <span className="text-[10px] text-purple-300/70">
                            Extiende o concede acceso Premium sin requerir pago
                          </span>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={isManualVipEnabled}
                        onChange={(e) => {
                          setIsManualVipEnabled(e.target.checked);
                          if (e.target.checked) setEditRole('VIP');
                        }}
                        className="rounded accent-amber-500 w-4 h-4 cursor-pointer"
                      />
                    </div>

                    {isManualVipEnabled && (
                      <div className="pt-2 border-t border-purple-800/40 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-purple-300">Duración del acceso:</span>
                        <div className="flex items-center gap-1">
                          {[7, 30, 90, 365].map((days) => (
                            <button
                              key={days}
                              type="button"
                              onClick={() => setManualVipDays(days)}
                              className={`px-2 py-1 rounded text-[10px] font-mono font-bold border transition-colors ${
                                manualVipDays === days
                                  ? 'bg-amber-500 text-black border-amber-300'
                                  : 'bg-purple-900/60 text-purple-200 border-purple-700/50 hover:bg-purple-800'
                              }`}
                            >
                              {days}d
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Estado de la Cuenta */}
                  <div className="space-y-1.5">
                    <label className="font-rajdhani font-bold text-purple-300 uppercase tracking-wider block">
                      Estado de la Cuenta
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as UserStatus)}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/70 text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value="Activo">🟢 Activo (Acceso Completo)</option>
                      <option value="Suspendido">🔴 Suspendido / Banned (Bloqueado)</option>
                      <option value="Pendiente de Pago">🟡 Pendiente de Pago (Período de Gracia)</option>
                    </select>
                  </div>

                  {/* Campo de notas del Staff (Auditoría Interna) */}
                  <div className="space-y-1.5">
                    <label className="font-rajdhani font-bold text-purple-300 uppercase tracking-wider block">
                      Notas del Staff (Auditoría Interna)
                    </label>
                    <textarea
                      rows={3}
                      value={editStaffNotes}
                      onChange={(e) => setEditStaffNotes(e.target.value)}
                      placeholder="Escribe razones de cambios de rol, incidencias o antecedentes de la cuenta..."
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/70 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                </div>

              </div>

              {/* Drawer Footer Actions */}
              <div className="pt-4 mt-6 border-t border-purple-800/60 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditDrawerOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-800/60 text-purple-300 font-medium transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSaveUserChanges}
                  className="px-5 py-2.5 rounded-xl font-cinzel font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-lg shadow-amber-500/25 flex items-center gap-1.5 transition-all"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Guardar Cambios</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL: + AÑADIR USUARIO / OTORGAR VIP
          ========================================================================= */}
      <AnimatePresence>
        {isAddUserModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-2xl border border-amber-500/50 bg-[#0d0718] p-6 shadow-2xl space-y-4"
            >
              
              <div className="flex items-center justify-between pb-2 border-b border-purple-800/60">
                <div className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-amber-400" />
                  <h3 className="font-cinzel text-base sm:text-lg font-bold text-white">
                    Añadir Usuario / Otorgar Pase VIP
                  </h3>
                </div>
                <button
                  onClick={() => setIsAddUserModalOpen(false)}
                  className="text-purple-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateUser} className="space-y-3.5 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Nombre de Usuario / Alias *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. SylvanasRunner"
                      value={newUserName}
                      onChange={(e) => setNewUserName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-purple-950/80 border border-purple-700/60 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      BattleTag (Nombre#1234) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Sylvanas#2901"
                      value={newUserBattleTag}
                      onChange={(e) => setNewUserBattleTag(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-purple-950/80 border border-purple-700/60 text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    placeholder="usuario@dominio.com"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-purple-950/80 border border-purple-700/60 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Rol Inicial
                    </label>
                    <select
                      value={newUserRole}
                      onChange={(e) => setNewUserRole(e.target.value as UserRole)}
                      className="w-full px-3 py-2 rounded-lg bg-purple-950/80 border border-purple-700/60 text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value="VIP">⭐ VIP (Pase Completo)</option>
                      <option value="Free">Free (Básico)</option>
                      <option value="Moderator">🛡️ Moderador</option>
                      <option value="Admin">👑 Administrador</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Duración VIP
                    </label>
                    <select
                      value={newUserVipDuration}
                      onChange={(e) => setNewUserVipDuration(e.target.value)}
                      disabled={newUserRole !== 'VIP'}
                      className="w-full px-3 py-2 rounded-lg bg-purple-950/80 border border-purple-700/60 text-white focus:outline-none focus:border-amber-400 disabled:opacity-50"
                    >
                      <option value="7d">7 Días (Prueba)</option>
                      <option value="30d">30 Días (Mensual)</option>
                      <option value="90d">90 Días (Trimestral)</option>
                      <option value="1 Año">1 Año (Anual)</option>
                      <option value="Vitalicio">Vitalicio (Staff / Partner)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                    Notas de Creación / Referencia
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Otorgado por evento de lanzamiento / Solicitud en Discord..."
                    value={newUserNotes}
                    onChange={(e) => setNewUserNotes(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-purple-950/80 border border-purple-700/60 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="pt-3 border-t border-purple-800/60 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddUserModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-purple-950 hover:bg-purple-900 text-purple-300"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg font-cinzel font-bold text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 shadow-md flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>Añadir Usuario</span>
                  </button>
                </div>

              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL: HISTORIAL & LOGS DE USUARIO
          ========================================================================= */}
      <AnimatePresence>
        {isHistoryModalOpen && historyUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-2xl border border-purple-700 bg-[#0d0718] p-6 shadow-2xl space-y-4"
            >
              
              <div className="flex items-center justify-between pb-2 border-b border-purple-800/60">
                <div className="flex items-center gap-2.5">
                  <History className="w-5 h-5 text-amber-400" />
                  <div>
                    <h3 className="font-cinzel text-base font-bold text-white">
                      Auditoría & Logs de Actividad
                    </h3>
                    <p className="text-xs text-purple-300 font-mono">
                      {historyUser.name} ({historyUser.battleTag})
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsHistoryModalOpen(false)}
                  className="text-purple-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* User Snapshot summary */}
              <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-purple-950/60 border border-purple-800/50 text-[11px] font-mono text-center">
                <div>
                  <span className="text-purple-400 block text-[9px]">ORO RASTREADO</span>
                  <span className="text-amber-400 font-bold">{historyUser.totalGoldTracked}</span>
                </div>
                <div>
                  <span className="text-purple-400 block text-[9px]">PLAN ACTUAL</span>
                  <span className="text-white font-bold">{historyUser.role}</span>
                </div>
                <div>
                  <span className="text-purple-400 block text-[9px]">REGISTRADO</span>
                  <span className="text-slate-300">{historyUser.registeredDate}</span>
                </div>
              </div>

              {/* Logs List */}
              <div className="space-y-2">
                <span className="text-xs font-rajdhani font-bold text-purple-300 uppercase">
                  Registro de Eventos y Cambios de Permisos
                </span>

                <div className="max-h-56 overflow-y-auto space-y-2 pr-1 font-mono text-xs">
                  {historyUser.recentLogs.map((log) => (
                    <div 
                      key={log.id}
                      className="p-2.5 rounded-xl bg-[#06020c] border border-purple-900/60 text-slate-200 space-y-0.5"
                    >
                      <div className="flex items-center justify-between text-[10px] text-purple-400">
                        <span className="text-emerald-400 font-semibold">{log.time}</span>
                        <span>ID: {log.id}</span>
                      </div>
                      <p className="text-xs text-slate-100">{log.action}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Staff Notes */}
              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-900/40 text-xs">
                <span className="text-[10px] font-rajdhani font-bold text-purple-300 uppercase block mb-1">
                  Notas del Staff
                </span>
                <p className="text-purple-200/90 italic">
                  "{historyUser.staffNotes || 'Sin notas adicionales.'}"
                </p>
              </div>

              <div className="pt-2 border-t border-purple-800/60 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsHistoryModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-purple-950 hover:bg-purple-900 text-purple-200 text-xs font-medium"
                >
                  Cerrar
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
