// Kateqoriya qrupu (backend: lib/categorize.js) -> ikon.
// Qruplar dinamik gəlir; burada olmayan yeni qrup defolt ikonla göstərilir.
export const categoryIconMap: Record<string, string> = {
  tutun: '/icons/tobacco.svg',
  spirtli_ickiler: '/icons/alcoholic.png',
  spirtsiz_ickiler: '/icons/non_alcoholic.png',
  cay_qehve: '/icons/hot_drinks.svg',
  sud_mehsullari: '/icons/milk.svg',
  dondurulmus: '/icons/icecream.svg',
  qastronom: '/icons/gastronome.svg',
  et_baliq: '/icons/meat.svg',
  sirniyyat: '/icons/sweets.svg',
  cerez_snack: '/icons/snack.svg',
  meyve_terevez: '/icons/fruit_vegetable.svg',
  corek: '/icons/bread.svg',
  seher_yemeyi: '/icons/breakfast.svg',
  baqqaliye: '/icons/cereal.svg',
  yaglar: '/icons/oil.svg',
  sous_edviyyat: '/icons/sauce.svg',
  konserv_hazir: '/icons/canned.svg',
  usaq: '/icons/kid.svg',
  gigiyena_baxim: '/icons/self_care.svg',
  temizlik: '/icons/cleaning.svg',
  ev_heyvanlari: '/icons/pet_food.svg',
  saglam_qida: '/icons/dietary.svg',
  ev_esyalari: '/icons/household.svg',
  diger: '/icons/percentage-filled.svg',
};

const DEFAULT_ICON = '/icons/percentage-filled.svg';

export function getCategoryIcon(categoryKey: string): string {
  return categoryIconMap[categoryKey] ?? DEFAULT_ICON;
}
