/** Teksten van de vaste pagina's: src/content/teksten/nl.json en en.json (zelfde opbouw, zelfde volgorde). */
import nl from '../content/teksten/nl.json';
import en from '../content/teksten/en.json';
import type { Lang } from '../i18n';

export type Blok = { titel: string; label?: string; tekst: string[]; knoppen: { label: string; href: string }[] };
export type PaginaNaam = keyof typeof nl;

export const teksten = (pagina: PaginaNaam, lang: Lang) => (lang === 'en' ? en : nl)[pagina] as Blok[];

/** Meta-omschrijving uit een bestaande tekst: hele zinnen tot ± 160 tekens, anders afgekapt op een woord */
export const omschrijving = (tekst: string) => {
  const plat = tekst.replace(/<[^>]+>/g, '');
  if (plat.length <= 165) return plat;
  const zin = plat.slice(0, 165).match(/^.*[.!?](?=\s)/)?.[0];
  return zin && zin.length > 70 ? zin : `${plat.slice(0, 155).replace(/\s+\S*$/, '')}…`;
};

/** Beide talen voor getStaticPaths in src/pages/[...lang]/ (NL zonder voorvoegsel, EN onder /en/) */
export const taalPaden = () => [
  { params: { lang: undefined }, props: { lang: 'nl' as Lang } },
  { params: { lang: 'en' }, props: { lang: 'en' as Lang } },
];
