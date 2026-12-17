import { useEffect } from 'react';
import { Check, Play, Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ANIME } from '../data/animeData';
import { getArtwork } from '../data/assets';
import { useApp } from '../context/AppContext';
import AnimeArtwork from './AnimeArtwork';
import AnimeCard from './AnimeCard';

export default function DetailModal() {
  const { modalId, closeModal, inList, toggleList } = useApp();
  const nav = useNavigate();
  const anime = ANIME.find((a) => a.id === modalId);

  useEffect(() => {
    if (!anime) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [anime, closeModal]);

  if (!anime) return null;
  const saved = inList(anime.id);
  const similar = ANIME.filter((a) => a.id !== anime.id && a.genres.some((g) => anime.genres.includes(g))).slice(0, 6);
  const play = () => { closeModal(); nav(`/watch/${anime.id}`); };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/75 p-3 backdrop-blur-sm md:p-8" onClick={closeModal}>
      <div role="dialog" aria-modal="true" aria-label={anime.title} onClick={(e) => e.stopPropagation()} className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-line bg-surface shadow-glow">
        <div className="relative aspect-video">
          <AnimeArtwork src={getArtwork(anime.id).backdrop} title={anime.title} variant="backdrop" className="h-full w-full" />
          <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-surface via-surface/90 to-transparent" />
          <button aria-label="Tutup" onClick={closeModal} className="absolute right-3 top-3 rounded-full bg-night/80 p-2 hover:text-accent"><X size={18} /></button>
          <div className="absolute bottom-4 left-4 right-4 md:left-8">
            <h2 className="mb-3 text-2xl font-extrabold md:text-4xl">{anime.title}</h2>
            <div className="flex gap-2">
              <button onClick={play} className="flex items-center gap-2 rounded bg-accent px-5 py-2 font-bold text-[#0A0A0E] hover:bg-accent-hover"><Play size={18} fill="currentColor" />Putar</button>
              <button onClick={() => toggleList(anime)} className="flex items-center gap-2 rounded border border-white/40 bg-night/70 px-4 py-2 text-sm hover:border-accent">
                {saved ? <Check size={16} /> : <Plus size={16} />}{saved ? 'Di Daftar Saya' : '+ Daftar Saya'}
              </button>
            </div>
          </div>
        </div>
        <div className="grid gap-6 p-4 md:grid-cols-[2fr_1fr] md:p-8">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
              <span>{anime.year}</span>
              <span>{anime.format === 'Movie' ? 'Film' : 'Serial'}</span>
              <span>{anime.format === 'Movie' ? `${anime.minutes} menit` : `${anime.episodes?.length ?? 0} episode`}</span>
              <span className="rounded border border-line px-2 py-1 text-xs font-semibold">{anime.rating}</span>
            </div>
            <p className="text-sm leading-relaxed">{anime.synopsis}</p>
          </div>
          <dl className="space-y-2 text-sm">
            <div><dt className="inline text-muted">Studio: </dt><dd className="inline">{anime.studio}</dd></div>
            <div><dt className="inline text-muted">Pemeran: </dt><dd className="inline">{anime.cast.join(', ')}</dd></div>
            <div className="flex flex-wrap gap-1.5 pt-1">{anime.genres.map((g) => <span key={g} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{g}</span>)}</div>
          </dl>
        </div>
        {anime.episodes && (
          <div className="px-4 pb-6 md:px-8">
            <h3 className="mb-3 text-lg font-bold">Episode</h3>
            <ul className="max-h-64 divide-y divide-line overflow-y-auto rounded-lg border border-line">
              {anime.episodes.map((e) => (
                <li key={e.number}>
                  <button onClick={play} className="flex w-full items-center gap-4 p-3 text-left text-sm hover:bg-accent-soft">
                    <span className="w-6 text-lg text-muted">{e.number}</span>
                    <span className="flex-1">{e.title}</span>
                    <span className="text-muted">{e.minutes} menit</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="px-4 pb-8 md:px-8">
          <h3 className="mb-3 text-lg font-bold">Judul Serupa</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {similar.map((a) => <AnimeCard key={a.id} anime={a} className="w-full" />)}
          </div>
        </div>
      </div>
    </div>
  );
}
