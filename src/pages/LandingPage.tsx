import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Download, Film, ListPlus, Tv } from 'lucide-react';
import AnimeArtwork from '../components/AnimeArtwork';
import { getArtwork } from '../data/assets';
import { FAQ } from '../data/animeData';

const features = [
  { icon: Tv, t: 'Streaming Anime Tanpa Batas', d: 'Ribuan episode dan film, kapan saja, di perangkat apa pun.' },
  { icon: Film, t: 'Kualitas Full HD', d: 'Gambar tajam hingga 1080p dengan Subtitle Indonesia.' },
  { icon: ListPlus, t: 'Daftar Tontonan Pribadi', d: 'Simpan judul favorit ke Daftar Saya dan lanjutkan nanti.' },
  { icon: Download, t: 'Profil untuk Semua', d: 'Buat profil sendiri untuk keluarga dan teman.' },
];

export default function LandingPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [open, setOpen] = useState<number | null>(0);
  const submit = (e: FormEvent) => { e.preventDefault(); nav('/login'); };

  return (
    <div className="min-h-screen bg-night">
      <section className="relative flex min-h-[90vh] flex-col overflow-hidden">
        <AnimeArtwork src={getArtwork('kaguya').backdrop} title="Cosmic Princess Kaguya" variant="backdrop" className="absolute inset-0 h-full w-full opacity-50" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-black/70" />
        <header className="relative z-10 flex items-center justify-between px-4 py-5 md:px-12">
          <span className="rounded bg-night/90 px-2 py-1 text-2xl font-extrabold tracking-wider text-accent">CYFLIX</span>
          <Link to="/login" className="rounded bg-accent px-4 py-1.5 text-base font-bold text-[#0A0A0E] hover:bg-accent-hover">Masuk</Link>
        </header>
        <div className="relative z-10 mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-4 text-center">
          <h1 className="text-4xl font-black leading-tight md:text-6xl">Anime Favoritmu, Tanpa Batas.</h1>
          <p className="mt-4 text-base leading-relaxed text-white md:text-xl">Tonton film dan serial anime dengan Subtitle Indonesia. Mulai kapan saja.</p>
          <form onSubmit={submit} className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Alamat email" aria-label="Alamat email" className="flex-1 rounded border border-line bg-night/70 px-4 py-3 outline-none backdrop-blur focus:border-accent" />
            <button className="rounded bg-accent px-6 py-3 font-bold text-[#0A0A0E] shadow-glow hover:bg-accent-hover">Mulai Sekarang</button>
          </form>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, t, d }) => (
          <div key={t} className="rounded-xl border border-line bg-surface p-6">
            <Icon className="mb-3 text-accent" />
            <h3 className="mb-1 font-bold">{t}</h3>
            <p className="text-sm leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-24">
        <h2 className="mb-6 text-center text-2xl font-bold md:text-3xl">Pertanyaan Umum</h2>
        <div className="space-y-2">
          {FAQ.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-lg bg-surface">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between p-4 text-left font-medium hover:bg-accent-soft">
                {f.q}<ChevronDown className={`shrink-0 transition ${open === i ? 'rotate-180 text-accent' : ''}`} />
              </button>
              {open === i && <p className="border-t border-line p-4 text-sm leading-relaxed text-muted">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
