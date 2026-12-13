/**
 * Logo a ilustrace sekcí z balíčku MužFriendly Sketchnotes v1 (výběr v sketchnotes-site.json).
 * Rozměry a alternativní texty jsou převzaté z manifestu balíčku.
 */
import data from './sketchnotes-site.json';

export interface Art { src: string; width: number; height: number; alt: string }
const art = data.assets as Record<string, Art>;

export const siteArt = (id: string): Art | undefined => art[id];
