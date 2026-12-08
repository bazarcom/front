export type Price = {
  _id: string;
  /** Şəbəkə (brend) açarı */
  store_name: string;
  branch_name?: string;
  branch_short?: string;
  branch_slug?: string;
  price: number;
  old_price?: number | null;
  discount_price: number | null;
};
