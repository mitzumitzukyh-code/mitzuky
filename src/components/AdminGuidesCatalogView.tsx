import React, { useState } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  Crown, 
  Coins, 
  TrendingUp, 
  Search, 
  Filter, 
  MapPin, 
  Pickaxe, 
  Leaf, 
  Scissors, 
  Fish, 
  Plus, 
  Edit3, 
  Copy, 
  Eye, 
  Trash2, 
  Check, 
  X, 
  Code, 
  Layers, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight, 
  RefreshCw, 
  AlertCircle,
  Clock,
  Flame,
  ExternalLink,
  SlidersHorizontal,
  Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS } from '../assets/images';

export type GuideProfession = 'Herboristería' | 'Minería' | 'Desuello' | 'Sastrería / Raw Gold' | 'Pesca / Cocina';
export type GuideVisibility = 'PÚBLICA' | 'SOLO VIP' | 'BORRADOR';
export type GuideZone = "Quel'Thalas" | 'Azj-Kahet' | 'Costa de Eversong' | 'Bosque Canción Eterna' | 'Dornogal / Cavernas';

export interface GuideItem {
  id: string;
  name: string;
  slug: string;
  zone: GuideZone;
  profession: GuideProfession;
  estimatedGoldPerHour: number;
  trendPercent: number;
  visibility: GuideVisibility;
  viewsCount: number;
  updatedAt: string;
  mainMaterial: string;
  description: string;
  coverImage: string;
  waypointsMacro: string;
  difficulty: 'Fácil' | 'Media' | 'Avanzada';
  recommendedAddons: string;
}

