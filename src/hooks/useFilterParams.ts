import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

const splitParam = (value: string | null | undefined) => (value ? value.split(',').filter(Boolean) : []);

type FilterUpdate = {
  brands?: string[];
  branches?: string[];
  categories?: string[];
  subcategories?: string[];
  name?: string | null;
};

const PARAM_KEYS: Record<keyof FilterUpdate, string> = {
  brands: 'market_name',
  branches: 'branch',
  categories: 'category',
  subcategories: 'subcategory',
  name: 'name',
};

/**
 * URL-dəki filtrlər (market_name, branch, category, subcategory, name) və onları dəyişmək üçün funksiya.
 * Market filtri, kateqoriyalar və "aktiv filtrlər" sətri eyni məntiqi paylaşır.
 */
export const useFilterParams = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const brands = splitParam(searchParams?.get('market_name'));
  const branches = splitParam(searchParams?.get('branch'));
  const categories = splitParam(searchParams?.get('category'));
  const subcategories = splitParam(searchParams?.get('subcategory'));
  const name = searchParams?.get('name') || '';

  const update = useCallback(
    (changes: FilterUpdate) => {
      const params = new URLSearchParams(searchParams?.toString());
      params.set('page', '1');
      (Object.keys(changes) as (keyof FilterUpdate)[]).forEach((key) => {
        const value = changes[key];
        const joined = Array.isArray(value) ? value.join(',') : value;
        if (joined) params.set(PARAM_KEYS[key], joined);
        else params.delete(PARAM_KEYS[key]);
      });
      router.push(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams],
  );

  const clearAll = useCallback(() => {
    const params = new URLSearchParams(searchParams?.toString());
    Object.values(PARAM_KEYS).forEach((key) => params.delete(key));
    params.set('page', '1');
    router.push(`?${params.toString()}`, { scroll: false });
  }, [router, searchParams]);

  const hasAny = brands.length + branches.length + categories.length + subcategories.length > 0 || !!name;

  return { brands, branches, categories, subcategories, name, update, clearAll, hasAny };
};
