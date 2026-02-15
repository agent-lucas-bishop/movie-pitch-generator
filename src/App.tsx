import { useState, useEffect, useCallback } from 'react';
import { generatePitch } from './utils/pitch';
import type { Pitch } from './utils/pitch';
import { getFavorites, incrementCount, getCount } from './utils/storage';
import PitchCard from './components/PitchCard';
import Favorites from './components/Favorites';
import './App.css';

function getSeedFromUrl(): number | undefined {
  const params = new URLSearchParams(window.location.search);
  const s = params.get('seed');
  return s ? parseInt(s, 10) : undefined;
}

export default function App() {
  const [pitch, setPitch] = useState<Pitch | null>(null);
  const [count, setCount] = useState(getCount());
  const [favorites, setFavorites] = useState(getFavorites());
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const seed = getSeedFromUrl();
    if (seed) setPitch(generatePitch(seed));
  }, []);

  const generate = useCallback(() => {
    setGenerating(true);
    // Brief dramatic pause
    setTimeout(() => {
      const p = generatePitch();
      setPitch(p);
      const c = incrementCount();
      setCount(c);
      setGenerating(false);
      // Clean URL
      window.history.replaceState({}, '', window.location.pathname);
    }, 400);
  }, []);

  const refreshFavs = () => setFavorites(getFavorites());

  return (
    <div className="app">
      <div className="spotlight" />
      <header className="header">
        <h1 className="title">Movie Pitch<br /><span className="title-accent">Generator</span></h1>
        <p className="subtitle">Absurd Hollywood pitches at the click of a button</p>
      </header>

      <div className="generate-section">
        <button className={`generate-btn ${generating ? 'generating' : ''}`} onClick={generate} disabled={generating}>
          {generating ? '🎬 Rolling...' : '🎬 Generate Pitch'}
        </button>
        <p className="counter">You've generated <strong>{count}</strong> pitch{count !== 1 ? 'es' : ''}</p>
      </div>

      {pitch && <PitchCard pitch={pitch} onFavChange={refreshFavs} />}

      <Favorites favorites={favorites} onUpdate={refreshFavs} />

      <footer className="footer">
        <p>Made with 🎥 for cinema lovers everywhere</p>
      </footer>
    </div>
  );
}
