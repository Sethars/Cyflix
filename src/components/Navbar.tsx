import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, X, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Props {
  query?: string;
  onQuery?: (q: string) => void;
}

const links = [
  { to: '/browse', label: 'Beranda', end: true },
  { to: '/browse?format=Movie', label: 'Film Anime', end: false },
  { to: '/browse?format=Series', label: 'Serial Anime', end: false },
  { to: '/my-list', label: 'Daftar Saya', end: false },
];

export default function Navbar({ query = '', onQuery }: Props) {
  const { profile } = useApp();
  const nav = useNavigate();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-night/95 backdrop-blur-md' : 'bg-night/80 backdrop-blur-md'}`}>
      <div className="flex items-center gap-4 px-4 py-3 md:gap-8 md:px-12">
        <Link to="/browse" className="rounded bg-night/90 px-2 py-1 text-xl font-extrabold tracking-wider text-accent md:text-2xl">CYFLIX</Link>
        <nav className="no-scrollbar hidden gap-5 text-sm md:flex">
          {links.map((l) => (
            <NavLink key={l.label} to={l.to} end={l.end} className="text-muted transition hover:text-fg">{l.label}</NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {onQuery && (
            <div className={`flex items-center rounded-full border transition-all ${open ? 'w-44 border-line bg-surface px-3 sm:w-60' : 'w-9 border-transparent'}`}>
              <button aria-label="Cari" onClick={() => setOpen((o) => !o)} className="flex h-9 w-9 shrink-0 items-center justify-center text-fg hover:text-accent">
                <Search size={18} />
              </button>
              {open && (
                <>
                  <input autoFocus value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Judul, studio, genre…" className="w-full bg-transparent text-sm outline-none placeholder:text-muted" />
                  {query && <button aria-label="Hapus" onClick={() => onQuery('')}><X size={14} className="text-muted" /></button>}
                </>
              )}
            </div>
          )}
          <div className="relative">
            <button onClick={() => setMenu((m) => !m)} className="flex items-center gap-1" aria-label="Profil">
              <span className={`relative flex h-8 w-8 items-center justify-center overflow-hidden rounded bg-gradient-to-br text-sm font-bold ${profile?.hue ?? 'from-accent to-accent-hover'}`}>
                <span aria-hidden="true" className="absolute inset-0 bg-black/55" />
                <span className="relative z-10 text-white">{profile?.name[0] ?? '?'}</span>
              </span>
              <ChevronDown size={14} className="text-muted" />
            </button>
            {menu && (
              <div className="absolute right-0 mt-2 w-44 rounded-lg border border-line bg-surface p-1 text-sm shadow-xl">
                <div className="px-3 py-2 text-muted">{profile?.name ?? 'Tamu'}</div>
                <button onClick={() => nav('/profiles')} className="w-full rounded px-3 py-2 text-left hover:bg-accent-soft">Ganti Profil</button>
                <button onClick={() => nav('/')} className="w-full rounded px-3 py-2 text-left hover:bg-accent-soft">Keluar</button>
              </div>
            )}
          </div>
        </div>
      </div>
      <nav className="no-scrollbar flex gap-5 overflow-x-auto px-4 pb-2 text-sm md:hidden">
        {links.map((l) => <NavLink key={l.label} to={l.to} end={l.end} className="whitespace-nowrap text-muted">{l.label}</NavLink>)}
      </nav>
    </header>
  );
}
