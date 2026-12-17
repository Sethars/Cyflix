import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Anime } from '../types';
import AnimeCard from './AnimeCard';

export default function Row({ title, items, empty }: { title: string; items: Anime[]; empty?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * (ref.current.clientWidth * 0.8), behavior: 'smooth' });
  const chev = 'absolute top-8 bottom-0 z-20 hidden w-10 items-center justify-center bg-night/60 opacity-0 transition hover:bg-night/90 group-hover/row:opacity-100 md:flex';

  return (
    <section className="group/row relative">
      <h2 className="mb-2 px-4 text-base font-bold md:px-12 md:text-xl">{title}</h2>
      {items.length === 0 ? (
        <p className="px-4 pb-6 text-sm text-muted md:px-12">{empty ?? 'Belum ada judul.'}</p>
      ) : (
        <div className="relative">
          <button aria-label="Geser kiri" className={`${chev} left-0`} onClick={() => scroll(-1)}><ChevronLeft /></button>
          <div ref={ref} className="no-scrollbar flex gap-2 overflow-x-auto scroll-smooth px-4 py-4 md:gap-3 md:px-12">
            {items.map((a) => <AnimeCard key={a.id} anime={a} />)}
          </div>
          <button aria-label="Geser kanan" className={`${chev} right-0`} onClick={() => scroll(1)}><ChevronRight /></button>
        </div>
      )}
    </section>
  );
}
