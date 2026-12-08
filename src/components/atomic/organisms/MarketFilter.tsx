'use client';

import { MarketLogo } from '@atoms/MarketLogo';
import { getMarketInfo } from '@constants/markets';
import { useFetchFilters } from '@hooks/useFetchFilters';
import { useFilterParams } from '@hooks/useFilterParams';
import { cn } from '@lib/utils';
import { Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';

import { MarketOption } from '@/types/filters';

const Checkbox = ({ checked, partial }: { checked: boolean; partial?: boolean }) => (
  <span
    aria-hidden
    className={cn('grid h-[18px] w-[18px] shrink-0 place-items-center rounded border transition-colors', {
      'border-[#549F83] bg-[#549F83] text-white': checked,
      'border-gray-300 bg-white': !checked,
    })}>
    {checked && (partial ? <span className="h-0.5 w-2.5 rounded bg-white" /> : <Check className="h-3 w-3" strokeWidth={3} />)}
  </span>
);

/**
 * Market filtri (sol paneldə, mobil versiyada açılan paneldə).
 *   Brend seçilir  -> URL: market_name=bravo,araz   (brendin bütün filialları)
 *   Filial seçilir -> URL: branch=<slug>,...         (yalnız həmin filiallar)
 */
const MarketFilter = ({ className }: { className?: string }) => {
  const { markets, loading } = useFetchFilters();
  const { brands, branches, update } = useFilterParams();

  if (loading) {
    return (
      <div className={cn('flex flex-col gap-2 rounded-sm bg-white p-3', className)}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-7 animate-pulse rounded bg-gray-100"
          />
        ))}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col rounded-sm bg-white py-2', className)}>
      <div className="flex items-center justify-between px-3 pb-1.5 pt-1">
        <span className="text-base font-semibold text-category-label">Marketlər</span>
        {(brands.length > 0 || branches.length > 0) && (
          <button
            onClick={() => update({ brands: [], branches: [] })}
            className="text-xs font-medium text-[#11654C] hover:underline">
            Təmizlə
          </button>
        )}
      </div>
      {markets.map((market) => (
        <MarketRow
          key={market.key}
          market={market}
          brands={brands}
          branches={branches}
          update={update}
        />
      ))}
    </div>
  );
};

type MarketRowProps = {
  market: MarketOption;
  brands: string[];
  branches: string[];
  update: ReturnType<typeof useFilterParams>['update'];
};

const MarketRow = ({ market, brands, branches, update }: MarketRowProps) => {
  const info = getMarketInfo(market.key, market.label);
  const ownSlugs = new Set(market.branches.map((b) => b.slug));
  const selectedBranches = branches.filter((s) => ownSlugs.has(s));
  const isActive = brands.includes(market.key);
  const hasBranches = market.branches.length > 1;
  const [open, setOpen] = useState(selectedBranches.length > 0);

  const toggleBrand = () => {
    if (isActive) {
      // Brend çıxarılır — onun seçilmiş filialları da
      update({ brands: brands.filter((k) => k !== market.key), branches: branches.filter((s) => !ownSlugs.has(s)) });
    } else {
      update({ brands: [...brands, market.key] });
    }
  };

  const toggleBranch = (slug: string) => {
    const next = branches.includes(slug) ? branches.filter((s) => s !== slug) : [...branches, slug];
    // Filial həmişə öz brendi ilə birlikdə seçilir
    update({ brands: isActive ? brands : [...brands, market.key], branches: next });
  };

  const selectAllBranches = () => {
    update({ brands: isActive ? brands : [...brands, market.key], branches: branches.filter((s) => !ownSlugs.has(s)) });
  };

  return (
    <div className={cn('mx-1 rounded-md', { 'bg-[#549F83]/[0.06]': isActive })}>
      <div className="flex items-center">
        <button
          onClick={toggleBrand}
          className="flex min-w-0 flex-1 items-center gap-2.5 rounded-md px-2 py-1.5 text-left hover:bg-gray-50">
          <Checkbox checked={isActive} />
          <MarketLogo
            marketKey={market.key}
            size={22}
          />
          <span className={cn('truncate text-sm', isActive ? 'font-semibold text-[#384648]' : 'text-category-text')}>{info.label}</span>
          {isActive && selectedBranches.length > 0 && (
            <span className="shrink-0 rounded-full bg-[#549F83] px-1.5 text-[11px] font-semibold leading-[18px] text-white">
              {selectedBranches.length}/{market.branches.length}
            </span>
          )}
          <span className="ml-auto shrink-0 text-xs text-gray-400">{market.count.toLocaleString('az')}</span>
        </button>
        {hasBranches ? (
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={`${info.label} filialları`}
            title={`${market.branches.length} filial`}
            className="flex h-8 shrink-0 items-center gap-0.5 rounded-md px-1.5 text-[11px] text-gray-500 hover:bg-gray-50">
            {market.branches.length}
            <ChevronDown className={cn('h-4 w-4 transition-transform', { 'rotate-180': open })} />
          </button>
        ) : (
          <span className="w-[38px] shrink-0" />
        )}
      </div>

      {hasBranches && open && (
        <div className="flex flex-col pb-1.5 pl-[38px] pr-2">
          <BranchRow
            label="Bütün filiallar"
            checked={isActive && selectedBranches.length === 0}
            onClick={selectAllBranches}
          />
          {market.branches.map((branch) => (
            <BranchRow
              key={branch.slug}
              label={branch.short}
              title={branch.name}
              count={branch.count}
              checked={branches.includes(branch.slug)}
              onClick={() => toggleBranch(branch.slug)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

type BranchRowProps = { label: string; title?: string; count?: number; checked: boolean; onClick: () => void };

const BranchRow = ({ label, title, count, checked, onClick }: BranchRowProps) => (
  <button
    onClick={onClick}
    title={title}
    className="flex items-center gap-2 rounded px-1.5 py-1 text-left text-[13px] hover:bg-gray-50">
    <Checkbox checked={checked} />
    <span className={cn('truncate', checked ? 'font-medium text-[#384648]' : 'text-gray-600')}>{label}</span>
    {typeof count === 'number' && <span className="ml-auto shrink-0 text-[11px] text-gray-400">{count.toLocaleString('az')}</span>}
  </button>
);

export { MarketFilter };
