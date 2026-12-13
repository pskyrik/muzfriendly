/**
 * Logo a ilustrace sekcí z balíčku MužFriendly Sketchnotes v1 (výběr v sketchnotes-site.json).
 * Rozměry a alternativní texty jsou převzaté z manifestu balíčku.
 */
import data from './sketchnotes-site.json';

export interface Art { src: string; width: number; height: number; alt: string }
const art = data.assets as Record<string, Art>;

export const siteArt = (id: string): Art | undefined => art[id];

const byPrefix = (prefix: string): Art | undefined => { const k = Object.keys(art).find((x) => x.startsWith(prefix)); return k ? art[k] : undefined; };
/** Ilustrace workshopu podle čísla (01–04). */
export const workshopArt = (number: string): Art | undefined => byPrefix(`workshop-${number.padStart(2, '0')}-`);
/** Scéna prototypu podle ID záznamu (mf01-p1 …). */
export const prototypeArt = (id: string): Art | undefined => byPrefix(`prototype-${id}-`);
