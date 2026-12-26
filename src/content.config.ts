/**
 * Uitstappen: één JSON-bestand per uitstap in src/content/uitstappen/, met de tekst in het Nederlands en Engels.
 * De bestandsnaam is het adres: /uitstap/<bestandsnaam>/ en /en/uitstap/<bestandsnaam>/.
 * Foto's zijn namen uit src/lib/fotos.ts (het bestand in src/assets/fotos/ zonder extensie).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tekst = z.object({
  titel: z.string(),
  /** Plaats of periode, staat als label op de kaart */
  label: z.string(),
  /** Korte tekst op de kaart in het overzicht */
  kort: z.string(),
  intro: z.array(z.string()),
  blokken: z.array(z.object({ titel: z.string(), tekst: z.array(z.string()), lijst: z.array(z.string()).optional() })),
});

const uitstappen = defineCollection({
  loader: glob({ base: './src/content/uitstappen', pattern: '*.json' }),
  schema: z.object({
    volgorde: z.number(),
    /** 'natuur' = natuur- en vogelgids, 'bedrijf' = bedrijfsuitstap */
    soort: z.enum(['natuur', 'bedrijf']),
    foto: z.string(),
    /** Eén foto per blok, in dezelfde volgorde */
    blokfotos: z.array(z.string()),
    nl: tekst,
    en: tekst,
  }),
});

export const collections = { uitstappen };
