'use client';

import { CategoryItemTop } from '@atoms/CategoryItemTop';
import { getCategoryIcon } from '@constants/categoryIcons';
import { cn } from '@lib/utils';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { CategoryOption } from '@/types/filters';

const VISIBLE_SUBCATEGORIES = 8;
const splitParam = (value: string | null | undefined) => (value ? value.split(',').filter(Boolean) : []);

/**
 * Kateqoriya qrupu (məs. "Süd məhsulları və yumurta") və onun alt kateqoriyaları —
 * marketlərin öz kateqoriyaları ("Pendirlər", "Yoqurt və Kokteyllər" ...), saylarla.
 * URL: category=<qrup>  və  subcategory=<alt1>,<alt2>
 */
const CategoryItem = ({ category }: { category: CategoryOption }) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeCategories = splitParam(searchParams?.get('category'));
  const activeSubs = splitParam(searchParams?.get('subcategory'));
  const ownSubKeys = new Set(category.subcategories.map((s) => s.key));
  const isActive = activeCategories.includes(category.key);
  const hasActiveSub = activeSubs.some((s) => ownSubKeys.has(s));

  const [isOpen, setIsOpen] = useState(isActive || hasActiveSub);
  const [showAll, setShowAll] = useState(false);

  const push = (categories: string[], subs: string[]) => {
    const params = new URLSearchParams(searchParams?.toString());
    params.set('page', '1');
    if (categories.length) params.set('category', categories.join(','));
    else params.delete('category');
    if (subs.length) params.set('subcategory', subs.join(','));
    else params.delete('subcategory');
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handleMainClick = () => {
    if (isActive) {
      // Qrup çıxarılanda onun alt kateqoriyaları da çıxarılır
      push(
        activeCategories.filter((c) => c !== category.key),
        activeSubs.filter((s) => !ownSubKeys.has(s)),
      );
      setIsOpen(false);
    } else {
      push([...activeCategories, category.key], activeSubs);
      setIsOpen(true);
    }
  };

  const toggleSub = (key: string) => {
    const subs = activeSubs.includes(key) ? activeSubs.filter((s) => s !== key) : [...activeSubs, key];
    // Alt kateqoriya həmişə öz qrupu ilə birlikdə filtrlənir
    const categories = activeCategories.includes(category.key) ? activeCategories : [...activeCategories, category.key];
    push(categories, subs);
  };

  const subs = showAll ? category.subcategories : category.subcategories.slice(0, VISIBLE_SUBCATEGORIES);
  const hidden = category.subcategories.length - VISIBLE_SUBCATEGORIES;

  return (
    <div
      className={cn('flex flex-col rounded-sm bg-white transition-all', {
        'bg-category-selected-bg': isActive,
      })}>
      <CategoryItemTop
        onClick={handleMainClick}
        icon={getCategoryIcon(category.key)}
        label={category.key}
        title={category.title}
        isActive={isActive}
        hasSubCategories={category.subcategories.length > 0}
        isOpen={isOpen}
        count={category.count}
      />
      {isOpen && category.subcategories.length > 0 && (
        <div className="flex flex-col gap-0.5 px-2 pb-2 pl-[52px]">
          {subs.map((sub) => {
            const subActive = activeSubs.includes(sub.key);
            return (
              <button
                key={sub.key}
                onClick={() => toggleSub(sub.key)}
                className={cn('flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors', {
                  'bg-[#549F83]/15 font-semibold text-category-selected-text': subActive,
                  'text-category-text hover:bg-gray-50': !subActive,
                })}>
                <span className="line-clamp-1">{sub.title}</span>
                <span className="shrink-0 text-xs text-gray-400">{sub.count}</span>
              </button>
            );
          })}
          {hidden > 0 && (
            <button
              onClick={() => setShowAll((v) => !v)}
              className="px-2 py-1 text-left text-xs font-medium text-[#11654C] underline">
              {showAll ? 'Daha az göstər' : `Daha çox göstər (+${hidden})`}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export { CategoryItem };
