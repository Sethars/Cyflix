import { Check, Info, Play, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Anime } from '../types';
import { getArtwork } from '../data/assets';
import { useApp } from '../context/AppContext';
import AnimeArtwork from './AnimeArtwork';

export default function AnimeCard({ anime, className = 'w-36 sm:w-44 md:w-52' }: { anime: Anime; className?: string }) {
  const { inList, toggleList, openModal } = useApp();
  const nav = useNavigate();
  const saved = inList(anime.id);
  const btn = 'flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#0A0A0E]/80 text-white backdrop-blur-md transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent';
  const format = anime.format === 'Movie' ? 'FILM' : 'SERIAL';

  return (
    <article
      className={`group relative aspect-[2/3] shrink-0 cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#141418] transition duration-300 hover:z-10 hover:border-[#FA4684]/70 hover:shadow-[0_0_24px_rgba(250,70,132,0.2)] ${className}`}
      onClick={() => openModal(anime.id)}
    >
      <AnimeArtwork
        src={getArtwork(anime.id).poster}
        title={anime.title}
        showFallbackTitle={false}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-[#0A0A0E] via-[#0A0A0E]/85 to-transparent" />
      <div className="pointer-events-none absolute right-3 top-3 flex translate-y-1 flex-col gap-2 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <button aria-label="Putar" className={btn} onClick={(e) => { e.stopPropagation(); nav(`/watch/${anime.id}`); }}><Play size={16} fill="currentColor" /></button>
        <button aria-label={saved ? 'Hapus dari Daftar Saya' : 'Tambah ke Daftar Saya'} className={btn} onClick={(e) => { e.stopPropagation(); toggleList(anime); }}>{saved ? <Check size={16} /> : <Plus size={16} />}</button>
        <button aria-label="Info Selengkapnya" className={btn} onClick={(e) => { e.stopPropagation(); openModal(anime.id); }}><Info size={16} /></button>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-3.5">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="text-xs font-extrabold leading-none text-[#FA4684]">C</span>
          <span className="text-xs font-bold tracking-widest text-[#F7F7F7]">{format}</span>
        </div>
        <h3 className="line-clamp-2 text-base font-extrabold uppercase leading-snug tracking-tight text-[#F7F7F7] sm:text-lg">{anime.title}</h3>
        <p className="line-clamp-1 text-xs leading-relaxed text-[#D4D4E0]">{anime.genres.join(' • ')}</p>
      </div>
    </article>
  );
}
