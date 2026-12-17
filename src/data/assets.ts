import type { Artwork } from '../types';

// Isi dengan path lokal (/images/...) atau URL eksternal. Kosong = poster SVG otomatis.
const ARTWORK: Record<string, Artwork> = {
  kaguya: { poster: '/images/cpk_poster.jpg', backdrop: '/images/cpk_banner.jpg' },
  'your-name': { poster: '/images/jenengmu_poster.jpg', backdrop: '/images/jenengmu_banner.avif' },
};

export const getArtwork = (id: string): Artwork => ARTWORK[id] ?? { poster: '', backdrop: '' };
