import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AnimeArtwork from '../components/AnimeArtwork';
import { getArtwork } from '../data/assets';

export default function LoginPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [errors, setErrors] = useState<{ email?: string; pw?: string }>({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: { email?: string; pw?: string } = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Masukkan alamat email yang valid.';
    if (pw.length < 6) next.pw = 'Kata sandi minimal 6 karakter.';
    setErrors(next);
    if (!next.email && !next.pw) nav('/profiles');
  };

  const field = (bad?: string) => `w-full rounded border bg-night px-4 py-3 outline-none placeholder:text-[#D4D4E0] focus:border-accent ${bad ? 'border-red-400' : 'border-line'}`;

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-night p-4">
      <AnimeArtwork src={getArtwork('your-name').backdrop} title="Your Name" variant="backdrop" className="absolute inset-0 h-full w-full opacity-40" />
      <div className="absolute inset-0 bg-black/65" />
      <Link to="/" className="absolute left-4 top-5 rounded bg-night/90 px-2 py-1 text-2xl font-extrabold tracking-wider text-accent md:left-12">CYFLIX</Link>
      <form onSubmit={submit} noValidate className="relative w-full max-w-md space-y-4 rounded-2xl border border-line bg-surface/95 p-8 shadow-glow backdrop-blur-xl">
        <h1 className="text-3xl font-bold">Masuk</h1>
        <div>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" className={field(errors.email)} />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
        </div>
        <div>
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Kata sandi" aria-label="Kata sandi" className={field(errors.pw)} />
          {errors.pw && <p className="mt-1 text-xs text-red-400">{errors.pw}</p>}
        </div>
        <button className="w-full rounded bg-accent py-3 font-bold text-[#0A0A0E] hover:bg-accent-hover">Masuk</button>
        <label className="flex items-center gap-2 text-sm text-muted"><input type="checkbox" className="accent-[#FA4684]" />Ingat saya</label>
        <div className="flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-line" />atau<span className="h-px flex-1 bg-line" /></div>
        <button type="button" onClick={() => nav('/profiles')} className="w-full rounded border border-accent py-3 font-semibold text-accent hover:bg-accent-soft">Masuk Demo (Tanpa Akun)</button>
      </form>
    </div>
  );
}
