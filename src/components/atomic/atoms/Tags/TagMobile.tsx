import { MarketLogo } from '@atoms/MarketLogo';
import { dmSans } from '@constants/fonts';
import { getMarketInfo } from '@constants/markets';

type TagMobileProps = {
  /** Brend açarı (market_name) */
  marketKey: string;
  branchShort?: string;
};

const TagMobile = ({ marketKey, branchShort }: TagMobileProps) => {
  const info = getMarketInfo(marketKey);

  return (
    <div
      style={{ backgroundColor: info.bgColor }}
      className="flex items-center justify-center gap-1 overflow-hidden rounded-b-lg rounded-t-sm px-1 py-[3px]">
      <div className="rounded-sm bg-white p-[1px]">
        <MarketLogo
          marketKey={marketKey}
          size={10}
        />
      </div>
      <span
        className={`${dmSans.className} truncate whitespace-nowrap font-light`}
        style={{ color: info.marketTextColor, fontSize: '10px' }}>
        {branchShort && branchShort !== info.label ? branchShort : info.label}
      </span>
    </div>
  );
};

export { TagMobile };
