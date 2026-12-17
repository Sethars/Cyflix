import type { Anime, Episode, Genre, Profile } from '../types';

const eps = (n: number): Episode[] =>
  Array.from({ length: n }, (_, i) => ({ number: i + 1, title: `Episode ${i + 1}`, minutes: 24 }));

const m = (
  id: string, title: string, format: Anime['format'], year: number, minutes: number, studio: string,
  rating: string, genres: Genre[], synopsis: string, cast: string[], episodes?: number,
): Anime => ({ id, title, format, year, minutes, studio, rating, genres, synopsis, cast, episodes: episodes ? eps(episodes) : undefined });

export const ANIME: Anime[] = [
  m('kaguya', 'Cosmic Princess Kaguya', 'Movie', 2026, 118, 'Studio Lunaris', '13+', ['Fantasi', 'Musik', 'Sci-Fi'],
    'Seorang putri dari koloni bulan turun ke Bumi lewat gerbang cahaya. Lewat nyanyian yang mengguncang bintang, ia harus memilih antara takdir kerajaannya dan dunia yang mulai ia cintai.',
    ['Aoi Nakamura', 'Rina Hoshino', 'Daiki Mori']),
  m('your-name', 'Your Name (Kimi no Na wa.)', 'Movie', 2016, 106, 'CoMix Wave Films', '13+', ['Romansa', 'Drama', 'Fantasi'],
    'Mitsuha dan Taki, dua remaja yang tak saling kenal, tiba-tiba bertukar tubuh. Seiring benang takdir mengikat mereka, sebuah komet mengubah segalanya.',
    ['Ryunosuke Kamiki', 'Mone Kamishiraishi']),
  m('aurora', 'Langit Aurora', 'Series', 2025, 24, 'Studio Kobalt', '13+', ['Petualangan', 'Fantasi'],
    'Sekelompok pemuda menaiki kapal udara untuk mengejar aurora legendaris yang konon mengabulkan satu permintaan.', ['Haru Sakamoto', 'Mei Ishida'], 12),
  m('pelabuhan', 'Pelabuhan Bintang', 'Series', 2024, 24, 'Studio Kobalt', '13+', ['Sci-Fi', 'Petualangan'],
    'Di stasiun pelabuhan antargalaksi, seorang mekanik muda menemukan peta menuju planet yang hilang.', ['Ren Takagi', 'Sora Amano'], 13),
  m('melodi', 'Melodi Bulan Biru', 'Movie', 2023, 102, 'Studio Lunaris', 'SU', ['Musik', 'Drama'],
    'Seorang pemain biola yang kehilangan semangat bertemu penyanyi jalanan misterius di bawah bulan biru.', ['Yui Kanzaki', 'Kenta Ogawa']),
  m('ksatria', 'Ksatria Kabut', 'Series', 2022, 24, 'Studio Hanabi', '17+', ['Fantasi', 'Drama'],
    'Ksatria tanpa nama menjaga perbatasan yang diselimuti kabut abadi, menyimpan rahasia yang bisa meruntuhkan kerajaan.', ['Takumi Seto', 'Airi Fuji'], 10),
  m('surat', 'Surat untuk Musim Semi', 'Movie', 2021, 96, 'Studio Hanabi', 'SU', ['Romansa', 'Drama'],
    'Sepucuk surat tak terkirim dari masa lalu membuat dua sahabat masa kecil bertemu kembali di kota tepi laut.', ['Nana Kurose', 'Shun Aizawa']),
  m('awan', 'Kota di Atas Awan', 'Movie', 2020, 110, 'Studio Kobalt', 'SU', ['Petualangan', 'Fantasi'],
    'Seorang gadis pengantar surat menembus lautan awan demi menemukan kota terapung yang dikira hanya dongeng.', ['Miu Tanabe', 'Jun Ootsuka']),
  m('neon', 'Detak Neon', 'Series', 2026, 24, 'Studio Hanabi', '17+', ['Sci-Fi', 'Drama'],
    'Di kota neon masa depan, seorang peretas muda memburu kecerdasan buatan yang menyimpan ingatan ibunya.', ['Ryo Hasegawa', 'Mika Sano'], 12),
  m('kristal', 'Penjaga Hutan Kristal', 'Series', 2023, 24, 'Studio Lunaris', '13+', ['Fantasi', 'Petualangan'],
    'Tiga bersaudara menjaga hutan kristal dari pemburu yang mengincar cahaya jantung hutan.', ['Kaito Mizuno', 'Hana Ueda'], 11),
  m('ombak', 'Tarian Ombak Senja', 'Movie', 2024, 98, 'Studio Hanabi', 'SU', ['Romansa', 'Musik'],
    'Penari tradisional dan peselancar bertemu di festival musim panas dan belajar bahwa irama tak mengenal batas.', ['Saki Mochizuki', 'Eita Noguchi']),
  m('kafe', 'Kafe di Ujung Galaksi', 'Series', 2025, 24, 'Studio Kobalt', 'SU', ['Sci-Fi', 'Romansa'],
    'Pemilik kafe kecil di tepi galaksi menyeduh teh untuk para pengelana dan menyimpan cerita cinta mereka.', ['Yuna Hirose', 'Taro Kimura'], 12),
  m('kaca', 'Rumah Kaca Lena', 'Movie', 2022, 104, 'Studio Lunaris', '13+', ['Drama', 'Fantasi'],
    'Lena merawat rumah kaca ajaib yang menumbuhkan bunga dari kenangan penghuninya.', ['Rin Kobayashi', 'Sho Yamaguchi']),
  m('samudra', 'Putri Samudra Nara', 'Series', 2024, 24, 'Studio Hanabi', 'SU', ['Fantasi', 'Musik', 'Romansa'],
    'Nara, putri bangsa laut, menukar suaranya demi bertemu pemuda di daratan yang menyelamatkannya.', ['Kana Ito', 'Yuto Matsuda'], 12),
];

export const PROFILES: Profile[] = [
  { id: 'haris', name: 'Haris', hue: 'from-[#FA4684] to-[#7A2BFF]' },
  { id: 'cyrene', name: 'Cyrene', hue: 'from-[#FF6B9D] to-[#FFB46B]' },
  { id: 'kaguya', name: 'Kaguya', hue: 'from-[#6BC7FF] to-[#FA4684]' },
  { id: 'tamu', name: 'Tamu', hue: 'from-[#3B3B4F] to-[#A1A1B5]' },
];

export const GENRES: ('Semua' | Genre)[] = ['Semua', 'Fantasi', 'Romansa', 'Musik', 'Sci-Fi', 'Drama', 'Petualangan'];
export const FORMATS = ['Semua', 'Movie', 'Series'] as const;

export const FAQ: { q: string; a: string }[] = [
  { q: 'Apa itu Cyflix?', a: 'Cyflix adalah layanan streaming anime dengan subtitle Indonesia, tersedia di berbagai perangkat.' },
  { q: 'Berapa biaya berlangganan?', a: 'Ini hanya prototipe demo, jadi semua fitur bisa dicoba tanpa biaya.' },
  { q: 'Di mana saya bisa menonton?', a: 'Tonton lewat browser di ponsel, tablet, atau komputer kapan saja.' },
  { q: 'Bagaimana cara membatalkan?', a: 'Tidak ada kontrak. Cukup keluar dari akun kapan pun Anda mau.' },
  { q: 'Apakah ada subtitle Indonesia?', a: 'Ya. Semua judul tersedia dengan Subtitle Indonesia dan audio Jepang asli.' },
];
