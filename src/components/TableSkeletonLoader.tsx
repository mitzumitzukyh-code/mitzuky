import React from 'react';

export interface TableSkeletonLoaderProps {
  /**
   * Number of skeleton placeholder rows to render (default 5)
   */
  rows?: number;
  /**
   * Layout preset
   * - 'auction': Casa de subastas (item, realm, current price, historic, profit margin, action)
   * - 'splits': Repartos de oro (run id, service, leader, gold pool, cut %, net per person, status)
   * - 'compact': Simple 3-4 column compact table
   * - 'cards': Grid of 3 card skeletons
   */
  variant?: 'auction' | 'splits' | 'compact' | 'cards';
  /**
   * Whether to display the table header skeleton
   */
  showHeader?: boolean;
  /**
   * Custom container class
   */
  className?: string;
}

export const TableSkeletonLoader: React.FC<TableSkeletonLoaderProps> = ({
  rows = 5,
  variant = 'auction',
  showHeader = true,
  className = '',
}) => {
  const rowArray = Array.from({ length: rows }, (_, i) => i);

  if (variant === 'cards') {
    return (
      <div 
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full ${className}`}
        aria-busy="true"
        aria-label="Cargando tarjetas del sistema..."
      >
        {rowArray.map((idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-purple-800/40 bg-[#0c061a]/80 p-5 space-y-4 animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div className="h-4 w-28 bg-purple-950/80 rounded-md" />
              <div className="h-8 w-8 rounded-lg bg-purple-900/40" />
            </div>
            <div className="space-y-2">
              <div className="h-6 w-3/4 bg-purple-900/50 rounded-lg" />
              <div className="h-3 w-1/2 bg-purple-950/60 rounded" />
            </div>
            <div className="pt-3 border-t border-purple-900/40 flex items-center justify-between">
              <div className="h-4 w-20 bg-amber-500/20 rounded" />
              <div className="h-7 w-24 bg-purple-900/60 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Cargando datos de la subasta..."
      className={`w-full overflow-hidden rounded-2xl border border-purple-900/40 bg-[#0c061a]/90 backdrop-blur-xl ${className}`}
    >
      {/* Optional Table Header Skeleton */}
      {showHeader && (
        <div className="bg-purple-950/40 border-b border-purple-800/40 px-4 py-3 flex items-center justify-between gap-4">
          <div className="h-4 w-36 bg-purple-900/60 rounded animate-pulse" />
          <div className="flex items-center gap-3">
            <div className="h-3 w-20 bg-purple-900/40 rounded animate-pulse hidden sm:block" />
            <div className="h-3 w-16 bg-purple-900/40 rounded animate-pulse" />
          </div>
        </div>
      )}

      {/* Rows Container */}
      <div className="divide-y divide-purple-900/30">
        {rowArray.map((rowIdx) => (
          <div
            key={rowIdx}
            className="p-3.5 sm:p-4 flex items-center justify-between gap-4 animate-pulse bg-purple-950/20 hover:bg-purple-950/30 transition-colors"
          >
            {/* Left: Item / Service info */}
            <div className="flex items-center gap-3 min-w-0 flex-1">
              {/* Icon / Avatar skeleton */}
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-900/40 border border-purple-800/40 shrink-0" />

              <div className="space-y-1.5 flex-1 min-w-0 max-w-xs sm:max-w-sm">
                {/* Title */}
                <div
                  className="h-3.5 sm:h-4 bg-purple-800/50 rounded"
                  style={{ width: `${65 + ((rowIdx * 17) % 30)}%` }}
                />
                {/* Subtitle / Realm / Bosses */}
                <div
                  className="h-2.5 sm:h-3 bg-purple-950/80 rounded"
                  style={{ width: `${40 + ((rowIdx * 23) % 40)}%` }}
                />
              </div>
            </div>

            {/* Middle columns (hidden on smallest screens if needed) */}
            {variant === 'auction' && (
              <div className="hidden md:flex items-center gap-6">
                {/* Current Price */}
                <div className="space-y-1 text-right">
                  <div className="h-3.5 w-16 bg-amber-500/20 rounded ml-auto" />
                  <div className="h-2.5 w-10 bg-purple-950/80 rounded ml-auto" />
                </div>

                {/* Profit Margin / Volume */}
                <div className="space-y-1 text-right">
                  <div className="h-3.5 w-14 bg-emerald-500/20 rounded ml-auto" />
                  <div className="h-2.5 w-12 bg-purple-950/80 rounded ml-auto" />
                </div>
              </div>
            )}

            {variant === 'splits' && (
              <div className="hidden md:flex items-center gap-6">
                {/* Gold Pool */}
                <div className="space-y-1 text-right">
                  <div className="h-3.5 w-20 bg-amber-500/20 rounded ml-auto" />
                  <div className="h-2.5 w-12 bg-purple-950/80 rounded ml-auto" />
                </div>

                {/* Net per player */}
                <div className="space-y-1 text-right">
                  <div className="h-3.5 w-16 bg-emerald-500/20 rounded ml-auto" />
                  <div className="h-2.5 w-14 bg-purple-950/80 rounded ml-auto" />
                </div>
              </div>
            )}

            {/* Right: Status badge & Action button skeleton */}
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="h-6 w-16 sm:w-20 rounded-full bg-purple-900/40 border border-purple-800/40" />
              <div className="h-7 w-7 sm:w-8 sm:h-8 rounded-lg bg-purple-900/30 border border-purple-800/30" />
            </div>
          </div>
        ))}
      </div>

      {/* Footer hint */}
      <div className="px-4 py-2 bg-purple-950/30 border-t border-purple-900/40 flex items-center justify-between text-[10px] font-mono text-purple-400/60">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          <span>Sincronizando índices con Blizzard Realm Gateway...</span>
        </span>
        <span className="hidden sm:inline">Latencia estimada: 45ms</span>
      </div>
    </div>
  );
};
