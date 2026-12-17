import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Info, Play, Plus, Check } from 'lucide-react';
import Navbar from '../components/Navbar';
import Row from '../components/Row';
import AnimeCard from '../components/AnimeCard';
import AnimeArtwork from '../components/AnimeArtwork';
import { ANIME, FORMATS, GENRES } from '../data/animeData';
import { getArtwork } from '../data/assets';
import { useApp } from '../context/AppContext';
import type { Format, Genre } from '../types';

export default function BrowsePage() {
  const { profile, myList, inList, toggleList, openModal } = useApp();
  const nav = useNavigate();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState<'Semua' | Genre>('Semua');
  const rawFormat = params.get('format');
  const format: 'Semua' | Format = rawFormat === 'Movie' || rawFormat === 'Series' ? rawFormat : 'Semua';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ANIME.filter((a) =>
      (genre === 'Semua' || a.genres.includes(genre)) &&
      (format === 'Semua' || a.format === format) &&
      (!q || a.title.toLowerCase().includes(q) || a.studio.toLowerCase().includes(q) || a.genres.some((g) => g.toLowerCase().includes(q))));
  }, [query, genre, format]);

  if (!profile) return <Navigate to="/profiles" replace />;

  const active = query.trim() !== '' || genre !== 'Semua' || format !== 'Semua';
  const hero = ANIME[0];
  const saved = inList(hero.id);
  const chip = (on: boolean) => `rounded-full border px-4 py-1.5 text-sm transition ${on ? 'border-accent bg-accent font-bold text-[#0A0A0E]' : 'border-line bg-surface text-muted hover:border-accent/60 hover:text-fg'}`;
  const setFormat = (f: 'Semua' | Format) => setParams(f === 'Semua' ? {} : { format: f });

  const rows: { title: string; items: typeof ANIME; empty?: string }[] = [
    { title: 'Pilihan Anime', items: ANIME.slice(0, 10) },
    { title: 'Film Anime Mahakarya', items: ANIME.filter((a) => a.format === 'Movie') },
    { title: 'Fantasi & Musik', items: ANIME.filter((a) => a.genres.includes('Fantasi') || a.genres.includes('Musik')) },
    { title: 'Romansa & Drama', items: ANIME.filter((a) => a.genres.includes('Romansa') || a.genres.includes('Drama')) },
    { title: 'Daftar Saya', items: ANIME.filter((a) => myList.includes(a.id)), empty: 'Daftar Saya masih kosong. Tambahkan judul favoritmu!' },
  ];

  return (
    <div className="min-h-screen bg-canvas pb-16">
      <Navbar query={query} onQuery={setQuery} />
      {!active && (
        <section className="relative flex min-h-[calc(75vh+6rem)] items-end overflow-hidden pt-24 md:min-h-[calc(85vh+4rem)] md:pt-16">
          <AnimeArtwork src={getArtwork(hero.id).backdrop} title={hero.title} variant="backdrop" className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-base/90 via-base/40 to-accent/10" />
          <div className="relative max-w-xl space-y-4 px-4 pb-20 md:px-12">
            <h1 className="text-4xl font-black drop-shadow md:text-6xl">{hero.title}</h1>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span>{hero.year}</span>
              <span>{hero.format === 'Movie' ? 'Film' : 'Serial'}</span>
              <span>{hero.format === 'Movie' ? `${hero.minutes} menit` : `${hero.episodes?.length ?? 0} episode`}</span>
              <span className="rounded border border-white/40 bg-night/80 px-2 py-1 text-xs font-semibold">{hero.rating}</span>
            </div>
            <p className="line-clamp-3 text-sm leading-relaxed text-fg md:text-base">{hero.synopsis}</p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => nav(`/watch/${hero.id}`)} className="flex items-center gap-2 rounded bg-accent px-6 py-2.5 font-bold text-[#0A0A0E] hover:bg-accent-hover"><Play size={20} fill="currentColor" />Putar</button>
              <button onClick={() => openModal(hero.id)} className="flex items-center gap-2 rounded bg-white/20 px-5 py-2.5 font-semibold backdrop-blur hover:bg-white/30"><Info size={20} />Info Selengkapnya</button>
              <button onClick={() => toggleList(hero)} className="flex items-center gap-2 rounded border border-white/40 px-4 py-2.5 hover:border-accent">{saved ? <Check size={18} /> : <Plus size={18} />}{saved ? 'Di Daftar Saya' : '+ Daftar Saya'}</button>
            </div>
          </div>
        </section>
      )}

      <div className={active ? 'pt-28 md:pt-24' : '-mt-12 relative z-10'}>
        <div className="space-y-3 px-4 pb-6 md:px-12">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">{GENRES.map((g) => <button key={g} onClick={() => setGenre(g)} className={chip(genre === g)}>{g}</button>)}</div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">{FORMATS.map((f) => <button key={f} onClick={() => setFormat(f)} className={chip(format === f)}>{f === 'Movie' ? 'Film' : f === 'Series' ? 'Serial' : f}</button>)}</div>
        </div>
        {active ? (
          <div className="px-4 md:px-12">
            <p className="mb-4 text-sm text-muted">{filtered.length} judul ditemukan</p>
            {filtered.length === 0 ? <p className="py-20 text-center text-muted">Tidak ada judul yang cocok. Coba kata kunci lain.</p> : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {filtered.map((a) => <AnimeCard key={a.id} anime={a} className="w-full" />)}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2">{rows.map((r) => <Row key={r.title} {...r} />)}</div>
        )}
      </div>
    </div>
  );
}