const INITIAL_GUIDES_DATA: GuideItem[] = [
  {
    id: 'guide-101',
    name: "Cosecha Veloz Quel'Thalas",
    slug: 'cosecha-veloz-quelthalas',
    zone: "Quel'Thalas",
    profession: 'Herboristería',
    estimatedGoldPerHour: 4850,
    trendPercent: 25,
    visibility: 'SOLO VIP',
    viewsCount: 2420,
    updatedAt: 'Hoy, 14:20',
    mainMaterial: 'Loto Arcano & Hierba Solar',
    description: 'Ruta circular de 8 minutos por los campos élficos con alta tasa de reaparición de Loto Arcano.',
    coverImage: ASSETS.hero,
    waypointsMacro: '/way Quel\'Thalas 52.4 38.2 Loto 1\n/way Quel\'Thalas 58.1 44.9 Loto 2\n/way Quel\'Thalas 64.0 51.3 Hierba Solar\n/way Quel\'Thalas 49.8 33.1 Reset',
    difficulty: 'Fácil',
    recommendedAddons: 'FarmHUD, Routes, TomTom',
  },
  {
    id: 'guide-102',
    name: 'Veta Abisal en Azj-Kahet',
    slug: 'veta-abisal-azj-kahet',
    zone: 'Azj-Kahet',
    profession: 'Minería',
    estimatedGoldPerHour: 5200,
    trendPercent: 18,
    visibility: 'SOLO VIP',
    viewsCount: 1980,
    updatedAt: 'Hoy, 11:05',
    mainMaterial: 'Bismuto R3 & Filón Abisal',
    description: 'Circuito por las grietas inferiores evitando patrullas de élites para minería rápida con Dracocabalgata.',
    coverImage: ASSETS.goldChest,
    waypointsMacro: '/way Azj-Kahet 22.4 68.2 Veta Abisal\n/way Azj-Kahet 29.1 74.0 Bismuto Rico\n/way Azj-Kahet 34.5 81.3 Cueva Norte',
    difficulty: 'Avanzada',
    recommendedAddons: 'Routes, GatherMate2',
  },
  {
    id: 'guide-103',
    name: 'Raw Gold Farm Costa Eversong',
    slug: 'raw-gold-costa-eversong',
    zone: 'Costa de Eversong',
    profession: 'Sastrería / Raw Gold',
    estimatedGoldPerHour: 3400,
    trendPercent: 8,
    visibility: 'PÚBLICA',
    viewsCount: 3840,
    updatedAt: 'Ayer, 22:15',
    mainMaterial: 'Paño Abisal & BoEs Verdes',
    description: 'Hiperspawn costero ideal para magos y druidas. Venta directa a mercader y desencanto de raros.',
    coverImage: ASSETS.avatar,
    waypointsMacro: '/way Costa de Eversong 42.1 19.5 Spot Costero 1\n/way Costa de Eversong 44.0 22.1 Spot Costero 2',
    difficulty: 'Fácil',
    recommendedAddons: 'LootAppraiser, FasterLooting',
  },
  {
    id: 'guide-104',
    name: 'Pieles Densas Bosque Canción Eterna',
    slug: 'pieles-densas-cancion-eterna',
    zone: 'Bosque Canción Eterna',
    profession: 'Desuello',
    estimatedGoldPerHour: 3950,
    trendPercent: 12,
    visibility: 'PÚBLICA',
    viewsCount: 1620,
    updatedAt: 'Ayer, 18:30',
    mainMaterial: 'Piel Pesada Sombría',
    description: 'Manadas de linces y dracohalcón con respawn dinámico de 45 segundos.',
    coverImage: ASSETS.hero,
    waypointsMacro: '/way Bosque Canción Eterna 33.2 45.1 Manada Linces\n/way Bosque Canción Eterna 37.8 49.0 Lago Aves',
    difficulty: 'Media',
    recommendedAddons: 'SkinningHelper, TomTom',
  },
  {
    id: 'guide-105',
    name: 'Pesca de Nocturlumbre Profunda',
    slug: 'pesca-nocturlumbre-profunda',
    zone: 'Dornogal / Cavernas',
    profession: 'Pesca / Cocina',
    estimatedGoldPerHour: 2800,
    trendPercent: 5,
    visibility: 'PÚBLICA',
    viewsCount: 940,
    updatedAt: 'Hace 2 días',
    mainMaterial: 'Pez Nocturlumbre & Grasas',
    description: 'Bancos de peces en aguas subterráneas requeridos para festines de hermandad en Raids míticas.',
    coverImage: ASSETS.goldChest,
    waypointsMacro: '/way Dornogal 45.0 62.0 Banco Central 1\n/way Dornogal 48.2 65.1 Banco Central 2',
    difficulty: 'Fácil',
    recommendedAddons: 'BetterFishing, AutoLoot',
  },
  {
    id: 'guide-106',
    name: 'Ruta Nocturna de Resina Sombría',
    slug: 'ruta-nocturna-resina-sombria',
    zone: "Quel'Thalas",
    profession: 'Herboristería',
    estimatedGoldPerHour: 4300,
    trendPercent: 14,
    visibility: 'BORRADOR',
    viewsCount: 45,
    updatedAt: 'Hace 3 días',
    mainMaterial: 'Resina Sombría Pura',
    description: 'Borrador en pruebas de timing nocturno cuando el buff de celeridad de reino está activo.',
    coverImage: ASSETS.avatar,
    waypointsMacro: '/way Quel\'Thalas 12.0 45.0 Arboleda Sombría',
    difficulty: 'Media',
    recommendedAddons: 'Routes',
  },
  {
    id: 'guide-107',
    name: 'Monopolio de Esencias de Vacío',
    slug: 'monopolio-esencias-vacio',
    zone: 'Azj-Kahet',
    profession: 'Sastrería / Raw Gold',
    estimatedGoldPerHour: 5900,
    trendPercent: 32,
    visibility: 'SOLO VIP',
    viewsCount: 3120,
    updatedAt: 'Hace 4 días',
    mainMaterial: 'Esencia de Vacío Cristalizada',
    description: 'Exclusiva para grupos de 2 jugadores en fallas de fase abisales. Requiere capa de resistencia.',
    coverImage: ASSETS.hero,
    waypointsMacro: '/way Azj-Kahet 61.2 14.5 Falla Abisal Alfa\n/way Azj-Kahet 65.0 18.2 Falla Beta',
    difficulty: 'Avanzada',
    recommendedAddons: 'PhaseTracker, GroupLootManager',
  },
  {
    id: 'guide-108',
    name: 'Depósitos de Titanio Abisal',
    slug: 'depositos-titanio-abisal',
    zone: 'Dornogal / Cavernas',
    profession: 'Minería',
    estimatedGoldPerHour: 4600,
    trendPercent: 15,
    visibility: 'SOLO VIP',
    viewsCount: 1450,
    updatedAt: 'Hace 5 días',
    mainMaterial: 'Mena de Titanio Abisal',
    description: 'Puntos de anclaje en estalagmitas altas accesibles únicamente con velocidad máxima de montura.',
    coverImage: ASSETS.goldChest,
    waypointsMacro: '/way Dornogal 78.4 22.0 Estalagmita 1\n/way Dornogal 81.1 27.5 Techo de Cueva',
    difficulty: 'Media',
    recommendedAddons: 'GatherMate2',
  },
];

interface AdminGuidesCatalogViewProps {
  onNotify: (msg: string) => void;
}

