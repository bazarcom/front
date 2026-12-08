export type BranchOption = {
  slug: string;
  /** Wolt-dakı tam ad: "Bravo Supermarket Oazis" */
  name: string;
  /** Qısa ad: "Oazis" */
  short: string;
  count: number;
};

export type MarketOption = {
  /** Brend açarı (market_name): "bravo" */
  key: string;
  label: string;
  count: number;
  branches: BranchOption[];
};

export type SubcategoryOption = {
  key: string;
  title: string;
  count: number;
};

export type CategoryOption = {
  /** Qrup açarı: "sud_mehsullari" */
  key: string;
  title: string;
  count: number;
  subcategories: SubcategoryOption[];
};

export type FiltersResponse = {
  markets: MarketOption[];
  categories: CategoryOption[];
};
