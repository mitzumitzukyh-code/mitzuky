export interface MythicService {
  id: string;
  name: string;
  badgeLevel: string;
  badgeColor: 'blue' | 'orange' | 'purple' | 'emerald';
  dungeonBosses: number;
  minIlvl: number;
  estimatedGold: number;
  currencyPrefix?: string;
  featured?: boolean;
  dungeonsIncluded: string[];
  lootIlvl: number;
  imageUrl?: string;
}

export interface RaidTier {
  id: string;
  name: string;
  difficulty: 'N' | 'H' | 'M';
  difficultyLabel: string;
  bossesCount: number;
  goldPerRun: number;
  minIlvl: number;
  achievementsLoot: string;
  schedule: string;
  imageUrl?: string;
}

export interface GoldSplitRow {
  id: string;
  service: string;
  type: 'mythic' | 'raid' | 'pvp' | 'custom';
  totalGold: number;
  communityCutPercent: number;
  membersCount: number;
  netPerPerson: number;
  date: string;
  status: 'Completado' | 'En Progreso' | 'Pendiente';
  imageUrl?: string;
}

export interface TrendItem {
  id: string;
  title: string;
  iconType: 'mythic' | 'raid' | 'pvp';
  percentage: number;
  amountGold: number;
  trend: 'up' | 'down';
}

export interface LiveStats {
  playersOnline: number;
  activeRoutes: number;
  goldBankedToday: string;
  apiResponseMs: number;
  patchVersion: string;
}

export interface FarmingGuide {
  id: string;
  title: string;
  zone: string;
  profession: string;
  description: string;
  goldPerHour: number;
  goldPerHourFormatted: string;
  yieldGrowthPercent: number;
  difficulty: 'Fácil' | 'Media' | 'Avanzada';
  imageUrl: string;
  tags: string[];
  isSaved?: boolean;
}

export interface TickerMarketItem {
  id: string;
  name: string;
  price: string;
  change: string;
  isPositive: boolean;
  icon: string;
}

