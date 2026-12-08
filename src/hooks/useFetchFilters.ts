import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { API_ENDPOINTS } from '@/constants/api';
import { logger } from '@/lib/logger';
import { CategoryOption, FiltersResponse, MarketOption } from '@/types/filters';

// Eyni səhifədə bir neçə komponent (market filtri, kateqoriyalar, mobil siyahı) bu hook-u
// çağırır — eyni URL üçün sorğu bir dəfə göndərilsin deyə nəticəni yadda saxlayırıq.
const requests = new Map<string, Promise<FiltersResponse>>();

function loadFilters(url: string): Promise<FiltersResponse> {
  let req = requests.get(url);
  if (!req) {
    req = fetch(url, { cache: 'no-store', headers: { Accept: 'application/json' } }).then(async (response) => {
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return (await response.json()) as FiltersResponse;
    });
    req.catch(() => requests.delete(url));
    requests.set(url, req);
    if (requests.size > 50) requests.delete(requests.keys().next().value as string);
  }
  return req;
}

/**
 * Brendlər (filialları ilə) və kateqoriya ağacı.
 * Kateqoriya sayları seçilmiş market/filial/axtarışa görə backend-də hesablanır.
 */
export const useFetchFilters = () => {
  const searchParams = useSearchParams();
  const [markets, setMarkets] = useState<MarketOption[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const scope = new URLSearchParams();
  for (const key of ['market_name', 'branch', 'name']) {
    const value = searchParams?.get(key);
    if (value) scope.set(key, value);
  }
  const query = scope.toString();

  useEffect(() => {
    let cancelled = false;
    const url = query ? `${API_ENDPOINTS.FILTERS}?${query}` : API_ENDPOINTS.FILTERS;

    loadFilters(url)
      .then((data) => {
        if (cancelled) return;
        setMarkets(data.markets ?? []);
        setCategories(data.categories ?? []);
        setError(null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        logger.error('Fetch filters error:', err);
        setError(err instanceof Error ? err.message : 'Error fetching filters. Please try again later.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return { markets, categories, loading, error };
};
