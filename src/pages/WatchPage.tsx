import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pause, Play, RotateCcw, RotateCw, Settings, Volume2 } from 'lucide-react';
import AnimeArtwork from '../components/AnimeArtwork';
import { ANIME } from '../data/animeData';
import { getArtwork } from '../data/assets';

const fmt = (s: number): string => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.floor(s % 60);
  const mm = String(m).padStart(h ? 2 : 1, '0'), ss = String(sec).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
};

export default function WatchPage() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();
  const anime = ANIME.find((a) => a.id === id);
  const total = (anime?.minutes ?? 1) * 60;
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [vol, setVol] = useState(80);
  const [panel, setPanel] = useState(false);
  const [audio, setAudio] = useState('Jepang [Asli]');
  const [quality, setQuality] = useState('1080p Full HD');

  useEffect(() => {
    if (!playing) return;
    const i = window.setInterval(() => setT((v) => Math.min(v + 1, total)), 1000);
    return () => window.clearInterval(i);
  }, [playing, total]);

  useEffect(() => { if (t >= total) setPlaying(false); }, [t, total]);

  if (!anime) return <Navigate to="/browse" replace />;
  const seek = (d: number) => setT((v) => Math.max(0, Math.min(total, v + d)));
  const pct = (t / total) * 100;
  const opt = (on: boolean) => `block w-full rounded px-3 py-1.5 text-left text-sm ${on ? 'bg-accent font-bold text-[#0A0A0E]' : 'hover:bg-accent-soft'}`;

  return (
    <div className="fixed inset-0 bg-black text-fg">
      <AnimeArtwork src={getArtwork(anime.id).backdrop} title={anime.title} variant="backdrop" className="h-full w-full" />
      <button aria-label="Layar" className="absolute inset-0" onClick={() => setPlaying((p) => !p)} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/70" />
      <button onClick={() => nav('/browse')} className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-night/70 px-4 py-2 text-sm hover:text-accent md:left-8 md:top-6"><ArrowLeft size={18} />Kembali</button>
      <p className="pointer-events-none absolute left-1/2 top-5 hidden -translate-x-1/2 font-semibold md:block">{anime.title}</p>

      <div className="absolute inset-x-0 bottom-0 space-y-3 p-4 md:p-8">
        <div className="flex items-center gap-3 text-xs">
          <span className="w-12 text-right tabular-nums">{fmt(t)}</span>
          <input type="range" min={0} max={total} value={t} onChange={(e) => setT(Number(e.target.value))} aria-label="Linimasa" className="h-1.5 flex-1 cursor-pointer" style={{ background: `linear-gradient(to right,#FA4684 ${pct}%,rgba(255,255,255,.25) ${pct}%)`, appearance: 'none', borderRadius: 9999 }} />
          <span className="w-12 tabular-nums text-muted">{fmt(total)}</span>
        </div>
        <div className="flex items-center gap-4 md:gap-6">
          <button aria-label={playing ? 'Jeda' : 'Putar'} onClick={() => setPlaying((p) => !p)} className="hover:text-accent">{playing ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}</button>
          <button aria-label="Mundur 10 detik" onClick={() => seek(-10)} className="flex items-center gap-1 text-sm hover:text-accent"><RotateCcw size={22} />10s</button>
          <button aria-label="Maju 10 detik" onClick={() => seek(10)} className="flex items-center gap-1 text-sm hover:text-accent"><RotateCw size={22} />10s</button>
          <div className="hidden items-center gap-2 sm:flex"><Volume2 size={20} /><input type="range" min={0} max={100} value={vol} onChange={(e) => setVol(Number(e.target.value))} aria-label="Volume" className="w-24" /></div>
          <div className="relative ml-auto">
            <button aria-label="Pengaturan" onClick={() => setPanel((p) => !p)} className="flex items-center gap-2 hover:text-accent"><Settings size={22} /></button>
            {panel && (
              <div className="absolute bottom-10 right-0 w-56 space-y-3 rounded-lg border border-line bg-surface p-3 shadow-xl">
                <div><p className="mb-1 text-xs text-muted">Audio & Subtitle</p>
                  {['Jepang [Asli]', 'Subtitle Indonesia'].map((o) => <button key={o} onClick={() => setAudio(o)} className={opt(audio === o)}>{o}</button>)}</div>
                <div><p className="mb-1 text-xs text-muted">Kualitas</p>
                  {['1080p Full HD', '720p'].map((o) => <button key={o} onClick={() => setQuality(o)} className={opt(quality === o)}>{o}</button>)}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
