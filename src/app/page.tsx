import { PrDetailModal } from '@organisms/Modal/PrDetailModal';
import { ProductsSection } from '@organisms/ProductsSection';
import { Suspense } from 'react';

import { Hero } from '@/components/atomic/organisms/Hero';

export default function Home({ searchParams }: { searchParams: { [key: string]: string | undefined } }) {
  return (
    <main className="pb-16 md:pb-[120px]">
      <Hero />
      <div className="container">
        <div>
          <ProductsSection
            category={searchParams['category']!}
            pView={searchParams['pview']}
            page={searchParams['page'] || '1'}
          />
        </div>
      </div>
      {/* Məhsul pəncərəsi: ?product=<id> olduqda bütün filiallar üzrə qiymətləri göstərir */}
      <Suspense fallback={null}>
        <PrDetailModal />
      </Suspense>
    </main>
  );
}
