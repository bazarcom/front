'use client';

import { getCategoryIcon } from '@constants/categoryIcons';
import { useSelectCategory } from '@hooks/useSelectCategory';
import { cn } from '@lib/utils';
import Image from 'next/image';

import { CategoryOption } from '@/types/filters';

const CategoryItemMobile = ({ category }: { category: CategoryOption }) => {
  const { setCategory, isCategoryExists } = useSelectCategory();
  const isActive = isCategoryExists('category', category.key);
  const icon = getCategoryIcon(category.key);

  const handleCategoryClick = () => {
    setCategory('category', category.key);
  };

  return (
    <button
      onClick={handleCategoryClick}
      className={cn(
        'min-w-[fit-content] rounded-sm bg-white px-5 py-3 transition-colors',
        {
          'bg-category-selected-bg': isActive,
          'hover:bg-gray-50': !isActive,
        },
      )}
    >
      <div className="flex items-center gap-2.5">
        {icon && (
          <div className="flex h-[30px] w-[30px] items-center justify-center rounded-md bg-category-icon p-1">
            <Image
              className="h-full w-full object-contain"
              src={icon}
              alt={category.title}
              width={21}
              height={21}
            />
          </div>
        )}
        <p className="whitespace-nowrap text-base font-semibold text-category-label">
          {category.title}
        </p>
        <span className="text-xs text-gray-400">{category.count}</span>
      </div>
    </button>
  );
};

export { CategoryItemMobile };