export const AdminGuidesCatalogView: React.FC<AdminGuidesCatalogViewProps> = ({ onNotify }) => {
  const [guides, setGuides] = useState<GuideItem[]>(INITIAL_GUIDES_DATA);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [professionFilter, setProfessionFilter] = useState<string>('all');
  const [visibilityFilter, setVisibilityFilter] = useState<string>('all');
  const [zoneFilter, setZoneFilter] = useState<string>('all');

  // Pagination
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(8);

  // Modal / Drawer state for Create & Edit
  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [editingGuideId, setEditingGuideId] = useState<string | null>(null);

  // Form Fields
  const [formTitle, setFormTitle] = useState<string>('');
  const [formSlug, setFormSlug] = useState<string>('');
  const [formZone, setFormZone] = useState<GuideZone>("Quel'Thalas");
  const [formProfession, setFormProfession] = useState<GuideProfession>('Herboristería');
  const [formVisibility, setFormVisibility] = useState<GuideVisibility>('SOLO VIP');
  const [formGold, setFormGold] = useState<number>(4500);
  const [formMaterial, setFormMaterial] = useState<string>('Loto Arcano & Hierbas');
  const [formDescription, setFormDescription] = useState<string>('');
  const [formCoverImage, setFormCoverImage] = useState<string>(ASSETS.hero);
  const [formWaypoints, setFormWaypoints] = useState<string>('/way Quel\'Thalas 50.0 50.0 Inicio Ruta');
  const [formDifficulty, setFormDifficulty] = useState<'Fácil' | 'Media' | 'Avanzada'>('Media');
  const [formAddons, setFormAddons] = useState<string>('FarmHUD, Routes, TomTom');

  // Delete Confirmation Modal
  const [deletingGuide, setDeletingGuide] = useState<GuideItem | null>(null);

  // Filter logic
  const filteredGuides = guides.filter((g) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      g.name.toLowerCase().includes(query) ||
      g.zone.toLowerCase().includes(query) ||
      g.profession.toLowerCase().includes(query) ||
      g.mainMaterial.toLowerCase().includes(query);

    const matchesProfession = professionFilter === 'all' || g.profession === professionFilter;
    const matchesVisibility = visibilityFilter === 'all' || g.visibility === visibilityFilter;
    const matchesZone = zoneFilter === 'all' || g.zone === zoneFilter;

    return matchesSearch && matchesProfession && matchesVisibility && matchesZone;
  });

  // Pagination calculation
  const totalGuidesCount = 48; // Total catalog size metric
  const paginatedGuides = filteredGuides.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Open modal for new guide
  const handleOpenCreateModal = () => {
    setEditingGuideId(null);
    setFormTitle('');
    setFormSlug('');
    setFormZone("Quel'Thalas");
    setFormProfession('Herboristería');
    setFormVisibility('SOLO VIP');
    setFormGold(4200);
    setFormMaterial('Hierba Solar & Resinas');
    setFormDescription('Ruta de recolección de alta densidad optimizada para 13.0.');
    setFormCoverImage(ASSETS.hero);
    setFormWaypoints('/way Quel\'Thalas 52.4 38.2 Nodo 1\n/way Quel\'Thalas 55.0 42.0 Nodo 2');
    setFormDifficulty('Media');
    setFormAddons('Routes, TomTom');
    setIsFormModalOpen(true);
  };

  // Open modal for editing
  const handleOpenEditModal = (guide: GuideItem) => {
    setEditingGuideId(guide.id);
    setFormTitle(guide.name);
    setFormSlug(guide.slug);
    setFormZone(guide.zone);
    setFormProfession(guide.profession);
    setFormVisibility(guide.visibility);
    setFormGold(guide.estimatedGoldPerHour);
    setFormMaterial(guide.mainMaterial);
    setFormDescription(guide.description);
    setFormCoverImage(guide.coverImage);
    setFormWaypoints(guide.waypointsMacro);
    setFormDifficulty(guide.difficulty);
    setFormAddons(guide.recommendedAddons);
    setIsFormModalOpen(true);
  };

  // Auto-generate slug from title
  const handleTitleChange = (val: string) => {
    setFormTitle(val);
    if (!editingGuideId) {
      const generated = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      setFormSlug(generated);
    }
  };

  // Save Guide (Create or Edit)
  const handleSaveGuide = (asDraft = false) => {
    if (!formTitle.trim()) {
      onNotify('Por favor escribe un título para la guía');
      return;
    }

    const effectiveVisibility: GuideVisibility = asDraft ? 'BORRADOR' : formVisibility;

    if (editingGuideId) {
      // Update existing
      setGuides(guides.map(g => {
        if (g.id === editingGuideId) {
          return {
            ...g,
            name: formTitle,
            slug: formSlug || g.slug,
            zone: formZone,
            profession: formProfession,
            estimatedGoldPerHour: formGold,
            visibility: effectiveVisibility,
            mainMaterial: formMaterial,
            description: formDescription,
            coverImage: formCoverImage,
            waypointsMacro: formWaypoints,
            difficulty: formDifficulty,
            recommendedAddons: formAddons,
            updatedAt: 'Ahora mismo',
          };
        }
        return g;
      }));
      onNotify(`Guía "${formTitle}" actualizada correctamente.`);
    } else {
      // Create new
      const newGuide: GuideItem = {
        id: `guide-${Date.now()}`,
        name: formTitle,
        slug: formSlug || `ruta-${Date.now()}`,
        zone: formZone,
        profession: formProfession,
        estimatedGoldPerHour: formGold,
        trendPercent: 15,
        visibility: effectiveVisibility,
        viewsCount: 1,
        updatedAt: 'Ahora mismo',
        mainMaterial: formMaterial,
        description: formDescription,
        coverImage: formCoverImage,
        waypointsMacro: formWaypoints,
        difficulty: formDifficulty,
        recommendedAddons: formAddons,
      };
      setGuides([newGuide, ...guides]);
      onNotify(`Nueva guía "${formTitle}" añadida al catálogo.`);
    }

    setIsFormModalOpen(false);
  };

  // Duplicate Guide
  const handleDuplicateGuide = (guide: GuideItem) => {
    const duplicated: GuideItem = {
      ...guide,
      id: `guide-${Date.now()}`,
      name: `${guide.name} (Copia)`,
      slug: `${guide.slug}-copia`,
      visibility: 'BORRADOR',
      viewsCount: 0,
      updatedAt: 'Ahora mismo',
    };
    setGuides([duplicated, ...guides]);
    onNotify(`Guía clonada como borrador: "${duplicated.name}".`);
  };

  // Quick Cycle Visibility
  const handleCycleVisibility = (guide: GuideItem) => {
    const order: GuideVisibility[] = ['PÚBLICA', 'SOLO VIP', 'BORRADOR'];
    const nextIndex = (order.indexOf(guide.visibility) + 1) % order.length;
    const nextVis = order[nextIndex];

    setGuides(guides.map(g => g.id === guide.id ? { ...g, visibility: nextVis, updatedAt: 'Ahora mismo' } : g));
    onNotify(`Visibilidad de "${guide.name}" cambiada a ${nextVis}.`);
  };

  // Delete Guide
  const handleConfirmDelete = () => {
    if (!deletingGuide) return;
    setGuides(guides.filter(g => g.id !== deletingGuide.id));
    onNotify(`Guía "${deletingGuide.name}" eliminada del catálogo.`);
    setDeletingGuide(null);
  };

  // Profession Badge Color Helper
  const getProfessionBadgeStyle = (prof: GuideProfession) => {
    switch (prof) {
      case 'Herboristería':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50';
      case 'Minería':
        return 'bg-amber-950/80 text-amber-300 border-amber-500/50';
      case 'Desuello':
        return 'bg-orange-950/80 text-orange-300 border-orange-500/50';
      case 'Sastrería / Raw Gold':
        return 'bg-purple-950/80 text-purple-300 border-purple-500/50';
      case 'Pesca / Cocina':
        return 'bg-cyan-950/80 text-cyan-300 border-cyan-500/50';
      default:
        return 'bg-purple-950/80 text-purple-300 border-purple-700/50';
    }
  };

  return (
    <div className="w-full space-y-5 font-sans animate-in fade-in duration-300">
      
      {/* =========================================================================
          1. ENCABEZADO DE SECCIÓN & ACCIONES GLOBALES
          ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-cinzel text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
              Catálogo de Guías & Rutas de Farming
            </h2>
            <span className="text-[10px] font-mono font-bold text-amber-300 px-2 py-0.5 rounded-full bg-amber-950/70 border border-amber-500/40">
              CRUD Core 13.0
            </span>
          </div>
          <p className="text-xs sm:text-sm text-purple-300/80 font-rajdhani font-semibold mt-0.5">
            Administración, creación y optimización de rutas de recolección, raw gold y guías de contenido.
          </p>
        </div>

        {/* Botón Primario: + Crear Nueva Ruta / Guía */}
        <motion.button
          id="admin-create-guide-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleOpenCreateModal}
          className="px-4 py-2.5 rounded-xl font-cinzel font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all w-full md:w-auto"
        >
          <Plus className="w-4 h-4 text-black stroke-[3]" />
          <span>+ Crear Nueva Ruta / Guía</span>
        </motion.button>
      </div>

      {/* =========================================================================
          2. KPIS DE RENDIMIENTO DEL CATÁLOGO (TOP CARDS)
          ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        
        {/* KPI 1: Total Guías Publicadas */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-purple-600/70 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Total Guías Publicadas
            </span>
            <div className="w-8 h-8 rounded-lg bg-purple-900/60 border border-purple-700/50 flex items-center justify-center text-purple-300">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-white">
              48 Rutas
            </div>
            <div className="text-[11px] font-mono text-purple-300/80 font-medium mt-0.5">
              20 Públicas • 28 Solo VIP
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 w-[78%]" />
          </div>
        </div>

        {/* KPI 2: Rutas Exclusivas VIP */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-amber-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Rutas Exclusivas VIP
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Crown className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-amber-400 gold-text-glow flex items-center gap-2">
              <span>28 VIP</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-rajdhani font-bold border border-amber-500/30">
                58%
              </span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <span>+4 rutas añadidas este mes</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 w-[58%]" />
          </div>
        </div>

        {/* KPI 3: Promedio de Ganancia Global */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-emerald-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Promedio Ganancia Global
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Coins className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-emerald-300 flex items-center gap-2">
              <span>4,150</span>
              <span className="text-sm font-mono font-bold text-amber-400">g/h</span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-3 h-3 text-emerald-400" />
              <span>+18.2% vs ciclo anterior</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-[82%]" />
          </div>
        </div>

        {/* KPI 4: Ruta Más Popular (24h) */}
        <div className="rounded-2xl border border-purple-800/50 bg-[#0c061a]/95 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-amber-500/50 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
              Ruta Más Popular (24h)
            </span>
            <div className="w-8 h-8 rounded-lg bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
              <Flame className="w-4 h-4" />
            </div>
          </div>

          <div className="my-2">
            <div className="font-cinzel text-lg sm:text-xl font-bold text-white truncate">
              Cosecha Veloz
            </div>
            <div className="text-[11px] font-mono text-amber-300 font-semibold flex items-center gap-1.5 mt-0.5">
              <span className="px-1.5 py-0.2 rounded bg-amber-500/20 border border-amber-500/40 text-amber-400 text-[10px]">
                +25% Tráfico
              </span>
              <span>2,420 visitas</span>
            </div>
          </div>

          <div className="w-full bg-purple-950/80 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-400 to-rose-500 w-[95%]" />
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
            placeholder="Buscar por nombre de guía, zona, profesión o material..."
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
          
          {/* Filtro por Profesión */}
          <div className="flex items-center gap-1.5 bg-purple-950/70 border border-purple-800/60 rounded-xl px-2.5 py-1.5">
            <Filter className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={professionFilter}
              onChange={(e) => setProfessionFilter(e.target.value)}
              className="bg-transparent text-purple-200 focus:outline-none cursor-pointer font-medium"
            >
              <option value="all" className="bg-[#0e071e] text-white">Todas las Profesiones</option>
              <option value="Herboristería" className="bg-[#0e071e] text-emerald-300">Herboristería</option>
              <option value="Minería" className="bg-[#0e071e] text-amber-300">Minería</option>
              <option value="Desuello" className="bg-[#0e071e] text-orange-300">Desuello</option>
              <option value="Sastrería / Raw Gold" className="bg-[#0e071e] text-purple-300">Sastrería / Raw Gold</option>
              <option value="Pesca / Cocina" className="bg-[#0e071e] text-cyan-300">Pesca / Cocina</option>
            </select>
          </div>

          {/* Filtro por Visibilidad */}
          <div className="flex items-center gap-1.5 bg-purple-950/70 border border-purple-800/60 rounded-xl px-2.5 py-1.5">
            <Eye className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={visibilityFilter}
              onChange={(e) => setVisibilityFilter(e.target.value)}
              className="bg-transparent text-purple-200 focus:outline-none cursor-pointer font-medium"
            >
              <option value="all" className="bg-[#0e071e] text-white">Todas las Visibilidades</option>
              <option value="PÚBLICA" className="bg-[#0e071e] text-purple-300">Pública (Free)</option>
              <option value="SOLO VIP" className="bg-[#0e071e] text-amber-400">Solo VIP</option>
              <option value="BORRADOR" className="bg-[#0e071e] text-slate-400">Borrador</option>
            </select>
          </div>

          {/* Filtro por Zona */}
          <div className="flex items-center gap-1.5 bg-purple-950/70 border border-purple-800/60 rounded-xl px-2.5 py-1.5">
            <MapPin className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value)}
              className="bg-transparent text-purple-200 focus:outline-none cursor-pointer font-medium"
            >
              <option value="all" className="bg-[#0e071e] text-white">Todas las Zonas</option>
              <option value="Quel'Thalas" className="bg-[#0e071e] text-white">Quel'Thalas</option>
              <option value="Azj-Kahet" className="bg-[#0e071e] text-white">Azj-Kahet</option>
              <option value="Costa de Eversong" className="bg-[#0e071e] text-white">Costa de Eversong</option>
              <option value="Bosque Canción Eterna" className="bg-[#0e071e] text-white">Bosque Canción Eterna</option>
              <option value="Dornogal / Cavernas" className="bg-[#0e071e] text-white">Dornogal / Cavernas</option>
            </select>
          </div>

          {/* Reset Filters / Refresh */}
          <button
            onClick={() => {
              setSearchQuery('');
              setProfessionFilter('all');
              setVisibilityFilter('all');
              setZoneFilter('all');
              onNotify('Filtros del catálogo restablecidos');
            }}
            className="p-2 rounded-xl bg-purple-950/70 hover:bg-purple-900 border border-purple-800/60 text-purple-300 hover:text-white transition-colors cursor-pointer"
            title="Restablecer filtros"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>

      {/* =========================================================================
          4. TABLA DEL CATÁLOGO (READ / LIST STATE)
          ========================================================================= */}
      <div className="rounded-2xl border border-purple-800/60 bg-[#0c061a]/95 shadow-2xl backdrop-blur-xl overflow-hidden">
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            
            {/* Table Header */}
            <thead>
              <tr className="bg-purple-950/80 border-b border-purple-800/60 text-[10px] font-rajdhani font-bold text-purple-300/80 uppercase tracking-wider">
                <th className="px-4 py-3.5">Ruta / Guía</th>
                <th className="px-4 py-3.5">Profesión</th>
                <th className="px-4 py-3.5">Rendimiento Estimado</th>
                <th className="px-4 py-3.5">Visibilidad / Estado</th>
                <th className="px-4 py-3.5">Uso / Popularidad</th>
                <th className="px-4 py-3.5">Última Actualización</th>
                <th className="px-4 py-3.5 text-right">Acciones CRUD</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-purple-900/40">
              {paginatedGuides.map((guide) => {
                const isVip = guide.visibility === 'SOLO VIP';
                const isDraft = guide.visibility === 'BORRADOR';
                const isPublic = guide.visibility === 'PÚBLICA';

                return (
                  <tr 
                    key={guide.id} 
                    className="hover:bg-purple-900/20 transition-colors group"
                  >
                    
                    {/* 1. Ruta / Guía (Miniatura, Nombre, Zona) */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-purple-700/60 bg-purple-950 shrink-0 shadow-inner group-hover:border-amber-400/60 transition-colors">
                          <img 
                            src={guide.coverImage} 
                            alt={guide.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-white text-xs sm:text-sm truncate hover:text-amber-300 cursor-pointer transition-colors" onClick={() => handleOpenEditModal(guide)}>
                            {guide.name}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-purple-300/80 font-mono mt-0.5">
                            <MapPin className="w-3 h-3 text-purple-400" />
                            <span className="text-purple-200">{guide.zone}</span>
                            <span>•</span>
                            <span className="text-purple-400/80 truncate max-w-[120px]">{guide.mainMaterial}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* 2. Profesión (Badge con Color Temático) */}
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border shadow-inner ${getProfessionBadgeStyle(guide.profession)}`}>
                        {guide.profession === 'Herboristería' && <Leaf className="w-3 h-3" />}
                        {guide.profession === 'Minería' && <Pickaxe className="w-3 h-3" />}
                        {guide.profession === 'Desuello' && <Scissors className="w-3 h-3" />}
                        {guide.profession === 'Sastrería / Raw Gold' && <Sparkles className="w-3 h-3" />}
                        {guide.profession === 'Pesca / Cocina' && <Fish className="w-3 h-3" />}
                        <span>{guide.profession}</span>
                      </span>
                    </td>

                    {/* 3. Rendimiento Estimado (Oro g/h + Trend) */}
                    <td className="px-4 py-3">
                      <div className="space-y-0.5">
                        <div className="font-mono font-bold text-amber-400 gold-text-glow text-xs sm:text-sm flex items-center gap-1">
                          <span>{guide.estimatedGoldPerHour.toLocaleString()}</span>
                          <span className="text-[10px] font-normal text-amber-300/80">g/h</span>
                        </div>
                        <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-0.5">
                          <TrendingUp className="w-2.5 h-2.5 text-emerald-400" />
                          <span>+{guide.trendPercent}% vs base</span>
                        </div>
                      </div>
                    </td>

                    {/* 4. Visibilidad / Estado (PÚBLICA, SOLO VIP, BORRADOR) */}
                    <td className="px-4 py-3">
                      {isVip && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-inner">
                          <Crown className="w-3 h-3 text-amber-400" />
                          <span>SOLO VIP</span>
                        </span>
                      )}
                      {isPublic && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium bg-purple-900/40 text-purple-200 border border-purple-700/50">
                          <Eye className="w-3 h-3 text-purple-300" />
                          <span>PÚBLICA</span>
                        </span>
                      )}
                      {isDraft && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium bg-slate-800 text-slate-400 border border-slate-700">
                          <span>BORRADOR</span>
                        </span>
                      )}
                    </td>

                    {/* 5. Uso / Popularidad */}
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-purple-300">{guide.viewsCount.toLocaleString()} visitas</span>
                        </div>
                        <div className="w-20 bg-purple-950 h-1.5 rounded-full overflow-hidden border border-purple-900/60">
                          <div 
                            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-amber-400"
                            style={{ width: `${Math.min(100, Math.max(15, (guide.viewsCount / 3840) * 100))}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* 6. Última Actualización */}
                    <td className="px-4 py-3 text-purple-300 font-mono text-[11px]">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-purple-400/70" />
                        <span>{guide.updatedAt}</span>
                      </div>
                    </td>

                    {/* 7. Acciones CRUD */}
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        
                        {/* Editar */}
                        <button
                          onClick={() => handleOpenEditModal(guide)}
                          className="p-1.5 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-800/50 text-purple-300 hover:text-white transition-colors cursor-pointer"
                          title="Editar Guía / Ruta"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>

                        {/* Duplicar */}
                        <button
                          onClick={() => handleDuplicateGuide(guide)}
                          className="p-1.5 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-800/50 text-purple-300 hover:text-amber-300 transition-colors cursor-pointer"
                          title="Duplicar Guía"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>

                        {/* Toggle Visibilidad */}
                        <button
                          onClick={() => handleCycleVisibility(guide)}
                          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                            isVip
                              ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 hover:bg-amber-500/30'
                              : isDraft
                              ? 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                              : 'bg-purple-950/60 border-purple-800/50 text-purple-300 hover:text-white'
                          }`}
                          title={`Cambiar Visibilidad (Actual: ${guide.visibility})`}
                        >
                          {isVip ? <Crown className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>

                        {/* Eliminar */}
                        <button
                          onClick={() => setDeletingGuide(guide)}
                          className="p-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-800/50 text-rose-400 hover:text-white transition-colors cursor-pointer"
                          title="Eliminar Guía"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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
          
          {/* Conteo de resultados */}
          <div className="flex items-center gap-2">
            <span>
              Mostrando <strong className="text-white font-mono">1-{paginatedGuides.length}</strong> de <strong className="text-white font-mono">{totalGuidesCount}</strong> guías en el catálogo
            </span>
          </div>

          {/* Botones de navegación de página */}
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
              {currentPage} of {Math.ceil(totalGuidesCount / itemsPerPage)}
            </span>

            <button 
              disabled={currentPage >= Math.ceil(totalGuidesCount / itemsPerPage)}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-800/50 text-purple-300 hover:text-white transition-colors disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button 
              disabled={currentPage >= Math.ceil(totalGuidesCount / itemsPerPage)}
              onClick={() => setCurrentPage(Math.ceil(totalGuidesCount / itemsPerPage))}
              className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-800/50 text-purple-300 hover:text-white transition-colors disabled:opacity-40 cursor-pointer"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>

          {/* Selector de elementos por página */}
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
              <option value={8}>8 por pág.</option>
              <option value={16}>16 por pág.</option>
              <option value={24}>24 por pág.</option>
            </select>
          </div>

        </div>

      </div>

      {/* =========================================================================
          5. MODAL DE CREACIÓN / EDICIÓN (CREATE & UPDATE FORM)
          ========================================================================= */}
      <AnimatePresence>
        {isFormModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-2xl max-h-[90vh] bg-[#0c061a] border border-purple-700/80 rounded-2xl p-5 sm:p-6 shadow-2xl overflow-y-auto space-y-5"
            >
              
              {/* Header Modal */}
              <div className="flex items-center justify-between pb-3 border-b border-purple-800/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                    {editingGuideId ? <Edit3 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                  <div>
                    <h3 className="font-cinzel text-base sm:text-lg font-bold text-white">
                      {editingGuideId ? 'Editar Ruta / Guía de Farming' : 'Crear Nueva Ruta de Farming'}
                    </h3>
                    <p className="text-xs text-purple-300/70 font-rajdhani">
                      Catálogo Midnight 13.0 • WoW Gold Tracker Core
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsFormModalOpen(false)}
                  className="p-1.5 rounded-lg bg-purple-950 text-purple-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Content */}
              <div className="space-y-4 text-xs">
                
                {/* 1. Información Básica */}
                <div className="space-y-3">
                  <h4 className="font-cinzel font-bold text-xs text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span>1. Información Básica & Localización</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                        Título de la Guía *
                      </label>
                      <input
                        type="text"
                        value={formTitle}
                        onChange={(e) => handleTitleChange(e.target.value)}
                        placeholder="Ej. Cosecha Veloz Quel'Thalas"
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                        Slug de URL
                      </label>
                      <input
                        type="text"
                        value={formSlug}
                        onChange={(e) => setFormSlug(e.target.value)}
                        placeholder="ej-cosecha-veloz"
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-purple-200 font-mono focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                        Selector de Zona *
                      </label>
                      <select
                        value={formZone}
                        onChange={(e) => setFormZone(e.target.value as GuideZone)}
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                      >
                        <option value="Quel'Thalas">Quel'Thalas</option>
                        <option value="Azj-Kahet">Azj-Kahet</option>
                        <option value="Costa de Eversong">Costa de Eversong</option>
                        <option value="Bosque Canción Eterna">Bosque Canción Eterna</option>
                        <option value="Dornogal / Cavernas">Dornogal / Cavernas</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                        Selector de Profesión *
                      </label>
                      <select
                        value={formProfession}
                        onChange={(e) => setFormProfession(e.target.value as GuideProfession)}
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                      >
                        <option value="Herboristería">Herboristería</option>
                        <option value="Minería">Minería</option>
                        <option value="Desuello">Desuello</option>
                        <option value="Sastrería / Raw Gold">Sastrería / Raw Gold</option>
                        <option value="Pesca / Cocina">Pesca / Cocina</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Acceso & Métricas Económicas */}
                <div className="space-y-3 pt-2 border-t border-purple-900/60">
                  <h4 className="font-cinzel font-bold text-xs text-amber-400 uppercase tracking-wider">
                    2. Acceso & Métricas Económicas
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                        Nivel de Acceso / Visibilidad
                      </label>
                      <select
                        value={formVisibility}
                        onChange={(e) => setFormVisibility(e.target.value as GuideVisibility)}
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                      >
                        <option value="SOLO VIP">Solo VIP (Bloqueada)</option>
                        <option value="PÚBLICA">Pública (Free)</option>
                        <option value="BORRADOR">Borrador Interno</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                        Oro Estimado / Hora (g/h)
                      </label>
                      <input
                        type="number"
                        value={formGold}
                        onChange={(e) => setFormGold(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-amber-400 font-mono font-bold focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                        Material Principal a Farmear
                      </label>
                      <input
                        type="text"
                        value={formMaterial}
                        onChange={(e) => setFormMaterial(e.target.value)}
                        placeholder="Ej. Loto Arcano, Bismuto R3"
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Contenido de la Guía & Macros */}
                <div className="space-y-3 pt-2 border-t border-purple-900/60">
                  <h4 className="font-cinzel font-bold text-xs text-amber-400 uppercase tracking-wider">
                    3. Contenido, Instrucciones & Waypoints
                  </h4>

                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                      Descripción detallada / Instrucciones de la ruta
                    </label>
                    <textarea
                      rows={3}
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                      placeholder="Explica la estrategia de vuelo, talentos de profesión y buffos recomendados..."
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                        URL Imagen de Portada / Mapa
                      </label>
                      <input
                        type="text"
                        value={formCoverImage}
                        onChange={(e) => setFormCoverImage(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-purple-200 text-xs focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-purple-300 font-rajdhani font-semibold mb-1">
                        Addons Recomendados
                      </label>
                      <input
                        type="text"
                        value={formAddons}
                        onChange={(e) => setFormAddons(e.target.value)}
                        placeholder="FarmHUD, Routes, TomTom"
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-purple-300 font-rajdhani font-semibold mb-1 flex items-center justify-between">
                      <span>Macro de Enfoque / Waypoints (Addon TomTom / Routes)</span>
                      <span className="text-[10px] text-purple-400 font-mono">Formato copiable</span>
                    </label>
                    <textarea
                      rows={3}
                      value={formWaypoints}
                      onChange={(e) => setFormWaypoints(e.target.value)}
                      placeholder="/way Quel'Thalas 52.4 38.2 Loto 1..."
                      className="w-full px-3 py-2 rounded-xl bg-[#06030c] border border-purple-900 text-emerald-400 font-mono text-[11px] focus:outline-none focus:border-amber-400 resize-none shadow-inner"
                    />
                  </div>
                </div>

              </div>

              {/* Botones del Modal */}
              <div className="pt-3 border-t border-purple-800/60 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-800/50 text-purple-300 transition-colors"
                >
                  Cancelar
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSaveGuide(true)}
                    className="px-4 py-2 rounded-xl bg-purple-900/60 hover:bg-purple-800 border border-purple-700/60 text-purple-200 transition-colors"
                  >
                    Guardar Borrador
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSaveGuide(false)}
                    className="px-5 py-2 rounded-xl font-cinzel font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 border border-amber-300 shadow-lg shadow-amber-500/25 cursor-pointer"
                  >
                    {editingGuideId ? 'Guardar Cambios' : 'Publicar Ruta'}
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          DELETE CONFIRMATION MODAL
          ========================================================================= */}
      <AnimatePresence>
        {deletingGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-2xl border border-rose-600/60 bg-[#0d0718] p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center gap-3 text-rose-400">
                <AlertCircle className="w-6 h-6" />
                <h3 className="font-cinzel text-base font-bold text-white">
                  ¿Eliminar Ruta del Catálogo?
                </h3>
              </div>

              <p className="text-xs text-purple-300">
                Estás a punto de eliminar la guía <strong className="text-amber-400 font-semibold">{deletingGuide.name}</strong> ({deletingGuide.zone}). Esta acción no se puede deshacer y los usuarios perderán acceso inmediato.
              </p>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setDeletingGuide(null)}
                  className="px-4 py-2 rounded-xl bg-purple-950 hover:bg-purple-900 text-purple-300 text-xs"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30"
                >
                  Sí, Eliminar Guía
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
