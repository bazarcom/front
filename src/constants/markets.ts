export type MarketInfo = {
  label: string;
  /** Logo yoxdursa, UI adın baş hərfini rəngli dairədə göstərir (MarketLogo). */
  logo?: string;
  bgColor: string;
  marketTextColor: string;
};

// Açar = backend-dəki market_name (şəbəkə/brend). Filiallar ayrıca gəlir (branch_*),
// yəni bir brendin neçə filialı olmasından asılı olmayaraq burada bir sətir kifayətdir.
export const markets: Record<string, MarketInfo> = {
  araz: {
    label: 'Araz',
    logo: '/markets/araz.svg',
    bgColor: '#FFF',
    marketTextColor: '#000',
  },
  bazarstore: {
    label: 'Bazarstore',
    bgColor: '#4CAF50',
    marketTextColor: '#FFF',
  },
  bravo: {
    label: 'Bravo',
    logo: '/markets/bravo.svg',
    bgColor: '#77BA1C',
    marketTextColor: '#FFF',
  },
  neptun: {
    label: 'Neptun',
    logo: '/markets/neptun.svg',
    bgColor: '#FF7101',
    marketTextColor: '#FFF',
  },
  spar: {
    label: 'Spar',
    logo: '/markets/spar.png',
    bgColor: '#77BA1C',
    marketTextColor: '#FFF',
  },
  rahat: {
    label: 'Rahat',
    logo: '/markets/rahat.svg',
    bgColor: '#000000',
    marketTextColor: '#FFF',
  },
  tamstore: {
    label: 'Tamstore',
    bgColor: '#E31E24',
    marketTextColor: '#FFF',
  },
  oba: {
    label: 'OBA',
    bgColor: '#F5A623',
    marketTextColor: '#FFF',
  },
  wolt: {
    label: 'Wolt Market',
    logo: '/companies/wolt.svg',
    bgColor: '#00C1E8',
    marketTextColor: '#FFF',
  },
  supreme: {
    label: 'Supreme',
    bgColor: '#1E285F',
    marketTextColor: '#FFF',
  },
  bolmart: {
    label: 'Bolmart',
    bgColor: '#F3F3F3',
    marketTextColor: '#000',
  },
};

const FALLBACK_COLORS = ['#549F83', '#1E285F', '#F79219', '#8462F5', '#E66457', '#11654C'];

/**
 * Brend məlumatı. Bazada yeni şəbəkə peyda olsa (bu siyahıda olmasa) belə UI sınmır:
 * backend-in verdiyi ad və addan hesablanan sabit rəng istifadə olunur.
 */
export function getMarketInfo(key: string | undefined | null, label?: string): MarketInfo {
  const k = (key || '').toLowerCase();
  const known = markets[k];
  if (known) return known;
  const text = label || (k ? k.charAt(0).toUpperCase() + k.slice(1) : 'Market');
  const hash = k.split("").reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  return {
    label: text,
    bgColor: FALLBACK_COLORS[hash % FALLBACK_COLORS.length],
    marketTextColor: '#FFF',
  };
}

/** "Bravo · Oazis" — kartlarda və səbətdə göstərilən tam ad. */
export function marketDisplayName(key: string, branchShort?: string | null): string {
  const { label } = getMarketInfo(key);
  return branchShort && branchShort !== label ? `${label} · ${branchShort}` : label;
}
