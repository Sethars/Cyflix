import { useNavigate } from 'react-router-dom';
import { PROFILES } from '../data/animeData';
import { useApp } from '../context/AppContext';
import type { Profile } from '../types';

export default function ProfileSelectPage() {
  const { selectProfile } = useApp();
  const nav = useNavigate();
  const pick = (p: Profile) => { selectProfile(p); nav('/browse'); };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-night px-4">
      <h1 className="mb-10 text-3xl font-bold md:text-5xl">Siapa yang menonton?</h1>
      <div className="flex flex-wrap justify-center gap-6 md:gap-10">
        {PROFILES.map((p) => (
          <button key={p.id} onClick={() => pick(p)} className="group flex w-28 flex-col items-center gap-3 md:w-36">
            <span className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br text-5xl font-black ring-4 ring-transparent transition group-hover:ring-accent group-hover:shadow-glow ${p.hue}`}>
              <span aria-hidden="true" className="absolute inset-0 bg-black/55" />
              <span className="relative z-10 text-white">{p.name[0]}</span>
            </span>
            <span className="text-muted transition group-hover:text-fg">{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
