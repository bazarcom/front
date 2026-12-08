import { MarketLogo } from '@atoms/MarketLogo';
import { getMarketInfo } from '@constants/markets';
import type { FC } from 'react';
import { Button } from 'react-aria-components';

import { Manat } from '@/icons/Currency/Manat';
import { SvgBag } from '@/icons/SvgBag';
import { cn, productImage } from '@/lib/utils';
import { Basket } from '@/types/basket';
import { Price } from '@/types/price';
import { Product } from '@/types/product';

import { PCardStoreBadge } from './PCardStoreBadge';

type badgeType = 'cheapest' | 'adv' | undefined;

export type MiniPCardProps = {
  badge?: badgeType;
  /** Pəncərədə açılmış məhsul */
  product: Product;
  /** Bir filialdakı təklif (brend, filial, qiymət) */
  offer: Price;
  quantity: number;
  handleAddProduct: (product: Basket) => void;
};

/** Məhsul pəncərəsində bir filialın təklifi: "Bravo · Oazis — 0.70 ₼". */
const MiniPCard: FC<MiniPCardProps> = ({ badge, product, offer, quantity, handleAddProduct }) => {
  const info = getMarketInfo(offer.store_name);
  const branch = offer.branch_short && offer.branch_short !== info.label ? offer.branch_short : null;

  return (
    <div
      className={cn({
        'relative w-full overflow-hidden rounded bg-[#F6F6F6] p-3 transition md:bg-[#FCFCFC] md:hover:shadow-[0px_4px_9px_0px_rgba(0,0,0,0.25)]': true,
        'ps-9': badge !== undefined,
      })}>
      <CardBadge badge={badge} />

      <div className="grid grid-cols-[1fr_min-content] gap-3 md:grid-cols-[40px_1fr_min-content_min-content]">
        <div className="hidden items-center md:flex">
          <MarketLogo
            marketKey={offer.store_name}
            size={32}
          />
        </div>
        <div className="hidden md:block">
          <CardTitle
            title={info.label}
            subtitle={branch ?? offer.branch_name}
          />
        </div>
        <div className="hidden md:block">
          <CardPrice
            price={offer.price}
            oldPrice={offer.old_price}
          />
        </div>
        <div className="flex flex-col justify-between md:hidden">
          <PCardStoreBadge
            marketKey={offer.store_name}
            branchShort={branch}
          />
          <div className="mb-2"></div>
          <CardPrice
            price={offer.price}
            oldPrice={offer.old_price}
          />
        </div>
        <div className="flex items-center">
          <CardBag
            product={product}
            offer={offer}
            quantity={quantity}
            handleAddProduct={handleAddProduct}
          />
        </div>
      </div>
    </div>
  );
};

const CardTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => {
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="text-sm font-semibold text-[#1E285F] md:text-base">{title}</div>
      {subtitle && <div className="text-xs font-medium text-[#999999] md:text-sm">{subtitle}</div>}
    </div>
  );
};

const CardPrice = ({ price, oldPrice }: { price: number; oldPrice?: number | null }) => {
  return (
    <div className="flex h-full w-fit items-center gap-2">
      {oldPrice ? <div className="text-xs text-[#9198A2] line-through">{oldPrice.toFixed(2)}</div> : null}
      <div className="text-base font-bold text-[#237943] md:text-[#3E4E50]">{price.toFixed(2)}</div>
      <Manat className="h-4 w-4 fill-[#237943] md:fill-[#3E4E50]" />
    </div>
  );
};

const CardBag = ({
  product,
  offer,
  quantity,
  handleAddProduct,
}: {
  product: Product;
  offer: Price;
  quantity: number;
  handleAddProduct: (product: Basket) => void;
}) => {
  const logo = getMarketInfo(offer.store_name).logo || '';
  const productDto: Basket = {
    _id: product._id,
    quantity: quantity,
    name: product.name,
    image: productImage(product.image_url),
    offer: {
      _id: offer._id,
      logo,
      price: offer.price,
      discount_price: null,
      image: logo,
      store_name: offer.store_name,
      branch_short: offer.branch_short,
    },
  };

  return (
    <Button
      onPress={() => {
        handleAddProduct(productDto);
      }}
      className="group relative h-9 w-9 cursor-pointer rounded border border-[#199771] bg-[#EFFFFA] p-1.5 focus:outline-none md:h-7 md:w-7">
      <SvgBag className="h-full w-full stroke-[#199771]" />
      <span className="invisible absolute -left-32 top-1/2 z-[9999] -translate-y-1/2 whitespace-nowrap rounded bg-gray-800 px-2 py-1 text-xs text-white opacity-0 transition-all group-hover:visible group-hover:opacity-100">
        Bazarlıq siyahısı
      </span>
    </Button>
  );
};

const CardBadge = ({ badge }: { badge: badgeType }) => {
  if (badge === 'cheapest' || badge === 'adv') {
    return (
      <div
        style={{ writingMode: 'vertical-lr', textOrientation: 'mixed' }}
        className={cn({
          'absolute left-0 top-0 h-full rotate-180 px-0 md:px-1': true,
          'bg-[#FEE4E4] text-[#E66457]': badge === 'cheapest',
          'bg-[#CDF5FE] text-[#00C1E8]': badge === 'adv',
        })}>
        <div className="whitespace-nowrap text-center text-[15px]">{badge === 'cheapest' ? <>Ən ucuz</> : <>Reklam</>}</div>
      </div>
    );
  }
  return <></>;
};

export { MiniPCard };
