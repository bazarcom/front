import { MarketLogo } from '@atoms/MarketLogo';
import { getMarketInfo } from '@constants/markets';

type PCardStoreBadgeProps = {
  /** Brend açarı (market_name) */
  marketKey: string;
  /** Filialın qısa adı ("Oazis") — varsa brendin yanında göstərilir */
  branchShort?: string | null;
};

/** Kartın üstündəki market nişanı: logo + "Bravo · Oazis". */
const PCardStoreBadge = ({ marketKey, branchShort }: PCardStoreBadgeProps) => {
  const info = getMarketInfo(marketKey);

  return (
    <div
      style={{ backgroundColor: info.bgColor }}
      title={branchShort ? `${info.label} — ${branchShort}` : info.label}
      className="flex w-fit max-w-full items-center gap-1 rounded-[3px] px-2 py-1 shadow-sm">
      <div className="grid h-4 w-4 shrink-0 place-items-center rounded-sm bg-white">
        <MarketLogo
          marketKey={marketKey}
          size={14}
        />
      </div>
      <span
        style={{ color: info.marketTextColor }}
        className="truncate text-xs font-normal">
        {info.label}
        {branchShort && branchShort !== info.label && <span className="opacity-80"> · {branchShort}</span>}
      </span>
    </div>
  );
};

export { PCardStoreBadge };
