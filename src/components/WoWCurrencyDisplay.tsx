import React from 'react';

export interface WoWCurrencyDisplayProps {
  /**
   * Numeric amount. By default treated as whole Gold (e.g. 12500 -> 12,500g).
   * If isCopper is true, 10000 -> 1g 00s 00c.
   */
  amount: number;
  /**
   * If true, amount is treated as total copper value (1g = 100s = 10000c).
   * Default is false (amount represents Gold).
   */
  isCopper?: boolean;
  /**
   * Rendering style:
   * - 'full': shows gold, silver (if any or forced), and copper (if any or forced)
   * - 'compact': abbreviates large gold amounts (e.g. 1.2M g, 45.5k g)
   * - 'gold-only': only shows the gold portion
   * - 'auto': shows silver and copper only if non-zero or if amount < 100g
   */
  format?: 'full' | 'compact' | 'gold-only' | 'auto';
  /**
   * Display size of text and coin badges
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /**
   * Whether to display 0s and 0c when full breakdown is rendered
   */
  showZeroSilver?: boolean;
  showZeroCopper?: boolean;
  /**
   * Adds glowing gold text shadow
   */
  showGlow?: boolean;
  /**
   * Custom additional classes
   */
  className?: string;
  /**
   * Shows prefix like + or - or custom string
   */
  prefix?: string;
}

/**
 * Utility helper to break down any numeric value into WoW gold, silver, copper
 */
export function parseWoWCurrency(amount: number, isCopper: boolean = false) {
  const isNegative = amount < 0;
  const abs = Math.abs(amount);

  let gold = 0;
  let silver = 0;
  let copper = 0;

  if (isCopper) {
    const totalCopper = Math.floor(abs);
    gold = Math.floor(totalCopper / 10000);
    silver = Math.floor((totalCopper % 10000) / 100);
    copper = totalCopper % 100;
  } else {
    gold = Math.floor(abs);
    const decimalPart = abs - gold;
    if (decimalPart > 0) {
      const totalDecCopper = Math.round(decimalPart * 10000);
      silver = Math.floor(totalDecCopper / 100);
      copper = totalDecCopper % 100;
    }
  }

  return {
    isNegative,
    gold,
    silver,
    copper,
    formattedGold: gold.toLocaleString('en-US'),
  };
}

/**
 * Compact number formatter (e.g. 1.5M, 24.5k)
 */
export function formatCompactGold(gold: number): string {
  if (gold >= 1000000) {
    return (gold / 1000000).toFixed(gold % 1000000 === 0 ? 0 : 1) + 'M';
  }
  if (gold >= 10000) {
    return (gold / 1000).toFixed(gold % 1000 === 0 ? 0 : 1) + 'k';
  }
  return gold.toLocaleString('en-US');
}

export const WoWCurrencyDisplay: React.FC<WoWCurrencyDisplayProps> = ({
  amount,
  isCopper = false,
  format = 'auto',
  size = 'md',
  showZeroSilver = false,
  showZeroCopper = false,
  showGlow = false,
  className = '',
  prefix = '',
}) => {
  const { isNegative, gold, silver, copper, formattedGold } = parseWoWCurrency(amount, isCopper);

  // Size mapping
  const sizeConfig = {
    xs: {
      text: 'text-[11px]',
      coin: 'w-3 h-3 text-[7px]',
      gap: 'gap-1',
    },
    sm: {
      text: 'text-xs',
      coin: 'w-3.5 h-3.5 text-[8px]',
      gap: 'gap-1.5',
    },
    md: {
      text: 'text-sm font-semibold',
      coin: 'w-4 h-4 text-[9px]',
      gap: 'gap-1.5',
    },
    lg: {
      text: 'text-base sm:text-lg font-bold',
      coin: 'w-4.5 h-4.5 text-[10px]',
      gap: 'gap-2',
    },
    xl: {
      text: 'text-xl sm:text-2xl font-black font-cinzel',
      coin: 'w-5 h-5 text-[11px]',
      gap: 'gap-2.5',
    },
  }[size];

  const ariaDescription = `${isNegative ? 'Menos ' : ''}${formattedGold} monedas de oro${
    silver > 0 ? `, ${silver} de plata` : ''
  }${copper > 0 ? `, ${copper} de cobre` : ''}`;

  // Decide what to render based on format mode
  const shouldRenderSilver =
    format === 'full'
      ? showZeroSilver || silver > 0
      : format === 'auto'
      ? silver > 0 && gold < 1000
      : false;

  const shouldRenderCopper =
    format === 'full'
      ? showZeroCopper || copper > 0
      : format === 'auto'
      ? copper > 0 && gold < 10
      : false;

  return (
    <span
      className={`inline-flex items-center select-none font-mono ${sizeConfig.text} ${sizeConfig.gap} ${className}`}
      aria-label={ariaDescription}
      title={ariaDescription}
    >
      {/* Prefix (+ / - / Custom) */}
      {(prefix || isNegative) && (
        <span className={isNegative ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
          {isNegative ? '-' : prefix}
        </span>
      )}

      {/* Gold Part */}
      <span className="inline-flex items-center gap-1">
        <span
          className={`text-amber-300 font-bold tracking-tight ${
            showGlow ? 'gold-text-glow drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]' : ''
          }`}
        >
          {format === 'compact' ? formatCompactGold(gold) : formattedGold}
        </span>
        
        {/* Gold Coin Icon */}
        <span
          className={`relative shrink-0 rounded-full inline-flex items-center justify-center font-bold font-sans text-amber-950 bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-600 border border-yellow-200 shadow-sm shadow-amber-950/60 ring-1 ring-amber-500/50 ${sizeConfig.coin}`}
          aria-hidden="true"
        >
          <span className="leading-none select-none">g</span>
        </span>
      </span>

      {/* Silver Part */}
      {shouldRenderSilver && (
        <span className="inline-flex items-center gap-1">
          <span className="text-slate-300 font-medium">{silver}</span>
          <span
            className={`relative shrink-0 rounded-full inline-flex items-center justify-center font-bold font-sans text-slate-900 bg-gradient-to-br from-slate-100 via-slate-300 to-slate-400 border border-slate-200 shadow-sm ring-1 ring-slate-400/50 ${sizeConfig.coin}`}
            aria-hidden="true"
          >
            <span className="leading-none select-none">s</span>
          </span>
        </span>
      )}

      {/* Copper Part */}
      {shouldRenderCopper && (
        <span className="inline-flex items-center gap-1">
          <span className="text-amber-600 font-medium">{copper}</span>
          <span
            className={`relative shrink-0 rounded-full inline-flex items-center justify-center font-bold font-sans text-amber-950 bg-gradient-to-br from-amber-600 via-orange-700 to-amber-900 border border-amber-500 shadow-sm ring-1 ring-amber-700/50 ${sizeConfig.coin}`}
            aria-hidden="true"
          >
            <span className="leading-none select-none">c</span>
          </span>
        </span>
      )}
    </span>
  );
};
