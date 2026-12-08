'use client';

import { MarketLogo } from '@atoms/MarketLogo';
import { getMarketInfo } from '@constants/markets';
import { useContext } from 'react';

import { useParamPath } from '@/hooks/useParamPath';

import { CardContext } from './PCard';

const MAX_LOGOS = 4;

/**
 * Məhsul bir neçə filialda satılırsa: brend logoları + "8 filialda · 0.49–0.55 ₼".
 * Kliklə məhsul pəncərəsi açılır və bütün filialların qiymətləri göstərilir.
 */
const PCardOffers = () => {
  const product = useContext(CardContext);
  const paramPath = useParamPath();
  const count = product.offers_count ?? 1;

  if (count <= 1) return null;

  const brands = product.brands ?? [product.market_name];
  const min = product.min_price ?? product.price ?? 0;
  const max = product.max_price ?? min;

  return (
    <button
      type="button"
      onClick={() => paramPath({ name: 'product', key: String(product._id) })}
      className="relative z-10 mb-3 flex w-fit max-w-full items-center gap-2 rounded-md bg-[#F3F8F6] py-1 pl-1 pr-2 text-left transition-colors hover:bg-[#E6F2EC]">
      <div className="flex -space-x-1.5">
        {brands.slice(0, MAX_LOGOS).map((brand) => (
          <span
            key={brand}
            className="grid h-6 w-6 place-items-center rounded-full bg-white ring-2 ring-[#F3F8F6]">
            <MarketLogo
              marketKey={brand}
              size={16}
            />
          </span>
        ))}
      </div>
      <span className="truncate text-[11px] font-medium text-[#11654C] md:text-xs">
        {count} filialda
        {max > min ? <span className="font-normal text-gray-500"> · {min.toFixed(2)}–{max.toFixed(2)} ₼</span> : null}
      </span>
    </button>
  );
};

/**
 * Bir neçə filialda satılan məhsul üçün: göstərilən qiymətin hansı filiala aid olduğu.
 * "Ən ucuz: [logo] Spar · Axundov"
 */
const PCardCheapest = () => {
  const product = useContext(CardContext);
  if ((product.offers_count ?? 1) <= 1) return null;

  const label = getMarketInfo(product.market_name).label;
  const branch = product.branch_short && product.branch_short !== label ? ` · ${product.branch_short}` : '';

  return (
    <div
      className="flex min-w-0 items-center gap-1 text-[11px] text-gray-500 md:text-xs"
      title={`Ən ucuz qiymət: ${label}${branch}`}>
      <span className="shrink-0">Ən ucuz:</span>
      <MarketLogo
        marketKey={product.market_name}
        size={14}
      />
      <span className="truncate font-medium text-[#384648]">
        {label}
        {branch}
      </span>
    </div>
  );
};

/** Kartdakı market nişanı yalnız məhsul tək filialda satılanda göstərilir. */
const isSingleOffer = (offersCount?: number) => (offersCount ?? 1) <= 1;

export { isSingleOffer,PCardCheapest, PCardOffers };
