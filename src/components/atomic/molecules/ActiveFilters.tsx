'use client';

import { MarketLogo } from '@atoms/MarketLogo';
import { getMarketInfo } from '@constants/markets';
import { useFetchFilters } from '@hooks/useFetchFilters';
import { useFilterParams } from '@hooks/useFilterParams';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';

const Chip = ({ children, onRemove }: { children: ReactNode; onRemove: () => void }) => (
  <button
    onClick={onRemove}
    className="group flex h-8 max-w-full items-center gap-1.5 rounded-full border border-[#549F83]/40 bg-[#549F83]/[0.08] pl-2.5 pr-2 text-[13px] font-medium text-[#2F6B55] transition-colors hover:border-[#549F83] hover:bg-[#549F83]/15">
    <span className="flex min-w-0 items-center gap-1.5 truncate">{children}</span>
    <X className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
  </button>
);

/** Seçilmiş filtrlər bir sətirdə: hər biri ✕ ilə silinir, sonda "Hamısını təmizlə". */
const ActiveFilters = () => {
  const { markets, categories: categoryTree } = useFetchFilters();
  const { brands, branches, categories, subcategories, name, update, clearAll, hasAny } = useFilterParams();

  if (!hasAny) return null;

  const branchInfo = new Map(markets.flatMap((m) => m.branches.map((b) => [b.slug, { brand: m.key, short: b.short }] as const)));
  const subTitles = new Map(categoryTree.flatMap((c) => c.subcategories.map((s) => [s.key, s.title] as const)));
  const catTitles = new Map(categoryTree.map((c) => [c.key, c.title] as const));

  return (
    <div className="flex flex-wrap items-center gap-2">
      {name && <Chip onRemove={() => update({ name: null })}>“{name}”</Chip>}

      {brands.map((brand) => {
        const label = getMarketInfo(brand).label;
        const own = branches.filter((s) => branchInfo.get(s)?.brand === brand);
        // Filial seçilməyibsə — brendin bütün filialları; seçilibsə hər filial ayrıca
        if (own.length === 0) {
          return (
            <Chip
              key={brand}
              onRemove={() => update({ brands: brands.filter((b) => b !== brand) })}>
              <MarketLogo
                marketKey={brand}
                size={16}
              />
              {label}
            </Chip>
          );
        }
        return own.map((slug) => (
          <Chip
            key={slug}
            onRemove={() => update({ branches: branches.filter((s) => s !== slug) })}>
            <MarketLogo
              marketKey={brand}
              size={16}
            />
            <span className="truncate">
              {label} · {branchInfo.get(slug)?.short}
            </span>
          </Chip>
        ));
      })}

      {categories.map((key) => (
        <Chip
          key={key}
          onRemove={() => {
            // Qrup silinəndə onun alt kateqoriyaları da silinir
            const own = new Set(categoryTree.find((c) => c.key === key)?.subcategories.map((s) => s.key));
            update({ categories: categories.filter((c) => c !== key), subcategories: subcategories.filter((s) => !own.has(s)) });
          }}>
          {catTitles.get(key) ?? key}
        </Chip>
      ))}

      {subcategories.map((key) => (
        <Chip
          key={key}
          onRemove={() => update({ subcategories: subcategories.filter((s) => s !== key) })}>
          {subTitles.get(key) ?? key}
        </Chip>
      ))}

      <button
        onClick={clearAll}
        className="ml-1 text-[13px] font-medium text-gray-500 underline-offset-2 hover:text-[#E66457] hover:underline">
        Hamısını təmizlə
      </button>
    </div>
  );
};

export { ActiveFilters };
