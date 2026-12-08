import { Price } from './price';

export type Product = {
  _id: string;
  name: string;
  price: number | null;
  old_price: number | null;
  image_url: string;
  /** Şəbəkə (brend) açarı: "bravo", "araz" ... */
  market_name: string;
  /** Kateqoriya qrupu açarı, məs. "sud_mehsullari" */
  category: string;
  subcategory?: string;
  /** Filial: Wolt-dakı tam ad, qısa ad ("Oazis") və slug */
  branch_name?: string;
  branch_short?: string;
  branch_slug?: string;
  /** Siyahıda: bu məhsul neçə filialda satılır və qiymət aralığı */
  offers_count?: number;
  min_price?: number;
  max_price?: number;
  brands?: string[];
  /** Məhsul pəncərəsində: bütün filiallardakı qiymətlər */
  prices?: Price[];
};
