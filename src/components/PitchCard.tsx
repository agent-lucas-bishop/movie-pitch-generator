import type { Pitch } from '../utils/pitch';
import { pitchToText } from '../utils/pitch';
import { isFavorite, saveFavorite, removeFavorite, getRating, setRating } from '../utils/storage';
import { useState } from 'react';
import './PitchCard.css';

interface Props {
  pitch: Pitch;
  onFavChange?: () => void;
}

export default function PitchCard({ pitch, onFavChange }: Props) {
  const [fav, setFav] = useState(isFavorite(pitch.seed));
  const [rating, setLocalRating] = useState(getRating(pitch.seed));
  const [copied, setCopied] = useState(false);

  const toggleFav = () => {
    if (fav) removeFavorite(pitch.seed);
    else saveFavorite(pitch);
    setFav(!fav);
    onFavChange?.();
  };

  const handleRate = (r: number) => {
    setRating(pitch.seed, r);
    setLocalRating(r);
  };

  const shareUrl = `${window.location.origin}${window.location.pathname}?seed=${pitch.seed}`;

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: 'Movie Pitch Generator', text: pitchToText(pitch), url: shareUrl });
    } else {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="pitch-card">
      <div className="film-strip-top" />
      <div className="pitch-content">
        <div className="pitch-genre">{pitch.genre}</div>
        <div className="pitch-synopsis">
          <p>
            Set <strong>{pitch.setting}</strong>, where{' '}
            <strong>{pitch.protagonist}</strong> must defeat{' '}
            <strong>{pitch.antagonist}</strong>...
          </p>
          <p className="pitch-twist">
            But {pitch.twist}.
          </p>
        </div>
        <div className="pitch-tagline">"{pitch.tagline}"</div>

        <div className="pitch-details">
          <div className="detail"><span className="label">🎬 Genre</span><span>{pitch.genre}</span></div>
          <div className="detail"><span className="label">📍 Setting</span><span>{pitch.setting}</span></div>
          <div className="detail"><span className="label">🦸 Hero</span><span>{pitch.protagonist}</span></div>
          <div className="detail"><span className="label">🦹 Villain</span><span>{pitch.antagonist}</span></div>
          <div className="detail"><span className="label">🔀 Twist</span><span>{pitch.twist}</span></div>
        </div>

        <div className="pitch-rating">
          {[1, 2, 3, 4, 5].map(s => (
            <button key={s} className={`star ${s <= rating ? 'filled' : ''}`} onClick={() => handleRate(s)}>★</button>
          ))}
        </div>

        <div className="pitch-actions">
          <button className="action-btn fav-btn" onClick={toggleFav}>
            {fav ? '❤️ Saved' : '🤍 Save'}
          </button>
          <button className="action-btn share-btn" onClick={handleShare}>
            {copied ? '✅ Copied!' : '🔗 Share'}
          </button>
        </div>
      </div>
      <div className="film-strip-bottom" />
    </div>
  );
}
