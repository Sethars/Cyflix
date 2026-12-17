import { Navigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AnimeCard from '../components/AnimeCard';
import { ANIME } from '../data/animeData';
import { useApp } from '../context/AppContext';

export default function MyListPage() {
  const { profile, myList } = useApp();
  if (!profile) return <Navigate to="/profiles" replace />;
  const items = ANIME.filter((a) => myList.includes(a.id));

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      <main className="px-4 pb-16 pt-32 md:px-12 md:pt-28">
        <h1 className="mb-6 text-3xl font-bold">Daftar Saya</h1>
        {items.length === 0 ? (
          <div className="py-24 text-center text-muted">
            <p className="mb-4">Daftar Saya masih kosong.</p>
            <Link to="/browse" className="rounded bg-accent px-5 py-2 font-bold text-[#0A0A0E] hover:bg-accent-hover">Jelajahi Anime</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {items.map((a) => <AnimeCard key={a.id} anime={a} className="w-full" />)}
          </div>
        )}
      </main>
    </div>
  );
}
