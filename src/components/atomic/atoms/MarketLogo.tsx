import { getMarketInfo } from '@constants/markets';
import Image from 'next/image';

import { cn } from '@/lib/utils';

type MarketLogoProps = {
  marketKey: string;
  /** piksel ölçüsü */
  size?: number;
  className?: string;
};

/** Brend logosu; logo faylı olmayan şəbəkə üçün baş hərf rəngli dairədə. */
const MarketLogo = ({ marketKey, size = 20, className }: MarketLogoProps) => {
  const info = getMarketInfo(marketKey);

  if (info.logo) {
    return (
      <Image
        src={info.logo}
        alt={info.label}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={cn('shrink-0 rounded-full object-contain', className)}
      />
    );
  }

  return (
    <span
      aria-label={info.label}
      style={{
        width: size,
        height: size,
        backgroundColor: info.bgColor === '#FFF' || info.bgColor === '#F3F3F3' ? '#549F83' : info.bgColor,
        fontSize: Math.max(8, Math.round(size * 0.5)),
      }}
      className={cn('grid shrink-0 place-items-center rounded-full font-bold uppercase leading-none text-white', className)}>
      {info.label.charAt(0)}
    </span>
  );
};

export { MarketLogo };
