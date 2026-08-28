import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ChevronDown, 
  ChevronRight, 
  Star, 
  Clover, 
  SlidersHorizontal, 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown, 
  Sparkles, 
  Shield, 
  Gem, 
  Clock, 
  TrendingUp, 
  TrendingDown, 
  Info,
  Check,
  Zap,
  ExternalLink,
  Coins
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS } from '../assets/images';

export interface AuctionItem {
  id: string;
  name: string;
  subName?: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  gold: number;
  silver: number;
  copper?: number;
  itemLevel: number;
  reqLevel: number;
  slot: string;
  armorType: string;
  armorValue: number;
  primaryStat: string;
  stamina: number;
  secondaryStats: { name: string; value: number }[];
  tertiaryStat?: string;
  durability: string;
  sellPrice: { gold: number; silver: number; copper: number };
  bindType: string;
  availableDate: string;
  iconType: string;
}

export const AUCTION_ITEMS_MOCK: AuctionItem[] = [
  {
    id: 'item-1',
    name: 'Visera de placas retorcidas',
    rarity: 'common',
    gold: 3,
    silver: 22,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 12,
    primaryStat: '+4 [Fuerza o Intelecto]',
    stamina: 6,
    secondaryStats: [{ name: 'Aumenta tu índice de celeridad', value: 45 }],
    durability: '60 / 60',
    sellPrice: { gold: 0, silver: 85, copper: 12 },
    bindType: 'Se liga al equiparlo',
    availableDate: '5 de agosto de 2026',
    iconType: 'helm-grey',
  },
  {
    id: 'item-2',
    name: 'Yelmo de placas de hueso',
    rarity: 'epic',
    gold: 3,
    silver: 22,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 18,
    primaryStat: '+8 [Fuerza o Intelecto]',
    stamina: 12,
    secondaryStats: [
      { name: 'Aumenta tu índice de golpe crítico', value: 95 },
      { name: 'Aumenta tu índice de maestría', value: 88 },
    ],
    tertiaryStat: 'Velocidad',
    durability: '80 / 80',
    sellPrice: { gold: 4, silver: 20, copper: 50 },
    bindType: 'Se liga al equiparlo',
    availableDate: '7 de julio de 2026',
    iconType: 'helm-purple',
  },
  {
    id: 'item-3',
    name: 'Yelmo Valarsmidd',
    rarity: 'uncommon',
    gold: 3,
    silver: 75,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 14,
    primaryStat: '+5 [Fuerza o Intelecto]',
    stamina: 8,
    secondaryStats: [
      { name: 'Aumenta tu índice de golpe crítico', value: 70 },
      { name: '+ 70 Versatilidad', value: 70 },
    ],
    durability: '70 / 70',
    sellPrice: { gold: 2, silver: 40, copper: 10 },
    bindType: 'Se liga al equiparlo',
    availableDate: '7 de junio de 2026',
    iconType: 'helm-green',
  },
  {
    id: 'item-4',
    name: 'Yelmo de placas cutre',
    rarity: 'common',
    gold: 5,
    silver: 89,
    copper: 0,
    itemLevel: 0,
    reqLevel: 48,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 10,
    primaryStat: '+4 [Fuerza o Intelecto]',
    stamina: 5,
    secondaryStats: [{ name: 'Aumenta tu índice de maestría', value: 40 }],
    durability: '50 / 50',
    sellPrice: { gold: 1, silver: 12, copper: 40 },
    bindType: 'Se liga al equiparlo',
    availableDate: '23 de junio de 2026',
    iconType: 'helm-grey',
  },
  {
    id: 'item-5',
    name: 'Visera de placas forradas de lacto',
    rarity: 'epic',
    gold: 6,
    silver: 80,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 17,
    primaryStat: '+7 [Fuerza o Intelecto]',
    stamina: 10,
    secondaryStats: [
      { name: 'Aumenta tu índice de celeridad', value: 110 },
      { name: 'Aumenta tu índice de maestría', value: 95 },
    ],
    durability: '75 / 75',
    sellPrice: { gold: 3, silver: 90, copper: 15 },
    bindType: 'Se liga al equiparlo',
    availableDate: '23 de junio de 2026',
    iconType: 'helm-purple',
  },
  {
    id: 'item-6',
    name: 'Visera de placas corroída',
    rarity: 'rare',
    gold: 7,
    silver: 31,
    copper: 0,
    itemLevel: 1,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [
      { name: 'Aumenta tu índice de golpe crítico', value: 85 },
      { name: '+ 85 Versatilidad', value: 85 },
    ],
    durability: '70 / 70',
    sellPrice: { gold: 3, silver: 15, copper: 60 },
    bindType: 'Se liga al equiparlo',
    availableDate: '12 de mayo de 2026',
    iconType: 'helm-blue',
  },
  {
    id: 'item-7',
    name: 'Visera de placas derruida',
    rarity: 'rare',
    gold: 8,
    silver: 20,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 8,
    secondaryStats: [{ name: 'Aumenta tu índice de celeridad', value: 90 }],
    durability: '70 / 70',
    sellPrice: { gold: 2, silver: 80, copper: 0 },
    bindType: 'Se liga al equiparlo',
    availableDate: '2 de noviembre de 2026',
    iconType: 'helm-blue',
  },
  {
    id: 'item-8',
    name: 'Visera de placas horadada',
    rarity: 'rare',
    gold: 10,
    silver: 6,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 16,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [
      { name: 'Aumenta tu índice de golpe crítico', value: 95 },
      { name: 'Aumenta tu índice de maestría', value: 80 },
    ],
    durability: '70 / 70',
    sellPrice: { gold: 3, silver: 50, copper: 20 },
    bindType: 'Se liga al equiparlo',
    availableDate: '17 de agosto de 2026',
    iconType: 'helm-blue',
  },
  {
    id: 'item-9',
    name: 'Visera de placas arruinada',
    rarity: 'rare',
    gold: 12,
    silver: 81,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [{ name: '+ 100 Versatilidad', value: 100 }],
    durability: '70 / 70',
    sellPrice: { gold: 4, silver: 10, copper: 5 },
    bindType: 'Se liga al equiparlo',
    availableDate: '9 de septiembre de 2026',
    iconType: 'helm-blue',
  },
  {
    id: 'item-10',
    name: 'Visera quebradiza',
    rarity: 'common',
    gold: 15,
    silver: 67,
    copper: 0,
    itemLevel: 2,
    reqLevel: 45,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 11,
    primaryStat: '+4 [Fuerza o Intelecto]',
    stamina: 5,
    secondaryStats: [{ name: 'Aumenta tu índice de celeridad', value: 50 }],
    durability: '55 / 55',
    sellPrice: { gold: 1, silver: 70, copper: 30 },
    bindType: 'Se liga al equiparlo',
    availableDate: '15 de agosto de 2026',
    iconType: 'helm-grey',
  },
  {
    id: 'item-11',
    name: 'Casco de gólem',
    rarity: 'uncommon',
    gold: 19,
    silver: 99,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 16,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 10,
    secondaryStats: [
      { name: 'Aumenta tu índice de maestría', value: 105 },
      { name: '+ 90 Versatilidad', value: 90 },
    ],
    durability: '75 / 75',
    sellPrice: { gold: 4, silver: 50, copper: 0 },
    bindType: 'Se liga al equiparlo',
    availableDate: '10 de agosto de 2026',
    iconType: 'helm-green',
  },
  {
    id: 'item-12',
    name: 'Yelmo Espina Negra',
    rarity: 'uncommon',
    gold: 26,
    silver: 16,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [
      { name: 'Aumenta tu índice de golpe crítico', value: 115 },
      { name: 'Aumenta tu índice de celeridad', value: 105 },
    ],
    durability: '70 / 70',
    sellPrice: { gold: 5, silver: 10, copper: 80 },
    bindType: 'Se liga al equiparlo',
    availableDate: '8 de agosto de 2026',
    iconType: 'helm-green',
  },
  {
    id: 'item-13',
    name: 'Yelmo Huesonliin',
    rarity: 'uncommon',
    gold: 22,
    silver: 40,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [
      { name: 'Aumenta tu índice de maestría', value: 110 },
      { name: '+ 95 Versatilidad', value: 95 },
    ],
    durability: '70 / 70',
    sellPrice: { gold: 4, silver: 80, copper: 0 },
    bindType: 'Se liga al equiparlo',
    availableDate: '8 de junio de 2026',
    iconType: 'helm-green',
  },
  {
    id: 'item-14',
    name: 'Yelmo de placas deslurido',
    rarity: 'common',
    gold: 22,
    silver: 77,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 13,
    primaryStat: '+5 [Fuerza o Intelecto]',
    stamina: 7,
    secondaryStats: [{ name: 'Aumenta tu índice de celeridad', value: 75 }],
    durability: '60 / 60',
    sellPrice: { gold: 3, silver: 20, copper: 40 },
    bindType: 'Se liga al equiparlo',
    availableDate: '5 de mayo de 2026',
    iconType: 'helm-grey',
  },
  {
    id: 'item-15',
    name: 'Yelmo Malacscuma',
    rarity: 'uncommon',
    gold: 23,
    silver: 79,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [
      { name: 'Aumenta tu índice de golpe crítico', value: 120 },
      { name: '+ 105 Versatilidad', value: 105 },
    ],
    durability: '70 / 70',
    sellPrice: { gold: 5, silver: 45, copper: 0 },
    bindType: 'Se liga al equiparlo',
    availableDate: '10 de mayo de 2026',
    iconType: 'helm-green',
  },
  {
    id: 'item-16',
    name: 'Yelmo de Compariante',
    rarity: 'uncommon',
    gold: 25,
    silver: 1,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [
      { name: 'Aumenta tu índice de celeridad', value: 118 },
      { name: 'Aumenta tu índice de maestría', value: 110 },
    ],
    durability: '70 / 70',
    sellPrice: { gold: 5, silver: 80, copper: 50 },
    bindType: 'Se liga al equiparlo',
    availableDate: '22 de julio de 2026',
    iconType: 'helm-green',
  },
  {
    id: 'item-17',
    name: 'Gran yelmo de la Compañía Aspafresno',
    subName: 'de la Hoja Rauda',
    rarity: 'uncommon',
    gold: 25,
    silver: 28,
    copper: 0,
    itemLevel: 19,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [
      { name: 'Aumenta tu índice de golpe crítico', value: 122 },
      { name: 'Aumenta tu índice de celeridad', value: 122 },
      { name: '+ 122 Versatilidad', value: 122 },
      { name: 'Aumenta tu índice de maestría', value: 122 },
    ],
    tertiaryStat: 'Velocidad',
    durability: '70 / 70',
    sellPrice: { gold: 6, silver: 90, copper: 91 },
    bindType: 'Se liga al equiparlo',
    availableDate: 'Hace 10 dias',
    iconType: 'helm-green',
  },
  {
    id: 'item-18',
    name: 'Yelmo Riscopétreo',
    rarity: 'common',
    gold: 25,
    silver: 97,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 14,
    primaryStat: '+5 [Fuerza o Intelecto]',
    stamina: 8,
    secondaryStats: [{ name: 'Aumenta tu índice de maestría', value: 85 }],
    durability: '65 / 65',
    sellPrice: { gold: 4, silver: 15, copper: 20 },
    bindType: 'Se liga al equiparlo',
    availableDate: 'Hace 5 dias',
    iconType: 'helm-grey',
  },
  {
    id: 'item-19',
    name: 'Casco de la Mano Destrozada',
    rarity: 'uncommon',
    gold: 30,
    silver: 0,
    copper: 0,
    itemLevel: 1,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [
      { name: 'Aumenta tu índice de golpe crítico', value: 130 },
      { name: '+ 115 Versatilidad', value: 115 },
    ],
    durability: '70 / 70',
    sellPrice: { gold: 6, silver: 20, copper: 0 },
    bindType: 'Se liga al equiparlo',
    availableDate: '18 de junio de 2026',
    iconType: 'helm-green',
  },
  {
    id: 'item-20',
    name: 'Yelmo Aguja del Filo',
    rarity: 'uncommon',
    gold: 30,
    silver: 0,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [
      { name: 'Aumenta tu índice de celeridad', value: 125 },
      { name: 'Aumenta tu índice de maestría', value: 120 },
    ],
    durability: '70 / 70',
    sellPrice: { gold: 6, silver: 50, copper: 0 },
    bindType: 'Se liga al equiparlo',
    availableDate: '14 de junio de 2026',
    iconType: 'helm-green',
  },
  {
    id: 'item-21',
    name: 'Yelmo de acero rojo',
    rarity: 'common',
    gold: 30,
    silver: 23,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 14,
    primaryStat: '+5 [Fuerza o Intelecto]',
    stamina: 8,
    secondaryStats: [{ name: 'Aumenta tu índice de celeridad', value: 90 }],
    durability: '65 / 65',
    sellPrice: { gold: 4, silver: 90, copper: 10 },
    bindType: 'Se liga al equiparlo',
    availableDate: '15 de junio de 2026',
    iconType: 'helm-grey',
  },
  {
    id: 'item-22',
    name: 'Yelmoo Froscollo',
    rarity: 'uncommon',
    gold: 33,
    silver: 72,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 15,
    primaryStat: '+6 [Fuerza o Intelecto]',
    stamina: 9,
    secondaryStats: [
      { name: 'Aumenta tu índice de golpe crítico', value: 135 },
      { name: '+ 125 Versatilidad', value: 125 },
    ],
    durability: '70 / 70',
    sellPrice: { gold: 7, silver: 10, copper: 0 },
    bindType: 'Se liga al equiparlo',
    availableDate: '15 de junio de 2026',
    iconType: 'helm-green',
  },
  {
    id: 'item-23',
    name: 'Yelmo de Jandvik',
    rarity: 'uncommon',
    gold: 49,
    silver: 99,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 16,
    primaryStat: '+7 [Fuerza o Intelecto]',
    stamina: 10,
    secondaryStats: [
      { name: 'Aumenta tu índice de celeridad', value: 140 },
      { name: 'Aumenta tu índice de maestría', value: 130 },
    ],
    durability: '75 / 75',
    sellPrice: { gold: 8, silver: 90, copper: 0 },
    bindType: 'Se liga al equiparlo',
    availableDate: '12 de agosto de 2026',
    iconType: 'helm-green',
  },
  {
    id: 'item-24',
    name: 'Casso comido por gorms',
    rarity: 'common',
    gold: 50,
    silver: 0,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 14,
    primaryStat: '+5 [Fuerza o Intelecto]',
    stamina: 8,
    secondaryStats: [{ name: '+ 95 Versatilidad', value: 95 }],
    durability: '65 / 65',
    sellPrice: { gold: 6, silver: 0, copper: 0 },
    bindType: 'Se liga al equiparlo',
    availableDate: '3 de febrero de 2026',
    iconType: 'helm-grey',
  },
  {
    id: 'item-25',
    name: 'Casco de placas liguras',
    rarity: 'common',
    gold: 50,
    silver: 0,
    copper: 0,
    itemLevel: 0,
    reqLevel: 50,
    slot: 'Cabeza',
    armorType: 'Placas',
    armorValue: 14,
    primaryStat: '+5 [Fuerza o Intelecto]',
    stamina: 8,
    secondaryStats: [{ name: 'Aumenta tu índice de golpe crítico', value: 100 }],
    durability: '65 / 65',
    sellPrice: { gold: 6, silver: 50, copper: 0 },
    bindType: 'Se liga al equiparlo',
    availableDate: '9 de agosto de 2026',
    iconType: 'helm-grey',
  },
];

