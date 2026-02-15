import { genres, settings, protagonists, antagonists, twists, taglines } from '../data/wordBanks';
import { createRng, pick, generateSeed } from './random';

export interface Pitch {
  seed: number;
  genre: string;
  setting: string;
  protagonist: string;
  antagonist: string;
  twist: string;
  tagline: string;
  rating?: number;
}

export function generatePitch(seed?: number): Pitch {
  const s = seed ?? generateSeed();
  const rng = createRng(s);
  return {
    seed: s,
    genre: pick(genres, rng),
    setting: pick(settings, rng),
    protagonist: pick(protagonists, rng),
    antagonist: pick(antagonists, rng),
    twist: pick(twists, rng),
    tagline: pick(taglines, rng),
  };
}

export function pitchToText(p: Pitch): string {
  return `A ${p.genre} set ${p.setting} where ${p.protagonist} must defeat ${p.antagonist}... but ${p.twist}.\n\nTagline: "${p.tagline}"`;
}
