/**
 * Alle foto's (src/assets/fotos) met hun beschrijving per taal.
 * Gebruik: foto('kuifmees').src en foto('kuifmees').alt[lang]
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

const alts = {
  "anser-advies": { nl: "Rivier door een groen bos bij zonsopgang", en: "River through a green forest at sunrise" },
  "batdetector": { nl: "Batdetector op een hoge paal aan de bosrand", en: "Bat detector on a tall pole at the edge of a forest" },
  "spotlighten": { nl: "’s Nachts met een lamp zoeken naar wilde dieren", en: "Searching for wildlife with a light at night" },
  "grauwe-klauwier": { nl: "Grauwe klauwier op een tak", en: "Red-backed Shrike on a branch" },
  "lepelaars": { nl: "Twee lepelaars in de vlucht", en: "Two Spoonbills in flight" },
  "kalmthoutse-heide-uitkijk": { nl: "Gids wijst bezoekers iets aan vanaf een uitkijkpunt over de Kalmthoutse Heide", en: "Guide pointing something out to visitors from a viewpoint over the Kalmthout Heath" },
  "zwin-duinen-ochtend": { nl: "Ochtendzon over de duinen van het Zwin", en: "Morning sun over the dunes of the Zwin" },
  "vuurgoudhaan": { nl: "Vuurgoudhaan tussen de takken", en: "Firecrest among the branches" },
  "ochtendstond-heide": { nl: "Eerste ochtendlicht boven de heide", en: "First morning light over the heath" },
  "schelde-groot-buitenschoor": { nl: "Het Groot Buitenschoor langs de Schelde", en: "The Groot Buitenschoor along the Scheldt" },
  "ochtendstond-mist": { nl: "Zonsopgang in de mist met een spinnenweb tussen houten palen", en: "Sunrise in the mist with a spider web between wooden posts" },
  "nachtzwaluw-nest": { nl: "Nachtzwaluw met jong op het nest", en: "Nightjar with chick on the nest" },
  "meeuwen-mist": { nl: "Meeuwen in de mist", en: "Gulls in the mist" },
  "kuifmees": { nl: "Kuifmees op een tak", en: "Crested Tit on a branch" },
  "kraanvogels": { nl: "Kraanvogels in de vlucht", en: "Cranes in flight" },
  "dwerguil": { nl: "Dwerguil in een naaldboom", en: "Pygmy Owl in a conifer" },
  "linkeroever-vogelen": { nl: "Vogelaars met telescopen op Linkeroever, met de haven op de achtergrond", en: "Birdwatchers with telescopes on the Left Bank, with the port in the background" },
  "zwin-gidsen": { nl: "Tom Goossens gidst een groep in het Zwin", en: "Tom Goossens guiding a group at the Zwin" },
  "pestvogel": { nl: "Pestvogel op een tak", en: "Waxwing on a branch" },
  "lauwersmeer": { nl: "Groep vogelaars op de dijk aan het Lauwersmeer", en: "Group of birdwatchers on the dyke at Lauwersmeer" },
  "kemphaan": { nl: "Kemphanen in ondiep water", en: "Ruffs in shallow water" },
  "pier-blankenberge": { nl: "De pier van Blankenberge", en: "The pier of Blankenberge" },
  "lamsoor-zonsondergang": { nl: "Bloeiende lamsoor bij zonsondergang", en: "Flowering sea lavender at sunset" },
  "hoge-venen-groep": { nl: "Groep vogelaars bij zonsondergang in de Hoge Venen", en: "Group of birdwatchers at sunset in the High Fens" },
  "kalmthoutse-heide": { nl: "Uitzicht over de Kalmthoutse Heide", en: "View over the Kalmthout Heath" },
  "doelpolder": { nl: "De Doelpolder langs de Schelde", en: "The Doelpolder along the Scheldt" },
  "ardennen-wandeling": { nl: "Wandelaar op een veldweg in de Ardennen", en: "Walker on a country track in the Ardennes" },
  "texel-vuurtoren": { nl: "De vuurtoren van Texel in de duinen", en: "The Texel lighthouse in the dunes" },
  "brandganzen": { nl: "Brandganzen in de vlucht", en: "Barnacle Geese in flight" },
  "zwin-zonsopgang": { nl: "Roze ochtendlucht boven het Zwin", en: "Pink morning sky over the Zwin" },
  "hoge-venen-vlakte": { nl: "Ochtendzon over de vlakte van de Hoge Venen", en: "Morning sun over the plain of the High Fens" },
  "zwin-engels-gras": { nl: "Bloeiend Engels gras in het Zwin", en: "Flowering sea thrift at the Zwin" },
  "zwarte-specht": { nl: "Zwarte specht op een dode tak", en: "Black Woodpecker on a dead branch" },
  "tom-goossens": { nl: "Tom Goossens met verrekijker langs een graanveld", en: "Tom Goossens with binoculars beside a grain field" },
  "texel-bank": { nl: "Bankje in de duinen van Texel bij avondlicht", en: "Bench in the dunes of Texel in evening light" },
  "hoge-venen-winterbos": { nl: "Wandelaar in een besneeuwd bos in de Hoge Venen", en: "Walker in a snowy forest in the High Fens" },
  "bosuil": { nl: "Bosuil tegen een boomstam", en: "Tawny Owl against a tree trunk" },
  "nachtzwaluw-roepend": { nl: "Nachtzwaluw met opengesperde bek", en: "Nightjar with its beak wide open" },
  "zonsondergang-weide": { nl: "Zonsondergang boven een bloemenweide", en: "Sunset over a flower meadow" },
  "nachtzwaluw": { nl: "Nachtzwaluw op de grond, van dichtbij", en: "Close-up of a Nightjar on the ground" },
  "zwin-vlakte": { nl: "Wandelpad naar de Zwinvlakte", en: "Path to the Zwin plain" },
  "vroeg-uit-de-veren": { nl: "Vroege wandeling langs een bospad", en: "Early walk along a forest path" },
  "nachtzwaluwen-ringen": { nl: "Tom Goossens noteert gegevens met een hoofdlamp op", en: "Tom Goossens recording data wearing a headlamp" },
  "ringwerk": { nl: "Tom Goossens tijdens het ringen van vogels", en: "Tom Goossens ringing birds" },
  "bos": { nl: "Zonlicht door een bos", en: "Sunlight through a forest" },
  "warmtebeeldcamera": { nl: "Opstelling met een warmtebeeldcamera in het donker", en: "Thermal imaging camera set up in the dark" },
  "telwerk-haven": { nl: "Telescoop voor vogeltellingen in de haven", en: "Telescope for bird counts in the port" },
  "baardvleermuis": { nl: "Baardvleermuis onder een plank", en: "Whiskered Bat underneath a board" },
  "vleermuizen-analyse": { nl: "Analyse van vleermuisgeluiden op de computer", en: "Analysing bat sounds on the computer" },
  "boomval": { nl: "Insectenval aan een boom", en: "Insect trap on a tree" },
  "zwartsprietdikkopje": { nl: "Zwartsprietdikkopje op een grasaar", en: "Essex Skipper on a blade of grass" },
  "malaiseval": { nl: "Malaiseval voor insectenonderzoek", en: "Malaise trap for insect research" },
  "salamanders": { nl: "Bakje met salamanders in de hand", en: "Tray of salamanders in the hand" },
  "nachtzwaluwen": { nl: "Tom Goossens met twee nachtzwaluwen", en: "Tom Goossens with two Nightjars" },
  "natuuruitstap": { nl: "Groep wandelaars op de heide", en: "Group of walkers on the heath" },
  "nachtvlinderen": { nl: "’s Nachts nachtvlinders bekijken bij een lamp", en: "Looking at moths by lamplight" },
  "hoge-venen-weekend": { nl: "Vogelaars op een bosweg in de Hoge Venen", en: "Birdwatchers on a forest road in the High Fens" },
  "hoge-venen-sneeuw": { nl: "Groep op een bosweg tussen besneeuwde sparren", en: "Group on a forest road between snowy spruces" },
  "zwin-groep": { nl: "Groep vogelaars bij zonsopgang in het Zwin", en: "Group of birdwatchers at sunrise at the Zwin" },
  "roodborsttapuit": { nl: "Roodborsttapuit op een takje", en: "Stonechat on a twig" },
  "zwin-panorama": { nl: "Uitzicht over het Zwin", en: "View over the Zwin" },
} satisfies Record<string, Record<Lang, string>>;

export type FotoNaam = keyof typeof alts;

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.{jpg,webp}', { eager: true });
const byName = new Map(Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace(/\.\w+$/, ''), m.default]));

export const foto = (naam: FotoNaam): { src: ImageMetadata; alt: Record<Lang, string> } => {
  const src = byName.get(naam);
  if (!src) throw new Error(`Foto ontbreekt: ${naam}`);
  return { src, alt: alts[naam] };
};
