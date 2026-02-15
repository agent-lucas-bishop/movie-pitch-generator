import type { Pitch } from './pitch';

const FAVORITES_KEY = 'mpg_favorites';
const COUNT_KEY = 'mpg_count';
const RATINGS_KEY = 'mpg_ratings';

export function getFavorites(): Pitch[] {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  } catch { return []; }
}

export function saveFavorite(pitch: Pitch) {
  const favs = getFavorites();
  if (!favs.some(f => f.seed === pitch.seed)) {
    favs.unshift(pitch);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
  }
}

export function removeFavorite(seed: number) {
  const favs = getFavorites().filter(f => f.seed !== seed);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
}

export function isFavorite(seed: number): boolean {
  return getFavorites().some(f => f.seed === seed);
}

export function getCount(): number {
  return parseInt(localStorage.getItem(COUNT_KEY) || '0', 10);
}

export function incrementCount(): number {
  const c = getCount() + 1;
  localStorage.setItem(COUNT_KEY, c.toString());
  return c;
}

export function getRating(seed: number): number {
  try {
    const ratings = JSON.parse(localStorage.getItem(RATINGS_KEY) || '{}');
    return ratings[seed] || 0;
  } catch { return 0; }
}

export function setRating(seed: number, rating: number) {
  try {
    const ratings = JSON.parse(localStorage.getItem(RATINGS_KEY) || '{}');
    ratings[seed] = rating;
    localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));
  } catch { /* */ }
}
