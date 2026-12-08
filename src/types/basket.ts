export type Basket = {
  _id: string;
  quantity: number;
  name: string;
  image: string;
  offer: {
    logo: string;
    price: number;
    image: string;
    /** Şəbəkə (brend) açarı */
    store_name: string;
    /** Filialın qısa adı ("Oazis") — eyni məhsul fərqli filiallardan ayrıca sətir olur */
    branch_short?: string;
    discount_price: null | number;
    _id: string;
  };
};
