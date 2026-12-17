export type Genre = 'Fantasi' | 'Romansa' | 'Musik' | 'Sci-Fi' | 'Drama' | 'Petualangan';
export type Format = 'Movie' | 'Series';

export interface Episode {
  number: number;
  title: string;
  minutes: number;
}

export interface Anime {
  id: string;
  title: string;
  format: Format;
  year: number;
  minutes: number;
  studio: string;
  rating: string;
  genres: Genre[];
  synopsis: string;
  cast: string[];
  episodes?: Episode[];
}

export interface Profile {
  id: string;
  name: string;
  hue: string;
}

export interface Artwork {
  poster: string;
  backdrop: string;
}

export interface AppState {
  profile: Profile | null;
  selectProfile: (p: Profile) => void;
  myList: string[];
  inList: (id: string) => boolean;
  toggleList: (a: Anime) => void;
  modalId: string | null;
  openModal: (id: string) => void;
  closeModal: () => void;
  toast: string | null;
}
