import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Anime, AppState, Profile } from '../types';

const load = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(() => load<Profile | null>('cyflix:profile', null));
  const [myList, setMyList] = useState<string[]>(() => load<string[]>('cyflix:mylist', []));
  const [modalId, setModalId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => { try { localStorage.setItem('cyflix:mylist', JSON.stringify(myList)); } catch { /* abaikan */ } }, [myList]);

  const selectProfile = useCallback((p: Profile) => {
    setProfile(p);
    try { localStorage.setItem('cyflix:profile', JSON.stringify(p)); } catch { /* abaikan */ }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const toggleList = useCallback((a: Anime) => {
    setMyList((prev) => {
      const has = prev.includes(a.id);
      showToast(has ? `"${a.title}" dihapus dari Daftar Saya` : `"${a.title}" ditambahkan ke Daftar Saya`);
      return has ? prev.filter((x) => x !== a.id) : [...prev, a.id];
    });
  }, [showToast]);

  const value = useMemo<AppState>(() => ({
    profile, selectProfile, myList, inList: (id) => myList.includes(id), toggleList,
    modalId, openModal: setModalId, closeModal: () => setModalId(null), toast,
  }), [profile, selectProfile, myList, toggleList, modalId, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp harus dipakai di dalam AppProvider');
  return c;
}
