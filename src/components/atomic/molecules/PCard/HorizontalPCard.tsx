'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useContext } from 'react';
import { Button } from 'react-aria-components';

import { useBasket } from '@/hooks/useBasket';
import { Manat } from '@/icons/Currency/Manat';
import { SvgBag } from '@/icons/SvgBag';
import { productImage, productToBasket } from '@/lib/utils';

import { CardContext } from './PCard';
import { isSingleOffer, PCardCheapest, PCardOffers } from './PCardOffers';
import { PCardStoreBadge } from './PCardStoreBadge';

const HorizontalPCard = () => {
  const product = useContext(CardContext);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="relative grid grid-cols-[1fr_min-content] gap-6 overflow-hidden rounded bg-white py-2 ps-8 md:grid-cols-[min-content_1fr_min-content] md:py-4 md:ps-14">
      <div className="relative hidden h-[118px] w-[148px] rounded-md bg-[#F6F6F6] p-1 md:block">
        {product.market_name && isSingleOffer(product.offers_count) && (
          <div className="absolute left-3 top-3 z-20">
            <PCardStoreBadge
              marketKey={product.market_name}
              branchShort={product.branch_short}
            />
          </div>
        )}
        <Image
          src={productImage(product.image_url)}
          className="object-contain"
          alt={product.name}
          fill
          sizes="148px"
        />
      </div>
      <PCardBadge />
      <div className="flex flex-col justify-between gap-2">
        <div className="block md:hidden">
          {product.market_name && isSingleOffer(product.offers_count) && (
            <PCardStoreBadge
              marketKey={product.market_name}
              branchShort={product.branch_short}
            />
          )}
        </div>
        <PCardTitle />
        <PCardOffers />
      </div>
      <PCardPrice />
    </motion.div>
  );
};

const PCardTitle = () => {
  const product = useContext(CardContext);

  return (
    <div className="line-clamp-1 max-w-[400px] text-sm font-semibold text-[#1E285F] hover:underline md:line-clamp-3 md:text-2xl">
      {product.name}
    </div>
  );
};

const PCardPrice = () => {
  const product = useContext(CardContext);
  const price = product.price ?? 0;
  const oldPrice = product.old_price;
  const { handleAddProduct } = useBasket();

  const handleAddToBasket = () => {
    const basketProduct = productToBasket(product, 1);
    handleAddProduct(basketProduct);
  };

  return (
    <div className="flex items-center justify-between gap-3 pe-2 md:pe-7">
      <div className="flex flex-col gap-1">
        {oldPrice && (
          <div className="flex items-center gap-1">
            <div className="text-sm font-medium text-[#9198A2] line-through md:text-base">{oldPrice.toFixed(2)}</div>
            <Manat className="h-4 w-4 fill-[#9198A2] md:h-5 md:w-5" />
          </div>
        )}
        <div className="flex items-center gap-1 md:gap-2">
          <div className="text-xl font-bold text-[#549F83] md:text-[26px]">{price.toFixed(2)}</div>
          <Manat className="h-5 w-5 fill-[#549F83] md:h-6 md:w-6" />
        </div>
        <PCardCheapest />
      </div>
      <Button
        onPress={handleAddToBasket}
        className="group relative h-9 w-9 shrink-0 cursor-pointer rounded border border-[#199771] bg-[#EFFFFA] p-1.5 focus:outline-none md:h-8 md:w-8">
        <SvgBag className="h-full w-full stroke-[#199771]" />
        <span className="invisible absolute -left-32 top-1/2 z-[9999] -translate-y-1/2 whitespace-nowrap rounded bg-gray-800 px-2 py-1 text-xs text-white opacity-0 transition-all group-hover:visible group-hover:opacity-100">
          Bazarlıq siyahısı
        </span>
      </Button>
    </div>
  );
};

const PCardBadge = () => {
  const product = useContext(CardContext);
  if ((product.offers_count ?? 1) <= 1) return null;

  return (
    <div
      style={{ writingMode: 'vertical-lr', textOrientation: 'mixed' }}
      className="absolute left-0 top-0 h-full rotate-180 bg-[#FEE4E4] px-0 text-center text-sm text-[#E66457] md:bg-[#FFB887]/15 md:px-2 md:text-base">
      <div>Ən ucuz</div>
    </div>
  );
};

export { HorizontalPCard };
