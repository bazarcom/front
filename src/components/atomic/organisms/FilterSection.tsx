'use client';

import { useFilterParams } from '@hooks/useFilterParams';
import { cn } from '@lib/utils';
import { ActiveFilters } from '@molecules/ActiveFilters';
import { SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

import { Sort } from '@/components/atomic/atoms/Filter/Sort';

import { MarketFilter } from './MarketFilter';

type FilterSectionProps = {
  totalProducts: number;
  loading: boolean;
};

/**
 * Məhsulların üstündəki sətir: nəticə sayı + sıralama, altında aktiv filtrlər.
 * Market filtri masaüstündə sol paneldədir; mobil versiyada "Marketlər" düyməsi ilə açılır.
 */
const FilterSection = ({ totalProducts, loading }: FilterSectionProps) => {
  const [marketsOpen, setMarketsOpen] = useState(false);
  const { brands, branches } = useFilterParams();
  const marketCount = brands.length + branches.length;

  return (
    <div className="mt-6 flex flex-col gap-3 md:mt-0">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex min-w-0 items-baseline gap-2">
          <h2 className="text-xl font-semibold text-[#323E40] md:text-2xl">Məhsullar</h2>
          <span className={cn('text-sm text-gray-500 transition-opacity', { 'opacity-0': loading })}>
            {totalProducts.toLocaleString('az')} nəticə
          </span>
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <button
            onClick={() => setMarketsOpen((v) => !v)}
            className={cn('flex h-[44px] items-center gap-2 rounded border bg-white px-3 text-sm font-medium md:hidden', {
              'border-[#549F83] text-[#2F6B55]': marketsOpen || marketCount > 0,
              'border-[rgba(195,200,201,1)] text-[rgba(102,102,102,1)]': !marketsOpen && marketCount === 0,
            })}>
            <SlidersHorizontal className="h-4 w-4" />
            Marketlər
            {marketCount > 0 && <span className="rounded-full bg-[#549F83] px-1.5 text-[11px] leading-[18px] text-white">{marketCount}</span>}
          </button>
          <Sort />
        </div>
      </div>

      {marketsOpen && <MarketFilter className="border border-gray-200 md:hidden" />}

      <ActiveFilters />
    </div>
  );
};

export { FilterSection };
