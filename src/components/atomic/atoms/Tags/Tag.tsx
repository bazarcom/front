import { MarketLogo } from '@atoms/MarketLogo';
import { dmSans } from '@constants/fonts';
import { getMarketInfo } from '@constants/markets';

type TagProps = {
  /** Brend açarı (market_name) */
  marketName: string;
  branchShort?: string;
};

const Tag = ({ marketName, branchShort }: TagProps) => {
  const info = getMarketInfo(marketName);

  return (
    <div
      style={{ backgroundColor: info.bgColor }}
      className="flex w-fit items-center gap-1.5 overflow-hidden rounded-sm px-2 py-1">
      <div className="rounded-sm bg-white p-0.5">
        <MarketLogo
          marketKey={marketName}
          size={11}
        />
      </div>
      <span
        className={`text-xs ${dmSans.className}`}
        style={{ color: info.marketTextColor }}>
        {info.label}
        {branchShort && branchShort !== info.label ? ` · ${branchShort}` : ''}
      </span>
    </div>
  );
};

export { Tag };
