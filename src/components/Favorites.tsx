import type { Pitch } from '../utils/pitch';
import PitchCard from './PitchCard';
import './Favorites.css';

interface Props {
  favorites: Pitch[];
  onUpdate: () => void;
}

export default function Favorites({ favorites, onUpdate }: Props) {
  if (favorites.length === 0) return null;
  return (
    <div className="favorites-section">
      <h2 className="favorites-title">⭐ Saved Pitches</h2>
      {favorites.map(p => (
        <PitchCard key={p.seed} pitch={p} onFavChange={onUpdate} />
      ))}
    </div>
  );
}
