import { Tag } from '@atoms/Tags/Tag';
import { TagMobile } from '@atoms/Tags/TagMobile';

type BasketTagProps = {
  isMobile: boolean;
  /** Brend açarı (market_name) */
  marketName: string;
  branchShort?: string;
};

const BasketTag = ({ isMobile, marketName, branchShort }: BasketTagProps) => {
  const key = marketName.toLowerCase();
  return isMobile ? (
    <TagMobile
      marketKey={key}
      branchShort={branchShort}
    />
  ) : (
    <Tag
      marketName={key}
      branchShort={branchShort}
    />
  );
};

export { BasketTag };