export const MARKET_TRENDS_ITEMS = [
  { name: 'Bismuth Oks', change: '+25.4%', price: '1,255g', icon: 'gem' },
  { name: "Sylvanas' Egil", change: '+15.7%', price: '1,255g', icon: 'shard' },
  { name: 'Frost Lotus', change: '+15.5%', price: '325g', icon: 'herb' },
  { name: 'Vellilothed Thnest', change: '+19.5%', price: '3.155g', icon: 'leather' },
  { name: 'Kealthas Saunthard', change: '+8.7%', price: '425g', icon: 'rune' },
];

export const REALM_OPTIONS = [
  'Aggramar US',
  'Illidan US',
  'Area 52 US',
  'Stormrage US',
  'Tarren Mill EU',
  'Silvermoon EU',
  'Ragnaros EU',
];

interface AuctionTerminalViewProps {
  onBackToCarries?: () => void;
  onSelectForCalc?: (gold: number, label: string) => void;
}

export const AuctionTerminalView: React.FC<AuctionTerminalViewProps> = ({
  onBackToCarries,
  onSelectForCalc,
}) => {
  // State variables
  const [selectedRealm, setSelectedRealm] = useState('Aggramar US');
  const [realmDropdownOpen, setRealmDropdownOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [farmingMode, setFarmingMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);

  // Categories expansion
  const [expandedCategory, setExpandedCategory] = useState<string>('Armadura');
  const [expandedSubCategory, setExpandedSubCategory] = useState<string>('Placas');
  const [selectedSlot, setSelectedSlot] = useState<string>('Cabeza');
  const [selectedTertiary, setSelectedTertiary] = useState<string | null>(null);

  // Sorting
  const [sortField, setSortField] = useState<'price' | 'name' | 'itemLevel' | 'date'>('price');
  const [sortAsc, setSortAsc] = useState(true);

  // Selected item (Default to item-17: Gran yelmo de la Compañía Aspafresno)
  const [selectedItemId, setSelectedItemId] = useState<string>('item-17');
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  // Categories list
  const mainCategories = [
    { id: 'Armas', name: 'Armas' },
    { 
      id: 'Armadura', 
      name: 'Armadura', 
      subcategories: ['Placas', 'Malla', 'Cuero', 'Tela', 'Miscelánea', 'Cosmético'] 
    },
    { id: 'Contenedores', name: 'Contenedores' },
    { id: 'Gemas', name: 'Gemas' },
    { id: 'Mejoras de objetos', name: 'Mejoras de objetos' },
    { id: 'Consumibles', name: 'Consumibles' },
    { id: 'Glifos', name: 'Glifos' },
    { id: 'Componentes', name: 'Componentes' },
    { id: 'Recetas', name: 'Recetas' },
  ];

  const plateSlots = [
    'Tallado rúnico',
    'Cabeza',
    'Hombro',
    'Pecho',
    'Cintura',
    'Piernas',
    'Pasteles',
    'Muñecas',
    'Manos',
  ];

  const tertiaryStats = [
    'Velocidad',
    'Robo de vida',
    'Eludir',
    'Indestructible',
  ];

  // Filtered & Sorted items
  const displayedItems = useMemo(() => {
    let list = [...AUCTION_ITEMS_MOCK];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(item => 
        item.name.toLowerCase().includes(q) || 
        (item.subName && item.subName.toLowerCase().includes(q))
      );
    }

    if (selectedTertiary) {
      list = list.filter(item => item.tertiaryStat === selectedTertiary);
    }

    list.sort((a, b) => {
      if (sortField === 'price') {
        const priceA = a.gold * 10000 + a.silver * 100 + (a.copper || 0);
        const priceB = b.gold * 10000 + b.silver * 100 + (b.copper || 0);
        return sortAsc ? priceA - priceB : priceB - priceA;
      }
      if (sortField === 'name') {
        return sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      }
      if (sortField === 'itemLevel') {
        return sortAsc ? a.itemLevel - b.itemLevel : b.itemLevel - a.itemLevel;
      }
      return 0;
    });

    return list;
  }, [searchQuery, selectedTertiary, sortField, sortAsc]);

  // Active item for tooltip (hovered item or selected item)
  const activeItem = useMemo(() => {
    const targetId = hoveredItemId || selectedItemId;
    return AUCTION_ITEMS_MOCK.find(item => item.id === targetId) || AUCTION_ITEMS_MOCK[16];
  }, [hoveredItemId, selectedItemId]);

  // Helper for Rarity Color
  const getRarityTextColor = (rarity: AuctionItem['rarity']) => {
    switch (rarity) {
      case 'uncommon':
        return 'text-emerald-400';
      case 'rare':
        return 'text-sky-400';
      case 'epic':
        return 'text-purple-400';
      case 'legendary':
        return 'text-amber-500';
      default:
        return 'text-slate-200';
    }
  };

  // Helper for Coin Icons
  const renderCoinPrice = (gold: number, silver: number, copper: number = 0) => {
    return (
      <div className="inline-flex items-center gap-2 font-rajdhani font-semibold text-xs sm:text-sm">
        {gold > 0 && (
          <span className="flex items-center gap-1 text-slate-100 font-bold">
            <span>{gold}</span>
            <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 border border-amber-200 shadow-sm flex items-center justify-center text-[8px] font-black text-amber-950">
              ●
            </span>
          </span>
        )}
        <span className="flex items-center gap-1 text-slate-200">
          <span>{silver}</span>
          <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400 border border-slate-100 shadow-sm flex items-center justify-center text-[8px] font-black text-slate-700">
            ●
          </span>
        </span>
        {copper > 0 && (
          <span className="flex items-center gap-1 text-slate-300">
            <span>{copper}</span>
            <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-amber-700 via-amber-800 to-amber-900 border border-amber-600 shadow-sm flex items-center justify-center text-[8px] font-black text-amber-200">
              ●
            </span>
          </span>
        )}
      </div>
    );
  };

  // Helper for mini helmet item icon
  const renderItemIcon = (rarity: AuctionItem['rarity']) => {
    let borderColor = 'border-slate-500';
    let bgColor = 'bg-slate-800';

    if (rarity === 'uncommon') {
      borderColor = 'border-emerald-500/70';
      bgColor = 'bg-emerald-950/60';
    } else if (rarity === 'rare') {
      borderColor = 'border-sky-500/70';
      bgColor = 'bg-sky-950/60';
    } else if (rarity === 'epic') {
      borderColor = 'border-purple-500/70';
      bgColor = 'bg-purple-950/60';
    }

    return (
      <div className={`w-6 h-6 rounded border ${borderColor} ${bgColor} flex items-center justify-center shrink-0 shadow-sm p-0.5 relative overflow-hidden group-hover:scale-105 transition-transform`}>
        <Shield className={`w-3.5 h-3.5 ${getRarityTextColor(rarity)}`} />
      </div>
    );
  };

  return (
    <div className="w-full space-y-3.5 animate-in fade-in duration-300">
      
      {/* 1. Terminal Top Sub-bar Search */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full mb-4">
        
        {/* Left: Realm Selector (Aggramar US) + Favorite & Farming Buttons */}
        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          {/* Realm Selector Dropdown */}
          <div className="relative">
            <button
              id="terminal-realm-btn"
              onClick={() => setRealmDropdownOpen(!realmDropdownOpen)}
              className="bg-purple-950/40 border border-purple-800/50 rounded-lg px-3 py-2 text-sm text-gray-200 flex items-center justify-between gap-2 cursor-pointer hover:bg-purple-900/40 hover:border-purple-600 transition-colors min-w-[155px]"
            >
              <span className="font-medium text-gray-200">{selectedRealm}</span>
              <ChevronDown className={`w-4 h-4 text-purple-400 transition-transform ${realmDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {realmDropdownOpen && (
              <div className="absolute left-0 mt-1.5 w-48 rounded-xl border border-purple-700/60 bg-[#120826] p-1.5 shadow-2xl z-50 animate-in fade-in">
                {REALM_OPTIONS.map((realm) => (
                  <button
                    key={realm}
                    onClick={() => {
                      setSelectedRealm(realm);
                      setRealmDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      selectedRealm === realm
                        ? 'bg-purple-800/70 text-amber-300 font-bold'
                        : 'text-purple-200 hover:bg-purple-900/40 hover:text-white'
                    }`}
                  >
                    {realm}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Integrated Action Buttons: Star (Favorite) & Clover (Farming) */}
          <div className="flex items-center gap-1 bg-purple-950/40 border border-purple-800/50 rounded-lg p-1">
            {/* Star Favorite Button */}
            <button
              id="terminal-fav-btn"
              onClick={() => setIsFavorite(!isFavorite)}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center transition-all cursor-pointer ${
                isFavorite
                  ? 'bg-amber-500/25 text-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.3)]'
                  : 'text-purple-400 hover:text-amber-300 hover:bg-purple-900/40'
              }`}
              title="Añadir a favoritos"
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400' : ''}`} />
            </button>

            {/* Clover (Farming Mode) Button */}
            <button
              id="terminal-clover-btn"
              onClick={() => setFarmingMode(!farmingMode)}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center transition-all cursor-pointer ${
                farmingMode
                  ? 'bg-emerald-950/80 text-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.3)]'
                  : 'text-purple-400 hover:text-emerald-400 hover:bg-purple-900/40'
              }`}
              title="Modo Farming Activo"
            >
              <Clover className="w-4 h-4 text-emerald-400" />
            </button>
          </div>
        </div>

        {/* Right: Search Input + Filtrar Dropdown + Buscar Button covering entire width */}
        <div className="flex-1 flex items-center gap-2 w-full">
          {/* Search Input (Buscar...) */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
            <input
              id="terminal-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-purple-950/40 border border-purple-800/50 text-sm text-gray-200 placeholder-purple-400/50 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40 transition-all font-sans"
            />
          </div>

          {/* Filtrar Dropdown */}
          <div className="relative shrink-0">
            <button
              id="terminal-filter-btn"
              onClick={() => setFilterDropdownOpen(!filterDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-950/40 hover:bg-purple-900/50 border border-purple-800/50 text-sm font-medium text-gray-200 cursor-pointer transition-colors"
            >
              <span>Filtrar</span>
              <ChevronDown className={`w-3.5 h-3.5 text-purple-400 transition-transform ${filterDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {filterDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-48 rounded-xl border border-purple-700/60 bg-[#120826] p-2 shadow-2xl z-50 animate-in fade-in space-y-1 text-xs">
                <div className="text-[10px] font-bold text-purple-400 uppercase font-rajdhani px-1">
                  Filtrar por Rareza
                </div>
                <button onClick={() => { setSelectedTertiary(null); setFilterDropdownOpen(false); }} className="w-full text-left px-2 py-1.5 rounded hover:bg-purple-900/40 text-gray-200">Todos</button>
                <button onClick={() => setFilterDropdownOpen(false)} className="w-full text-left px-2 py-1.5 rounded hover:bg-purple-900/40 text-emerald-400">Poco común (Verde)</button>
                <button onClick={() => setFilterDropdownOpen(false)} className="w-full text-left px-2 py-1.5 rounded hover:bg-purple-900/40 text-sky-400">Raro (Azul)</button>
                <button onClick={() => setFilterDropdownOpen(false)} className="w-full text-left px-2 py-1.5 rounded hover:bg-purple-900/40 text-purple-400">Épico (Morado)</button>
              </div>
            )}
          </div>

          {/* Primary Purple Buscar Button */}
          <button
            id="terminal-buscar-btn"
            onClick={() => {}}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 hover:from-purple-500 hover:to-indigo-600 text-sm font-semibold text-white border border-purple-400/30 shadow-lg shadow-purple-900/40 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] shrink-0"
          >
            Buscar
          </button>
        </div>

      </div>

      {/* Main 3-Column Terminal Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start">
        
        {/* 2. Left Sidebar: Categories & Filters (Col 3) */}
        <div className="lg:col-span-3 rounded-xl border border-purple-900/50 bg-[#0c061a]/95 p-3 space-y-2.5 shadow-xl backdrop-blur-md">
          <div className="space-y-1">
            {mainCategories.map((cat) => {
              const isExpanded = expandedCategory === cat.id;

              return (
                <div key={cat.id} className="space-y-1">
                  {/* Category Header Button */}
                  <button
                    onClick={() => setExpandedCategory(isExpanded ? '' : cat.id)}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      isExpanded
                        ? 'bg-purple-900/40 border border-purple-700/60 text-amber-300 shadow-inner'
                        : 'text-purple-200/80 hover:bg-purple-900/20 hover:text-white'
                    }`}
                  >
                    <span>{cat.name}</span>
                    {cat.subcategories && (
                      <ChevronDown className={`w-3.5 h-3.5 text-purple-400 transition-transform ${isExpanded ? 'rotate-180 text-amber-400' : ''}`} />
                    )}
                  </button>

                  {/* Subcategories (e.g. Armadura -> Placas, Malla, Cuero, Tela) */}
                  {isExpanded && cat.subcategories && (
                    <div className="pl-2 space-y-1 border-l-2 border-purple-900/60 ml-2 mt-1">
                      {cat.subcategories.map((sub) => {
                        const isSubActive = expandedSubCategory === sub;

                        return (
                          <div key={sub} className="space-y-1">
                            <button
                              onClick={() => setExpandedSubCategory(isSubActive ? '' : sub)}
                              className={`w-full flex items-center justify-between px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
                                isSubActive
                                  ? 'text-purple-100 font-bold bg-purple-950/80 border border-purple-700/50'
                                  : 'text-purple-300/70 hover:text-purple-100 hover:bg-purple-900/20'
                              }`}
                            >
                              <span>{sub}</span>
                              {sub === 'Placas' && (
                                <ChevronDown className={`w-3 h-3 text-purple-400 transition-transform ${isSubActive ? 'rotate-180' : ''}`} />
                              )}
                            </button>

                            {/* Placas Slot Filters + Tertiary Stats */}
                            {isSubActive && sub === 'Placas' && (
                              <div className="pl-2 space-y-0.5 ml-1 border-l border-purple-800/40 py-1">
                                {plateSlots.map((slot) => {
                                  const isSlotActive = selectedSlot === slot;
                                  return (
                                    <button
                                      key={slot}
                                      onClick={() => setSelectedSlot(slot)}
                                      className={`w-full text-left px-2 py-0.5 rounded text-[11px] font-medium transition-all cursor-pointer ${
                                        isSlotActive
                                          ? 'bg-purple-800/90 text-white font-bold shadow-sm shadow-purple-700/40'
                                          : 'text-purple-300/70 hover:text-purple-100 hover:bg-purple-900/30'
                                      }`}
                                    >
                                      {slot}
                                    </button>
                                  );
                                })}

                                {/* Tertiary Stats (Bright Emerald Green) */}
                                <div className="pt-2 mt-1 border-t border-purple-900/50 space-y-0.5">
                                  {tertiaryStats.map((stat) => {
                                    const isStatActive = selectedTertiary === stat;
                                    return (
                                      <button
                                        key={stat}
                                        onClick={() => setSelectedTertiary(isStatActive ? null : stat)}
                                        className={`w-full text-left px-2 py-0.5 rounded text-[11px] font-bold text-emerald-400 transition-colors flex items-center justify-between cursor-pointer ${
                                          isStatActive
                                            ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'
                                            : 'hover:bg-emerald-950/30'
                                        }`}
                                      >
                                        <span>{stat}</span>
                                        {isStatActive && <Check className="w-3 h-3 text-emerald-400" />}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Center Table: Auction Results (Col 6) */}
        <div className="lg:col-span-6 rounded-xl border border-purple-900/50 bg-[#0c061a]/95 p-3 shadow-xl backdrop-blur-md overflow-hidden flex flex-col min-h-[580px]">
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-purple-900/50 text-[11px] font-rajdhani font-bold text-purple-300 uppercase tracking-wider select-none">
                  {/* Sortable Precio Column */}
                  <th 
                    onClick={() => {
                      if (sortField === 'price') setSortAsc(!sortAsc);
                      else { setSortField('price'); setSortAsc(true); }
                    }}
                    className="pb-2.5 pl-2 cursor-pointer hover:text-amber-300 transition-colors"
                  >
                    <span className="inline-flex items-center gap-1">
                      <span>Precio</span>
                      <span className="text-amber-400 font-black text-xs">
                        {sortField === 'price' && (sortAsc ? '↑' : '↓')}
                      </span>
                    </span>
                  </th>

                  {/* Sortable Nombre Column */}
                  <th 
                    onClick={() => {
                      if (sortField === 'name') setSortAsc(!sortAsc);
                      else { setSortField('name'); setSortAsc(true); }
                    }}
                    className="pb-2.5 px-2 cursor-pointer hover:text-purple-100 transition-colors"
                  >
                    <span>Nombre</span>
                  </th>

                  {/* Sortable Niv Column */}
                  <th 
                    onClick={() => {
                      if (sortField === 'itemLevel') setSortAsc(!sortAsc);
                      else { setSortField('itemLevel'); setSortAsc(false); }
                    }}
                    className="pb-2.5 px-2 text-center cursor-pointer hover:text-purple-100 transition-colors"
                  >
                    <span>Niv</span>
                  </th>

                  {/* Disponible Column */}
                  <th className="pb-2.5 pr-2 text-right">
                    <span>Disponible</span>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-purple-950/40 text-xs">
                {displayedItems.map((item) => {
                  const isSelected = selectedItemId === item.id;
                  const isHovered = hoveredItemId === item.id;

                  return (
                    <tr
                      key={item.id}
                      onClick={() => {
                        setSelectedItemId(item.id);
                        if (onSelectForCalc) {
                          onSelectForCalc(item.gold, item.name);
                        }
                      }}
                      onMouseEnter={() => setHoveredItemId(item.id)}
                      onMouseLeave={() => setHoveredItemId(null)}
                      className={`cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-purple-950/60 border-l-4 border-purple-500 shadow-inner'
                          : isHovered
                          ? 'bg-purple-900/20'
                          : 'hover:bg-purple-900/10'
                      }`}
                    >
                      {/* Price (Gold, Silver, Copper) */}
                      <td className="py-2 pl-2 whitespace-nowrap">
                        {renderCoinPrice(item.gold, item.silver, item.copper)}
                      </td>

                      {/* Item Icon + Name with WoW Rarity Colors */}
                      <td className="py-2 px-2">
                        <div className="flex items-center gap-2">
                          {renderItemIcon(item.rarity)}
                          <span className={`font-medium ${getRarityTextColor(item.rarity)} hover:underline line-clamp-1`}>
                            {item.name}
                          </span>
                        </div>
                      </td>

                      {/* Niv */}
                      <td className="py-2 px-2 text-center font-rajdhani font-semibold text-slate-300">
                        {item.itemLevel}
                      </td>

                      {/* Disponible */}
                      <td className="py-2 pr-2 text-right font-rajdhani text-[11px] text-purple-300/80 whitespace-nowrap">
                        {item.availableDate}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Footer count indicator */}
          <div className="pt-2 border-t border-purple-900/40 flex items-center justify-between text-[11px] text-purple-400 font-rajdhani">
            <span>Mostrando {displayedItems.length} objetos en subasta</span>
            <span>Escaneado: Blizzard AH API</span>
          </div>

        </div>

        {/* 4. Right Sidebar: WoW Tooltip & Void Chest Illustration & Tres Trends (Col 3) */}
        <div className="lg:col-span-3 space-y-3.5">
          
          {/* Top Right: Abyssal Void Chest Artwork with dark ethereal aura */}
          <div className="relative rounded-xl border border-purple-900/50 bg-[#0c061a]/95 p-2 overflow-hidden shadow-xl">
            <div className="relative h-36 sm:h-40 rounded-lg overflow-hidden flex items-center justify-center bg-[#07040e]">
              <div className="absolute w-36 h-36 rounded-full bg-purple-600/30 blur-2xl pointer-events-none" />
              <img
                src={ASSETS.goldChest}
                alt="Cofre Abisal de Vacío"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center filter brightness-105 contrast-110 transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c061a] via-transparent to-transparent pointer-events-none opacity-80" />
              
              <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#07040d]/90 backdrop-blur-md border border-purple-600/40 text-[10px] font-rajdhani font-bold text-amber-300">
                COFRE ABISAL • REPARTOS ACTIVOS
              </div>
            </div>
          </div>

          {/* Authentic WoW Item Tooltip (Dynamic from activeItem) */}
          <div className="rounded-lg bg-[#07040d]/95 border border-purple-800/80 p-3.5 shadow-2xl text-xs space-y-1.5 font-sans relative backdrop-blur-xl">
            
            {/* Item Title in WoW Rarity Color */}
            <div className={`font-bold text-sm sm:text-base leading-tight ${getRarityTextColor(activeItem.rarity)}`}>
              {activeItem.name} {activeItem.subName && <span className="block text-xs">{activeItem.subName}</span>}
            </div>

            {/* Item Level */}
            <div className="text-amber-400 font-semibold text-xs">
              Nivel de objeto {activeItem.itemLevel > 0 ? activeItem.itemLevel : 19}
            </div>

            {/* Binding Status */}
            <div className="text-slate-200">
              {activeItem.bindType}
            </div>

            {/* Slot and Armor Type */}
            <div className="flex items-center justify-between text-slate-200 pt-0.5">
              <span>{activeItem.slot}</span>
              <span className="text-slate-300">{activeItem.armorType}</span>
            </div>

            {/* Armor Value */}
            <div className="text-slate-200">
              {activeItem.armorValue} armadura
            </div>

            {/* Primary Stats & Stamina */}
            <div className="text-slate-100 font-medium">
              <div>{activeItem.primaryStat}</div>
              <div>+{activeItem.stamina} aguante</div>
            </div>

            {/* Secondary Stats in Bright Green */}
            <div className="space-y-0.5 text-emerald-400 font-medium pt-0.5">
              {activeItem.secondaryStats.map((sec, idx) => (
                <div key={idx}>
                  {sec.name.includes('+') ? sec.name : `${sec.name} + ${sec.value} p.`}
                </div>
              ))}
            </div>

            {/* Durability & Required Level */}
            <div className="pt-1.5 border-t border-purple-900/50 text-[11px] text-slate-300 space-y-0.5">
              <div>Durabilidad {activeItem.durability}</div>
              <div>Necesitas ser de nivel {activeItem.reqLevel}</div>
            </div>

            {/* NPC Sell Price with Real Coins */}
            <div className="pt-1 flex items-center justify-between text-[11px] text-slate-300">
              <span>Precio de venta:</span>
              <div className="flex items-center gap-1 font-rajdhani font-semibold">
                <span className="text-amber-300 flex items-center gap-0.5">
                  {activeItem.sellPrice.gold} <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                </span>
                <span className="text-slate-300 flex items-center gap-0.5">
                  {activeItem.sellPrice.silver} <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
                </span>
                <span className="text-amber-600 flex items-center gap-0.5">
                  {activeItem.sellPrice.copper} <span className="w-2.5 h-2.5 rounded-full bg-amber-700 inline-block" />
                </span>
              </div>
            </div>

          </div>

          {/* Market Stats & TRES TRENDS (24H) */}
          <div className="rounded-xl border border-purple-900/50 bg-[#0c061a]/95 p-3 space-y-2.5 shadow-xl">
            
            {/* Mini Market Summary */}
            <div className="space-y-1 pb-2 border-b border-purple-900/40 text-xs font-rajdhani">
              <div className="flex items-center justify-between text-purple-300/80">
                <span>Market Volume</span>
                <span className="text-slate-100 font-bold flex items-center gap-1">
                  24.5M <span className="text-emerald-400 text-[10px]">+15.9%</span>
                </span>
              </div>
              <div className="flex items-center justify-between text-purple-300/80">
                <span>Market Total Price</span>
                <span className="text-amber-400 font-bold flex items-center gap-1">
                  1.255g <span className="text-rose-400 text-[10px]">-2.7%</span>
                </span>
              </div>
            </div>

            {/* Top Gainers Trends */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-purple-300 uppercase font-rajdhani tracking-wider">
                  TRES TRENDS
                </span>
                <span className="text-[10px] text-purple-400/70 font-rajdhani">
                  Top Gainers (24h)
                </span>
              </div>

              <div className="space-y-1.5">
                {MARKET_TRENDS_ITEMS.map((trend, idx) => (
                  <div
                    key={idx}
                    className="p-1.5 rounded-lg bg-[#140a2a]/60 hover:bg-[#1a0e38] border border-purple-900/30 flex items-center justify-between text-xs transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded bg-purple-900/50 border border-purple-600/40 flex items-center justify-center text-purple-300 text-[10px] font-bold">
                        {idx + 1}
                      </div>
                      <span className="font-medium text-slate-200 line-clamp-1">{trend.name}</span>
                    </div>

                    <div className="flex items-center gap-2 font-rajdhani font-bold">
                      <span className="text-emerald-400 text-[11px]">{trend.change}</span>
                      <span className="text-amber-400">{trend.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
